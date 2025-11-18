// src/pages/AnalyticsPage.jsx
import React, { useRef, useState } from "react";
import { DATASETS } from "../mock/sampleDatasets";
import { DynalyticsLogo } from "../components/layout/DynalyticsLogo";
import { FloatingChatButton } from "../components/layout/FloatingChatButton";
import { TrendChart } from "../components/analytics/TrendChart";


// helpers that used to be in App.jsx
const severityColor = (severity) => {
  if (severity === "red") return "text-red-400";
  if (severity === "amber") return "text-amber-300";
  if (severity === "yellow") return "text-yellow-300";
  return "text-slate-400";
};

const healthPillClasses = (color) => {
  if (color === "red")
    return "bg-red-500/10 text-red-300 border-red-500/40";
  if (color === "amber")
    return "bg-amber-500/10 text-amber-300 border-amber-500/40";
  if (color === "yellow")
    return "bg-yellow-500/10 text-yellow-300 border-yellow-500/40";
  return "bg-emerald-500/10 text-emerald-300 border-emerald-500/40";
};

// ▲ = up (good/green), ▼ = down (bad/red)
const metricDeltaClasses = (subtext) => {
  if (!subtext) return "text-slate-400";
  const trimmed = subtext.trim();
  if (trimmed.startsWith("▲")) return "text-emerald-400";
  if (trimmed.startsWith("▼")) return "text-red-400";
  return "text-slate-400";
};

