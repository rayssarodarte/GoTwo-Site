"use client";

import {
  Ticket,
  AtSign,
  Users,
  MessageCircle,
} from "lucide-react";

const steps = [
  {
    icon: Ticket,
    number: "1.",
    title: "Entre no evento",
    description:
      "O GOTWO funciona apenas em locais habilitados.",
  },
  {
    icon: AtSign,
    number: "2.",
    title: "Ative sua presença",
    description:
      "Deixe o app saber que você está disponível para conhecer novas pessoas.",
  },
  {
    icon: Users,
    number: "3.",
    title: "Veja quem está por perto",
    description:
      "Descubra quem também está no ambiente e disponível para interação.",
  },
  {
    icon: MessageCircle,
    number: "4.",
    title: "Converse pessoalmente",
    description:
      "Inicie uma conversa e viva conexões reais fora das telas.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="py-24 px-6 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        {/* Título */}
        <div className="text-center">

          <p className="text-red-600 uppercase text-sm font-semibold tracking-[0.3em]">
            Como funciona
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Simples, rápido e presencial
          </h2>

        </div>

        {/* Passos */}
        <div className="mt-20 grid gap-12 md:grid-cols-2 xl:grid-cols-4">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative text-center"
              >
                {/* Linha pontilhada */}
                <div className="hidden xl:block absolute top-10 left-[60%] w-full border-t border-dashed border-zinc-700" />

                {/* Ícone */}
                <div className="relative z-10 w-20 h-20 mx-auto rounded-full bg-[#0B0B0B] border border-zinc-800 flex items-center justify-center">
                  <Icon
                    size={34}
                    className="text-red-600"
                  />
                </div>

                {/* Conteúdo */}
                <div className="mt-8">

                  <h3 className="text-lg font-semibold text-white">
                    <span className="text-red-600">
                      {step.number}
                    </span>{" "}
                    {step.title}
                  </h3>

                  <p className="mt-4 text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}