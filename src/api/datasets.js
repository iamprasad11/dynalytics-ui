// src/api/datasets.js
export async function uploadDataset(file) {
  const formData = new FormData();
  formData.append("uploaded_file", file);

  const response = await fetch("http://localhost:8000/ingest/file", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    let message = "Upload failed";
    try {
      const text = await response.text();
      message = text || message;
    }  catch (err) {
  console.error(err);

  setUploadErrorMessage(
    err && err.message ? err.message : "Failed to upload dataset"
  );

  setLoadingPhase("upload_error");
  setIsLoading(false);
}
    throw new Error(message);
  }

  // This should be your DatasetSchemaModel JSON
  return response.json();
}
