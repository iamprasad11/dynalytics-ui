// src/components/upload/AnalyzeStatus.jsx
import React from "react";

export function AnalyzeStatus({ phase }) {
  const steps = [
    { id: "uploading", label: "Uploading file" },
    { id: "analyzing", label: "Analyzing data" },
    { id: "ready", label: "Preparing dashboard" },
  ];

  const phaseIndex = steps.findIndex((s) => s.id === phase);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-full border border-sky-400/60 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-sky-400 border-t-transparent rounded-full animate-spin" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-100">
              Working on your dataset
            </div>
            <div className="text-xs text-slate-400">
              This may take a few seconds depending on file size.
            </div>
          </div>
        </div>

        <div className="space-y-3 mt-4">
          {steps.map((step, index) => {
            const isDone = index < phaseIndex;
            const isCurrent = index === phaseIndex;
            return (
              <div key={step.id} className="flex items-center gap-3 text-xs">
                <div
                  className={
                    "w-6 h-6 rounded-full flex items-center justify-center border " +
                    (isDone
                      ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                      : isCurrent
                      ? "bg-sky-500/20 border-sky-400 text-sky-300"
                      : "bg-slate-900 border-slate-700 text-slate-500")
                  }
                >
                  {isDone ? "✓" : index + 1}
                </div>
                <div className="flex-1">
                  <div
                    className={
                      "font-medium " +
                      (isDone || isCurrent ? "text-slate-100" : "text-slate-500")
                    }
                  >
                    {step.label}
                  </div>
                  {isCurrent && (
                    <div className="text-[11px] text-slate-400">
                      {step.id === "uploading" &&
                        "Sending your file to the analysis engine..."}
                      {step.id === "analyzing" &&
                        "Inferring structure, semantics, and computing statistics..."}
                      {step.id === "ready" &&
                        "Building your interactive analytics cockpit..."}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 text-[11px] text-slate-500">
          You&apos;ll automatically be taken to the dashboard when everything is ready.
        </div>
      </div>
    </div>
  );
}
