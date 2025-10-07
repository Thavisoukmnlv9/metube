import { format, parseISO, isValid, addHours, subHours } from "date-fns";

export function toYMDFromString(dateString: string): string {
  const date = parseISO(dateString);
  return isValid(date) ? format(date, "yyyy-MM-dd") : "";
}

export function toYMD(date: Date | string | any): string {
  const parsedDate = typeof date === "string" ? parseISO(date) : new Date(date);
  return isValid(parsedDate) ? format(parsedDate, "yyyy-MM-dd") : "";
}

export const todayAsCompactYMD = format(new Date(), "yyyyMMdd");

export function toFormattedDateTime(
  date: Date | string | any,
  formatStr: string = "yyyy-MM-dd HH:mm:ss"
): string {
  const parsedDate = typeof date === "string" ? parseISO(date) : new Date(date);
  return isValid(parsedDate) ? format(parsedDate, formatStr) : "";
}

export function withAddedHours7(date?: Date): Date {
  const baseDate = date ? new Date(date) : new Date();
  return addHours(baseDate, 7);
}

export function toTimeHHMMSSMinus7Hours(date: Date): string {
  return format(subHours(date, 7), "HH:mm:ss");
}

export function toDMYForClient(date: Date | string | null): string {
  return date && isValid(date) ? format(date, "dd/MM/yyyy") : "";
}
