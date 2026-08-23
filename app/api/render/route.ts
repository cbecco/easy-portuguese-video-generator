import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { getServeUrl, getBrowserExecutable, getChromiumOptions } from "@/lib/remotionBundle";
import { compositionId } from "@/remotion/constants";

export const runtime = "nodejs";
// Rendering a 20s vertical video can take a little while on a cold start
// (webpack bundle + headless browser + encode) — give it room.
export const maxDuration = 300;

const RENDERS_DIR = path.join(process.cwd(), "renders");

type RenderBody = {
  phrasePt?: string;
  translationDe?: string;
  exampleSentence?: string;
  ctaText?: string;
  imageUrl?: string;
  audioUrl?: string;
};

const toAbsolute = (origin: string, url: string) =>
  url.startsWith("http") ? url : `${origin}${url}`;

export async function POST(request: NextRequest) {
  let body: RenderBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const { phrasePt, translationDe, ctaText, imageUrl, audioUrl } = body;
  const exampleSentence = body.exampleSentence?.trim() || undefined;

  const missing = [
    !phrasePt?.trim() && "frase em português",
    !translationDe?.trim() && "tradução em alemão",
    !ctaText?.trim() && "texto de CTA",
    !imageUrl && "imagem",
    !audioUrl && "áudio",
  ].filter(Boolean);

  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Campos faltando: ${missing.join(", ")}.` },
      { status: 400 }
    );
  }

  const origin = request.nextUrl.origin;
  const inputProps = {
    phrasePt: phrasePt!.trim(),
    translationDe: translationDe!.trim(),
    exampleSentence,
    ctaText: ctaText!.trim(),
    imageUrl: toAbsolute(origin, imageUrl!),
    audioUrl: toAbsolute(origin, audioUrl!),
  };

  try {
    const serveUrl = await getServeUrl();
    const browserExecutable = getBrowserExecutable();
    const chromiumOptions = getChromiumOptions();

    const composition = await selectComposition({
      serveUrl,
      id: compositionId,
      inputProps,
      browserExecutable,
      chromiumOptions,
    });

    await fs.mkdir(RENDERS_DIR, { recursive: true });
    const renderId = crypto.randomUUID();
    const outputLocation = path.join(RENDERS_DIR, `${renderId}.mp4`);

    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation,
      inputProps,
      browserExecutable,
      chromiumOptions,
    });

    return NextResponse.json({ downloadUrl: `/api/renders/${renderId}` });
  } catch (error) {
    console.error("Render failed", error);
    const message = error instanceof Error ? error.message : "Erro desconhecido.";
    return NextResponse.json(
      { error: `Falha ao gerar o vídeo: ${message}` },
      { status: 500 }
    );
  }
}
