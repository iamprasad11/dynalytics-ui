// Put this in App.jsx (or its own file) – updated version
function LoadingOverlay({ phase, uploadError, onClose }) {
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
            const isCurrent = index === phaseIndex;
            const isDone = index < phaseIndex;
            const isError = uploadError && step.id === "uploading";

            let circleClasses = "";
            if (isError) {
              circleClasses =
                "bg-red-500/20 border-red-400 text-red-300 animate-none";
            } else if (isDone) {
              circleClasses =
                "bg-emerald-500/20 border-emerald-400 text-emerald-300";
            } else if (isCurrent) {
              circleClasses =
                "bg-sky-500/20 border-sky-400 text-sky-300";
            } else {
              circleClasses =
                "bg-slate-900 border-slate-700 text-slate-500";
            }

            return (
              <div key={step.id} className="flex items-center gap-3 text-xs">
                <div
                  className={
                    "w-6 h-6 rounded-full flex items-center justify-center border " +
                    circleClasses
                  }
                >
                  {isDone && !isError ? "✓" : index + 1}
                </div>
                <div className="flex-1">
                  <div
                    className={
                      "font-medium " +
                      (isError
                        ? "text-red-300"
                        : isDone || isCurrent
                        ? "text-slate-100"
                        : "text-slate-500")
                    }
                  >
                    {step.label}
                  </div>
                  {isCurrent && !uploadError && (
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

        {uploadError && (
          <div className="mt-4 text-xs text-red-300 bg-red-500/10 border border-red-500/40 rounded-lg px-3 py-2">
            Upload failed: {uploadError}
          </div>
        )}

        <div className="mt-5 flex justify-between items-center">
          <div className="text-[11px] text-slate-500">
            You&apos;ll automatically be taken to the dashboard when everything is ready.
          </div>
          {uploadError && (
            <button
              type="button"
              onClick={onClose}
              className="text-[11px] px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
