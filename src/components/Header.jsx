import { memo } from "react";
import logo from "/logo.png";

const Header = () => {
  return (
    <section
      className="relative overflow-hidden rounded-xl border border-blue-500/20 bg-white/[0.04] backdrop-blur-3xl shadow-[0_0_80px_rgba(59,130,246,0.15)] p-3"
    >
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className="mb-2 flex items-center justify-center rounded-2xl border border-blue-500/20 bg-white/[0.03] p-2 backdrop-blur-xl"
        >
          <img src={logo} alt="PDF Text Extraction AI" className="h-14 w-auto object-contain" />
        </div>
        <h1
          className="bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-xl font-extrabold text-transparent md:text-2xl"
        >
          PDF Text Extraction AI
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400 md:text-base"
        >
          Extract text from text-based PDFs, scanned documents,
          and mixed PDFs with intelligent OCR detection,
          high-accuracy extraction pipelines, and enterprise-grade
          document processing workflows.
        </p>
        <div className="mt-2 grid w-full max-w-2xl grid-cols-3 gap-3">
          <div className="rounded-xl border border-blue-500/15 bg-white/[0.03] p-3 backdrop-blur-xl">
            <h3 className="text-md font-bold text-white">OCR</h3>
            <p className="text-xs text-slate-400">
              Scanned PDF Support
            </p>
          </div>
          <div className="rounded-xl border border-blue-500/15 bg-white/[0.03] p-3 backdrop-blur-xl">
            <h3 className="text-md font-bold text-white">AI</h3>
            <p className="text-xs text-slate-400">
              Smart Detection
            </p>
          </div>
          <div className="rounded-xl border border-blue-500/15 bg-white/[0.03] p-3 backdrop-blur-xl">
            <h3 className="text-md font-bold text-white">99%</h3>
            <p className="text-xs text-slate-400">
              High Accuracy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Header);