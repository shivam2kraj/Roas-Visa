import React from "react";

const fileItems = [
  { name: "Resume.pdf", status: "Added" },
  { name: "Passport.pdf", status: "Pending" },
];

const Attachments: React.FC = () => {
  return (
    <div>
      <h4 className="text-md font-semibold mb-4 dark:text-white">Attachments</h4>

      <div className="border border-dashed border-gray-200 rounded-lg p-4 text-center text-gray-400 mb-4">
        Drag & Drop or Browse
      </div>

      <div className="space-y-2">
        {fileItems.map((f) => (
          <div key={f.name} className="flex items-center justify-between bg-[#F8FAFB] rounded-md px-3 py-2">
            <div className="text-sm text-gray-700">{f.name}</div>
            <div className={`text-xs px-3 py-1 rounded-full ${f.status === "Added" ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-600"}`}>
              {f.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attachments;
