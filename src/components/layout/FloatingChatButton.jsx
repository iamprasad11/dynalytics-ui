// src/components/layout/FloatingChatButton.jsx
import React from "react";

export function FloatingChatButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-30 group"
    >
      <div className="flex flex-col items-center gap-1">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 via-sky-400 to-emerald-400 shadow-lg shadow-sky-500/40 border border-slate-900 flex items-center justify-center group-hover:scale-105 transition-transform">
          <div className="flex flex-col items-center leading-none">
            <span className="text-[9px] uppercase tracking-[0.2em] text-slate-950">
              dy
            </span>
            <span className="mt-0.5 text-xs text-slate-950">💬</span>
          </div>
        </div>
        <div className="text-[11px] text-slate-400 group-hover:text-slate-200 transition">
          Chat with dynalytics
        </div>
      </div>
    </button>
  );
}
