import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type LogoProps = {
  showTagline?: boolean;
  markSize?: number;
  className?: string;
  monochrome?: boolean;
};

export function Logo({
  showTagline = false,
  markSize = 40,
  className,
  monochrome = false,
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <circle
          cx="24"
          cy="24"
          r="22.5"
          stroke={monochrome ? "currentColor" : "var(--sage)"}
          strokeOpacity="0.35"
        />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI) / 4;
          const x = 24 + Math.cos(angle) * 11;
          const y = 24 + Math.sin(angle) * 11;
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="6.5"
              ry="3.2"
              transform={`rotate(${(angle * 180) / Math.PI} ${x} ${y})`}
              fill={monochrome ? "currentColor" : "var(--sage)"}
              fillOpacity={i % 2 === 0 ? 0.75 : 0.4}
            />
          );
        })}
        <circle
          cx="24"
          cy="24"
          r="4.5"
          fill={monochrome ? "currentColor" : "var(--amber)"}
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg tracking-wide text-cream">
          {site.shortName}
        </span>
        {showTagline && (
          <span className="mt-1 font-italic text-xs italic text-mist">
            {site.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
