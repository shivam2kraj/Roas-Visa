import React from "react";
import PartnerOverviewCard from "../commissionTracking/PartnerOverviewCard";
import CreateCommissionForm from "../commissionTracking/CreateCommission/CreateCommissionForm";
import LedgerFilters from "../commissionTracking/CommissionLedger/LedgerFilters";
import LedgerTable from "../commissionTracking/CommissionLedger/LedgerTable";
import LedgerPagination from "../commissionTracking/CommissionLedger/LedgerPagination";
import LedgerFooterActions from "../commissionTracking/CommissionLedger/LedgerFooterActions";
import RightSidebar from "../commissionTracking/RightSidebar";

const CommissionTrackingPage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 min-h-screen">
      {/* <DocumentsHeader />  */}
        <div
        className="
          mt- grid gap-6
          grid-cols-1
          lg:[grid-template-columns:72%_28%]
        "
      >
        <div className="space-y-6">

          <PartnerOverviewCard />

          <CreateCommissionForm />

          <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600">
            <LedgerFilters />
            <LedgerTable />
            <LedgerPagination />
            <LedgerFooterActions />
          </div>
        </div>

        <RightSidebar />
      </div>
    </div>
  );
};

export default CommissionTrackingPage;
