// frontend/src/DrumSeparationUI.jsx (API URL from preload)
const API_URL = window.env?.API_URL || "http://127.0.0.1:8000";

async function upload() {
  // ...
  const res = await fetch(`${API_URL}/drums/components`, {
    method: "POST",
    body: form,
  });
  // ...
}