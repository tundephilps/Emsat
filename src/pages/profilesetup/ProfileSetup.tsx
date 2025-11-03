// File: src/pages/profile/ProfileSetup.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';

import ProgressSteps from '../../components/proSteps/ProgressSteps';

// Adjust these import paths to your actual filenames
import Step1_BasicInfo from './Step1_BasicInfo';
import Step2_EmploymentDetails from './Step2_EmploymentDetails';
import Step3_DocumentsUpload from './Step3_AccountPreferences';         // <-- was mismatched
import Step4_AccountPreferences from './Step4_Biometric';    // <-- was mismatched
import ReviewAndSubmit from './ReviewAndSubmit';

import type { ProfileFormData } from '../../types';

const steps = [
  'Basic Info',
  'Employment Details',
  'Documents Upload',
  'Account Preferences',
  'Review & Submit',
];

export default function ProfileSetup() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState<ProfileFormData>({
    // Step 1
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    emergencyName: '',
    emergencyPhone: '',
    // Step 2
    department: '',
    position: '',
    employeeId: '',
    joinDate: '',
    manager: '',
    workLocation: undefined,
    skills: [],
    // Step 3
    resume: null,
    photo: null,
    uploadedDocument: undefined,
    // Step 4
    theme: 'light',
    notifications: true,
    // (If you’re not setting password here, you can drop these)
    password: '',
    confirmPassword: '',
  });

  const updateFormData = (data: Partial<ProfileFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // normalize skills (trim + de-dupe case-insensitive)
      const normalizedSkills = Array.from(
        new Map(
          (formData.skills ?? [])
            .map((s) => s.trim())
            .filter(Boolean)
            .map((s) => [s.toLowerCase(), s])
        ).values()
      );

      const payload: ProfileFormData = {
        ...formData,
        skills: normalizedSkills,
      };

      // TODO: replace with real API call
      await new Promise((res) => setTimeout(res, 1500, payload));

      toast.success('Profile setup completed!');
      navigate('/');
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <Step1_BasicInfo
            formData={formData}
            setFormData={updateFormData}
            nextStep={nextStep}
            loading={loading}
          />
        );
      case 1:
        return (
          <Step2_EmploymentDetails
            data={formData}
            updateData={updateFormData}
            onNext={nextStep}
            onPrev={prevStep}
            loading={loading}
          />
        );
      case 2:
        return (
          <Step3_DocumentsUpload
            formData={formData}
            updateFormData={updateFormData}
            onNext={nextStep}
            onPrevious={prevStep}
            isSubmitting={loading}
          />
        );
      case 3:
        return (
          <Step4_AccountPreferences
            formData={formData}
            setFormData={updateFormData}
            onNext={nextStep}
            onPrevious={prevStep}
          />
        );
      case 4:
        return (
          <ReviewAndSubmit
            formData={formData}
            handlePrev={prevStep}
            handleSubmit={handleSubmit}
            isSubmitting={loading}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen max-w-full bg-[#f8fbff] flex flex-col items-center justify-center px-4 py-10">
      <img src="/ats-logo.png" alt="ATS Logo" className="h-20 w-auto mb-6" />
      <div className="w-full max-w-4xl bg-white p-6 rounded-lg shadow-md">
        <ProgressSteps currentStep={currentStep} steps={steps} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
