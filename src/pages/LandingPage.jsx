// src/pages/LandingPage.jsx
import React, { useRef } from "react";
import { DynalyticsLogo } from "../components/layout/DynalyticsLogo";

export function LandingPage({
  onAnalyze,
  selectedFile,
  onFileChange,
  onClear,
  hasPreviousAnalysis,
  onResumeLast,
  lastDatasetLabel,
}) {
  const inputRef = useRef(null);

  const handleBrowseClick = () => {
    inputRef.current?.click();
  };

  const prettySize = (bytes) => {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const canAnalyze = !!selectedFile;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Branding / description */}
        <div className="space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs text-slate-400 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Live semantic analytics on your own data
            </div>

            <DynalyticsLogo size="lg" />

            <p className="mt-3 text-sm md:text-base text-slate-400 leading-relaxed">
              Upload any dataset — project trackers, logs, CSVs, JSON, Mongo dumps —
              and dynalytics will build a semantic model of your data and surface{" "}
              <span className="text-sky-300">bottlenecks, anomalies, trends</span> and{" "}
              <span className="text-sky-300">actionable insights</span> in seconds.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3 text-sm text-slate-300">
            <h2 className="text-xs font-semibold text-slate-200 uppercase tracking-[0.15em] mb-1">
              How it works
            </h2>
            <ol className="list-decimal list-inside space-y-1 text-xs md:text-sm text-slate-400">
              <li>Drop a file (CSV, Excel, JSON, MongoDB dump) or choose from disk.</li>
              <li>We normalize and enrich it with semantic roles and statistics.</li>
              <li>We generate an AI-powered analysis cockpit tailored to your dataset.</li>
            </ol>
            <p className="text-xs text-slate-500">
              You&apos;ll be able to ask natural language questions like
              <span className="italic">
                &nbsp;&quot;Show me all tasks blocked for more than 5 days&quot;
              </span>{" "}
              or{" "}
              <span className="italic">
                &quot;What are the biggest bottlenecks in this project?&quot;
              </span>
              .
            </p>
          </div>
        </div>

        {/* Right: Upload card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-slate-100 mb-1">
            Upload a dataset to analyze
          </h2>
          <p className="text-xs text-slate-400">
            Supported formats:{" "}
            <span className="text-slate-300">.csv, .xlsx, .xls, .json</span>{" "}
            (including flattened MongoDB exports).
          </p>

          <div
            className="flex-1 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 px-4 py-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-sky-500/60 hover:bg-slate-900/60 transition"
            onClick={handleBrowseClick}
          >
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept=".csv,.xlsx,.xls,.json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                onFileChange(file || null);
              }}
            />
            <div className="mb-3 flex flex-col items-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 mb-2">
                <span className="text-sky-300 text-xl">📂</span>
              </div>
              <div className="text-sm text-slate-100">
                {selectedFile ? "Change file" : "Click to browse or drop a file"}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Your file is only used for analysis.
              </div>
            </div>

            {selectedFile && (
              <div className="mt-3 w-full max-w-xs text-left text-xs text-slate-300 bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="truncate">
                    <div className="font-medium truncate">{selectedFile.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {prettySize(selectedFile.size)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClear();
                      if (inputRef.current) inputRef.current.value = "";
                    }}
                    className="text-[11px] px-2 py-1 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 mt-1">
            <button
              type="button"
              disabled={!canAnalyze}
              onClick={() => canAnalyze && onAnalyze()}
              className={
                "w-full inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium transition " +
                (canAnalyze
                  ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                  : "bg-slate-800 text-slate-500 cursor-not-allowed")
              }
            >
              Analyze dataset
            </button>

            {hasPreviousAnalysis && (
              <button
                type="button"
                className="w-full inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-normal border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800"
                onClick={onResumeLast}
              >
                Resume last analysis
                {lastDatasetLabel && (
                  <span className="ml-1 text-slate-500">
                    ({lastDatasetLabel})
                  </span>
                )}
              </button>
            )}
          </div>

          <p className="text-[11px] text-slate-500 mt-1">
            You can change the uploaded file any time before saving or sharing the
            analysis.
          </p>
        </div>
      </div>
    </div>
  );
}
