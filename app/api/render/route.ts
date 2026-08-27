import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { getServeUrl, getBrowserExecutable, getChromiumOptions } from "@/lib/remotionBundle";
import { templates, type TemplateId } from "@/remotion/templateRegistry";

export const runtime = "nodejs";
// Rendering a 20s vertical video can take a little while on a cold start
// (webpack bundle + headless browser + encode) — give it room.
export const maxDuration = 300;

const RENDERS_DIR = path.join(process.cwd(), "renders");
const MIN_LIST_ITEMS = 3;
const MAX_LIST_ITEMS = 5;

type RenderBody = {
  templateId?: string;
  imageUrl?: string;
  audioUrl?: string;
  items?: { phrasePt?: string; translationDe?: string }[];
  [key: string]: unknown;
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

  const templateId = body.templateId as TemplateId | undefined;
  const meta = templateId ? templates[templateId] : undefined;
  if (!meta) {
    return NextResponse.json({ error: "Template inválido." }, { status: 400 });
  }

  const { imageUrl, audioUrl } = body;

  const missing: string[] = [];
  for (const f of meta.fields) {
    if (!f.optional && !String(body[f.key] ?? "").trim()) missing.push(f.label.toLowerCase());
  }
  if (!imageUrl) missing.push("imagem");
  if (!audioUrl) missing.push("áudio");

  let items: { phrasePt: string; translationDe: string }[] = [];
  if (meta.hasItems) {
    const rawItems = Array.isArray(body.items) ? body.items : [];
    items = rawItems
      .map((it) => ({ phrasePt: (it.phrasePt ?? "").trim(), translationDe: (it.translationDe ?? "").trim() }))
      .filter((it) => it.phrasePt && it.translationDe);
    if (items.length < MIN_LIST_ITEMS) {
      missing.push(`pelo menos ${MIN_LIST_ITEMS} itens completos`);
    } else if (items.length > MAX_LIST_ITEMS) {
      items = items.slice(0, MAX_LIST_ITEMS);
    }
  }

  if (missing.length > 0) {
    return NextResponse.json({ error: `Campos faltando: ${missing.join(", ")}.` }, { status: 400 });
  }

  const origin = request.nextUrl.origin;
  const inputProps: Record<string, unknown> = {
    imageUrl: toAbsolute(origin, imageUrl!),
    audioUrl: toAbsolute(origin, audioUrl!),
  };
  for (const f of meta.fields) {
    const raw = String(body[f.key] ?? "").trim();
    if (raw || !f.optional) inputProps[f.key] = raw;
  }
  if (meta.hasItems) inputProps.items = items;

  try {
    const serveUrl = await getServeUrl();
    const browserExecutable = getBrowserExecutable();
    const chromiumOptions = getChromiumOptions();

    const composition = await selectComposition({
      serveUrl,
      id: meta.compositionId,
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
    return NextResponse.json({ error: `Falha ao gerar o vídeo: ${message}` }, { status: 500 });
  }
}
