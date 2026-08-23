/**
 * Plain-data catalog of every template — no React/JSX here, so this file
 * is safe to import from server-only code (the render API route) as well
 * as the client form, the same way each template's own constants.ts
 * already keeps composition ids out of React-bearing files.
 *
 * The actual React compositions live in remotion/PhraseVideo.tsx,
 * remotion/quickTip/, remotion/list/, remotion/mistake/ — imported only
 * from Root.tsx (Remotion) and app/page.tsx (client Player).
 */

export type TemplateId = "dialogue" | "quickTip" | "list" | "mistake";

export type SimpleFieldDef = {
  key: string;
  label: string;
  kind: "text" | "textarea";
  placeholder: string;
  maxLength: number;
  optional?: boolean;
};

export type TemplateMeta = {
  id: TemplateId;
  compositionId: string;
  label: string;
  description: string;
  durationLabel: string;
  /** Scalar text fields. The "list" template's `items` array is handled
   * separately by the UI/API — not represented here. */
  fields: SimpleFieldDef[];
  hasItems?: boolean;
};

export const templates: Record<TemplateId, TemplateMeta> = {
  dialogue: {
    id: "dialogue",
    compositionId: "PhraseVideo",
    label: "Diálogo didático",
    description: "Gancho, expressão principal, mini diálogo, retomada e CTA.",
    durationLabel: "~20s",
    fields: [
      { key: "hookDe", label: "Gancho (alemão)", kind: "textarea", placeholder: "Du hast deinen Namen gesagt. Und jetzt?", maxLength: 120 },
      { key: "mainExpressionPt", label: "Expressão principal (português)", kind: "text", placeholder: "E você?", maxLength: 60 },
      { key: "mainExpressionDe", label: "Tradução (alemão)", kind: "text", placeholder: "Und du?", maxLength: 70 },
      { key: "speakerALine", label: "Fala da pessoa A", kind: "textarea", placeholder: "Eu me chamo Anna. E você?", maxLength: 120 },
      { key: "speakerBLine", label: "Fala da pessoa B", kind: "textarea", placeholder: "Eu sou o Lukas.", maxLength: 120 },
      { key: "ctaText", label: "Texto de CTA final", kind: "text", placeholder: "Lerne, dich auf Portugiesisch vorzustellen.", maxLength: 100 },
    ],
  },
  quickTip: {
    id: "quickTip",
    compositionId: "QuickTipVideo",
    label: "Dica rápida",
    description: "\"Você sabia?\" — uma curiosidade rápida, sem diálogo.",
    durationLabel: "~15s",
    fields: [
      { key: "hookText", label: "Gancho", kind: "text", placeholder: "Você sabia?", maxLength: 60 },
      { key: "tipText", label: "Dica / curiosidade", kind: "textarea", placeholder: "\"Saudade\" não tem tradução exata em alemão.", maxLength: 140 },
      { key: "explanationText", label: "Explicação", kind: "textarea", placeholder: "É sentir falta de algo com carinho pela lembrança dele.", maxLength: 160, optional: true },
      { key: "ctaText", label: "Texto de CTA final", kind: "text", placeholder: "Aprenda mais curiosidades do português.", maxLength: 100 },
    ],
  },
  list: {
    id: "list",
    compositionId: "ListVideo",
    label: "Lista / comparação",
    description: "\"3 formas de dizer X\" — um título e 3 a 5 itens, revelados em sequência.",
    durationLabel: "varia com o nº de itens",
    fields: [
      { key: "introTitle", label: "Título", kind: "text", placeholder: "3 formas de dizer \"oi\" em português", maxLength: 100 },
      { key: "ctaText", label: "Texto de CTA final", kind: "text", placeholder: "Aprenda mais expressões do dia a dia.", maxLength: 100 },
    ],
    hasItems: true,
  },
  mistake: {
    id: "mistake",
    compositionId: "MistakeVideo",
    label: "Erro comum / correção",
    description: "Mostra o erro típico e a correção, lado a lado, com contraste visual.",
    durationLabel: "~16s",
    fields: [
      { key: "wrongText", label: "Frase errada", kind: "textarea", placeholder: "Eu sou 25 anos.", maxLength: 100 },
      { key: "correctText", label: "Frase certa", kind: "textarea", placeholder: "Eu tenho 25 anos.", maxLength: 100 },
      { key: "explanationText", label: "Explicação", kind: "textarea", placeholder: "Em português, idade se diz com \"ter\", não com \"ser\".", maxLength: 160, optional: true },
      { key: "ctaText", label: "Texto de CTA final", kind: "text", placeholder: "Aprenda a evitar esse erro comum.", maxLength: 100 },
    ],
  },
};

export const templateList: TemplateMeta[] = Object.values(templates);
