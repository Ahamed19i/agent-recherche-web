import Anthropic from "@anthropic-ai/sdk";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.post("/rechercher", async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: "Question manquante" });

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const send = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);

  try {
    send({ type: "status", message: "🔍 Recherche en cours..." });

    const response = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 1500,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      system: `Tu es un agent de recherche web. Recherche des informations sur la question posée.
Réponds TOUJOURS en JSON valide avec cette structure exacte:
{
  "reponse": "Réponse claire et détaillée en 3-5 phrases",
  "sources": [{"titre": "...", "url": "...", "resume": "..."}],
  "confiance": "haute|moyenne|faible"
}`,
      messages: [{ role: "user", content: question }],
    });

    send({ type: "status", message: "🧠 Analyse des résultats..." });

    const textBlock = response.content.find((b) => b.type === "text");
    let result = null;

    if (textBlock) {
      try {
        const clean = textBlock.text.replace(/```json|```/g, "").trim();
        result = JSON.parse(clean);
      } catch {
        result = {
          reponse: textBlock.text,
          sources: [],
          confiance: "moyenne",
        };
      }
    }

    send({ type: "resultat", data: result });
    res.end();
  } catch (err) {
    console.error(err);
    send({ type: "erreur", message: err.message });
    res.end();
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`✅ Agent démarré sur http://localhost:${PORT}`)
);
