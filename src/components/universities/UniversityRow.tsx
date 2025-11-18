import React from "react";

interface Props {
  logo: string;
  name: string;
  tag: string;
  country: string;
  programs: string;
  tuition: string;
  commission: string;
}

const Tag = ({ text }: { text: string }) => (
  <span className="px-2 py-1 bg-[#E9F7F5] text-[#1376d6] rounded-full text-xs">
    {text}
  </span>
);

const UniversityRow: React.FC<Props> = ({
  logo,
  name,
  tag,
  country,
  programs,
  tuition,
  commission,
}) => {
  return (
    <tr className="border-b last:border-0">
      <td className="py-3 px-3 flex items-center gap-3">
        <img src={logo} className="w-8 h-8 rounded-md object-cover" />
        <div className="flex flex-col">
          <div className="font-semibold">{name}</div>
          <Tag text={tag} />
        </div>
      </td>

      <td className="py-3 px-3">{country}</td>

      <td className="py-3 px-3">{programs}</td>

      <td className="py-3 px-3">{tuition}</td>

      <td className="py-3 px-3">{commission}</td>

      <td className="py-3 px-3">
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-white border rounded-full text-xs">
            View
          </button>
          <button className="px-3 py-1 bg-[#1376d6] text-white rounded-full text-xs">
            Add to App
          </button>
        </div>
      </td>
    </tr>
  );
};

export default UniversityRow;
