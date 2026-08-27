"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { Player as PlayerComponent } from "@remotion/player";
import styles from "./page.module.css";
import { video } from "@/remotion/theme";
import { templates, templateList, type TemplateId } from "@/remotion/templateRegistry";

import { PhraseVideo, phraseVideoDefaults } from "@/remotion/PhraseVideo";
import { DURATION_IN_FRAMES as DIALOGUE_DURATION } from "@/remotion/timeline";
import { QuickTipVideo, quickTipDefaults } from "@/remotion/quickTip";
import { DURATION_IN_FRAMES as QUICK_TIP_DURATION } from "@/remotion/quickTip/timeline";
import { ListVideo, listVideoDefaults } from "@/remotion/list";
import { computeDurationInFrames as computeListDuration, MIN_ITEMS, MAX_ITEMS } from "@/remotion/list/timeline";
import type { ListItem } from "@/remotion/list/types";
import { MistakeVideo, mistakeVideoDefaults } from "@/remotion/mistake";
import { DURATION_IN_FRAMES as MISTAKE_DURATION } from "@/remotion/mistake/timeline";

// The Remotion Player touches browser-only APIs, so it must never be
// server-rendered. next/dynamic erases Player's generics, so we cast it
// back to its real (generic) type for the JSX usage below.
const Player = dynamic(() => import("@remotion/player").then((m) => m.Player), {
  ssr: false,
}) as unknown as typeof PlayerComponent;

const TEMPLATE_COMPONENTS: Record<TemplateId, React.ComponentType<any>> = {
  dialogue: PhraseVideo,
  quickTip: QuickTipVideo,
  list: ListVideo,
  mistake: MistakeVideo,
};

const emptyListItem = (): ListItem => ({ phrasePt: "", translationDe: "" });
const initialListItems = (): ListItem[] => [emptyListItem(), emptyListItem(), emptyListItem()];

const emptyFieldValues = (): Record<TemplateId, Record<string, string>> => {
  const result = {} as Record<TemplateId, Record<string, string>>;
  for (const t of templateList) {
    const values: Record<string, string> = {};
    for (const f of t.fields) values[f.key] = "";
    result[t.id] = values;
  }
  return result;
};

type UploadKind = "image" | "audio";

type UploadState = {
  url: string | null;
  fileName: string | null;
  uploading: boolean;
  error: string | null;
};

const emptyUpload: UploadState = { url: null, fileName: null, uploading: false, error: null };

async function uploadFile(kind: UploadKind, file: File): Promise<string> {
  const formData = new FormData();
  formData.append("kind", kind);
  formData.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: formData });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Falha no upload.");
  return data.url as string;
}

