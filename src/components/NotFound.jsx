import React from 'react';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090B] px-4 text-center">
      <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-semibold text-cyan-400">
        Erro 404
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-zinc-100 sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-400">
        O endereço acessado não existe ou foi movido. Retorne à página inicial do portfólio.
      </p>
      <a
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400"
      >
        <Home className="h-4 w-4" />
        Voltar ao Início
      </a>
    </main>
  );
}
