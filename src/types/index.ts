export interface ProfileFormData {
  // Personal Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  emergencyName: string;
  emergencyPhone: string;

  // Employment
  department: string;
  position: string;
  employeeId: string;
  joinDate?: string;
  workLocation?: 'Office' | 'Remote' | 'Hybrid';
  manager?: string;
  skills?: string[];
  

  // Files
  resume: File | null;
  photo: File | null;
  uploadedDocument?: File;

  // Preferences
  theme: 'light' | 'dark';
  notifications: boolean;

  // Auth (optional)
  password?: string;
  confirmPassword?: string;
}
