// File: src/pages/ProfileSetup/ReviewAndSubmit.tsx

import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Button from '../../components/Button';
import type { ProfileFormData } from '../../types';

interface ReviewAndSubmitProps {
  formData: ProfileFormData;
  handlePrev: () => void;
  handleSubmit: () => void;
  isSubmitting: boolean;
}

export default function ReviewAndSubmit({
  formData,
  handlePrev,
  handleSubmit,
  isSubmitting,
}: ReviewAndSubmitProps) {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  const handleFinalSubmit = () => {
    handleSubmit();
    navigate('/login');
  };

  return (
    <div
      className="w-full max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md"
      data-aos="fade-up"
    >
      <h2 className="text-2xl font-bold text-primary mb-6 text-center text-[#178ac1]">Step 5: Review & Submit</h2>

      <div className="space-y-4 text-sm text-gray-700">
        <div>
          <h4 className="font-medium">Full Name:</h4>
          <p>{`${formData.firstName || '-'} ${formData.lastName || ''}`}</p>
        </div>

        <div>
          <h4 className="font-medium">Email:</h4>
          <p>{formData.email || '-'}</p>
        </div>

        <div>
          <h4 className="font-medium">Phone:</h4>
          <p>{formData.phone || '-'}</p>
        </div>

        <div>
          <h4 className="font-medium">Department:</h4>
          <p>{formData.department || '-'}</p>
        </div>

        <div>
          <h4 className="font-medium">Position:</h4>
          <p>{formData.position || '-'}</p>
        </div>

        <div>
          <h4 className="font-medium">Work Location:</h4>
          <p>{formData.workLocation || '-'}</p>
        </div>

        <div>
          <h4 className="font-medium">Skills:</h4>
          <p>
            {formData.skills && formData.skills.length > 0
              ? formData.skills.join(', ')
              : '-'}
          </p>
        </div>

        <div>
          <h4 className="font-medium">Password:</h4>
          <p>{formData.password ? '********' : '-'}</p>
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <Button type="button" label="Previous" onClick={handlePrev} />

        <Button
          type="button"
          label={isSubmitting ? 'Submitting...' : 'Submit & Finish'}
          onClick={handleFinalSubmit}
          loading={isSubmitting}
          disabled={isSubmitting}
        />
      </div>
    </div>
  );
}
