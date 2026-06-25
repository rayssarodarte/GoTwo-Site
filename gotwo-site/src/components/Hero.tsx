"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function Hero() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <section className="relative min-h-screen overflow-hidden pt-36">
      {/* Fundo */}
      <div className="absolute inset-0">
        <Image
          src="/images/header.png"
          alt="Fundo"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Gradiente para melhorar leitura do texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex items-center min-h-[70vh]">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold leading-tight">
              Conexões reais
              <br />
              no{" "}
              <span className="text-red-600">
                lugar certo,
              </span>
              <br />
              na{" "}
              <span className="text-red-600">
                hora certa.
              </span>
            </h1>

            <p className="text-gray-300 text-lg max-w-xl">
              Conheça pessoas que estão no mesmo ambiente que você.
              Em eventos, festas, bares, shows, faculdades e muito mais.
            </p>

            <button
              onClick={() => {
                const el = document.getElementById("como-funciona");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-xl"
            >
              Saiba como funciona
            </button>

            {/* Player de áudio */}
            <div className="max-w-md bg-black/70 border border-zinc-800 rounded-full px-4 py-3 flex items-center gap-4">
              <audio
                ref={audioRef}
                src="/audio/goTwoAudio.mp3"
                preload="metadata"
                onEnded={() => setPlaying(false)}
              />

              <button
                onClick={toggleAudio}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition"
              >
                {playing ? "⏸️" : "▶️"}
              </button>

              <div className="flex-1">
                <div className="w-full h-1 bg-zinc-700 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-red-600" />
                </div>

                <p className="text-xs text-zinc-400 mt-2">
                  Ouça a apresentação do projeto
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}