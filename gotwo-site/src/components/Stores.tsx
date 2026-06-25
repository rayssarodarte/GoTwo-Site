export default function Stores() {
  return (
    <section className="bg-black px-6 py-20">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-serif text-yellow-500">
          Em breve
        </h2>

        <div className="mt-12 flex flex-col items-center justify-center gap-6 md:flex-row">
          <button className="flex items-center gap-3 rounded-2xl border border-zinc-700 bg-zinc-900 px-8 py-4 transition hover:border-red-600">
            <div className="text-left">
              <p className="text-xs text-zinc-400">
                Disponível em breve na
              </p>

              <p className="text-xl font-semibold text-white">
                App Store
              </p>
            </div>
          </button>

          <button className="flex items-center gap-3 rounded-2xl border border-zinc-700 bg-zinc-900 px-8 py-4 transition hover:border-red-600">
            <div className="text-left">
              <p className="text-xs text-zinc-400">
                Disponível em breve no
              </p>

              <p className="text-xl font-semibold text-white">
                Google Play
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}