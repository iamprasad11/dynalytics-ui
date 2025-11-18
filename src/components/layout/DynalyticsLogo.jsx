// src/components/layout/DynalyticsLogo.jsx
import React from "react";

export function DynalyticsLogo({ size = "md" }) {
  const container =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textSize =
    size === "sm" ? "text-[9px]" : size === "lg" ? "text-xs" : "text-[10px]";

  return (
    <div className="flex items-center gap-2">
      <div
        className={
          container +
          " rounded-2xl bg-gradient-to-br from-sky-500 via-sky-400 to-emerald-400 border border-slate-900 flex items-center justify-center shadow-lg shadow-sky-500/40"
        }
      >
        <span
          className={
            textSize +
            " font-semibold tracking-[0.18em] uppercase text-slate-950"
          }
        >
          dy
        </span>
      </div>
      <span className="font-semibold tracking-tight text-lg text-slate-50">
        dynalytics
      </span>
    </div>
  );
}
