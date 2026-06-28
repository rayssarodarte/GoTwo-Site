import Link from "next/link";

export default function Contato() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold text-red-500">
          Contato
        </h1>

        <p className="mb-10 text-zinc-300">
          Caso tenha dúvidas, sugestões ou precise de suporte, entre em contato
          conosco pelo e-mail abaixo.
        </p>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-red-500">
          <h2 className="mb-4 text-2xl font-semibold text-white">
            📧 E-mail
          </h2>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=contato@appgotwo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold text-red-500 transition hover:underline"
          >
            contato@appgotwo.com
          </a>

          <p className="mt-3 text-sm text-zinc-400">
            Clique no e-mail para abrir uma nova mensagem no Gmail.
          </p>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            ← Voltar para o início
          </Link>
        </div>
      </div>
    </main>
  );
}