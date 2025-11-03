import React from "react";
import ProfileID from "../../components/dashboard/profile/ProfileID";
import PersonalInfo from "../../components/dashboard/profile/PersonalInfo";
import JobDetails from "../../components/dashboard/profile/JobDetails";
import DocumentsUpload from "../../components/dashboard/profile/Documents";

const Profile = () => {
  return (
    <div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          <ProfileID />
          <JobDetails />
        </div>
        <div className="space-y-4">
          <PersonalInfo />
          <DocumentsUpload />
        </div>
      </div>
    </div>
  );
};

export default Profile;
