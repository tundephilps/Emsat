import React from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

// Sections
import ClockIn from "../../components/dashboard/dashboard/ClockIn";
import Leave from "../../components/dashboard/dashboard/Leave";
import UpcomingHolidays from "../../components/dashboard/dashboard/UpcomingHolidays";
import MyCalendar from "../../components/dashboard/dashboard/MyCalendar";
import Projects from "../../components/dashboard/dashboard/Projects";
import ProjectEfficiency from "../../components/dashboard/dashboard/ProjectEfficiency";
import ProjectStatus from "../../components/dashboard/dashboard/ProjectStatus";
import Payslip from "../../components/dashboard/dashboard/Payslip";
import Updates from "../../components/dashboard/dashboard/Updates";
import MySchedule from "../../components/dashboard/dashboard/MySchedule";

const Dashboard = () => {
  return (
    <div>
      {/* Top Row - 4 cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ClockIn />
        <Leave />
        <UpcomingHolidays />
        <MyCalendar />
      </div>
      {/* Middle Row - 4 cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-2 pt-4">
        <Projects />
        <div className="col-span-3">
          <ProjectEfficiency />
        </div>
        <ProjectStatus />
        <Payslip />
      </div>
      {/* Bottom Row - Updates takes 2 cols, MySchedule 1 col */}
      <Updates className="md:col-span-2 lg:col-span-2" />
      <MySchedule className="md:col-span-1 lg:col-span-2" />
    </div>
  );
};

export default Dashboard;
