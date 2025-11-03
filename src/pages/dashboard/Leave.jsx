import React from "react";
import MyLeave from "../../components/dashboard/Leave/MyLeave";
import TeamLeave from "../../components/dashboard/Leave/TeamLeave";
import RequestHistory from "../../components/dashboard/Leave/RequestHistory";

const Leave = () => {
  return (
    <div className="space-y-4">
      <div className="grid lg:grid-cols-2 gap-2">
        <div className="p-4 bg-white">
          <MyLeave />
        </div>

        <div className="p-4 bg-white">
          <TeamLeave />
        </div>
      </div>
      <RequestHistory />
    </div>
  );
};

export default Leave;
