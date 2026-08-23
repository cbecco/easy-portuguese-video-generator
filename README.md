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

Abra http://localhost:3000. No topo da página, escolha o **template** que
quer gerar (veja abaixo), preencha os campos daquele template, suba uma
imagem/ilustração (PNG, JPG ou WEBP) e um áudio (MP3).

O preview ao vivo aparece à direita assim que os campos obrigatórios
estiverem preenchidos. Clique em **"Gerar MP4"** para renderizar o vídeo
final (leva ~30–90s na primeira vez, depois fica mais rápido) e use o
botão **"Baixar MP4"** que aparece em seguida.

Na primeira renderização, o Remotion baixa automaticamente um Chrome
headless próprio (uma vez só, fica em cache). Isso precisa de acesso
normal à internet.

## Templates disponíveis

Todos compartilham o mesmo layout base: uma **zona de texto** limpa em
cima (~58% da altura) e um **cartão de imagem** fixo embaixo (~42%), com
cantos arredondados. A imagem/ilustração enviada só aparece dentro desse
cartão — o texto de cada etapa nunca é desenhado por cima dela, então
nunca cobre rostos ou detalhes da imagem. Cada etapa entra com um leve
fade + slide e some antes da próxima começar, e a imagem tem um zoom
lento contínuo com um "pulso" sutil a cada troca de etapa — para não
parecer uma imagem parada. O áudio MP3 toca por baixo do vídeo inteiro.

1. **Diálogo didático** (~20s) — gancho em alemão, expressão principal +
   tradução, mini diálogo entre duas pessoas (balões de chat), retomada
   da expressão, e CTA.
2. **Dica rápida** (~15s) — "Você sabia?": um gancho, uma curiosidade/dica
   com explicação opcional, e CTA. Sem diálogo, mais curto e direto.
3. **Lista / comparação** (duração varia) — um título ("3 formas de dizer
   X") e de 3 a 5 itens revelados um a um, numerados, cada um com frase +
   tradução, e CTA no final.
4. **Erro comum / correção** (~16s) — mostra a frase errada sozinha,
   depois errada (riscada) e certa lado a lado para contraste visual
   (✕ vermelho / ✓ verde), com explicação opcional antes do CTA.

## O que fica onde

- `remotion/theme.ts` — **cores, fontes e proporções de layout, tudo num lugar só**, compartilhado por todos os templates. Troque os hex aqui quando tiver a paleta oficial da marca.
- `remotion/templateRegistry.ts` — catálogo dos templates (campos do formulário, id de composição, labels) — fonte única usada pelo formulário e pela validação no servidor.
- `remotion/components/` — peças visuais reaproveitadas por vários templates: `ImageCard` (o cartão de imagem), `TextZone` (a zona de texto), `BrandMark`, `HookScene`, `StatementScene` (frase grande + secundária opcional), `CtaScene`, `SceneTransition` (entrada/saída padrão de cada etapa).
- `remotion/PhraseVideo.tsx` + `remotion/timeline.ts` — o template "Diálogo didático".
- `remotion/quickTip/`, `remotion/list/`, `remotion/mistake/` — os outros 3 templates, cada um com seu próprio `index.tsx` (composição), `types.ts` e `timeline.ts`.
- `remotion/Root.tsx` — registra as 4 composições do Remotion.
- `app/` — a interface web (seletor de template, formulário, preview, rotas da API).
- `app/api/upload` — recebe o MP3/imagem e salva em `uploads/` (fora do Git, privado).
- `app/api/render` — despacha para o template certo e renderiza o MP4 usando `@remotion/renderer`, salvando em `renders/` (fora do Git, privado).
- `app/api/uploads/[filename]` e `app/api/renders/[id]` — servem esses arquivos de volta para o navegador/preview e para o download.

## Personalização

Cores, fontes e proporções de layout compartilhadas: `remotion/theme.ts`.
Tempos de cada template: o `timeline.ts` dentro da pasta daquele template
(`remotion/timeline.ts` para o Diálogo didático, `remotion/quickTip/timeline.ts`, etc.).

## Comandos úteis

```bash
npm run dev             # ambiente de desenvolvimento (formulário + preview)
npm run build && npm start   # build de produção
npm run remotion:studio # abre o Remotion Studio isolado, direto nas composições
npm run typecheck       # checagem de tipos
```
