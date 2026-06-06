import { memo } from "react";
const steps = [ "Upload", "Analyze", "Detect", "OCR", "Extract", "Complete", ];
const OcrTimeline = ({ loading, }) => {
    if (!loading) return null;
    return (
        <div
            className="rounded-xl border border-blue-500/20 bg-white/5 p-3 backdrop-blur-xl"
        >
            <div className="flex flex-wrap gap-3">
                {steps.map((step, index) => (
                        <div key={step} className="flex items-center gap-3">
                            <div
                                className="h-10 w-10 animate-pulse rounded-full bg-blue-500/20 flex items-center justify-center"
                            >
                                {index + 1}
                            </div>
                            <span>{step}</span>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default memo(OcrTimeline);