"use client";

import { useState } from "react";

export default function Waitlist() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!nome || !email) {
      setError("Preencha nome e e-mail para continuar.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/pre-cadastro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          email,
        }),
      });

      if (!res.ok) {
        throw new Error();
      }

      setMessage("🎉 Cadastro realizado com sucesso!");
      setNome("");
      setEmail("");
    } catch {
      setError("❌ Erro ao enviar cadastro. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="waitlist" className="bg-black px-6 py-28">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[40px] border border-zinc-800 bg-[#0B0B0B] p-8 md:p-16">

          {/* efeitos */}
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-red-600/20 blur-[120px]" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-red-600/10 blur-[120px]" />

          <div className="relative z-10 text-center">

            <span className="inline-flex items-center rounded-full bg-red-600/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-red-500">
              Lista de espera
            </span>

            <h2 className="mt-8 text-4xl font-bold text-white md:text-5xl">
              Seja um dos primeiros a viver
              <span className="block text-red-600">
                conexões reais.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
              Inscreva-se para receber novidades e acesso antecipado ao GOTWO.
            </p>

            {/* MENSAGENS */}
            {message && (
              <div className="mt-6 rounded-2xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-green-400">
                {message}
              </div>
            )}

            {error && (
              <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-400">
                {error}
              </div>
            )}

            {/* FORMULÁRIO */}
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex max-w-2xl flex-col gap-4 sm:flex-row"
            >
              <input
                type="text"
                placeholder="Seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="flex-1 rounded-2xl border border-zinc-700 bg-zinc-900 px-6 py-4 text-white placeholder:text-zinc-500 focus:border-red-600 focus:outline-none"
              />

              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-2xl border border-zinc-700 bg-zinc-900 px-6 py-4 text-white placeholder:text-zinc-500 focus:border-red-600 focus:outline-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="rounded-2xl bg-red-600 px-8 py-4 font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? "Enviando..." : "Quero participar"}
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}