import { memo } from "react";
import { FiAlertTriangle } from "react-icons/fi";

const ErrorCard = ({ error, onRetry, }) => {
    if (!error) return null;

    return (
        <div
            className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 backdrop-blur-xl"
        >
            <div className="flex gap-3">
                <div className="text-red-400 text-xl">
                    <FiAlertTriangle />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-red-300">Extraction Failed</h3>
                    <p className="mt-2 text-sm text-red-200">{error.message}</p>
                    <button
                        onClick={onRetry}
                        className="mt-2 rounded-xl bg-red-500 px-3 py-2 text-sm font-medium"
                    >
                        Retry
                    </button>
                </div>
            </div>
        </div>
    );
};

export default memo(ErrorCard);