import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  label: string;
  
}

export default function Button({ loading, label, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`w-full py-2 rounded font-medium transition ${
        props.disabled || loading
          ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
          : 'bg-gradient-to-r from-primary to-[#1A9AD6] text-white hover:opacity-90'
      }`}
      disabled={props.disabled || loading}
    >
      {loading ? 'Loading...' : label}
    </button>
  );
}
