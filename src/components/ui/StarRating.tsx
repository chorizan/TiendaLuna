import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  reviewCount?: number;
  className?: string;
}

const sizes = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function StarRating({
  rating,
  max = 5,
  size = "sm",
  showValue,
  reviewCount,
  className,
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            sizes[size],
            i < Math.floor(rating)
              ? "fill-dorado-suave text-dorado-suave"
              : i < rating
                ? "fill-dorado-suave/50 text-dorado-suave"
                : "fill-gris-perla text-gris-perla"
          )}
        />
      ))}
      {showValue && (
        <span className="ml-1 text-sm text-gray-600">
          {rating.toFixed(1)}
          {reviewCount !== undefined && (
            <span className="text-gray-400"> ({reviewCount})</span>
          )}
        </span>
      )}
    </div>
  );
}
