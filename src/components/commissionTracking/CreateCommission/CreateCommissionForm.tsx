import React from "react";

const Field = ({ label, placeholder }: { label: string; placeholder?: string }) => (
    <div className="flex flex-col">
        <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
        <input className="border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white" placeholder={placeholder} />
    </div>
);

const CreateCommissionForm: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600">
            <div className="text-sm font-semibold mb-3 dark:text-gray-300">Create / Reconcile Commission</div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Field label="University" placeholder="Select partner" />
                <Field label="Agreement" placeholder="UG Programs 2025" />

                <Field label="Student" placeholder="Select student" />
                <Field label="Commission Type" placeholder="Percentage" />

                <Field label="Rate / Amount" placeholder="12%" />
                <Field label="Eligible Tuition" placeholder="$15,000" />

                <Field label="Expected Commission" placeholder="$1,800" />
                <Field label="Invoice No." placeholder="INV-2025-0912" />

                <Field label="Invoice Date" placeholder="12 Oct 2025" />
                <Field label="Due Date" placeholder="26 Oct 2025" />
            </div>

            <div className="mt-3">
                <label className="text-xs text-gray-600 mb-1 block dark:text-gray-300">Notes</label>
                <textarea className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm dark:bg-gray-800 dark:border-gray-600 dark:text-white" rows={3} placeholder="Notes..."></textarea>
            </div>

            <div className="flex gap-3 justify-end mt-4">
                <button className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm">Save Draft</button>
                <button className="px-4 py-2 rounded-full bg-[#1376d6] text-white text-sm">Create Commission</button>
            </div>
        </div>
    );
};

export default CreateCommissionForm;
