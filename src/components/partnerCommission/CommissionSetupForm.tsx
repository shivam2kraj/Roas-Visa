import React from "react";

const Field = ({ label, placeholder }: { label: string; placeholder?: string }) => (
    <div className="flex flex-col">
        <label className="text-xs text-gray-600 mb-1 dark:text-gray-300">{label}</label>
        <input className="border border-gray-200 rounded-full px-4 py-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300" placeholder={placeholder} />
    </div>
);

const CommissionSetupForm: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow p-4 dark:bg-gray-600 dark:border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Payout Currency" placeholder="USD" />
                <Field label="Payment Term" placeholder="Net 30 days" />
                <Field label="Invoice To" placeholder="RaosVisa Ltd." />
                <Field label="Tax / VAT" placeholder="Included" />
            </div>
        </div>
    );
};

export default CommissionSetupForm;
