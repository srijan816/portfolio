import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "outline" | "gradient";
};

export function Badge({ className, variant = "default", ...rest }: Props) {
  const styles =
    variant === "outline"
      ? "border border-border-strong text-muted"
      : variant === "gradient"
      ? "bg-gradient-primary text-bg"
      : "bg-bg-elev text-text";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles,
        className
      )}
      {...rest}
    />
  );
}
