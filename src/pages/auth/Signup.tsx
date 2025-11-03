import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/Input';
import Button from '../../components/Button';
import toast from 'react-hot-toast';
// import { signup, ApiError } from '../../utils/api';
// import type { StructuredError } from '../../utils/api';

type FormData = {
  fullname: string;
  email: string;
  password: string;
  password_confirmation: string;
};

type FormErrors = {
  fullname?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Signup() {
  const [formData, setFormData] = useState<FormData>({
    fullname: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value } as FormData));
    setErrors((prev) => ({ ...prev, [id]: undefined }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.fullname.trim()) newErrors.fullname = 'Full name is required';
    if (!isValidEmail(formData.email)) newErrors.email = 'Enter a valid email address';
    if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.password_confirmation)
      newErrors.password_confirmation = 'Passwords do not match';
    setErrors(newErrors);
    return Object.values(newErrors).every((err) => !err);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      // Mock API call with a delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // The actual signup function is not called, but we simulate its success
      toast.success('Signup successful. Verification code sent to your email. (mocked)');
      navigate('/verify-email', { state: { email: formData.email } });
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error('Signup failed (mocked)');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="text-center text-gray-500 text-md mb-6">Register Your account with EMSATS</div>
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <Input
          id="fullname"
          type="text"
          label="Full Name"
          placeholder="John Doe"
          value={formData.fullname}
          onChange={handleChange}
          error={errors.fullname}
          required
        />

        <Input
          id="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />

        <Input
          id="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
        />

        <Input
          id="password_confirmation"
          type="password"
          label="Confirm Password"
          placeholder="••••••••"
          value={formData.password_confirmation}
          onChange={handleChange}
          error={errors.password_confirmation}
          required
        />

        <Button
          type="submit"
          label={loading ? 'Signing up...' : 'Sign Up'}
          className="w-full"
          disabled={loading}
        />

        <p className="text-lg text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-[#1A9AD6] font-semibold text-lg hover:underline">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}