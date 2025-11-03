import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import type { Location } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';
import Input from '../../components/Input';
import Button from '../../components/Button';
import toast from 'react-hot-toast';
// import { useAuth } from '../../utils/useAuth';

type FormData = {
  email: string;
  password: string;
};

type FormErrors = {
  email: string;
  password: string;
};

interface LocationState {
  from?: Location;
}

export default function Login() {
  const [formData, setFormData] = useState<FormData>({ email: '', password: '' });
  const [errors, setErrors] = useState<FormErrors>({ email: '', password: '' });
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();
  const location = useLocation();
  // const { login } = useAuth();

  const state = location.state as LocationState | null;
  const destination = state?.from?.pathname || '/dashboard';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value } as FormData));
    setErrors((prev) => ({ ...prev, [id]: '' } as FormErrors));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = { email: '', password: '' };
    if (!formData.email.includes('@')) newErrors.email = 'Enter a valid email address';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.values(newErrors).every((err) => !err);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // await login(formData.email, formData.password);

      toast.success('Login successful!');
      // ✅ Use the variables so TS doesn't error, and actually redirect:
      navigate(destination, { replace: true });
    } catch (err: unknown) {
      if (err instanceof Error) toast.error(err.message);
      else toast.error('An unknown login error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fbff] px-4 font-sans">
      <div className="h-full w-full max-w-1/2 bg-white p-8 rounded-xl shadow-md transition-all duration-300">
        <div className="flex flex-col items-center mb-6">
          <img src="/ats-logo.png" alt="ATS Logo" className="h-20 mb-2" />
          <h2 className="text-2xl font-bold text-[#1A9AD6] mb-1">Welcome Back</h2>
          <p className="text-sm text-gray-500">Sign in to your EMSATS account</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <Input
            id="email"
            type="email"
            label="Email Address"
            placeholder="your.email@asataura.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-[#1A9AD6] font-medium hover:underline transition"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              label=""
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              required
            />
          </div>

          <Button type="submit" label="Sign In" disabled={loading} />
        </form>

        <p className="text-lg text-center mt-6 text-gray-600">
          New employee?{' '}
          <Link to="/signup" className="text-[#1A9AD6] font-medium text-lg hover:underline transition-all">
            <FontAwesomeIcon icon={faUserPlus} className="mr-1" />
            Register here
          </Link>
        </p>

        <p className="text-md text-center mt-2 text-gray-700">
          Need help? Contact{' '}
          <a
            href="mailto:alameen.yahya@asataura.com"
            className="text-md text-[#1A9AD6] font-semibold underline hover:opacity-80 transition"
          >
            IT Support
          </a>
        </p>
      </div>
    </div>
  );
}
