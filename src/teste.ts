import { db } from "./database";

async function testar() {
  console.log("Iniciando teste...");

  try {
    console.log("Tentando conectar ao banco...");

    // Mostra estrutura da tabela de pré-cadastro
    const [rows] = await db.query("DESCRIBE precadastro");

    console.log("Conectado com sucesso!");
    console.log("Estrutura da tabela precadastro:");
    console.log(rows);

  } catch (error) {
    console.error("Erro ao conectar:", error);
  }

  process.exit(0);
}

testar();