// File: src/components/Input.tsx
import { useState } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

interface BaseProps {
  label?: string;
  error?: string;
  textarea?: boolean;
  type?: string;
}

type InputProps = BaseProps &
  (InputHTMLAttributes<HTMLInputElement> | TextareaHTMLAttributes<HTMLTextAreaElement>);

export default function Input({ label, error, textarea = false, type = 'text', ...props }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const sharedClasses = `w-full px-4 py-2 rounded-md bg-gray-100 border border-gray-100 text-sm text-gray-700 focus:border-gray-100 focus:ring-1 focus:ring-primary transition placeholder:text-gray-400 ${
    error ? 'border-red-500' : ''
  }`;

  return (
    <div className="mb-5">
      {label && (
        <label htmlFor={props.id || props.name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <div className="relative">
        {textarea ? (
          <textarea
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            className={`${sharedClasses} resize-none h-28`}
          />
        ) : (
          <input
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
            type={isPassword && showPassword ? 'text' : type}
            className={`${sharedClasses} h-11`}
          />
        )}

        {!textarea && isPassword && (
          <button
            type="button"
            title={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-2.5 right-3 text-gray-500 hover:text-primary transition"
          >
            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
