"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { Player as PlayerComponent } from "@remotion/player";
import styles from "./page.module.css";
import { PhraseVideo, phraseVideoDefaults } from "@/remotion/PhraseVideo";
import { video } from "@/remotion/theme";

// The Remotion Player touches browser-only APIs, so it must never be
// server-rendered. next/dynamic erases Player's generics, so we cast it
// back to its real (generic) type for the JSX usage below.
const Player = dynamic(() => import("@remotion/player").then((m) => m.Player), {
  ssr: false,
}) as unknown as typeof PlayerComponent;

type UploadKind = "image" | "audio";

type UploadState = {
  url: string | null;
  fileName: string | null;
  uploading: boolean;
  error: string | null;
};

const emptyUpload: UploadState = {
  url: null,
  fileName: null,
  uploading: false,
  error: null,
};

async function uploadFile(kind: UploadKind, file: File): Promise<string> {
  const formData = new FormData();
  formData.append("kind", kind);
  formData.append("file", file);

  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Falha no upload.");
  }
  return data.url as string;
}

export default function Page() {
  const [phrasePt, setPhrasePt] = useState("");
  const [translationDe, setTranslationDe] = useState("");
  const [exampleSentence, setExampleSentence] = useState("");
  const [ctaText, setCtaText] = useState("");

  const [image, setImage] = useState<UploadState>(emptyUpload);
  const [audio, setAudio] = useState<UploadState>(emptyUpload);

  const [rendering, setRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleUpload = async (kind: UploadKind, file: File) => {
    const setState = kind === "image" ? setImage : setAudio;
    setState({ url: null, fileName: file.name, uploading: true, error: null });
    try {
      const url = await uploadFile(kind, file);
      setState({ url, fileName: file.name, uploading: false, error: null });
    } catch (err) {
      setState({
        url: null,
        fileName: file.name,
        uploading: false,
        error: err instanceof Error ? err.message : "Falha no upload.",
      });
    }
  };

  const canGenerate =
    phrasePt.trim() &&
    translationDe.trim() &&
    ctaText.trim() &&
    image.url &&
    audio.url &&
    !rendering;

  const inputProps = useMemo(
    () => ({
      phrasePt: phrasePt.trim() || phraseVideoDefaults.phrasePt,
      translationDe: translationDe.trim() || phraseVideoDefaults.translationDe,
      exampleSentence: exampleSentence.trim() || undefined,
      ctaText: ctaText.trim() || phraseVideoDefaults.ctaText,
      imageUrl: image.url || "",
      audioUrl: audio.url || "",
    }),
    [phrasePt, translationDe, exampleSentence, ctaText, image.url, audio.url]
  );

  const handleGenerate = async () => {
    setRendering(true);
    setRenderError(null);
    setDownloadUrl(null);
    try {
      const res = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phrasePt: phrasePt.trim(),
          translationDe: translationDe.trim(),
          exampleSentence: exampleSentence.trim() || undefined,
          ctaText: ctaText.trim(),
          imageUrl: image.url,
          audioUrl: audio.url,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Falha ao gerar o vídeo.");
      }
      setDownloadUrl(data.downloadUrl);
    } catch (err) {
      setRenderError(err instanceof Error ? err.message : "Falha ao gerar o vídeo.");
    } finally {
      setRendering(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.logoBadge}>E</div>
        <span className={styles.title}>
          Easy<span className={styles.titleAccent}>Portuguese</span> Video Generator
        </span>
        <span className={styles.tag}>Ferramenta interna</span>
      </div>
      <p className={styles.subtitle}>
        Gera um vídeo vertical (9:16, ~20s) para Reels e TikTok a partir de uma frase em
        português. Ferramenta privada — não publica nada e não se conecta ao site.
      </p>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Conteúdo</h2>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="phrasePt">
              Frase em português
            </label>
            <input
              id="phrasePt"
              className={styles.input}
              value={phrasePt}
              onChange={(e) => setPhrasePt(e.target.value)}
              placeholder="Bora resolver isso."
              maxLength={80}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="translationDe">
              Tradução em alemão
            </label>
            <input
              id="translationDe"
              className={styles.input}
              value={translationDe}
              onChange={(e) => setTranslationDe(e.target.value)}
              placeholder="Lass uns das klären."
              maxLength={90}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="exampleSentence">
              Frase de exemplo <span className={styles.optional}>(opcional)</span>
            </label>
            <textarea
              id="exampleSentence"
              className={styles.textarea}
              value={exampleSentence}
              onChange={(e) => setExampleSentence(e.target.value)}
              placeholder="Calma, bora resolver isso com café primeiro."
              maxLength={140}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="ctaText">
              Texto de CTA final
            </label>
            <input
              id="ctaText"
              className={styles.input}
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
              placeholder="Aprenda português com confiança."
              maxLength={80}
            />
          </div>

          <div className={styles.divider} />

          <h2 className={styles.sectionTitle}>Mídia</h2>

          <div className={styles.field}>
            <label className={styles.label}>Imagem ou ilustração</label>
            <div className={styles.uploadRow}>
              <label className={styles.uploadButton}>
                {image.url ? "Trocar imagem" : "Escolher imagem"}
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
                  className={styles.hiddenInput}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUpload("image", file);
                  }}
                />
              </label>
              {image.url ? <img className={styles.thumb} src={image.url} alt="" /> : null}
              <span
                className={
                  image.url ? `${styles.uploadStatus} ${styles.uploadStatusOk}` : styles.uploadStatus
                }
              >
                {image.uploading
                  ? "Enviando…"
                  : image.error
                  ? image.error
                  : image.url
                  ? image.fileName
                  : "PNG, JPG ou WEBP"}
              </span>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Áudio (MP3)</label>
            <div className={styles.uploadRow}>
              <label className={styles.uploadButton}>
                {audio.url ? "Trocar áudio" : "Escolher MP3"}
                <input
                  type="file"
                  accept=".mp3,audio/mpeg"
                  className={styles.hiddenInput}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUpload("audio", file);
                  }}
                />
              </label>
              <span
                className={
                  audio.url ? `${styles.uploadStatus} ${styles.uploadStatusOk}` : styles.uploadStatus
                }
              >
                {audio.uploading
                  ? "Enviando…"
                  : audio.error
                  ? audio.error
                  : audio.url
                  ? audio.fileName
                  : "Arquivo .mp3"}
              </span>
            </div>
            {audio.url ? (
              <audio controls src={audio.url} style={{ width: "100%", marginTop: 10 }} />
            ) : null}
          </div>

          <div className={styles.divider} />

          <button className={styles.generateButton} disabled={!canGenerate} onClick={handleGenerate}>
            {rendering ? "Gerando vídeo… isso pode levar 1–2 minutos" : "Gerar MP4"}
          </button>

          {renderError ? <div className={styles.errorBox}>{renderError}</div> : null}

          {downloadUrl ? (
            <div className={styles.downloadBox}>
              <a className={styles.downloadLink} href={downloadUrl} download>
                Baixar MP4
              </a>
            </div>
          ) : null}
        </div>

        <div className={styles.previewCol}>
          <div className={styles.playerFrame}>
            <Player<any, typeof inputProps>
              component={PhraseVideo}
              inputProps={inputProps}
              durationInFrames={video.durationInFrames}
              fps={video.fps}
              compositionWidth={video.width}
              compositionHeight={video.height}
              style={{ width: "100%", height: "100%" }}
              controls
              loop
              autoPlay
            />
          </div>
          <p className={styles.previewHint}>
            Preview ao vivo. Preencha frase, tradução, CTA, imagem e áudio para ver o vídeo
            completo antes de gerar o MP4 final.
          </p>
        </div>
      </div>
    </div>
  );
}
