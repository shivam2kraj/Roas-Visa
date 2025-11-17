import React from "react";

const data = [
  { city: "Toronto", program: "MS in Data Science", tag: "CS" },
  { city: "Manchester", program: "MSc Finance", tag: "Finance" },
  { city: "Melbourne", program: "Master of Design", tag: "Design" },
];

const MatchedPrograms: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="text-sm font-semibold mb-3">Matched Programs</div>

      <div className="space-y-2">
        {data.map((item) => (
          <div
            key={item.program}
            className="flex items-center justify-between bg-[#F8FAFB] rounded-lg px-3 py-2"
          >
            <div className="text-sm">
              {item.city} • {item.program}
            </div>
            <span className="px-3 py-1 text-xs bg-[#E9F7F5] rounded-full">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchedPrograms;
