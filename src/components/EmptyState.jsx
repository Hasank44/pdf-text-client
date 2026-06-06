import { memo } from "react";
import { FiFileText } from "react-icons/fi";

const EmptyState = () => {
    return (
        <div
            className="rounded-xl border border-blue-500/20 bg-white/5 p-5 text-center backdrop-blur-xl">
            <FiFileText className="mx-auto text-6xl text-blue-400" />
            <h3 className="mt-3 text-xl font-semibold"> No Extraction Yet </h3>
            <p className="mt-3 text-slate-400"> Upload a PDF and start extraction.</p>
        </div>
    );
};

export default memo(EmptyState);