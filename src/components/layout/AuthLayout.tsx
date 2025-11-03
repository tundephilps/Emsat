// File: src/layout/AuthLayout.tsx
import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fbff] px-4 font-sans">
      <div className="h-full w-full max-w-1/2 bg-white rounded-x1 shadow-md p-8 space-y-6">
        <div className="flex flex-col items-center">
          <img src="/ats-logo.png" alt="ATS Logo" className="h-20 mb-2" />
          <h1 className="text-2xl mb-0 font-bold text-primary text-[#1A9AD6]">Welcome to EMSATS</h1>
        </div>
        {children}
      </div>
    </div>
  );
}