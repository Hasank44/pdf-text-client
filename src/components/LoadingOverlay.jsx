import { memo, useEffect, useState, } from "react";
const messages = [
    "Uploading PDF...",
    "Analyzing document...",
    "Detecting PDF type...",
    "Running OCR...",
    "Extracting content...",
    "Building response...",
];

const LoadingOverlay = ({ open, }) => {
    const [index, setIndex] = useState(0);
    useEffect(() => {
        if (!open) return;
        const timer =
            setInterval(() => {
                setIndex((prev) => (prev + 1) % messages.length );
            }, 2000);
        return () =>
            clearInterval(timer);
    }, [open]);
    if (!open) return null;
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xl"
        >
            <div
                className="rounded-xl border border-blue-500/20 bg-white/5 p-10 backdrop-blur-2xl"
            >
                <div className=" mx-auto h-14  w-14 animate-spin rounded-full border-3 border-blue-500/20 border-t-blue-500"/>
                <p className="mt-6 text-center text-lg font-medium">{messages[index]}</p>
            </div>
        </div>
    );
};

export default memo( LoadingOverlay );