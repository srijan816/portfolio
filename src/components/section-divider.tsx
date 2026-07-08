import { cn } from "@/lib/utils";

export function SectionDivider({ className }: { className?: string }) {
  return <div aria-hidden className={cn("section-divider", className)} />;
}
