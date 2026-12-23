"use client";

interface RatingStarsProps {
  rating: number;
  max?: number;
  sizeClassName?: string;
  className?: string;
}

export function RatingStars({
  rating,
  max = 5,
  sizeClassName = "text-sm",
  className = "",
}: RatingStarsProps) {
  const safeMax = Math.max(1, Math.floor(max));
  const clamped = Math.min(safeMax, Math.max(0, Number.isFinite(rating) ? rating : 0));
  const filledCount = Math.round(clamped);

  return (
    <div
      className={`inline-flex items-center gap-0.5 leading-none select-none ${sizeClassName} ${className}`}
      aria-label={`Rating ${clamped} out of ${safeMax}`}
    >
      {Array.from({ length: safeMax }, (_, index) => {
        const isFilled = index < filledCount;
        return (
          <span
            key={index}
            aria-hidden="true"
            className={isFilled ? "text-amber-400" : "text-neutral-03"}
          >
            {isFilled ? "★" : "☆"}
          </span>
        );
      })}
    </div>
  );
}