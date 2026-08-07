import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "footer";
}

export function Logo({ className, variant = "default" }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-beryl-green shadow-soft">
        <span className="text-lg font-bold tracking-tight text-white">B</span>
        <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-beryl-gold" />
      </div>
      <div className="flex flex-col">
        <span
          className={cn(
            "font-semibold tracking-tight text-beryl-text",
            variant === "footer" ? "text-base" : "text-lg"
          )}
        >
          BERYL
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-beryl-muted">
          Construction & Developers
        </span>
      </div>
    </div>
  );
}
