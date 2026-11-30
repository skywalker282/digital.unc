export const locales = ["fr", "en", "ln", "sw", "kg", "lu"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ln: "Lingála",
  sw: "Kiswahili",
  kg: "Kikongo",
  lu: "Tshiluba",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
