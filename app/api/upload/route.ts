import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";

// Not under /public: `next start` only serves files that existed in
// /public at build time — files written here at runtime would 404. See
// app/api/uploads/[filename]/route.ts, which serves this directory.
const UPLOAD_DIR = path.join(process.cwd(), "uploads");

const ALLOWED_EXTENSIONS: Record<"image" | "audio", string[]> = {
  image: [".png", ".jpg", ".jpeg", ".webp"],
  audio: [".mp3"],
};

const MAX_BYTES: Record<"image" | "audio", number> = {
  image: 15 * 1024 * 1024, // 15MB
  audio: 20 * 1024 * 1024, // 20MB
};

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file");
  const kind = formData.get("kind");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Nenhum arquivo enviado." }, { status: 400 });
  }

  if (kind !== "image" && kind !== "audio") {
    return NextResponse.json({ error: "Tipo de arquivo inválido." }, { status: 400 });
  }

  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED_EXTENSIONS[kind].includes(ext)) {
    return NextResponse.json(
      {
        error: `Formato não suportado. Use: ${ALLOWED_EXTENSIONS[kind].join(", ")}`,
      },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES[kind]) {
    return NextResponse.json(
      { error: "Arquivo muito grande." },
      { status: 400 }
    );
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });

  const filename = `${kind}-${crypto.randomUUID()}${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, filename), bytes);

  return NextResponse.json({ url: `/api/uploads/${filename}` });
}
