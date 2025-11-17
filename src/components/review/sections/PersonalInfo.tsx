import React from "react";

const PersonalInfo: React.FC = () => {
  return (
    <div className="bg-[#FBFEFF] border border-gray-100 rounded-xl p-4 dark:bg-gray-400">
      <div className="text-sm font-semibold mb-3">Personal Info</div>
      <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
        <div><span className="font-medium">Full Name:</span> Riya Sharma</div>
        <div><span className="font-medium">Email:</span> riya@example.com</div>
        <div><span className="font-medium">Phone:</span> +91 98xxxxxxx</div>
        <div><span className="font-medium">Country:</span> India</div>
      </div>
    </div>
  );
};

export default PersonalInfo;
