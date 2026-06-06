export const isObject = ( value ) => {
  return (
    typeof value === "object" &&
    value !== null
  );
};

export const prettyJson = ( value ) => {
  return JSON.stringify(
    value, null, 2
  );
};

export const copyJson = async ( value ) => {
  await navigator.clipboard.writeText(
    prettyJson(value)
  );
};