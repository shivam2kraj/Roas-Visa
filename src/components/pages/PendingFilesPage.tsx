import React from "react";
import PartnerTabs from "../partnerUniversities/PartnerTabs";
import PendingFilesHeader from "../pendingDocuments/PendingFilesHeader";
import FileFilters from "../pendingDocuments/FileFilters";
import FileTable from "../pendingDocuments/FileTable";
import Pagination from "../pendingDocuments/Pagination";
import PendingActions from "../pendingDocuments/PendingActions";
import RightSidebar from "../pendingDocuments/RightSidebar";

const PendingFilesPage: React.FC = () => {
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
          <PendingFilesHeader />
          <FileFilters />
          <FileTable />
          <Pagination />
          <PendingActions />
        </div>

        {/* RIGHT SIDEBAR */}
        <RightSidebar />
      </div>
    </div>
    </div>
  );
};

export default PendingFilesPage;
