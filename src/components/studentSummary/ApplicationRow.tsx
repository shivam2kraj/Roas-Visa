import React from "react";

interface Props {
  name: string;
  email: string;
  phone: string;
  country: string;
  intake: string;
  status: string;
  updated: string;
  remarks: string;
}

const StatusBadge = ({ text }: { text: string }) => (
  <span className="px-3 py-1 text-xs rounded-full bg-[#E9F7F5] text-[#1376d6]">
    {text}
  </span>
);

const ActionButton = ({ label }: { label: string }) => (
  <button className="px-3 py-1 rounded-full bg-[#1376d6] text-white text-xs">
    {label}
  </button>
);

const ApplicationRow: React.FC<Props> = ({
  name,
  email,
  phone,
  country,
  intake,
  status,
  updated,
  remarks,
}) => {
  return (
    <div className="grid grid-cols-8 items-center border-b py-3 px- text-sm gap-2">
      <div>{name}</div>
      <div>{email}</div>
      <div>{phone}</div>
      <div>{country}</div>
      <div>{intake}</div>
      <div className="flex flex-col gap-1">
        <StatusBadge text={status} />
        <span className="text-xs text-gray-400">{remarks}</span>
      </div>
      <div className="text-xs text-gray-500 px-3">{updated}</div>

      <div className="flex gap-2 justify-end py-3">
        <ActionButton label="Documents" />
        <ActionButton label="Applications" />
        <ActionButton label="Add Remark" />
        <ActionButton label="Payments" />
      </div>
    </div>
  );
};

export default ApplicationRow;
