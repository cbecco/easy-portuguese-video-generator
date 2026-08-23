# Easy Portuguese — Video Generator

Ferramenta **privada e separada** para gerar vídeos verticais (9:16) para
Reels/TikTok, em formato didático, a partir de uma sequência curta em
português. Não se conecta ao site easy-portuguese.com nem publica nada —
roda 100% na sua máquina.

Feita com [Next.js](https://nextjs.org) + [Remotion](https://www.remotion.dev).

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Preencha o formulário à esquerda, em 5 blocos:

1. **Gancho (0–3s)** — frase de abertura, em alemão.
2. **Expressão principal (3–7s)** — a expressão em português + tradução em alemão.
3. **Mini diálogo (7–14s)** — fala da pessoa A e fala da pessoa B.
4. **Retomada (14–17s)** — automática: repete a expressão principal, sem precisar preencher de novo.
5. **CTA final (17–20s)** — texto de fechamento.

Mais imagem/ilustração (PNG, JPG ou WEBP) e áudio (MP3).

O preview ao vivo aparece à direita assim que os campos obrigatórios
estiverem preenchidos. Clique em **"Gerar MP4"** para renderizar o vídeo
final (leva ~30–90s na primeira vez, depois fica mais rápido) e use o
botão **"Baixar MP4"** que aparece em seguida.

Na primeira renderização, o Remotion baixa automaticamente um Chrome
headless próprio (uma vez só, fica em cache). Isso precisa de acesso
normal à internet.

## O que fica onde

- `remotion/` — o template do vídeo (composição, cenas, tema, tempos, fontes).
  Este é o único template por enquanto, conforme combinado.
- `remotion/theme.ts` — **cores, fontes e proporções de layout, tudo num lugar só.**
  Troque os hex aqui quando tiver a paleta oficial da marca.
- `remotion/timeline.ts` — **os tempos de entrada/saída de cada etapa, tudo num lugar só.**
- `app/` — a interface web (formulário, preview, rotas da API).
- `app/api/upload` — recebe o MP3/imagem e salva em `uploads/` (fora do
  Git, privado).
- `app/api/render` — renderiza o MP4 usando `@remotion/renderer` e salva
  em `renders/` (fora do Git, privado).
- `app/api/uploads/[filename]` e `app/api/renders/[id]` — servem esses
  arquivos de volta para o navegador/preview e para o download.

## Estrutura do vídeo (template único, ~20s a 30fps, 5 etapas)

O quadro é sempre dividido em duas áreas fixas: uma **zona de texto**
limpa em cima (~58% da altura) e um **cartão de imagem** fixo embaixo
(~42%), com cantos arredondados. A imagem/ilustração enviada só aparece
dentro desse cartão — o texto de cada etapa nunca é desenhado por cima
dela, então nunca cobre rostos ou detalhes da imagem.

1. **0–3s — Gancho**: frase em alemão sozinha na zona de texto.
2. **3–7s — Expressão principal**: a expressão em português, grande, com a
   tradução em alemão menor logo abaixo.
3. **7–14s — Mini diálogo**: a fala da pessoa A aparece como balão de chat
   (branco, à esquerda), seguida pela fala da pessoa B (verde, à direita) —
   como uma conversa real, não dois blocos de texto empilhados.
4. **14–17s — Retomada**: a expressão principal volta sozinha, para fixar.
5. **17–20s — CTA**: texto de fechamento + marca "Easy Portuguese".

Cada etapa entra com um leve fade + slide e some antes da próxima
começar (com uma pequena sobreposição), e a imagem tem um zoom lento
contínuo com um "pulso" sutil a cada troca de etapa — para não parecer
uma imagem parada. O áudio MP3 toca por baixo do vídeo inteiro.

## Personalização

Cores, fontes e proporções de layout: `remotion/theme.ts`.
Tempos de cada etapa: `remotion/timeline.ts`.
Cada etapa é um componente isolado em `remotion/components/` (ex.:
`HookScene.tsx`, `DialogueScene.tsx`).

## Comandos úteis

```bash
npm run dev             # ambiente de desenvolvimento (formulário + preview)
npm run build && npm start   # build de produção
npm run remotion:studio # abre o Remotion Studio isolado, direto na composição
npm run typecheck       # checagem de tipos
```
