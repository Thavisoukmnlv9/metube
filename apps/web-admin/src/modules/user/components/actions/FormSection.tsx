import type { ReactNode } from "react";

interface FormSectionProps {
  title: string;
  children: ReactNode;
  cornerHint?: ReactNode;
}

export function UserFormSection({
  title,
  children,
  cornerHint,
}: FormSectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between w-full">
        <h3 className="text-lg font-medium">{title}</h3>
        {cornerHint && cornerHint}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
