import { useCallback, useRef, useState } from "react";
import { extractPdf } from "../services/pdfApi";

export const usePdfExtraction = () => {
  const abortRef = useRef(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState({ percentage: 0, uploaded: 0, total: 0, speed: 0 });

  const extract = useCallback(async (file, mode) => {
    setLoading(true);
    setError(null);
    const started = Date.now();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const data = await extractPdf({
        file, mode,
        signal: controller.signal, onProgress: (event) => {
          const loaded = event.loaded;
          const total = event.total || 0;
          const elapsed = (Date.now() - started) / 1000;
          const speed = loaded / elapsed;
          setProgress({
            percentage:
              Math.round((loaded / total) * 100),
            uploaded: loaded, total, speed,
          });
        },
      });
      setResult(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setProgress({
      percentage: 0,
      uploaded: 0,
      total: 0,
      speed: 0,
    });
  }, []);

  const cancel = useCallback(() => {
      abortRef.current?.abort();
    }, []);

  return { result, loading, error, progress, extractPdf: extract, reset, cancel };;
};