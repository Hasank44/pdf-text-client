import { memo, useCallback, useRef, useState, } from "react";
import { FiUploadCloud, FiTrash2, FiFileText, } from "react-icons/fi";
import { formatBytes, validatePdf, } from "../utils/fileHelpers";

const UploadZone = ({ file, onFileSelect, onFileRemove, }) => {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const processFile = useCallback((selectedFile) => {
    const validationError = validatePdf(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    onFileSelect(selectedFile);
  }, [onFileSelect]);

  const handleDrop = useCallback((event) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0];
    if ( droppedFile ) {
      processFile(droppedFile);
    }
  }, [processFile] );

  const handleInputChange = useCallback( (event) => {
        const selectedFile = event.target.files?.[0];
        if ( selectedFile ) {
          processFile( selectedFile );
        }
      }, [processFile] );

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={handleInputChange}
      />

      <div onDragOver={(e) => { e.preventDefault(); setIsDragging(true);}}
        onDragLeave={() => setIsDragging(false)}
        onDrop={ handleDrop }
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer rounded-xl border-2 border-dashed p-3 text-center transition-all duration-300
          ${isDragging ? ` border-blue-400 bg-blue-500/10 shadow-lg shadow-blue-500/20` : `border-blue-500/20 bg-white/5` }`}
      >
        <div className="flex flex-col items-center">
          <div className="mb-5 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
            <FiUploadCloud className="text-4xl text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold"> Upload PDF File </h3>
          <p className="mt-2 text-sm text-slate-400"> Drag & Drop or Click to Upload </p>
          <p className="mt-1 text-xs text-slate-500"> PDF only • Max 100MB </p>
        </div>
      </div>
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {file && (
        <div className="glass-card rounded-xl p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-3">
                <FiFileText className="text-xl text-blue-400" />
              </div>
              <div>
                <h4 className="font-medium"> {file.name} </h4>
                <p className="text-sm text-slate-400"> {formatBytes( file.size )} </p>
                <span className="text-xs text-green-400"> Ready </span>
              </div>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onFileRemove(); }}
              className="rounded-xl p-3 text-red-400 transition hover:bg-red-500/10"
            >
              <FiTrash2 />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(UploadZone);