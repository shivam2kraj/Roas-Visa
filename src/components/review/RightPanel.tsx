import React from "react";
import ReviewChecklist from "./right/ReviewChecklist";
import NotesSection from "./right/NotesSection";
import AssigneeSection from "./right/AssigneeSection";


const RightPanel: React.FC = () => {
  return (
    <div className="space-y-4">
      <ReviewChecklist />
      <NotesSection />
      <AssigneeSection />
    </div>
  );
};

export default RightPanel;
