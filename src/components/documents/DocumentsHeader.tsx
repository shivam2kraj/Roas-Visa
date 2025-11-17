import React from "react";

const DocumentsHeader: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow p- flex items- gap-">
      {/* Left tiny area (title/search) */}
      {/* <div className="flex flex-col items-start w-1/4">
        <div className="text-sm font-semibold">RAOSVISA</div>
        <div className="mt-3 w-full">
          <input
            placeholder="Search Student / University / Country"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </div> */}

      {/* Big image area */}
      <div className="flex-1 flex justify-end items-end">
        <div className="  overflow-hidden rounded-lg ">
          {/* Placeholder large image - replace src with real asset */}
          <img
            src="/user.png"
            alt="banner"
            className="w-xl h-full  object-fit"
          />
        </div>
      </div>

      {/* Right profile (circular) */}
      {/* <div className="w-28 h-28 rounded-md overflow-hidden">
        <img
          src="/profile-placeholder.jpg"
          alt="profile"
          className="w-full h-full object-cover rounded"
        />
      </div> */}
    </div>
  );
};

export default DocumentsHeader;
