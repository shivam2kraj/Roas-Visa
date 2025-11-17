import React from "react";

const NotesSection: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="text-sm font-semibold mb-2">Notes</div>
      <div className="text-sm text-gray-600">
        Mention missing items (e.g., Passport scan, Degree certificate) and any internal remarks...
      </div>
    </div>
  );
};

export default NotesSection;
