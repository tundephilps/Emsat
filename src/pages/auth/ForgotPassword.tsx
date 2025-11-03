import { useState, useEffect, useRef } from 'react';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/Input';
import Button from '../../components/Button';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [cooldown, setCooldown] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (cooldown === 0 && timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [cooldown]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const startCooldown = () => {
    setCooldown(60);
    timerRef.current = window.setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const sendReset = async () => {
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address');
      return;
    }

    setError('');
    try {
      // Mock API call with a delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
      toast.success('Reset link sent. Check your email. (mocked)');
      startCooldown();
    } catch (err: unknown) {
      toast.error('Failed to send reset link. (mocked)');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cooldown > 0) return;
    sendReset();
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    sendReset();
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="text-center">
          <h2 className="text-xl font-bold text-[#1A9AD6]">Forgot Password</h2>
          <p className="text-sm text-gray-600">Enter your email to receive a reset link</p>
        </div>

        <Input
          id="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setEmail(e.target.value);
            setError('');
          }}
          error={error}
          required
        />

        <div className="flex flex-col gap-2">
          <Button
            type="submit"
            label={cooldown > 0 ? `Resend in ${cooldown}s` : 'Send Reset Link'}
            disabled={cooldown > 0}
          />

          {submitted && (
            <div className="text-center" aria-live="polite">
              <p className="text-sm text-green-600">
                We’ve sent a reset link to your email. Click it to set a new password.
              </p>
              <button
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0}
                className="text-sm mt-1 underline text-blue-600 disabled:opacity-50"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend email'}
              </button>
            </div>
          )}
        </div>
      </form>
    </AuthLayout>
  );
}
