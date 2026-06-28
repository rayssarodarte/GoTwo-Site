import express from "express";
import cors from "cors";
import { db } from "./database";

const app = express();

/**
 * 🔓 Libera o acesso do frontend
 */
app.use(
  cors({
    origin: "*",
  })
);

/**
 * 🔧 Permite receber JSON
 */
app.use(express.json());

/**
 * 🧪 Teste da API
 */
app.get("/", (req, res) => {
  res.send("API rodando 🚀");
});

/**
 * 📩 Salvar pré-cadastro
 */
app.post("/pre-cadastro", async (req, res) => {
  try {
    const { nome, email } = req.body;

    if (!nome || !email) {
      return res.status(400).json({
        message: "Nome e e-mail são obrigatórios.",
      });
    }

    await db.execute(
      "INSERT INTO precadastro (nome, email, data_criacao) VALUES (?, ?, NOW())",
      [nome, email]
    );

    return res.status(200).json({
      message: "Pré-cadastro salvo com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao salvar pré-cadastro:", error);

    return res.status(500).json({
      message: "Erro interno do servidor.",
    });
  }
});

/**
 * 📋 Listar pré-cadastros
 */
app.get("/listar", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM precadastro");

    return res.status(200).json(rows);
  } catch (error) {
    console.error("Erro ao listar pré-cadastros:", error);

    return res.status(500).json({
      message: "Erro ao buscar dados.",
    });
  }
});

/**
 * 🚀 Inicializa o servidor
 * Compatível com localhost e Render
 */
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});