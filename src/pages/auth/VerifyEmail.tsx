import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import type { ChangeEvent, KeyboardEvent } from 'react';
import toast from 'react-hot-toast';
import Button from '../../components/Button';

interface LocationState {
  email?: string;
}

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;

  const [email] = useState<string>(state?.email || '');
  // NEW: State for 6-digit OTP, stored as an array
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(''));
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [cooldown, setCooldown] = useState<number>(0);

  // NEW: Refs to manage focus between input boxes
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!email) {
      toast.error('Email missing. Please sign up again.');
      navigate('/signup');
    }
    // Focus the first input on component mount
    inputRefs.current[0]?.focus();
  }, [email, navigate]);

  useEffect(() => {
    let timer: number | null = null;
    if (cooldown > 0) {
      timer = window.setInterval(() => {
        setCooldown((c) => Math.max(0, c - 1));
      }, 1000);
    }
    return () => {
      if (timer) window.clearInterval(timer);
    };
  }, [cooldown]);

  // NEW: Handler for input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    // Allow only digits
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only the last digit
    setOtp(newOtp);
    setError('');

    // Move to the next input if a digit is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // NEW: Handler for backspace and navigation
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // NEW: Handler for pasting code
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData('text')
      .replace(/\D/g, '') // Remove non-digits
      .slice(0, 6);      // Take up to 6 digits

    const newOtp = new Array(6).fill('');
    pastedData.split('').forEach((char, index) => {
      newOtp[index] = char;
    });
    setOtp(newOtp);

    const nextFocusIndex = pastedData.length < 6 ? pastedData.length : 5;
    inputRefs.current[nextFocusIndex]?.focus();
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Enter the complete 6-digit code');
      return;
    }
    setLoading(true);
    try {
      // Mock API call with a delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Email verified! Redirecting to profile setup... (mocked)');
      navigate('/profile-setup');
    } catch (err: unknown) {
      // Mock error handling
      toast.error('Verification failed. Please check the code. (mocked)');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    // TODO: replace with real resend endpoint, e.g., /resend-otp
    toast('Resend code requested. Backend endpoint not wired yet.');
    setCooldown(60);
  };

  return (
    <div className="min-h-screen  flex items-center justify-center bg-[#f8fbff] px-4 font-sans">
      <div className="w-full max-w-1/2 bg-white p-8 rounded-xl shadow-md">
        <div className="text-center mb-6">
          <img src="/ats-logo.png" alt="ATS Logo" className="h-20 mx-auto mb-2" />
          <h2 className="text-2xl font-bold text-[#1A9AD6]">Verify Your Email</h2>
          <p className="text-sm text-gray-500">
            We emailed a 6-digit code to <strong>{email}</strong>. Enter it below to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
  {/* NEW: 6-digit input boxes */}
  <div className="flex justify-center gap-2" onPaste={handlePaste}>
    {otp.map((digit, index) => (
      <input
        key={index}
        // The ref is now assigned a stable function, satisfying linters
        ref={(el) => { inputRefs.current[index] = el; }}
        type="tel" // Use "tel" for better mobile numeric keypad
        className="w-12 h-14 text-center text-2xl font-semibold border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        maxLength={1}
        value={digit}
        onChange={(e) => handleChange(e, index)}
        onKeyDown={(e) => handleKeyDown(e, index)}
        // Accessibility improvements
        placeholder="•"
        title={`OTP digit ${index + 1}`}
        aria-label={`OTP digit ${index + 1}`}
      />
    ))}
  </div>
          
          {error && <p className="text-center text-red-500 text-sm">{error}</p>}

          <Button type="submit" label={loading ? 'Verifying…' : 'Verify Email'} disabled={loading || otp.join('').length !== 6} />

          <div className="text-center text-sm">
            <p>
              Didn't get it?{' '}
              <button
                type="button"
                onClick={handleResend}
                className="text-blue-600 hover:underline font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
                disabled={cooldown > 0}
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
              </button>
            </p>
          </div>
        </form>

        <p className="text-xs text-center mt-6 text-gray-600">
          Already verified?{' '}
          <Link to="/" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}