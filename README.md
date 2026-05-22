# Nós Dois 💕

Experiência emocional premium para casais — retrospectiva personalizada com fotos, narrativa por IA, timeline animada e QR Code compartilhável.

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **Framer Motion**
- **Zustand** (estado + auto-save local)
- Armazenamento local em `.data/` (pronto para Supabase/Firebase)

## Começar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

| Variável | Descrição |
|----------|-----------|
| `NEXT_PUBLIC_APP_URL` | URL pública (links de compartilhamento e OG) |
| `OPENAI_API_KEY` | Narrativa com IA real (opcional) |

## Fluxo do produto

1. **Landing** (`/`) — conversão emocional
2. **Criação** (`/criar`) — onboarding pergunta a pergunta
3. **Preview em tempo real** — timeline e narrativa enquanto preenche
4. **Checkout** — R$ 9,90, PIX/cartão (mock integrado)
5. **Sucesso** (`/sucesso`) — link + QR Code
6. **Retrospectiva** (`/r/[slug]`) — experiência vertical estilo Stories

## Integrações futuras

- **Mercado Pago / Stripe** — substituir mock em `api/retrospectives`
- **OpenAI** — `api/generate` já preparado
- **Supabase** — substituir `lib/storage.ts`

## Deploy

```bash
npm run build
```

Recomendado: [Vercel](https://vercel.com) com `NEXT_PUBLIC_APP_URL` apontando para o domínio de produção.
