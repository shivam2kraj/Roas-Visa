import React from "react";
import PartnerTabs from "../partnerUniversities/PartnerTabs";
import UploadedFilesHeader from "../uploadedFiles/UploadedFilesHeader";
import FileFilters from "../uploadedFiles/FileFilters";
import FileTable from "../uploadedFiles/FileTable";
import Pagination from "../uploadedFiles/Pagination";
import UploadedActions from "../uploadedFiles/UploadedActions";
import RightSidebar from "../uploadedFiles/RightSidebar";
const UploadFilesPage: React.FC = () => {
  return (
    <div className=" min-h-screen">
      {/* <DocumentsHeader />  */}
       <div className="p-4 mt-">
      {/* Step Tabs */}
      <PartnerTabs  />

      {/* Layout */}
      <div
        className="
          mt-6 grid gap-6
          grid-cols-1
          lg:[grid-template-columns:72%_28%]
        "
      >
        {/* LEFT MAIN */}
        <div className="space-y-4">
          <UploadedFilesHeader />
          <FileFilters />
          <FileTable />
          <Pagination />
          <UploadedActions />
        </div>

        {/* RIGHT SIDEBAR */}
        <RightSidebar />
      </div>
    </div>
    </div>
  );
};

export default UploadFilesPage;
