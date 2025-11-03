// File: src/pages/auth/ResetPassword.tsx
import { useState, useEffect, useMemo, useCallback } from 'react';
import { useLocation, Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/Input';
import Button from '../../components/Button';
import toast from 'react-hot-toast';

function useQuery(): URLSearchParams {
  return new URLSearchParams(useLocation().search);
}

function useTokenAndEmail() {
  const location = useLocation();
  const query = useQuery();

  const tokenFromQuery = (query.get('token') || '').trim();
  const emailFromQuery = (query.get('email') || '').trim();

  // Also support /reset-password/:token style routes (last segment)
  const tokenFromPath = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    return parts.length ? parts[parts.length - 1] : '';
  }, [location.pathname]);

  const token = tokenFromQuery || tokenFromPath;
  const email = emailFromQuery;

  return { token, email };
}

export default function ResetPassword() {
  const { token, email } = useTokenAndEmail();

  const [password, setPassword] = useState('');
  const [password_confirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<{
    password?: string;
    password_confirmation?: string;
  }>({});

  useEffect(() => {
    if (!token || !email) {
      toast.error('Reset link is missing required data. Please request a new link.');
    }
  }, [token, email]);

  const validate = useCallback(() => {
    const next: typeof errors = {};
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (password !== password_confirmation) next.password_confirmation = 'Passwords do not match.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [password, password_confirmation]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token || !email) return;
    if (!validate()) return;

    setLoading(true);
    try {
      // Mock API call with a delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Password reset successful. Redirecting to login... (mocked)');
      // setTimeout(() => navigate('/'), 900); // Navigation is disabled for testing
    } catch (err: unknown) {
      // Mock error handling
      toast.error('Reset failed. (mocked)');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="text-center">
          <h2 className="text-xl font-bold text-[#1A9AD6]">Set a New Password</h2>
          <p className="text-sm text-gray-600">Enter your new password below.</p>
          {(!token || !email) && (
            <p className="text-sm text-red-600 mt-2">
              Missing reset parameters.{' '}
              <Link to="/forgot-password" className="underline text-blue-600">
                Request a new link
              </Link>.
            </p>
          )}
        </div>

        {/* Email comes from the link and is NOT editable */}

        <Input
          id="password"
          label="New Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setPassword(e.target.value);
            setErrors((prev) => ({ ...prev, password: undefined }));
          }}
          error={errors.password}
          required
        />

        <Input
          id="password_confirmation"
          label="Confirm New Password"
          type="password"
          placeholder="••••••••"
          value={password_confirmation}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setPasswordConfirmation(e.target.value);
            setErrors((prev) => ({ ...prev, password_confirmation: undefined }));
          }}
          error={errors.password_confirmation}
          required
        />

        <Button type="submit" label={loading ? 'Resetting…' : 'Reset Password'} disabled={loading || !token || !email} />
      </form>
    </AuthLayout>
  );
}
