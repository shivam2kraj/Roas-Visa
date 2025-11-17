import React from "react";

const PaymentsSection: React.FC = () => {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 border border-gray-200 rounded-lg dark:border-gray-700">
          <div className="text-xs text-gray-500 dark:text-gray-300">Total Commission (MTD)</div>
          <div className="text-lg font-semibold mt-2 dark:text-gray-300">₹8,40,000</div>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg dark:border-gray-700">
          <div className="text-xs text-gray-500 dark:text-gray-300">Pending Payments</div>
          <div className="text-lg font-semibold mt-2 dark:text-gray-300">₹2,15,000</div>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg dark:border-gray-700">
          <div className="text-xs text-gray-500 dark:text-gray-300">Top University</div>
          <div className="text-lg font-semibold mt-2 dark:text-gray-300">UofT — ₹3,20,000</div>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg dark:border-gray-700">
          <div className="text-xs text-gray-500 dark:text-gray-300">Upcoming (30 days)</div>
          <div className="text-lg font-semibold mt-2 dark:text-gray-300">₹1,10,000</div>
        </div>
      </div>

      <div>
        <table className="w-full text-sm">
          <thead className="bg-[#12b4a6] text-white text-left rounded-t-lg dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3">University</th>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Due Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Receipt</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y dark:bg-gray-600 dark:divide-gray-700 dark:text-gray-300">
            <tr>
              <td className="px-4 py-3">University of Toronto</td>
              <td className="px-4 py-3">Riya Sharma</td>
              <td className="px-4 py-3">₹80,000</td>
              <td className="px-4 py-3">12 Oct 2025</td>
              <td className="px-4 py-3 text-sm"><span className="px-3 py-1 rounded-full bg-yellow-200 text-yellow-800">Pending</span></td>
              <td className="px-4 py-3"><button className="px-3 py-1 bg-teal-500 text-white rounded-full">Upload</button></td>
            </tr>
            <tr>
              <td className="px-4 py-3">ASU</td>
              <td className="px-4 py-3">Arjun Mehta</td>
              <td className="px-4 py-3">₹50,000</td>
              <td className="px-4 py-3">28 Oct 2025</td>
              <td className="px-4 py-3 text-sm"><span className="px-3 py-1 rounded-full bg-green-100 text-green-800">Paid</span></td>
              <td className="px-4 py-3"><button className="px-3 py-1 bg-white border rounded-full dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300">View</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentsSection;
