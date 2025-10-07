import { Badge, cn } from "@metube/ui";

export const channelStatusColors: Record<string, string> = {
  ACTIVE: "bg-green-500/20 text-green-700",
  SUSPENDED: "bg-yellow-500/20 text-yellow-700",
  BANNED: "bg-red-500/20 text-red-700",
};
const getStatusBadge = (status?: string) => {
  const upperStatus = status?.toUpperCase?.() || "UNKNOWN";
  const colorClass =
    channelStatusColors[upperStatus] || "bg-gray-500/20 text-gray-700";

  const formatLabel = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

  return (
    <Badge className={cn(colorClass, "border-0")}>
      {formatLabel(upperStatus)}
    </Badge>
  );
};

export { getStatusBadge };
