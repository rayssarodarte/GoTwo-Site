"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer
      id="contato"
      className="border-t border-zinc-900 bg-black px-6 py-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Conteúdo principal */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Logo */}
          <div>
            <Image
              src="/images/logotipo.png"
              alt="GoTwo"
              width={140}
              height={40}
            />

            <p className="mt-6 text-zinc-400 leading-relaxed">
              Conectando pessoas reais no lugar certo e na hora certa.
            </p>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-semibold text-white">
              Navegação
            </h3>

            <ul className="mt-6 space-y-4 text-zinc-400">
              <li>
                <a
                  href="#como-funciona"
                  className="transition hover:text-red-500"
                >
                  Como funciona
                </a>
              </li>

              <li>
                <a
                  href="#recursos"
                  className="transition hover:text-red-500"
                >
                  Recursos
                </a>
              </li>

              <li>
                <a
                  href="#privacidade"
                  className="transition hover:text-red-500"
                >
                  Privacidade
                </a>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="font-semibold text-white">
              Empresa
            </h3>

            <ul className="mt-6 space-y-4 text-zinc-400">
              <li>
                <a
                  href="#quem-somos"
                  className="transition hover:text-red-500"
                >
                  Quem somos
                </a>
              </li>

              <li>
                <a
                  href="#contato"
                  className="transition hover:text-red-500"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="font-semibold text-white">
              Redes sociais
            </h3>

            <div className="mt-6 flex">
               {/* youtube*/}
  <a
    href="https://youtube.com/@nandovieira-z5x?si=jzyS-58BbVnY6ybU"
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-lg font-bold text-white transition-all duration-300 hover:scale-110 hover:bg-red-600"
  >
    ▶
  </a>
</div>
 {/* E-mail */}
  <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=contato@appgotwo.com"
  target="_blank"
  rel="noopener noreferrer"
  className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white transition-all duration-300 hover:bg-red-600 hover:scale-110"
  aria-label="Enviar e-mail"
>
  @
</a>

          {/* <p className="mt-6 text-sm text-zinc-500"> 
              scallopit@gmail.com
            </p> */}
          </div> 
        </div>

        {/* Linha inferior */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-8 md:flex-row">
          <p className="text-center text-sm text-zinc-500 md:text-left">
            © {new Date().getFullYear()} GoTwo. Todos os direitos reservados.
          </p>

          <p className="text-sm text-zinc-500">
            Desenvolvido com ❤️ pela equipe GoTwo.
          </p>
        </div>
      </div>
    </footer>
  );
}