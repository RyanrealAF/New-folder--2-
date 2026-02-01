import { useState } from "react";

export default function DrumSeparationUI() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stems, setStems] = useState(null);
  const [error, setError] = useState(null);

  const upload = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setStems(null);

    const form = new FormData();
    form.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/drums/components", {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setStems(data);
      }
    } catch (e) {
      setError(String(e));
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Drum Component Separation</h1>

      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files[0])}
        style={styles.input}
      />

      <button
        onClick={upload}
        disabled={!file || loading}
        style={styles.button}
      >
        {loading ? "Processing…" : "Separate Drums"}
      </button>

      {error && <div style={styles.error}>{error}</div>}

      {stems && (
        <div style={styles.results}>
          <h2 style={styles.subtitle}>Stems</h2>

          <Stem label="Kick" src={stems.kick} />
          <Stem label="Snare" src={stems.snare} />
          <Stem label="Hi‑Hat" src={stems.hihat} />
        </div>
      )}
    </div>
  );
}

function Stem({ label, src }) {
  return (
    <div style={styles.stemBox}>
      <h3 style={styles.stemLabel}>{label}</h3>
      <audio controls src={src} style={styles.audio} />
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    fontFamily: "Courier New, monospace",
    background: "#0a0a0a",
    color: "#00ff41",
    minHeight: "100vh",
  },
  title: {
    fontSize: "28px",
    marginBottom: "20px",
  },
  input: {
    marginBottom: "20px",
    color: "#00ff41",
  },
  button: {
    background: "#00ff41",
    color: "#0a0a0a",
    padding: "10px 20px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: "20px",
  },
  error: {
    borderLeft: "4px solid #ff0000",
    padding: "10px",
    color: "#ff4444",
    marginBottom: "20px",
  },
  results: {
    marginTop: "20px",
  },
  subtitle: {
    fontSize: "20px",
    marginBottom: "10px",
  },
  stemBox: {
    marginBottom: "20px",
    padding: "10px",
    background: "#1a1a1a",
    border: "1px solid #333",
  },
  stemLabel: {
    margin: 0,
    marginBottom: "10px",
  },
  audio: {
    width: "100%",
  },
};