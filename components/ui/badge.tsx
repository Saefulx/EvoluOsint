import * as React from "react";
import { cn } from "./utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline";
}

export function Badge({ className, variant="default", ...props }: BadgeProps) {
  const styles =
    variant === "outline"
      ? "border text-slate-700"
      : variant === "secondary"
      ? "bg-slate-100"
      : "bg-cyan-50 text-cyan-700";
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs", styles, className)} {...props} />;
}
export default Badge;
