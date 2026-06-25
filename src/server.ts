import express from "express";
import cors from "cors";
import { db } from "./database";

const app = express();

/**
 * 🔓 Libera frontend (CORS)
 */
app.use(cors({
  origin: "*",
}));

/**
 * 🔧 Permite JSON
 */
app.use(express.json());

/**
 * 🧪 Teste da API
 */
app.get("/", (req, res) => {
  res.send("API rodando 🚀");
});

/**
 * 📩 SALVAR PRÉ-CADASTRO
 */
app.post("/pre-cadastro", async (req, res) => {
  try {
    const { nome, email } = req.body;

    if (!nome || !email) {
      return res.status(400).json({
        message: "Nome e email são obrigatórios",
      });
    }

    await db.execute(
      "INSERT INTO precadastro (nome, email, data_criacao) VALUES (?, ?, NOW())",
      [nome, email]
    );

    return res.json({
      message: "Pré-cadastro salvo com sucesso!",
    });

  } catch (error) {
    console.error("Erro no /pre-cadastro:", error);

    return res.status(500).json({
      message: "Erro interno no servidor",
    });
  }
});

/**
 * 📊 LISTAR PRÉ-CADASTROS (NOVO)
 */
app.get("/listar", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM precadastro");
    return res.json(rows);
  } catch (error) {
    console.error("Erro ao listar:", error);
    return res.status(500).json({
      message: "Erro ao buscar dados",
    });
  }
});

/**
 * 🚀 START SERVER
 */
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});