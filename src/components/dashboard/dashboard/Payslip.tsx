import React from "react";
import { FaMoneyBillWave } from "react-icons/fa";

interface SectionProps {
  className?: string;
}

const Payslip: React.FC<SectionProps> = ({ className }) => {
  const payslip = {
    gross: "$5000",
    net: "$4200",
    bonus: "$300",
    deductions: "$600",
    tax: "$200",
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`}>
      <div className="flex items-center space-x-2 mb-2">
        <FaMoneyBillWave className="text-[#1A9AD6]" />
        <h3 className="font-semibold">Payslip</h3>
      </div>
      <ul className="text-sm text-gray-700 space-y-1">
        <li>Gross Pay: {payslip.gross}</li>
        <li>Net Pay: {payslip.net}</li>
        <li>Bonus: {payslip.bonus}</li>
        <li>Deductions: {payslip.deductions}</li>
        <li>Tax: {payslip.tax}</li>
      </ul>
      <button className="text-[#1A9AD6] mt-3 text-sm font-medium hover:underline">
        View Salary
      </button>
    </div>
  );
};

export default Payslip;