export function AnalyticsPage({
  uploadedFile,
  onUploadNew,
  activeId,
  setActiveId,
  messages,
  onUpdateMessages,
}) {
  const [chatInput, setChatInput] = useState("");
  const chatSectionRef = useRef(null);

  const ds = DATASETS.find((d) => d.id === activeId) || DATASETS[0];

  // const datasetNameToShow = uploadedFile?.name || ds.meta.datasetName;
  // const sourceTypeToShow = uploadedFile ? "Uploaded file" : ds.meta.sourceType;

    const datasetNameToShow = ds.meta.datasetName;
  const sourceTypeToShow = ds.meta.sourceType;

  const handleSend = () => {
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    onUpdateMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      {
        role: "assistant",
        text:
          "This is where dynalytics would return a focused insight generated from your dataset. Later, this will be powered by your analytics engine.",
      },
    ]);

    setChatInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const scrollToChat = () => {
    if (chatSectionRef.current) {
      chatSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Sticky header */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm px-6 py-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <DynalyticsLogo size="md" />
            <span className="text-sm text-slate-500">
              / {datasetNameToShow}{" "}
              <span className="text-slate-600">({sourceTypeToShow})</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs items-center">
            <span
              className={
                "px-2 py-1 rounded-full border " +
                healthPillClasses(ds.meta.healthColor)
              }
            >
              Health: {ds.meta.health}
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
              Last scan: {ds.meta.lastScan}
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
              Records: {ds.meta.records}
            </span>
            <button
              type="button"
              onClick={onUploadNew}
              className="ml-0 md:ml-2 px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 text-[11px]"
            >
              Upload new dataset
            </button>
          </div>
        </div>

        {/* Dataset tabs */}
        <div className="mt-3 flex flex-wrap gap-2">
          {DATASETS.map((d) => (
            <button
              key={d.id}
              onClick={() => setActiveId(d.id)}
              className={
                "text-xs px-3 py-1.5 rounded-full border transition " +
                (activeId === d.id
                  ? "bg-sky-500 text-slate-950 border-sky-400"
                  : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800")
              }
            >
              {d.label}
            </button>
          ))}
        </div>
      </header>

      {/* Middle area: scrollable analytics content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-auto px-6 py-4 grid grid-cols-12 gap-4">
          {/* LEFT: Narrative + anomalies */}
          <section className="col-span-12 lg:col-span-7 space-y-4">
            {/* Story / Insight strip */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xs font-semibold text-slate-200 uppercase tracking-[0.15em]">
                  {ds.overview.title}
                </h2>
                <span className="text-xs text-slate-500">
                  AI summary from this dataset
                </span>
              </div>
              <p className="text-sm text-slate-100">{ds.overview.story}</p>
              <ul className="mt-3 text-xs text-slate-400 list-disc list-inside space-y-1">
                {ds.overview.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            {/* Anomalies / alerts */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-[0.2em] mb-3">
                Anomalies & Alerts
              </h3>
              <div className="space-y-2 text-sm">
                {ds.anomalies.map((a, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className={`mt-1 ${severityColor(a.severity)}`}>●</span>
                    <div>
                      <p className="text-slate-100">{a.title}</p>
                      <p className="text-xs text-slate-500">{a.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why / root-cause quick questions */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-[0.2em] mb-3">
                Why is this happening?
              </h3>
              <div className="flex flex-wrap gap-2">
                {ds.whyQuestions.map((q, i) => (
                  <button
                    key={i}
                    className="text-xs md:text-sm px-3 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-left"
                    onClick={() => {
                      setChatInput(q);
                      if (chatSectionRef.current) {
                        chatSectionRef.current.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* RIGHT: Metric tiles + mini charts + data peek */}
          <section className="col-span-12 lg:col-span-5 space-y-4">
            {/* Metric cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {ds.metrics.map((m, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3"
                >
                  <div className="text-xs text-slate-500 mb-1">{m.label}</div>
                  <div className="text-lg md:text-xl font-semibold text-slate-50">
                    {m.value}
                  </div>
                  {m.subtext && (
                    <div
                      className={
                        "text-[11px] mt-1 " + metricDeltaClasses(m.subtext)
                      }
                    >
                      {m.subtext}
                    </div>
                  )}
                </div>
              ))}
            </div>

           {/* Mini charts (trend objects) */}
            <div className="grid grid-cols-2 gap-4 text-xs text-slate-400">
              {ds.trends.map((t, i) => (
                <div
                  key={t.id || i}
                  className="min-h-[220px] rounded-xl bg-slate-950/60 border border-slate-800 p-3 flex flex-col"
                >
                  <div className="mb-2">
                    <div className="text-[11px] font-medium text-slate-200">{t.title}</div>
                    <div className="text-[10px] text-slate-500">{t.description}</div>
                  </div>

                  <div className="flex-1 flex items-center justify-center">
                    <div className="w-full h-full">
                      <TrendChart trend={t} />
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Data peek */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-[0.2em]">
                  Data peek (example rows)
                </h3>
              </div>
              <div className="text-xs text-slate-300 border border-slate-800 rounded-xl overflow-auto">
                <table className="w-full border-collapse min-w-full">
                  <thead className="bg-slate-950/80">
                    <tr>
                      {ds.dataPeek.columns.map((c) => (
                        <th
                          key={c}
                          className="px-2 py-1 text-left border-b border-slate-800"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ds.dataPeek.rows.map((row, idx) => (
                      <tr
                        key={idx}
                        className={
                          idx % 2 === 0
                            ? "bg-slate-900/60"
                            : "bg-slate-950/40"
                        }
                      >
                        {row.map((cell, i) => (
                          <td
                            key={i}
                            className="px-2 py-1 border-b border-slate-800"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>

        {/* Bottom: docked chat panel */}
        <section
          ref={chatSectionRef}
          className="border-t border-slate-800 bg-slate-950/95 px-6 py-3"
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="text-xs text-slate-400">
                dynalytics chat · Ask about this dataset
              </div>
              <div className="text-[11px] text-slate-500">
                Answers are generated from the latest analysis of your file.
              </div>
            </div>

            {/* Chat messages */}
            <div className="h-40 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 overflow-auto text-xs space-y-2">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={
                    "flex " +
                    (m.role === "user" ? "justify-end" : "justify-start")
                  }
                >
                  <div
                    className={
                      "max-w-[80%] rounded-lg px-2.5 py-1.5 " +
                      (m.role === "user"
                        ? "bg-sky-500 text-slate-950"
                        : m.role === "system"
                        ? "bg-slate-800 text-slate-300"
                        : "bg-slate-900 text-slate-100 border border-slate-700")
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input row */}
            <div className="flex flex-col sm:flex-row items-stretch gap-2">
              <textarea
                rows={1}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm outline-none focus:border-sky-500 resize-none"
                placeholder={ds.suggestedQuestion}
              />
              <button
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-sm font-medium disabled:bg-slate-700 disabled:text-slate-400"
                onClick={handleSend}
                disabled={!chatInput.trim()}
              >
                Ask
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Floating dynalytics chat button */}
      <FloatingChatButton onClick={scrollToChat} />
    </div>
  );
}
