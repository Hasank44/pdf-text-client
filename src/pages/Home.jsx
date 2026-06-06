import { useState, lazy, Suspense } from "react";

import Header from "../components/Header";
import UploadZone from "../components/UploadZone";
import ModeSelector from "../components/ModeSelector";
import ProgressBar from "../components/ProgressBar";
import StatsCards from "../components/StatsCards";
import ErrorCard from "../components/ErrorCard";
import LoadingOverlay from "../components/LoadingOverlay";

import Toast from "../components/Toast";
import EmptyState from "../components/EmptyState";
import OcrTimeline from "../components/OcrTimeline";

import { usePdfExtraction } from "../hooks/usePdfExtraction";

const PlainViewer = lazy(() => import("../components/PlainViewer"));
const BlockViewer = lazy(() => import("../components/BlockViewer"));
const JsonViewer = lazy(() => import("../components/JsonViewer"));

const Home = () => {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("plain");
  const [toast, setToast] = useState(false);

  const { result, loading, error, progress, extractPdf, reset, cancel, } = usePdfExtraction();

  const handleExtract = async () => {
    if (!file || loading) return;
    try {
      await extractPdf(file, mode);
      setToast(true);
      setTimeout(() => setToast(false), 2500);
    } catch (err) {
      // handled in hook
    }
  };

  const handleRetry = async () => {
    if (!file || loading) return;
    try {
      await extractPdf(file, mode);
    } catch (err) {
      // handled in hook
    }
  };

  const renderViewer = () => {
    if (!result) return null;
    switch (result.mode) {
      case "plain":
        return <PlainViewer result={result} />;
      case "block":
        return <BlockViewer result={result} />;
      case "json":
        return <JsonViewer result={result} />;
      default:
        return null;
    }
  };

  const showEmptyState = !loading && !error && !result;

  return (
    <>
      <Toast show={toast} message="Extraction completed successfully" />
      <LoadingOverlay open={loading} />

      <main className="min-h-screen bg-[#050816] text-white">
        <div className="mx-auto max-w-7xl px-3 py-3 space-y-3">
          <Header />
          <UploadZone file={file} onFileSelect={setFile} onFileRemove={() => { setFile(null); reset(); }} />
          <ModeSelector selectedMode={mode} onChange={setMode} />
          <OcrTimeline loading={loading} />
          {loading && progress?.percentage > 0 && ( <ProgressBar progress={progress} /> )}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleExtract}
              disabled={!file || loading}
              className=" rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-3 py-2 font-semibold shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
              {loading ? "Processing..." : "Extract Text"}
            </button>
            <button
              onClick={reset}
              disabled={loading}
              className=" rounded-xl border border-blue-500/20 bg-white/5 px-3 py-2 transition hover:bg-white/10 " >
              Reset
            </button>
            <button
              onClick={cancel}
              disabled={!loading}
              className="rounded-2xl border border-red-500/20 bg-red-500/10 px-3 py-2 disabled:opacity-50">
              Cancel
            </button>
          </div>

          <ErrorCard error={error} onRetry={handleRetry} />
          <StatsCards result={result} />
          {showEmptyState && <EmptyState />}
          {result && (
            <Suspense
              fallback={
                <div className="glass-card rounded-3xl p-3">
                  Loading Viewer...
                </div>
              }
            >
              {renderViewer()}
            </Suspense>
          )}
        </div>
      </main>
    </>
  );
};

export default Home;