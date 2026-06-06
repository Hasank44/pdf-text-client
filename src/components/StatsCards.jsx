import { memo, useMemo } from "react";
import { useCountUp } from "../hooks/useCountUp";

const StatCard = memo(({ label, value, isNumber }) => {
    const animatedValue = useCountUp(isNumber ? value || 0 : 0);
    const displayValue = isNumber ? animatedValue : value ?? "-";

    return (
        <div
            className=" relative overflow-hidden rounded-xl border border-blue-500/20 bg-white/5 p-3 backdrop-blur-xl transition-all hover:scale-[1.02] hover:border-blue-400/40"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent opacity-40" />
            <div className="relative">
                <p className="text-sm text-slate-400">{label}</p>
                <h3 className="mt-2 text-2xl font-bold text-white">{displayValue}</h3>
            </div>
        </div>
    );
});

const StatsCards = ({ result }) => {
    const stats = useMemo(() => {
        if (!result) return null;

        return [
            { label: "PDF Type", value: result.pdfType, isNumber: false, },
            { label: "Processing", value: parseFloat(result.processingTime) || 0, isNumber: true, },
            { label: "Pages", value: result.pageCount || 0, isNumber: true, },
            { label: "Words", value: result.wordCount || 0, isNumber: true, },
            { label: "Characters", value: result.characterCount || 0, isNumber: true, },
        ];
    }, [result]);
    if (!result) return null;

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((item, idx) => (
                <StatCard
                    key={idx}
                    label={item.label}
                    value={item.value}
                    isNumber={item.isNumber}
                />
            ))}
        </div>
    );
};

export default memo(StatsCards);