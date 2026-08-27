import logoMark from "@/assets/takura-logo.png";
import { cn } from "@/lib/utils";

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img
        src={logoMark}
        alt="Takura Overseas Pvt. Ltd. logo"
        width={56}
        height={56}
        className={cn(
          "h-11 w-11 shrink-0 rounded-md object-contain",
          inverted && "bg-white",
        )}
      >
      </img>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-lg font-extrabold tracking-[0.14em] uppercase",
            inverted ? "text-ink-foreground" : "text-ink",
          )}
        >
          Takura
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] tracking-[0.42em] uppercase",
            inverted ? "text-white/60" : "text-muted-foreground",
          )}
        >
          Overseas
        </span>
      </span>
    </span>
  );
}
