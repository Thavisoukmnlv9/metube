import { Badge, cn } from "@metube/ui";

export const commentStatusColors: Record<string, string> = {
  APPROVED: "bg-green-500",
  PENDING: "bg-yellow-500",
  FLAGGED: "bg-orange-500",
  SPAM: "bg-red-500",
  BANNED: "bg-gray-500",
};
const getStatusBadge = (status?: string) => {
  const upperStatus = status?.toUpperCase?.() || "UNKNOWN";
  const colorClass = commentStatusColors[upperStatus] || "bg-gray-300";

  const formatLabel = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

  return (
    <Badge className={cn(colorClass, "text-white")}>
      {formatLabel(upperStatus)}
    </Badge>
  );
};

export { getStatusBadge };
