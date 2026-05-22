import { GoogleGenerativeAI } from "@google/generative-ai";
import type {
  CoupleBasics,
  CouplePersonality,
  CoupleStory,
  GeneratedContent,
} from "./types";
import { generateNarrative } from "./narrative";

const MODEL = "gemini-2.0-flash";

function buildPrompt(
  basics: CoupleBasics,
  story: CoupleStory,
  personality: CouplePersonality
): string {
  return `Você escreve retrospectivas emocionais de casais para o app "Nós Dois" (Brasil).

Tom: emocional, natural, romântico, moderno. NUNCA brega, robótico, exagerado ou cringe.
Escreva em português brasileiro.

Dados do casal:
- Nomes: ${basics.partner1Name} e ${basics.partner2Name}
- Apelidos: ${basics.nickname1 || basics.partner1Name} e ${basics.nickname2 || basics.partner2Name}
- Cidade: ${basics.city || "não informada"}
- Status: ${basics.status}
- Data namoro: ${basics.relationshipDate || "não informada"}

História:
- Como se conheceram: ${story.howMet || "(não informado)"}
- Momento marcante: ${story.bestMoment || "(não informado)"}
- Dificuldade superada: ${story.challenge || "(não informado)"}
- O que ama na pessoa: ${story.whatILove || "(não informado)"}
- Música do casal: ${story.song || "(não informado)"}
- Viagem marcante: ${story.trip || "(não informado)"}
- Memória inesquecível: ${story.memory || "(não informado)"}

Personalidade:
- Pede desculpas primeiro: ${personality.apologizesFirst || "?"}
- Demora pra responder: ${personality.slowReplier || "?"}
- Escolhe o filme: ${personality.picksMovie || "?"}
- Mais ciumento: ${personality.moreJealous || "?"}
- Ama mais: ${personality.lovesMore || "?"}
- "Chegou bem?": ${personality.arrivedSafe || "?"}
- Manda mais reels: ${personality.sendsReels || "?"}

Responda APENAS com JSON válido (sem markdown), neste formato exato:
{
  "coverTitle": "Nome1 & Nome2",
  "subtitle": "frase curta sobre a história",
  "chapters": [{"title": "...", "content": "2-4 frases emocionais"}],
  "stats": [{"label": "...", "value": "...", "emoji": "💕"}],
  "shareableQuotes": ["frase 1", "frase 2", "frase 3"],
  "finalMessage": "mensagem final emocionante"
}

Regras:
- 5 a 7 capítulos com títulos criativos
- 5 a 6 stats divertidas estilo Spotify Wrapped (pode incluir uma estatística inventada mas plausível tipo "97% das discussões viraram abraço")
- Use os apelidos quando existirem
- Incorpore as respostas do usuário nos capítulos`;
}

function parseGeminiJson(text: string): GeneratedContent | null {
  try {
    const cleaned = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    const parsed = JSON.parse(cleaned) as GeneratedContent;
    if (!parsed.coverTitle || !parsed.chapters?.length) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function generateNarrativeWithGemini(
  basics: CoupleBasics,
  story: CoupleStory,
  personality: CouplePersonality
): Promise<GeneratedContent> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return generateNarrative(basics, story, personality);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: MODEL,
      generationConfig: {
        temperature: 0.85,
        maxOutputTokens: 4096,
        responseMimeType: "application/json",
      },
    });

    const result = await model.generateContent(buildPrompt(basics, story, personality));
    const text = result.response.text();
    const parsed = parseGeminiJson(text);

    if (parsed) return parsed;
  } catch (error) {
    console.error("[Gemini] generation failed, using fallback:", error);
  }

  return generateNarrative(basics, story, personality);
}

export function isGeminiEnabled(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}
