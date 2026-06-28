"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/images/logotipo.png"
            alt="GoTwo"
            width={120}
            height={40}
            priority
          />
        </div>

        {/* Menu */}
        <nav className="hidden items-center gap-10 text-sm text-white lg:flex">
          <a
            href="#como-funciona"
            className="transition hover:text-red-500"
          >
            Como funciona
          </a>

          <a
            href="#recursos"
            className="transition hover:text-red-500"
          >
            Recursos
          </a>

          <a
            href="#privacidade"
            className="transition hover:text-red-500"
          >
            Privacidade
          </a>

          <a
            href="#quem-somos"
            className="transition hover:text-red-500"
          >
            Quem somos
          </a>

          <Link
            href="/contato"
            className="transition hover:text-red-500"
          >
            Contato
          </Link>
        </nav>

        {/* Botão */}
        <a
          href="#waitlist"
          className="hidden rounded-xl bg-red-600 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-red-700 md:flex items-center justify-center"
        >
          Quero me inscrever
        </a>

      </div>
    </header>
  );
}