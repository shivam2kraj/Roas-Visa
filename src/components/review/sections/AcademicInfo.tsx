import React from "react";

const AcademicInfo: React.FC = () => {
  return (
    <div className="bg-[#FBFEFF] border border-gray-100 rounded-xl p-4 dark:bg-gray-400">
      <div className="text-sm font-semibold mb-3">Academic</div>
      <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
        <div><span className="font-medium">Highest Degree:</span> B.Tech</div>
        <div><span className="font-medium">CGPA:</span> 8.4/10</div>
        <div><span className="font-medium">IELTS:</span> 7.5</div>
        <div><span className="font-medium">Backlogs:</span> 0</div>
      </div>
    </div>
  );
};

export default AcademicInfo;
