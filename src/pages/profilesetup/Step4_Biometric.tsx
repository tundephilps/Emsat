// File: src/pages/ProfileSetup/Step4_AccountPreferences.tsx

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Button from '../../components/Button';
import type { ProfileFormData } from '../../types/index';

interface Step4Props {
  formData: ProfileFormData;
  setFormData: (data: Partial<ProfileFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function Step4_AccountPreferences({
  formData,
  setFormData,
  onNext,
  onPrevious,
}: Step4Props) {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ [name]: value });
  };

  const handleNext = () => {
    if (!formData.password || !formData.confirmPassword) {
      alert('Please fill out both password fields.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto bg-white shadow-md rounded-xl p-6"
      data-aos="zoom-in"
    >
      <h2 className="text-2xl font-semibold text-center mb-4 text-primary text-[#178ac1]">Account Preferences</h2>
      <p className="text-center text-gray-500 mb-6">Set your login credentials securely</p>

      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          id="password"
          name="password"
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-primary"
          placeholder="Enter a strong password"
          value={formData.password || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-6">
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
          Confirm Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-primary"
          placeholder="Re-enter your password"
          value={formData.confirmPassword || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex justify-between mt-4">
        <Button type="button" label="Previous" onClick={onPrevious} />
        <Button type="button" label="Next" onClick={handleNext} />
      </div>
    </motion.div>
  );
}
