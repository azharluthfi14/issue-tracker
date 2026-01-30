"use client";

import dayjs from "dayjs";

interface ProjectCardProps {
  handleClick: () => void;
  status?: string;
  title?: string;
  startDate?: string;
  endDate?: string;
}

export const ProjectCard = ({
  handleClick,
  status,
  title,
  startDate,
  endDate,
}: ProjectCardProps) => {
  return (
    <div
      onClick={handleClick}
      className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            status === "Finished"
              ? "bg-green-100 text-green-700"
              : status === "In Progress"
                ? "bg-blue-100 text-blue-700"
                : "bg-slate-100 text-slate-600"
          }`}
        >
          {status}
        </span>
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1">{title}</h3>
      <div className="flex justify-between text-xs text-slate-400 pt-4 border-t border-slate-50">
        <span>Starts: {dayjs(startDate).format("DD-MMM-YYYY")}</span>
        <span>Ends: {dayjs(endDate).format("DD-MMM-YYYY")}</span>
      </div>
    </div>
  );
};
