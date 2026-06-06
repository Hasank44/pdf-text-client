import { memo } from "react";

const modes = [
  {
    value: "plain",
    label: "Plain Mode",
  },
  {
    value: "block",
    label: "Block Mode",
  },
  {
    value: "json",
    label: "JSON Mode",
  },
];

const ModeSelector = ({ selectedMode, onChange, }) => {
  return (
    <div className="glass-card rounded-xl p-2">
      <div className="grid grid-cols-3 gap-2">
        {modes.map((mode) => (
          <button
            key={mode.value}
            type="button"
            onClick={() => onChange(mode.value) }
            className={`rounded-xl px-3 py-2 text-sm font-medium transition-all duration-300
              ${ selectedMode === mode.value ?
                ` bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30`
              :
                `bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white`
              }`}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default memo(ModeSelector);