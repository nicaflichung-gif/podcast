import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '2mb' }));

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/verify-transcript', async (req, res) => {
  const { text, speakersContext } = req.body ?? {};
  if (typeof text !== 'string' || !text.trim()) {
    res.status(400).json({ error: 'Informe um trecho de transcrição para diarizar e conferir.' });
    return;
  }
  if (text.length > 25000) {
    res.status(400).json({ error: 'O trecho excede o limite de 25.000 caracteres por requisição.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    res.status(500).json({ error: 'Chave GEMINI_API_KEY não configurada no servidor.' });
    return;
  }

  const contextInfo =
    typeof speakersContext === 'string' && speakersContext.trim()
      ? speakersContext.trim()
      : 'Dan (@odanvs, convidado fundador da Wave), André (Host Principal do CaktoCast), Co-host (Tech & IA).';

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: [
        {
          text: `Você é um revisor especialista em diarização de falantes e correção de transcrições automáticas (ASR) em português brasileiro, com domínio em marketing digital (VSL, copy, ROAS, ROI, chargeback, nutracêuticos, Meta Ads, Andromeda, Taboola, RedTrack) e engenharia de software/IA (Claude Code, Codex, Lovable, Cursor, GraphQL, RabbitMQ, Nano Banana, ByteDance, Harness).

Contexto dos participantes: ${contextInfo}

Tarefa:
1. Separe o trecho abaixo em turnos de fala por falante (diarização precisa).
2. Corrija erros de reconhecimento de fala (ASR), siglas, termos em inglês, marcas e pontuação sem alterar o sentido nem resumir.
3. Liste todas as correções aplicadas com justificativa objetiva.

Trecho bruto:
"""
${text.trim()}
"""`,
        },
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: 'Resumo curto das correções e divisão de falantes detectada.',
            },
            turns: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timestamp: { type: Type.STRING, description: 'Timestamp detectado ou estimado (ex.: 14:10).' },
                  speaker: { type: Type.STRING, description: 'Nome ou papel do falante identificado.' },
                  originalExcerpt: { type: Type.STRING, description: 'Trecho original correspondente.' },
                  correctedText: { type: Type.STRING, description: 'Texto conferido e corrigido.' },
                  fixes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        from: { type: Type.STRING },
                        to: { type: Type.STRING },
                        reason: { type: Type.STRING },
                      },
                      required: ['from', 'to', 'reason'],
                    },
                  },
                },
                required: ['timestamp', 'speaker', 'originalExcerpt', 'correctedText', 'fixes'],
              },
            },
          },
          required: ['summary', 'turns'],
        },
      },
    });

    const rawJson = (response.text ?? '{}').trim();
    const parsed = JSON.parse(rawJson);
    res.json(parsed);
  } catch (err: unknown) {
    const status = typeof (err as { status?: number })?.status === 'number' ? (err as { status: number }).status : 500;
    const message = err instanceof Error ? err.message : 'Falha ao processar verificação no servidor.';
    res.status(status >= 400 && status < 600 ? status : 500).json({
      error:
        status === 503
          ? 'O modelo está com alta demanda no momento (503). Tente novamente em alguns segundos.'
          : status === 429
            ? 'Limite de requisições atingido (429). Aguarde um instante e tente novamente.'
            : message,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
