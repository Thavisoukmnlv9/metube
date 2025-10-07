type InputType = "true" | "false" | "all";

export function formatBoolean(value: InputType): boolean | "" {
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "all") return "";
  throw new Error("Invalid value");
}
