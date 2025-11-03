import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaUpload } from 'react-icons/fa';
import Button from '../../components/Button';
import type { ProfileFormData } from '../../types';

interface Step3Props {
  formData: ProfileFormData;
  updateFormData: (newData: Partial<ProfileFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
  isSubmitting: boolean;
}

const Step3_DocumentsUpload: React.FC<Step3Props> = ({
  formData,
  updateFormData,
  onNext,
  onPrevious,
  isSubmitting,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadMessage, setUploadMessage] = useState('');

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateFormData({ uploadedDocument: file });
      setUploadMessage(`Uploaded: ${file.name}`);
    }
  };

  return (
    <motion.div
      className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      data-aos="fade-up"
    >
      <h2 className="text-2xl font-bold text-center text-primary mb-1 text-[#178ac1]">Upload Document</h2>
      <p className="text-center text-gray-500 mb-6">Please upload a valid ID or document for verification</p>

      <div className="flex flex-col items-center border border-dashed border-primary py-12 px-6 rounded-md bg-blue-50">
       <span className="text-blue-600 text-4xl mb-4" title="Upload Icon" aria-hidden="true">
  <FaUpload />
</span>


        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload document"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="bg-[#1A9AD6] text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Choose File
        </button>
        {uploadMessage && (
          <p className="mt-4 text-green-600 text-sm">{uploadMessage}</p>
        )}
      </div>

      <div className="mt-8 flex justify-between">
        <Button type="button" label="Previous" onClick={onPrevious} />
        <Button
          type="button"
          label={isSubmitting ? 'Saving...' : 'Next'}
          onClick={onNext}
          disabled={isSubmitting || !formData.uploadedDocument}
          loading={isSubmitting}
        />
      </div>
    </motion.div>
  );
};

export default Step3_DocumentsUpload;
