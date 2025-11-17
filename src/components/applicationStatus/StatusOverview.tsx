import React from "react";
import StatusCard from "./StatusCard";

const StatusOverview: React.FC = () => {
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
      <StatusCard title="Documents" avg="76%" badges={["Passport", "Transcripts", "SOP"]} progress={0.76} />
      <StatusCard title="Academics" avg="82%" badges={["GPA", "IELTS", "Backlogs"]} progress={0.82} />
      <StatusCard title="Offers" avg="12 Active" badges={["Conditional", "Unconditional"]} progress={0.12} />
      <StatusCard title="Payments" avg="Due: 5" badges={["App Fee", "Tuition"]} progress={0.4} />
    </div>
  );
};

export default StatusOverview;
