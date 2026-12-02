"use client";

/** Último recurso si falla el layout raíz: sin Tailwind ni contexto, solo HTML plano. */
export default function GlobalError({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#10151d", color: "#f5f7f9", display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", margin: 0 }}>
        <div style={{ maxWidth: 320, textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 20 }}>Mi Motoya</h1>
          <p style={{ fontSize: 14, color: "#97a1ac" }}>No pudimos cargar la página. Ábrela en Chrome o Safari.</p>
          <button onClick={() => unstable_retry()} style={{ marginTop: 16, padding: "8px 16px", borderRadius: 8, border: 0, background: "#65a3d4", color: "#10151d", fontWeight: 600 }}>
            Reintentar
          </button>
        </div>
      </body>
    </html>
  );
}
