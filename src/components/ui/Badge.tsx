import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "sale" | "new" | "limited" | "gold";
  className?: string;
}

const variants = {
  default: "bg-rosa-pastel text-rosa-vintage",
  sale: "bg-rosa-vintage text-white",
  new: "bg-champagne text-rosa-vintage",
  limited: "bg-dorado-suave text-white",
  gold: "bg-dorado-suave/20 text-dorado-suave border border-dorado-suave/30",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
