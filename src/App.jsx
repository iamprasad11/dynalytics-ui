// src/App.jsx
import React, { useState } from "react";
import { LandingPage } from "./pages/LandingPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { AnalyzeStatus } from "./components/upload/AnalyzeStatus";
import { DATASETS } from "./mock/sampleDatasets";

function App() {
  const [screen, setScreen] = useState("upload"); // "upload" | "analysis"
  const [uploadedFile, setUploadedFile] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState(null); // "uploading" | "analyzing" | "ready" | null

  const [activeDatasetId, setActiveDatasetId] = useState(DATASETS[0].id);
  const [hasPreviousAnalysis, setHasPreviousAnalysis] = useState(false);

  // per-dataset chat histories
  const [chatHistories, setChatHistories] = useState(() => {
    const initial = {};
    DATASETS.forEach((d) => {
      initial[d.id] = [
        {
          role: "system",
          text:
            "You’re looking at an AI summary of your dataset. Ask a question to dig deeper.",
        },
      ];
    });
    return initial;
  });

  const updateChatForDataset = (datasetId, updater) => {
    setChatHistories((prev) => ({
      ...prev,
      [datasetId]: updater(prev[datasetId] || []),
    }));
  };

  const handleAnalyze = () => {
    setIsLoading(true);
    setLoadingPhase("uploading");

    // Simulated phases for now
    setTimeout(() => setLoadingPhase("analyzing"), 800);
    setTimeout(() => setLoadingPhase("ready"), 1600);
    setTimeout(() => {
      setIsLoading(false);
      setLoadingPhase(null);
      setScreen("analysis");
      setHasPreviousAnalysis(true);
    }, 2300);
  };

  const handleUploadNew = () => {
    setUploadedFile(null);
    setScreen("upload");
  };

  const handleResumeLast = () => {
    setScreen("analysis");
    setHasPreviousAnalysis(true);
  };

  const lastDatasetLabel =
    DATASETS.find((d) => d.id === activeDatasetId)?.label || null;

  const mainScreen =
    screen === "upload" ? (
      <LandingPage
        selectedFile={uploadedFile}
        onFileChange={setUploadedFile}
        onClear={() => setUploadedFile(null)}
        onAnalyze={handleAnalyze}
        hasPreviousAnalysis={hasPreviousAnalysis}
        onResumeLast={handleResumeLast}
        lastDatasetLabel={lastDatasetLabel}
      />
    ) : (
      <AnalyticsPage
        uploadedFile={uploadedFile}
        onUploadNew={handleUploadNew}
        activeId={activeDatasetId}
        setActiveId={setActiveDatasetId}
        messages={chatHistories[activeDatasetId] || []}
        onUpdateMessages={(updater) =>
          updateChatForDataset(activeDatasetId, updater)
        }
      />
    );

  return (
    <>
      {mainScreen}
      {isLoading && loadingPhase && <AnalyzeStatus phase={loadingPhase} />}
    </>
  );
}

export default App;