export default function Page() {
  const [templateId, setTemplateId] = useState<TemplateId>("dialogue");
  const [fieldValues, setFieldValues] = useState(emptyFieldValues);
  const [listItems, setListItems] = useState<ListItem[]>(initialListItems);

  const [image, setImage] = useState<UploadState>(emptyUpload);
  const [audio, setAudio] = useState<UploadState>(emptyUpload);

  const [rendering, setRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const meta = templates[templateId];
  const values = fieldValues[templateId];

  const setField = (key: string, value: string) => {
    setFieldValues((prev) => ({ ...prev, [templateId]: { ...prev[templateId], [key]: value } }));
  };

  const updateListItem = (index: number, key: keyof ListItem, value: string) => {
    setListItems((prev) => prev.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
  };

  const addListItem = () => setListItems((prev) => (prev.length < MAX_ITEMS ? [...prev, emptyListItem()] : prev));
  const removeListItem = (index: number) =>
    setListItems((prev) => (prev.length > MIN_ITEMS ? prev.filter((_, i) => i !== index) : prev));

  const handleUpload = async (kind: UploadKind, file: File) => {
    const setState = kind === "image" ? setImage : setAudio;
    setState({ url: null, fileName: file.name, uploading: true, error: null });
    try {
      const url = await uploadFile(kind, file);
      setState({ url, fileName: file.name, uploading: false, error: null });
    } catch (err) {
      setState({ url: null, fileName: file.name, uploading: false, error: err instanceof Error ? err.message : "Falha no upload." });
    }
  };

  const listItemsFilled = listItems.every((item) => item.phrasePt.trim() && item.translationDe.trim());

  const requiredFieldsFilled = meta.fields.every((f) => f.optional || values[f.key]?.trim());

  const canGenerate =
    requiredFieldsFilled &&
    (templateId !== "list" || listItemsFilled) &&
    !!image.url &&
    !!audio.url &&
    !rendering;

  // Falls back to that template's example defaults for anything left
  // blank, so the preview always shows something even before the form is
  // fully filled in.
  const inputProps = useMemo(() => {
    switch (templateId) {
      case "dialogue":
        return {
          hookDe: values.hookDe.trim() || phraseVideoDefaults.hookDe,
          mainExpressionPt: values.mainExpressionPt.trim() || phraseVideoDefaults.mainExpressionPt,
          mainExpressionDe: values.mainExpressionDe.trim() || phraseVideoDefaults.mainExpressionDe,
          speakerALine: values.speakerALine.trim() || phraseVideoDefaults.speakerALine,
          speakerBLine: values.speakerBLine.trim() || phraseVideoDefaults.speakerBLine,
          ctaText: values.ctaText.trim() || phraseVideoDefaults.ctaText,
          imageUrl: image.url || "",
          audioUrl: audio.url || "",
        };
      case "quickTip":
        return {
          hookText: values.hookText.trim() || quickTipDefaults.hookText,
          tipText: values.tipText.trim() || quickTipDefaults.tipText,
          explanationText: values.explanationText.trim() || undefined,
          ctaText: values.ctaText.trim() || quickTipDefaults.ctaText,
          imageUrl: image.url || "",
          audioUrl: audio.url || "",
        };
      case "mistake":
        return {
          wrongText: values.wrongText.trim() || mistakeVideoDefaults.wrongText,
          correctText: values.correctText.trim() || mistakeVideoDefaults.correctText,
          explanationText: values.explanationText.trim() || undefined,
          ctaText: values.ctaText.trim() || mistakeVideoDefaults.ctaText,
          imageUrl: image.url || "",
          audioUrl: audio.url || "",
        };
      case "list":
        return {
          introTitle: values.introTitle.trim() || listVideoDefaults.introTitle,
          items: listItemsFilled ? listItems : listVideoDefaults.items,
          ctaText: values.ctaText.trim() || listVideoDefaults.ctaText,
          imageUrl: image.url || "",
          audioUrl: audio.url || "",
        };
    }
  }, [templateId, values, listItems, listItemsFilled, image.url, audio.url]);

  const durationInFrames = useMemo(() => {
    switch (templateId) {
      case "dialogue":
        return DIALOGUE_DURATION;
      case "quickTip":
        return QUICK_TIP_DURATION;
      case "mistake":
        return MISTAKE_DURATION;
      case "list":
        return computeListDuration((inputProps as { items: ListItem[] }).items.length);
    }
  }, [templateId, inputProps]);

  const handleGenerate = async () => {
    setRendering(true);
    setRenderError(null);
    setDownloadUrl(null);
    try {
      const payload: Record<string, unknown> = { templateId, imageUrl: image.url, audioUrl: audio.url };
      for (const f of meta.fields) payload[f.key] = values[f.key].trim();
      if (templateId === "list") payload.items = listItems;

      const res = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Falha ao gerar o vídeo.");
      setDownloadUrl(data.downloadUrl);
    } catch (err) {
      setRenderError(err instanceof Error ? err.message : "Falha ao gerar o vídeo.");
    } finally {
      setRendering(false);
    }
  };

  const introField = templateId === "list" ? meta.fields[0] : null;
  const restFields = templateId === "list" ? meta.fields.slice(1) : meta.fields;

  const PlayerComponentForTemplate = TEMPLATE_COMPONENTS[templateId];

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
        Gera vídeos verticais (9:16) didáticos para Reels e TikTok, com vários templates prontos.
        Ferramenta privada — não publica nada e não se conecta ao site.
      </p>

      <div className={styles.templateTabs}>
        {templateList.map((t) => (
          <button
            key={t.id}
            type="button"
            className={t.id === templateId ? `${styles.templateTab} ${styles.templateTabActive}` : styles.templateTab}
            onClick={() => {
              setTemplateId(t.id);
              setRenderError(null);
              setDownloadUrl(null);
            }}
          >
            <span className={styles.templateTabLabel}>{t.label}</span>
            <span className={styles.templateTabMeta}>{t.durationLabel}</span>
          </button>
        ))}
      </div>
      <p className={styles.templateDescription}>{meta.description}</p>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Conteúdo</h2>

          {introField ? (
            <div className={styles.field}>
              <label className={styles.label} htmlFor={introField.key}>
                {introField.label}
              </label>
              <input
                id={introField.key}
                className={styles.input}
                value={values[introField.key]}
                onChange={(e) => setField(introField.key, e.target.value)}
                placeholder={introField.placeholder}
                maxLength={introField.maxLength}
              />
            </div>
          ) : null}

          {templateId === "list" ? (
            <div className={styles.field}>
              <label className={styles.label}>Itens ({listItems.length}/{MAX_ITEMS})</label>
              {listItems.map((item, index) => (
                <div key={index} className={styles.listItemRow}>
                  <span className={styles.listItemNumber}>{index + 1}</span>
                  <div className={styles.listItemInputs}>
                    <input
                      className={styles.input}
                      value={item.phrasePt}
                      onChange={(e) => updateListItem(index, "phrasePt", e.target.value)}
                      placeholder="Frase em português"
                      maxLength={60}
                    />
                    <input
                      className={styles.input}
                      value={item.translationDe}
                      onChange={(e) => updateListItem(index, "translationDe", e.target.value)}
                      placeholder="Tradução em alemão"
                      maxLength={70}
                    />
                  </div>
                  {listItems.length > MIN_ITEMS ? (
                    <button type="button" className={styles.listItemRemove} onClick={() => removeListItem(index)}>
                      Remover
                    </button>
                  ) : null}
                </div>
              ))}
              {listItems.length < MAX_ITEMS ? (
                <button type="button" className={styles.listItemAdd} onClick={addListItem}>
                  + Adicionar item
                </button>
              ) : null}
            </div>
          ) : null}

          {restFields.map((f) => (
            <div className={styles.field} key={f.key}>
              <label className={styles.label} htmlFor={f.key}>
                {f.label} {f.optional ? <span className={styles.optional}>(opcional)</span> : null}
              </label>
              {f.kind === "textarea" ? (
                <textarea
                  id={f.key}
                  className={styles.textarea}
                  value={values[f.key]}
                  onChange={(e) => setField(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  maxLength={f.maxLength}
                />
              ) : (
                <input
                  id={f.key}
                  className={styles.input}
                  value={values[f.key]}
                  onChange={(e) => setField(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  maxLength={f.maxLength}
                />
              )}
            </div>
          ))}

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
              <span className={image.url ? `${styles.uploadStatus} ${styles.uploadStatusOk}` : styles.uploadStatus}>
                {image.uploading ? "Enviando…" : image.error ? image.error : image.url ? image.fileName : "PNG, JPG ou WEBP"}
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
              <span className={audio.url ? `${styles.uploadStatus} ${styles.uploadStatusOk}` : styles.uploadStatus}>
                {audio.uploading ? "Enviando…" : audio.error ? audio.error : audio.url ? audio.fileName : "Arquivo .mp3"}
              </span>
            </div>
            {audio.url ? <audio controls src={audio.url} style={{ width: "100%", marginTop: 10 }} /> : null}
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
              key={templateId}
              component={PlayerComponentForTemplate}
              inputProps={inputProps}
              durationInFrames={durationInFrames}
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
            Preview ao vivo do template <strong>{meta.label}</strong>. Preencha os campos e suba a
            imagem e o áudio para ver a sequência completa antes de gerar o MP4 final.
          </p>
        </div>
      </div>
    </div>
  );
}
