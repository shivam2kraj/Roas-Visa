import React from "react";
import { useLocation } from "react-router-dom";

type StatusConfig = {
  step: number;
  label: string;
  colorClass: string;
  message?: string;
};

const STATUS_BY_ROUTE: Record<string, StatusConfig> = {
  "/students/add": {
    step: 1,
    label: "Personal Info",
    colorClass: "bg-emerald-500",
  },
  "/students/academic": {
    step: 2,
    label: "Academic Details",
    colorClass: "bg-sky-500",
  },
  "/students/preferences": {
    step: 3,
    label: "Program Preferences",
    colorClass: "bg-purple-500",
  },
  "/students/documents": {
    step: 4,
    label: "Document Uploads",
    colorClass: "bg-amber-500",
  },
    "/students/review": {
    step: 5,
    label: "Review",
    colorClass: "bg-green-500",
  },
};

const DEFAULT_STATUS = STATUS_BY_ROUTE["/students/add"];

const FloatingStatus: React.FC = () => {
  const location = useLocation();

  const normalizedPath =
    location.pathname === "/" ? "/students/academic" : location.pathname;

  const status = STATUS_BY_ROUTE[normalizedPath] ?? DEFAULT_STATUS;
  const message = status.message ?? `Moved to Step ${status.step}: ${status.label}`;

  return (
    <div className="fixed right-6 bottom-6 pointer-events-none">
      <div
        className={`${status.colorClass} text-white px-4 py-2 rounded-full shadow-lg`}
      >
        {message}
      </div>
    </div>
  );
};

export default FloatingStatus;
