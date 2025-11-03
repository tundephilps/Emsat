import React from "react";
import AttendanceStats from "../../components/dashboard/Attendance/Stats";
import AttendanceOverview from "../../components/dashboard/Attendance/OverView";
import AttendanceTable from "../../components/dashboard/Attendance/Table";

const Attendance = () => {
  return (
    <div className="space-y-4">
      <AttendanceStats />
      <AttendanceOverview />
      <AttendanceTable />
    </div>
  );
};

export default Attendance;
