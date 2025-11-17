import React from "react";

const students = [
  {
    name: "Arjun Mehta",
    avatar: "/avatar1.png",
    country: "Canada",
    intake: "Fall 2025",
    counsellor: "Priya S.",
    update: "2d ago",
    status: "In Progress",
  },
  {
    name: "Fatima Khan",
    avatar: "/avatar2.png",
    country: "UK",
    intake: "Jan 2026",
    counsellor: "Rohan P.",
    update: "1d ago",
    status: "New",
  },
  {
    name: "Li Wei",
    avatar: "/avatar3.png",
    country: "Australia",
    intake: "Feb 2026",
    counsellor: "Anita D.",
    update: "3h ago",
    status: "Offer",
  },
  {
    name: "John Park",
    avatar: "/avatar4.png",
    country: "USA",
    intake: "Fall 2025",
    counsellor: "Rahul K.",
    update: "5d ago",
    status: "Visa Filed",
  },
];

const StatusBadge = ({ label }: { label: string }) => {
  const colors: any = {
    "In Progress": "bg-blue-100 text-blue-700",
    New: "bg-gray-100 text-gray-700",
    Offer: "bg-yellow-100 text-yellow-700",
    "Visa Filed": "bg-emerald-100 text-emerald-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs ${colors[label]}`}>
      {label}
    </span>
  );
};

const ViewAllStudents = () => {
  return (
    <div className="p-6 space-y-4 dark:bg-gray-800">

      {/* ---------- HEADER ---------- */}
      <div className="bg-white rounded-xl shadow p-4 flex flex-wrap items-center justify-between gap-3 dark:bg-gray-700">
        <div className="text-sm font-semibold dark:text-white ">View All Students</div>

        <div className="flex items-center gap-2 flex-1 justify-center">
          <input
            placeholder="Search name, email..."
            className="w-full max-w-md px-4 py-2 rounded-full border border-gray-200 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-full bg-[#E9F7F5] text-[#0f2740] text-sm">
            Filters
          </button>

          <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">
            Add Student
          </button>
        </div>
      </div>

      {/* ---------- STATS + FILTERS CARD ---------- */}
      <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-700">

        {/* Stats */}
        <div className="flex flex-wrap gap-3">
          <div className="px-4 py-2 bg-[#12b4a6] text-white text-sm rounded-full">
            Total{" "}
            <span className="ml-1 bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">
              128
            </span>
          </div>

          <div className="px-4 py-2 bg-[#12b4a6] text-white text-sm rounded-full">
            In Progress{" "}
            <span className="ml-1 bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">
              46
            </span>
          </div>

          <div className="px-4 py-2 bg-[#12b4a6] text-white text-sm rounded-full">
            Offer Received{" "}
            <span className="ml-1 bg-white text-[#1376d6] px-2 py-1 rounded-full text-xs">
              12
            </span>
          </div>
        </div>

        {/* Status Pills */}
        <div className="flex flex-wrap gap-2 mt-3">
          {["All", "New", "In Progress", "Offer", "Visa Filed"].map((status) => (
            <div
              key={status}
              className="px-4 py-1 bg-[#E9F7F5] rounded-full text-sm text-[#0f2740] cursor-pointer"
            >
              {status}
            </div>
          ))}
        </div>

        {/* Dropdown filters */}
        <div className="flex flex-wrap gap-3 mt-3">
          {["Intake", "Country", "Counsellor"].map((filter) => (
            <select
              key={filter}
              className="px-4 py-2 border border-gray-200 rounded-full text-sm bg-white"
            >
              <option>{filter}</option>
            </select>
          ))}
        </div>
      </div>

      {/* ---------- TABLE ---------- */}
      <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#12b4a6] text-white text-left dark:bg-gray-800 rounded-t-lg">
              {[
                "Student",
                "Country",
                "Intake",
                "Counsellor",
                "Last Update",
                "Status",
              ].map((h) => (
                <th key={h} className="py-3 px-4">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y">
            {students.map((student) => (
              <tr key={student.name} className="dark:text-gray-400">
                <td className="py-3 px-4 flex items-center gap-3">
                  <img
                    src={student.avatar}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover bg-gray-200 "
                  />
                  {student.name}
                </td>

                <td className="py-3 px-4">{student.country}</td>
                <td className="py-3 px-4">{student.intake}</td>
                <td className="py-3 px-4">{student.counsellor}</td>
                <td className="py-3 px-4">{student.update}</td>

                <td className="py-3 px-4">
                  <StatusBadge label={student.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500 dark:text-gray-300">
          <div>Showing 1–20 of 128</div>

          <div className="flex gap-2">
            <button className="px-4 py-1 rounded-full border border-gray-200 bg-white dark:bg-gray-700 dark:border-gray-600">
              Prev
            </button>
            <button className="px-4 py-1 rounded-full border border-gray-200 bg-white dark:bg-gray-700 dark:border-gray-600">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAllStudents;
