import React, { useState, useEffect } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Input from '../../components/Input';
import Button from '../../components/Button';
import type { ProfileFormData } from '../../types/index';

interface EmploymentDetailsProps {
  data: ProfileFormData;
  onNext: () => void;
  onPrev: () => void;
  updateData: (newData: Partial<ProfileFormData>) => void;
  loading: boolean;
}

const Step2_EmploymentDetails: React.FC<EmploymentDetailsProps> = ({
  data,
  onNext,
  onPrev,
  updateData,
  loading,
}) => {
  const [form, setForm] = useState<ProfileFormData>({
    ...data,
    skills: data.skills ?? [],
  });

  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ---- SKILLS (top section) ----
  const addSkill = () => {
    const s = skillInput.trim();
    if (!s) return;

    // de-dupe (case-insensitive)
    const exists = (form.skills ?? []).some((k) => k.toLowerCase() === s.toLowerCase());
    if (exists) {
      setSkillInput('');
      return;
    }

    setForm((prev) => ({ ...prev, skills: [...(prev.skills ?? []), s] }));
    setSkillInput('');
  };

  const handleSkillKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const removeSkill = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      skills: (prev.skills ?? []).filter((_, i) => i !== idx),
    }));
  };

  const handleNext = () => {
    // normalize skills: trim + de-dupe (case-insensitive) + drop empties
    const normalizedSkills = Array.from(
      new Map(
        (form.skills ?? [])
          .map((s) => s.trim())
          .filter(Boolean)
          .map((s) => [s.toLowerCase(), s]) // keep original casing of first occurrence
      ).values()
    );

    updateData({ ...form, skills: normalizedSkills });
    onNext();
  };

  return (
    <motion.div
      className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2 className="text-2xl font-semibold mb-1 text-center text-[#178ac1]">
        Employment Details
      </h2>
      <p className="text-center text-gray-500 mb-6">
        Your role and department information
      </p>

      {/* -------- SKILLS SECTION AT THE TOP -------- */}
      <div className="mb-6">
        <label className="block text-sm font-medium">Skills &amp; Expertise</label>
        <div className="mt-1 flex gap-2">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKey}
            placeholder="Type a skill and press Enter"
            className="flex-1 border border-gray-300 px-3 py-2 rounded-md"
          />
          <Button type="button" label="Add" onClick={addSkill} />
        </div>

        {/* Chips */}
        {form.skills && form.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {form.skills.map((s, idx) => (
              <span
                key={`${s}-${idx}`}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-300 text-sm"
              >
                {s}
                <button
                  type="button"
                  onClick={() => removeSkill(idx)}
                  className="text-gray-500 hover:text-red-600"
                  aria-label={`Remove ${s}`}
                  title="Remove"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <p className="text-xs text-gray-400 mt-2">
          Tip: Press Enter to add. Duplicates are ignored (case-insensitive).
        </p>
      </div>

      {/* -------- EMPLOYMENT FIELDS -------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Employee ID"
          name="employeeId"
          placeholder="ATS-XXXX"
          value={form.employeeId || ''}
          onChange={handleChange}
          required
        />

        <div>
          <label htmlFor="department" className="text-sm font-medium">
            Department
          </label>
          <select
            id="department"
            name="department"
            value={form.department || ''}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 px-3 py-2 rounded-md"
            required
          >
            <option value="">Select department</option>
            <option value="Technology">Technology</option>
            <option value="Branding">Branding</option>
            <option value="Content">Content</option>
            <option value="Success">Success</option>
            <option value="Operations">Operations</option>
          </select>
        </div>

        <Input
          label="Position"
          name="position"
          placeholder="Job title"
          value={form.position || ''}
          onChange={handleChange}
          required
        />

        <Input
          label="Join Date"
          name="joinDate"
          type="date"
          value={form.joinDate || ''}
          onChange={handleChange}
          required
        />

        <div>
          <label htmlFor="workLocation" className="text-sm font-medium">
            Work Location
          </label>
          <select
            id="workLocation"
            name="workLocation"
            value={form.workLocation || ''}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 px-3 py-2 rounded-md"
            required
          >
            <option value="">Select</option>
            <option value="Office">Office</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        <Input
          label="Reporting Manager"
          name="manager"
          placeholder="Manager's name"
          value={form.manager || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mt-6 flex justify-between">
        <Button type="button" label="Previous" onClick={onPrev} />
        <Button
          type="button"
          label={loading ? 'Saving...' : 'Next'}
          onClick={handleNext}
          loading={loading}
        />
      </div>
    </motion.div>
  );
};

export default Step2_EmploymentDetails;
