"use client";

import {
  Users,
  Shield,
  MapPin,
  Calendar,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Conexões Reais",
    description:
      "Conheça pessoas que estão no mesmo ambiente que você, de forma espontânea e imediata.",
  },
  {
    icon: Shield,
    title: "Privacidade",
    description:
      "Seus dados ficam protegidos. Você escolhe com quem interagir.",
  },
  {
    icon: MapPin,
    title: "Geolocalização Inteligente",
    description:
      "Veja apenas pessoas próximas, no mesmo lugar que você, em tempo real.",
  },
  {
    icon: Calendar,
    title: "Para todos os momentos",
    description:
      "Ideal para festas, bares, shows, eventos, faculdades, praias, cursos e muito mais.",
  },
];

export default function Features() {
  return (
    <section
      id="recursos"
      className="relative z-20 mt-16 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="bg-[#0B0B0B] border border-zinc-900 rounded-3xl p-8 hover:border-red-600/30 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-red-600/10 flex items-center justify-center">
                  <Icon
                    size={30}
                    className="text-red-600"
                  />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}