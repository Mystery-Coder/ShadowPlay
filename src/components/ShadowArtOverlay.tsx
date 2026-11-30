
import React from "react";
import { RotateCcw, Sparkles } from "lucide-react";

interface ShadowArtOverlayProps {
  onReset: () => void;
}

export const ShadowArtOverlay: React.FC<ShadowArtOverlayProps> = ({
  onReset,
}) => {
  return (
    <section className="absolute left-4 top-24 z-20 w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-amber-200/20 bg-slate-950/90 p-4 text-slate-100 shadow-2xl backdrop-blur-md">

      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-amber-300" />
        <span className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-200">
          Shadow Art · Coastal Night
        </span>
      </div>

      {/* Reset Button */}
      <button
        type="button"
        onClick={onReset}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-amber-300/30 bg-amber-500/10 px-3 py-2.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-500/20"
      >
        <RotateCcw className="h-4 w-4" />
        Reset Composition
      </button>

    </section>
  );
};
