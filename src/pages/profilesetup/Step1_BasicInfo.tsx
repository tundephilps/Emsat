// File: src/pages/ProfileSetup/Step1_BasicInfo.tsx
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Input from '../../components/Input';
import Button from '../../components/Button';
import AOS from 'aos';
import 'aos/dist/aos.css';
import type { ProfileFormData } from '../../types/index';

interface Step1Props {
  formData: ProfileFormData;
  setFormData: (data: ProfileFormData) => void;
  nextStep: () => void;
  loading: boolean;
}

const Step1_BasicInfo: React.FC<Step1Props> = ({
  formData,
  setFormData,
  nextStep,
  loading,
}) => {
  useEffect(() => {
    AOS.init({ duration: 600 });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white p-8 border-[#178ac1] rounded-xl  shadow-xl w-full max-w-2xl mx-auto"
    >
      <h2 className="text-2xl font-bold text-center text-[#178ac1] text-primary mb-2">Personal Information</h2>
      <p className="text-center text-sm text-gray-500 mb-6">Tell us about yourself</p>

      <form onSubmit={handleNext} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            name="firstName"
            required
            value={formData.firstName}
            onChange={handleChange}
          />
          <Input
            label="Last Name"
            name="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
          />
          <Input
            label="Company Email Address"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <Input
            label="Phone Number"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <Input
          label="Address"
          name="address"
          textarea
          required
          value={formData.address}
          onChange={handleChange}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Emergency Contact Name"
            name="emergencyName"
            required
            value={formData.emergencyName}
            onChange={handleChange}
          />
          <Input
            label="Emergency Contact Phone"
            name="emergencyPhone"
            required
            value={formData.emergencyPhone}
            onChange={handleChange}
          />
        </div>

        <div className="flex justify-end pt-6">
          <Button type="submit" loading={loading} label={loading ? 'Saving...' : 'Next'} />
        </div>
      </form>
    </motion.div>
  );
};

export default Step1_BasicInfo;
