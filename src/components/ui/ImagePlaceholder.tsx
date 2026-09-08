import { cn } from "@/lib/cn";
import { Image as ImageIcon, Sparkles } from "lucide-react";

interface ImagePlaceholderProps {
  label: string;
  category?: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "3/4" | "21/9" | "auto";
  className?: string;
  dark?: boolean;
}

export default function ImagePlaceholder({
  label,
  category = "Campus & Student Life",
  aspectRatio = "16/9",
  className,
  dark = false,
}: ImagePlaceholderProps) {
  const aspectClasses = {
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
    "3/4": "aspect-[3/4]",
    "21/9": "aspect-[21/9]",
    auto: "h-full w-full min-h-[220px]",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl flex flex-col items-center justify-center p-6 text-center group border transition-all duration-300 select-none",
        aspectClasses[aspectRatio],
        dark
          ? "bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950/80 border-slate-700/60 text-slate-300"
          : "bg-gradient-to-br from-slate-100 via-blue-50/50 to-indigo-50/30 border-slate-200/80 text-slate-600",
        className
      )}
    >
      {/* Subtle background tech grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#000 1px, transparent 1px), radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-xs">
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-inner transition-transform group-hover:scale-110 duration-300",
            dark
              ? "bg-slate-800/80 text-amber-400 border border-slate-700"
              : "bg-white text-blue-900 shadow-sm border border-slate-100"
          )}
        >
          <ImageIcon className="w-6 h-6 stroke-[1.5]" />
        </div>

        <span
          className={cn(
            "text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full mb-1.5",
            dark
              ? "bg-amber-400/10 text-amber-300 border border-amber-400/20"
              : "bg-blue-900/5 text-blue-900 border border-blue-900/10"
          )}
        >
          {category}
        </span>

        <h4
          className={cn(
            "text-sm font-semibold tracking-tight",
            dark ? "text-white" : "text-slate-900"
          )}
        >
          {label}
        </h4>

        <p
          className={cn(
            "text-[11px] mt-1 leading-tight max-w-[200px] opacity-75",
            dark ? "text-slate-400" : "text-slate-500"
          )}
        >
          School photograph placeholder
        </p>
      </div>

      {/* Decorative subtle corner accent */}
      <div className="absolute top-3 right-3 opacity-30 group-hover:opacity-100 transition-opacity">
        <Sparkles className={cn("w-3.5 h-3.5", dark ? "text-amber-400" : "text-blue-900")} />
      </div>
    </div>
  );
}
