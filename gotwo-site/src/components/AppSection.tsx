"use client";

import Image from "next/image";

export default function AppSection() {
  return (
    <section className="bg-black py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
       <div className="grid lg:grid-cols-[50%_50%] gap-16 items-center">

          {/* Celular */}
<div className="relative flex justify-center lg:justify-start">

  <Image
    src="/images/cllr.png"
    alt="Tela principal"
    width={700}
    height={1400}
    priority
    className="w-full max-w-[900px] h-auto drop-shadow-2xl"
  />


            {/* Glow vermelho */}
            <div className="absolute -z-10 left-20 top-20 w-[500px] h-[500px] bg-red-600/20 blur-[140px] rounded-full" />

          </div>

          {/* Texto */}
          <div>

            <span className="inline-flex items-center px-4 py-2 rounded-full bg-red-600/10 text-red-500 uppercase text-sm font-semibold tracking-widest">
              O App
            </span>

            <h2 className="mt-8 text-4xl md:text-5xl xl:text-6xl font-bold leading-tight text-white">
              Feito para o{" "}
              <span className="text-red-600">
                mundo real
              </span>
            </h2>

            <p className="mt-8 text-zinc-400 text-lg leading-relaxed">
              Nada de conexões superficiais. O GOTWO aproxima pessoas que estão
              vivendo o mesmo momento que você, tornando cada encontro mais
              natural, seguro e autêntico.
            </p>

            <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
              Descubra novas amizades, conversas interessantes e oportunidades
              únicas exatamente onde você está.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}