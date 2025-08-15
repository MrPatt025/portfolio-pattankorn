"use client";
import React from "react";

// Minimal client-side error boundary that doesn't import other app modules.
export default function GlobalError({ error }: { error: Error }) {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <h1>Something went wrong</h1>
  <p>We are unable to render this page at the moment.</p>
        <pre style={{ whiteSpace: 'pre-wrap', textAlign: 'left', maxWidth: 600 }}>{String(error?.message)}</pre>
        <div style={{ marginTop: 12 }}>
          <button onClick={() => location.reload()} style={{ padding: '8px 12px', borderRadius: 6 }}>
            Reload
          </button>
        </div>
      </div>
    </main>
  );
}
