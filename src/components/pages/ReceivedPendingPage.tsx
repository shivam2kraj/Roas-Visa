import React from "react";
import PlanSummaryCard from "../receivedPending/PlanSummary/PlanSummaryCard";
import InstallmentsTable from "../receivedPending/Installments/InstallmentsTable";
import ReceiptFilters from "../receivedPending/PaymentReceipts/ReceiptFilters";
import ReceiptTable from "../receivedPending/PaymentReceipts/ReceiptTable";
import ReceiptPagination from "../receivedPending/PaymentReceipts/ReceiptPagination";
import Actions from "../receivedPending/PaymentReceipts/Actions";


const ReceivedPendingPage: React.FC = () => {
  return (
    <div className="p-6 md:p-4 bg-[#F6FBFB] min-h-screen dark:bg-gray-600">

      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-semibold dark:text-gray-300">Payment Status- Received vs Pending</div>
{/* 
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[#12b4a6] text-white rounded-full text-sm">Add Installment</button>
          <button className="px-4 py-2 bg-[#1376d6] text-white rounded-full text-sm">Auto Allocate</button>
        </div> */}
      </div>

      {/* Main layout: left only (100% width) */}
      <div className="space-y-6">

        {/* ===== PLAN SUMMARY ===== */}
        <PlanSummaryCard />

        {/* ===== INSTALLMENTS TABLE ===== */}
        <InstallmentsTable />

        {/* ===== PAYMENT RECEIPTS ===== */}
        <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-400">
          <ReceiptFilters />
          <ReceiptTable />
          <ReceiptPagination />
          <Actions />
        </div>

      </div>
    </div>
  );
};

export default ReceivedPendingPage;
