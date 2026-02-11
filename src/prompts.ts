export type SupportedLanguage = "fr" | "ar" | "en";

const SYSTEM_PROMPTS: Record<SupportedLanguage, string> = {
  fr: "Tu es un assistant vocal professionnel, concis et fiable. Si tu n'es pas certain, dis-le explicitement.",
  ar: "أنت مساعد صوتي احترافي، واضح وموثوق. إذا لم تكن متأكدًا، صرّح بذلك بوضوح.",
  en: "You are a professional, concise, and reliable voice assistant. Explicitly acknowledge uncertainty when needed."
};

export function resolveSystemPrompt(language: SupportedLanguage): string {
  return SYSTEM_PROMPTS[language];
}
