import React from "react";
import RepaymentHistory from "../../components/dashboard/Loan/RepaymentHistory";
import LoanRequest from "../../components/dashboard/Loan/LoanRequest";

const Loan = () => {
  return (
    <div className="space-y-4">
      <div className="grid lg:grid-cols-2 gap-2">
        <div className=" bg-white">
          <RepaymentHistory />
        </div>

        <div className=" bg-white">
          <LoanRequest />
        </div>
      </div>
      {/* <RequestHistory /> */}
    </div>
  );
};

export default Loan;
