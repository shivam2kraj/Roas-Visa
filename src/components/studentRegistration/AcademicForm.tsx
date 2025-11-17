import React, { useState } from "react";

interface AcademicData {
  cgpa: string;
  percentage: string;
  backlogs: string;
  attempts: string;
  gre: string;
  toefl: string;
  ielts: string;
  pte: string;
  duolingo: string;
  notes: string;
}

const initial: AcademicData = {
  cgpa: "8.2",
  percentage: "76%",
  backlogs: "0",
  attempts: "1",
  gre: "315",
  toefl: "102",
  ielts: "7.0",
  pte: "62",
  duolingo: "120",
  notes: "Special achievements, research, publications...",
};

const Field: React.FC<{ label: string; value: string; onChange: (v:string)=>void; placeholder?: string }> = ({ label, value, onChange, placeholder }) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="border border-gray-200 rounded-full px-4 py-2 text-sm"
    />
  </div>
);

const AcademicForm: React.FC = () => {
  const [data, setData] = useState<AcademicData>(initial);

  return (
    <div className="mt-4 space-y-4">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4 dark:text-gray-300">
          <Field label="CGPA" value={data.cgpa} onChange={(v)=>setData({...data,cgpa:v})}/>
          <Field label="Backlogs" value={data.backlogs} onChange={(v)=>setData({...data,backlogs:v})}/>
          <Field label="GRE" value={data.gre} onChange={(v)=>setData({...data,gre:v})}/>
          <Field label="IELTS" value={data.ielts} onChange={(v)=>setData({...data,ielts:v})}/>
          <Field label="Duolingo" value={data.duolingo} onChange={(v)=>setData({...data,duolingo:v})}/>
        </div>

        <div className="space-y-4 dark:text-gray-300">
          <Field label="Percentage" value={data.percentage} onChange={(v)=>setData({...data,percentage:v})}/>
          <Field label="Attempts" value={data.attempts} onChange={(v)=>setData({...data,attempts:v})}/>
          <Field label="TOEFL" value={data.toefl} onChange={(v)=>setData({...data,toefl:v})}/>
          <Field label="PTE" value={data.pte} onChange={(v)=>setData({...data,pte:v})}/>
        </div>
      </div>

      <div>
        <label className="text-xs text-gray-600 mb-1 block dark:text-gray-300">Academic Notes</label>
        <textarea
          value={data.notes}
          onChange={(e)=>setData({...data,notes:e.target.value})}
          className="w-full border border-gray-200 rounded-lg p-3 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
          rows={4}
        />
      </div>

      <div className="flex items-center justify-between">
        <div>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg">Back</button>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-emerald-400 text-white rounded-full">Save Draft</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-full">Next Step</button>
        </div>
      </div>
    </div>
  );
};

export default AcademicForm;
