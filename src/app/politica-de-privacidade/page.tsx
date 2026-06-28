import Link from "next/link";

export default function PoliticaDePrivacidade() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-10 text-4xl font-bold text-red-500">
          Política de Privacidade do Gotwo
        </h1>

        <div className="space-y-10 text-zinc-300 leading-8">

          <section>
            <p>
              Você concorda expressamente com as práticas de manipulação de
              informações descritas nesta política.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Informações Coletadas
            </h2>

            <p>
              O Gotwo coleta informações fornecidas pelo usuário como endereço
              de e-mail, idade, fotos e demais dados informados durante o
              cadastro.
            </p>

            <p>
              Quando você utiliza o Gotwo, podemos enviar um ou mais cookies
              para melhorar sua experiência de navegação. Cookies de sessão são
              removidos ao fechar o navegador, enquanto cookies persistentes
              permanecem armazenados até serem removidos ou expirarem.
            </p>

            <p>
              Caso você desative os cookies, alguns recursos da plataforma
              poderão não funcionar corretamente.
            </p>

            <p>
              Também registramos automaticamente determinadas informações do
              navegador, como endereço IP, tipo de navegador, dispositivo,
              sistema operacional e demais informações técnicas necessárias para
              o funcionamento da plataforma.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Informações de Outras Fontes
            </h2>

            <p>
              Podemos receber informações provenientes de terceiros, incluindo
              mensagens enviadas por outros usuários ou serviços utilizados para
              acessar o Gotwo.
            </p>

            <p>
              Caso você utilize Facebook ou Google para realizar seu cadastro,
              teremos acesso às informações disponibilizadas por essas contas,
              respeitando suas configurações de privacidade.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Utilização das Informações
            </h2>

            <p>
              Seu endereço de e-mail poderá ser utilizado para comunicações
              administrativas, atendimento ao cliente, recuperação de conta e
              notificações relacionadas ao conteúdo publicado na plataforma.
            </p>

            <p>
              As informações coletadas também poderão ser utilizadas para
              compreender tendências de uso, melhorar nossos serviços e oferecer
              uma melhor experiência aos usuários.
            </p>

            <p>
              Você poderá atualizar, corrigir ou excluir as informações do seu
              perfil a qualquer momento.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Segurança das Informações
            </h2>

            <p>
              Adotamos medidas físicas, administrativas e técnicas para proteger
              suas informações pessoais.
            </p>

            <p>
              Você é responsável por manter sua senha em sigilo e proteger os
              dados de acesso à sua conta.
            </p>

            <p>
              As informações armazenadas são protegidas por tecnologias modernas
              de segurança e criptografia.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Serviços de Terceiros
            </h2>

            <p>
              O Gotwo pode conter links para sites e serviços de terceiros.
              Qualquer informação fornecida nesses ambientes será tratada
              conforme as políticas de privacidade desses respectivos serviços.
            </p>

            <p>
              O Gotwo não é responsável pelo conteúdo ou pelas políticas de
              privacidade adotadas por terceiros.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Privacidade de Crianças
            </h2>

            <p>
              O Gotwo não coleta intencionalmente informações de menores de 18
              anos e não permite que pessoas com menos de 18 anos utilizem seus
              serviços.
            </p>

            <p>
              Caso seja identificado o cadastro de um menor de idade, as
              informações poderão ser removidas e a conta excluída.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Compromisso com a Segurança
            </h2>

            <p>
              Utilizamos medidas físicas, administrativas e técnicas
              comercialmente razoáveis para proteger a integridade e a segurança
              das informações pessoais dos usuários.
            </p>

            <p>
              Caso ocorra alguma violação de segurança, poderemos notificá-lo
              eletronicamente para que sejam adotadas as medidas de proteção
              adequadas.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Fusão ou Venda da Empresa
            </h2>

            <p>
              Em caso de fusão, aquisição, incorporação ou venda total ou
              parcial do Gotwo, as informações dos usuários poderão ser
              transferidas para a nova entidade responsável, observando a
              legislação vigente.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-white">
              Alterações desta Política
            </h2>

            <p>
              Esta Política de Privacidade poderá ser alterada periodicamente.
              As alterações entrarão em vigor após sua publicação na plataforma,
              sendo responsabilidade do usuário consultá-la regularmente.
            </p>
          </section>

          <div className="pt-8">
            <Link
              href="/"
              className="inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              ← Voltar para o início
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}