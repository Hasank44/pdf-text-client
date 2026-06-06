import { memo } from "react";
import { FiCheckCircle } from "react-icons/fi";

const Toast = ({ show, message, }) => {
    if (!show) return null;
    return (
        <div
            className="fixed top-5 right-5 z-[100] rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 backdrop-blur-xl">
            <div className="flex items-center gap-3">
                <FiCheckCircle className="text-emerald-400" />
                <span>{message}</span>
            </div>
        </div>
    );
};

export default memo(Toast);