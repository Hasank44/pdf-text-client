export const downloadTextFile = ( content, fileName = "extracted-text.txt" ) => {
  const blob = new Blob( [content], { type: "text/plain",} );
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = fileName;
  document.body.appendChild( anchor );
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
};