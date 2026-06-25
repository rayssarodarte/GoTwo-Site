"use client";

export default function Waitlist() {
  return (
    <section
  id="waitlist"
  className="bg-black px-6 py-28"
>
      <div className="max-w-6xl mx-auto">

        <div className="relative overflow-hidden rounded-[40px] border border-zinc-800 bg-[#0B0B0B] p-8 md:p-16">

          {/* Efeitos */}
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

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
              Inscreva-se para receber novidades sobre o lançamento,
              convites exclusivos e acesso antecipado ao GOTWO.
            </p>

            {/* Formulário */}
            <form className="mx-auto mt-12 flex max-w-2xl flex-col gap-4 sm:flex-row">

              <input
                type="email"
                placeholder="Digite seu melhor e-mail"
                className="flex-1 rounded-2xl border border-zinc-700 bg-zinc-900 px-6 py-4 text-white placeholder:text-zinc-500 focus:border-red-600 focus:outline-none"
              />

              <button
                type="submit"
                className="rounded-2xl bg-red-600 px-8 py-4 font-medium text-white transition hover:bg-red-700"
              >
                Quero participar
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}