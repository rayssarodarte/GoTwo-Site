"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <div className="flex items-center">
          <Image
            src="/images/logotipo.png"
            alt="GoTwo"
            width={120}
            height={40}
            priority
          />
        </div>

        <nav className="hidden lg:flex items-center gap-10 text-sm text-white">
          <a href="#como-funciona" className="hover:text-red-500 transition">
            Como funciona
          </a>

          <a href="#recursos" className="hover:text-red-500 transition">
            Recursos
          </a>

          <a href="#privacidade" className="hover:text-red-500 transition">
            Privacidade
          </a>

          <a href="#quem-somos" className="hover:text-red-500 transition">
            Quem somos
          </a>

          <a href="#contato" className="hover:text-red-500 transition">
            Contato
          </a>
        </nav>

        <button className="hidden md:flex items-center justify-center
         bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-xl
          text-sm font-medium text-white">
  
  <a
  href="#waitlist"
  className="hidden md:flex items-center justify-center rounded-xl 
  bg-red-600 px-4 py-2 text-sm font-medium text-white transition-all
   duration-300 hover:scale-105 hover:bg-red-700"
>
  Quero me inscrever
</a>

        </button>
      </div>
    </header>
  );
}