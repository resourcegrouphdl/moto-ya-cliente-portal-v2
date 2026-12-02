"use client";

import { useEffect } from "react";

/** Evita la pantalla en blanco: cualquier excepción de render muestra un mensaje y un reintento. */
export default function Error({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-ink-800 bg-ink-900/60 p-8 text-center shadow-xl">
        <h1 className="text-xl font-semibold text-ink-50">Mi Motoya</h1>
        <p className="mt-3 text-sm text-ink-300">Algo salió mal al cargar esta pantalla. Si abriste el enlace desde Gmail o WhatsApp, ábrelo en Chrome o Safari.</p>
        <button
          onClick={() => unstable_retry()}
          className="mt-5 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-brand-400"
        >
          Reintentar
        </button>
        <a href="/login" className="mt-3 block text-sm text-brand-400 hover:underline">
          Pedir un enlace nuevo
        </a>
      </div>
    </main>
  );
}
