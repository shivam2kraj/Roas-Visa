export interface SidebarItem {
  label: string;
  path?: string;               // Optional: parents don't need a path
  children?: SidebarItem[];    // Nested items
}

export const SidebarMenu: SidebarItem[] = [
  { label: "Dashboard", path: "/dashboard" },

  // Students Parent
  {
    label: "Students",
    children: [
      { label: "Add New Student", path: "/students/add" },
      // {label: "Create Student", path: "/students/add-student"},
      { label: "View All Students", path: "/students/list-student" },
      { label: "Application Status", path: "/students/application-status" },
      {label: "Student Dasboard", path: "students/dashboard-student"}
    ],
  },

  // Universities
  {
    label: "Universities",
    children: [
      {label: "Add University", path: "/universities/add-university"},
      { label: "Partner Universities", path: "/universities/partner" },
      { label: "Commission Details", path: "/universities/commission-details" },
      { label: "Application Fees", path: "/universities/application-fee" },
    ],
  },

  // Documents
  {
    label: "Documents",
    children: [
      { label: "Uploaded Files", path: "/documents/upload-files" },
      { label: "Pending Documents", path: "/documents/pending-files" },
    ],
  },

  // Payments
  {
    label: "Payments",
    children: [
      { label: "Commission Tracking", path: "/payment/commission" },
      { label: "Installment Schedule", path: "/payment/installment-schedule" },
      { label: "Received / Pending", path: "/payment/pending-received" },
    ],
  },

  // Reports
  {
    label: "Reports",
    children: [
      { label: "Country-wise Data", path: "/report/countrywise" },
      { label: "Acceptance Rate", path: "/report/acceptance" },
      { label: "Counsellor Performance", path: "/report/counsellor-performance" },
    ],
  },

  { label: "Settings" },
];
