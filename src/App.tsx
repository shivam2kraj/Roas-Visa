import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/shared/Layout";
import StudentAcademicPage from "./components/pages/StudentAcademicPage";
import AddStudentPage from "./components/pages/AddStudentPage";
import StudentPreferencePage from "./components/pages/StudentPreferencePage";
import DocumentsPage from "./components/pages/DocumentsPage";
import PartnerUniversitiesPage from "./components/pages/PartnerUniversitiesPage";
import ViewAllStudents from "./components/pages/ViewAllStudents";
import ApplicationStatusPage from "./components/pages/ApplicationStatusPage";
import ApplicationFeePage from "./components/pages/ApplicationFeePage";
import ReviewPage from "./components/pages/ReviewPage";
import CommissionDetailsPage from "./components/pages/CommissionDetailsPage";
import UploadFilesPage from "./components/pages/UploadFilesPage";
import PendingFilesPage from "./components/pages/PendingFilesPage";
import CommissionTrackingPage from "./components/pages/CommissionTrackingPage";
import InstallmentSchedulePage from "./components/pages/InstallmentSchedulePage";
import ReceivedPendingPage from "./components/pages/ReceivedPendingPage";
import CountryWiseReportPages from "./components/pages/CountryWiseReportPages";
import ReportsOverviewPage from "./components/pages/ReportsOverviewPage";
import ReportsCounsellorPerformancePage from "./components/pages/ReportsCounsellorPerformancePage";
import StudentSummaryPage from "./components/pages/StudentSummaryPage";
import UniversitiesPage from "./components/pages/UniversitiesPage";
import CreateStudentPages from "./components/pages/CreateStudentPages";
import StudentsDashboardPage from "./components/pages/StudentsDashboardPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wrapper */}
        <Route path="/" element={<Layout />}>

          {/* Additional routes can go here */}
          <Route path="students/academic" element={<StudentAcademicPage />} />
          <Route path="students/add" element={<AddStudentPage />} />
          <Route path="students/preferences" element={<StudentPreferencePage />} />
          <Route path="students/documents" element={<DocumentsPage />} />
          <Route path="universities/partner" element={<PartnerUniversitiesPage />} />
          <Route path="students/list-student" element={<ViewAllStudents />} />
          <Route path="students/application-status" element={<ApplicationStatusPage />} />
          <Route path="universities/application-fee" element={<ApplicationFeePage />} />
          <Route path="students/review" element={<ReviewPage />} />
          <Route path="universities/commission-details" element={<CommissionDetailsPage />} />
          <Route path="documents/upload-files" element={<UploadFilesPage />} />
          <Route path="documents/pending-files" element={<PendingFilesPage />} />
          <Route path="payment/commission" element={<CommissionTrackingPage />} />
          <Route path="payment/installment-schedule" element={<InstallmentSchedulePage />} />
          <Route path="payment/pending-received" element={<ReceivedPendingPage />} />
          <Route path="report/countrywise" element={<CountryWiseReportPages />} />
          <Route path="report/acceptance" element={<ReportsOverviewPage />} />
          <Route path="report/counsellor-performance" element={<ReportsCounsellorPerformancePage />} />
          <Route path="dashboard" element={<StudentSummaryPage />} />
          <Route path="universities/add-university" element={<UniversitiesPage />} />
          <Route path="students/add-student" element={<CreateStudentPages />} />
          <Route path="students/dashboard-student" element={<StudentsDashboardPage />} />


        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
