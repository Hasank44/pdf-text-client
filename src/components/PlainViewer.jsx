import { memo, useMemo } from "react";
import { FiCopy, FiDownload, } from "react-icons/fi";
import { downloadTextFile } from "../utils/downloadHelpers";

const PlainViewer = ({ result, }) => {
  const text = result?.data?.text || "";
  const stats = useMemo(() => {
      const words = text.trim().split(/\s+/).filter(Boolean).length;

      return {
        words,
        characters:
          text.length,
      };
    }, [text]);

  const copyText = async () => { await navigator.clipboard.writeText(text);};

  return (
    <div className="glass-card rounded-xl p-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold"> Plain Text Output </h2>
        <div className="flex gap-3">
          <button onClick={ copyText }
            className="flex items-center gap-2 rounded-xl border border-blue-500/20 bg-white/5 px-3 py-2 text-sm"
          >
            <FiCopy />
            Copy
          </button>
          <button
            onClick={() => downloadTextFile(text) }
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-sm"
          >
            <FiDownload />
            Download
          </button>
        </div>
      </div>

      <div className="mb-3 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-blue-500/20 bg-white/5 p-3">
          <p className="text-slate-400"> Word Count</p>
          <h3 className="mt-2 text-2xl font-bold"> {stats.words} </h3>
        </div>
        <div className="rounded-2xl border border-blue-500/20 bg-white/5 p-4">
          <p className="text-slate-400"> Character Count </p>
          <h3 className="mt-2 text-2xl font-bold">
            { stats.characters }
          </h3>
        </div>
      </div>
      <div
        className="max-h-[700px] overflow-auto rounded-xl border border-blue-500/20 bg-black/40 p-3 font-mono text-sm leading-7 text-slate-300 whitespace-pre-wrap"
      >
        {text}
      </div>
    </div>
  );
};

export default memo( PlainViewer );