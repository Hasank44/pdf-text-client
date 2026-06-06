export const MAX_FILE_SIZE = 100 * 1024 * 1024;

export const formatBytes = (bytes) => {
  if (!bytes) return "0 B";
  const units = [ "B", "KB", "MB", "GB", ];
  const index = Math.floor( Math.log(bytes) / Math.log(1024));
  return `${(
    bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
};

export const validatePdf = (file) => {
  if (!file) {
    return "File is required";
  };
  if ( file.type !== "application/pdf" ) {
    return "Only PDF files are allowed";
  };
  if ( file.size > MAX_FILE_SIZE ) {
    return "File exceeds 100MB limit";
  };
  return null;
};