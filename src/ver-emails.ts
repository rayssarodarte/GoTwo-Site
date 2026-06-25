import { db } from "./database";

async function listarEmails() {
  try {
    const [rows] = await db.query(
      "SELECT id, nome, email, data_criacao FROM precadastro"
    );

    console.log("📩 Emails cadastrados:");
    console.table(rows);
  } catch (error) {
    console.error("Erro ao buscar dados:", error);
  } finally {
    process.exit();
  }
}

listarEmails();