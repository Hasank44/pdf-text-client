import { memo } from "react";
import { formatBytes } from "../utils/fileHelpers";

const ProgressBar = ({ progress, }) => {
  const percentage = progress?.percentage || 0;
  const uploaded = progress?.uploaded || 0;
  const total = progress?.total || 0;
  const speed = progress?.speed || 0;
  const eta = speed > 0 ? Math.ceil((total - uploaded) / speed) : 0;

  return (
    <div className="glass-card rounded-xl p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-slate-300"> Uploading... </span>
        <span className="font-semibold text-blue-400"> {percentage}% </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className=" h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 transition-all duration-300"
          style={{ width: `${percentage}%`, }}
        />
      </div>
      <div className="mt-3 grid gap-3 text-sm text-slate-400 md:grid-cols-4">
        <div>
          <p>Uploaded</p>
          <p className="mt-1 text-white"> {formatBytes(uploaded)} </p>
        </div>
        <div>
          <p>Total</p>
          <p className="mt-1 text-white"> {formatBytes(total)} </p>
        </div>
        <div>
          <p>Speed</p>
          <p className="mt-1 text-white"> {formatBytes(speed)}/s </p>
        </div>
        <div>
          <p>ETA</p>
          <p className="mt-1 text-white"> {eta}s </p>
        </div>
      </div>
    </div>
  );
};

export default memo(ProgressBar);