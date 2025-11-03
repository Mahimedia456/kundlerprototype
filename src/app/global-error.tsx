"use client";

export default function GlobalError(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { error, reset } = props;

  return (
    <html>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
          background: "#0b0b0b",
          color: "#fff",
        }}
      >
        <div style={{ maxWidth: 640, padding: 24, textAlign: "center" }}>
          <h1 style={{ marginTop: 0, marginBottom: 12, fontSize: 28 }}>
            Something went wrong
          </h1>
          <p style={{ opacity: 0.8, marginTop: 0 }}>
            {error?.message || "Unexpected error."}
            {error?.digest ? ` (digest: ${error.digest})` : null}
          </p>

          <button
            onClick={() => reset()}
            style={{
              marginTop: 16,
              padding: "10px 16px",
              borderRadius: 8,
              border: "1px solid #333",
              background: "#1a1a1a",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
