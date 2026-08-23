# Easy Portuguese — Video Generator

Ferramenta **privada e separada** para gerar vídeos verticais (9:16) para
Reels/TikTok a partir de uma frase em português. Não se conecta ao site
easy-portuguese.com nem publica nada — roda 100% na sua máquina.

Feita com [Next.js](https://nextjs.org) + [Remotion](https://www.remotion.dev).

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Preencha o formulário à esquerda:

- Frase em português
- Tradução em alemão
- Frase de exemplo (opcional)
- Texto de CTA final
- Imagem/ilustração (PNG, JPG ou WEBP)
- Áudio (MP3)

O preview ao vivo aparece à direita assim que os campos obrigatórios
estiverem preenchidos. Clique em **"Gerar MP4"** para renderizar o vídeo
final (leva ~30–90s na primeira vez, depois fica mais rápido) e use o
botão **"Baixar MP4"** que aparece em seguida.

Na primeira renderização, o Remotion baixa automaticamente um Chrome
headless próprio (uma vez só, fica em cache). Isso precisa de acesso
normal à internet.

## O que fica onde

- `remotion/` — o template do vídeo (composição, componentes, tema, fontes).
  Este é o único template por enquanto, conforme combinado.
- `remotion/theme.ts` — **cores, fontes e tempos do vídeo, tudo num lugar só.**
  Troque os hex aqui quando tiver a paleta oficial da marca.
- `app/` — a interface web (formulário, preview, rotas da API).
- `app/api/upload` — recebe o MP3/imagem e salva em `uploads/` (fora do
  Git, privado).
- `app/api/render` — renderiza o MP4 usando `@remotion/renderer` e salva
  em `renders/` (fora do Git, privado).
- `app/api/uploads/[filename]` e `app/api/renders/[id]` — servem esses
  arquivos de volta para o navegador/preview e para o download.

## Estrutura do vídeo (template único, ~20s a 30fps)

1. Marca d'água "Easy Portuguese" no canto superior, discreta, do início ao fim.
2. Frase em português entra (fade + slide), tipografia grande.
3. Tradução em alemão entra logo depois, menor.
4. Frase de exemplo (se preenchida) entra em itálico.
5. Ao final, tudo isso sai suavemente e entra a cena de CTA: texto grande
   centralizado + marca "Easy Portuguese" maior.
6. Imagem de fundo com zoom lento (Ken Burns) e overlay escuro gradual
   (mais forte embaixo e na cena final) para o texto ficar sempre legível.
7. Áudio MP3 toca por baixo do vídeo inteiro.

## Personalização

Tudo visual (cores, fontes, tamanhos, tempos de entrada/saída) está em
`remotion/theme.ts` e nos componentes em `remotion/components/`. Não há
constantes de estilo espalhadas pelo resto do projeto.

## Comandos úteis

```bash
npm run dev             # ambiente de desenvolvimento (formulário + preview)
npm run build && npm start   # build de produção
npm run remotion:studio # abre o Remotion Studio isolado, direto na composição
npm run typecheck       # checagem de tipos
```
