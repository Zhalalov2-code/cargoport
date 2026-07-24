"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="de">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#030713",
          color: "#f5f9ff",
          fontFamily: "system-ui, Arial, sans-serif",
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem", maxWidth: 420 }}>
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              background: "linear-gradient(120deg,#fff,#38bdf8)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Verbindung unterbrochen
          </div>
          <p style={{ marginTop: 12, color: "rgba(245,249,255,0.6)" }}>
            Etwas ist schiefgelaufen. Bitte laden Sie die Seite neu.
          </p>
          <button
            onClick={() => reset()}
            style={{
              marginTop: 24,
              padding: "12px 28px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(56,189,248,0.14)",
              color: "#fff",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Neu laden
          </button>
        </div>
      </body>
    </html>
  );
}
