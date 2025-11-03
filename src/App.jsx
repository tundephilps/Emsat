import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Auth Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";
import ProfileSetup from "./pages/profilesetup/ProfileSetup";

// Dashboard Page
import Dashboard from "./pages/dashboard/Dashboard";

import Attendance from "./pages/dashboard/Attendance";
import Leave from "./pages/dashboard/Leave";
import Loan from "./pages/dashboard/Loan";
import Payroll from "./pages/dashboard/Payroll";

import Training from "./pages/dashboard/Training";
import Profile from "./pages/dashboard/Profile";
import DashboardLayout from "./components/layout/DashboardLayout";

const App = () => {
  return (
    // <BrowserRouter>
    //   <Toaster
    //     position="top-right"
    //     toastOptions={{
    //       duration: 5000,
    //     }}
    //   />
    //   <Routes>
    //     {/* Auth Routes */}
    //     <Route path="/" element={<Navigate to="/login" replace />} />
    //     <Route path="/login" element={<Login />} />
    //     <Route path="/signup" element={<Signup />} />
    //     <Route path="/forgot-password" element={<ForgotPassword />} />
    //     <Route path="/reset-password" element={<ResetPassword />} />
    //     <Route path="/verify-email" element={<VerifyEmail />} />
    //     <Route path="/profile-setup" element={<ProfileSetup />} />

    //     {/* Dashboard */}

    //     <Route element={<DashboardLayout />}>
    //       <Route path="/dashboard" element={<Dashboard />} />
    //       <Route path="/Attendance" element={<Attendance />} />
    //       <Route path="/Leave" element={<Leave />} />
    //       <Route path="/Loan" element={<Loan />} />
    //       <Route path="/Payroll" element={<Payroll />} />
    //       <Route path="/Profile" element={<Profile />} />
    //       <Route path="/Training" element={<Training />} />
    //     </Route>
    //   </Routes>
    // </BrowserRouter>
    <div>Hello World</div>
  );
};

export default App;
