export const historyEvents = [
  {
    year: "2010",
    date: "19 juin 2010",
    category: "Fondation",
    title: "Reconnaissance officielle de l’UNC",
    text: "L’Union pour la Nation Congolaise est agréée par l’arrêté ministériel n°111 du 19 juin 2010.",
    source: "Arrêté ministériel n°111 du 19 juin 2010",
  },
  {
    year: "2011",
    date: "28 novembre 2011",
    category: "Élections",
    title: "Vital Kamerhe investit aux élections présidentielles",
    text: "Le candidat recueille 1 403 372 voix, soit 7,74 %, et se classe troisième au niveau national.",
    source: "Résultats de la CENI, élection présidentielle de 2011",
  },
  {
    year: "2018",
    date: "Élection présidentielle",
    category: "Alliance politique",
    title: "Participation à la coalition Cap pour le changement",
    text: "L’UNC soutient la candidature de Félix Tshisekedi au sein de la coalition CACH.",
    source: "Résultats officiels de l’élection présidentielle de 2018",
  },
  {
    year: "2019",
    date: "Mai 2019",
    category: "Responsabilité institutionnelle",
    title: "Une participation aux responsabilités nationales",
    text: "Vital Kamerhe devient directeur de cabinet du président de la République.",
    source: "Communication officielle de la Présidence",
  },
  {
    year: "2023",
    date: "Août 2023",
    category: "Alliance politique",
    title: "L’UNC confirme son soutien présidentiel",
    text: "Le parti soutient la candidature de Félix Tshisekedi pour l’élection présidentielle.",
    source: "Déclaration publique de Vital Kamerhe, août 2023",
  },
  {
    year: "2024",
    date: "22 mai 2024",
    category: "Responsabilité institutionnelle",
    title: "Vital Kamerhe élu président de l’Assemblée nationale",
    text: "Vital Kamerhe est élu président de l’Assemblée nationale, chambre basse du Parlement.",
    source: "Assemblée nationale de la RDC",
  },
];

import type { Locale } from "@/i18n/config";

const historyTranslations: Partial<Record<Locale, Record<string, { category?: string; title?: string; text?: string }>>> = {
  en: {
    "2010": { category: "Foundation", title: "Official recognition of UNC", text: "The Union for the Congolese Nation was recognized by ministerial order No. 111 of June 19, 2010." },
    "2011": { category: "Elections", title: "Vital Kamerhe enters the presidential election", text: "The candidate received 1,403,372 votes, 7.74%, ranking third nationally." },
    "2018": { category: "Political alliance", title: "Participation in the Cap for Change coalition", text: "UNC supported Félix Tshisekedi's candidacy within the CACH coalition." },
    "2019": { category: "Institutional responsibility", title: "Participation in national responsibilities", text: "Vital Kamerhe became Chief of Staff to the President of the Republic." },
    "2023": { category: "Political alliance", title: "UNC confirms its presidential support", text: "The party supported Félix Tshisekedi’s candidacy in the presidential election." },
    "2024": { category: "Institutional responsibility", title: "Vital Kamerhe elected President of the National Assembly", text: "Vital Kamerhe was elected President of the National Assembly, the lower house of Parliament." },
  },
  ln: {
    "2010": { category: "Fondation", title: "Boyambi ya UNC", text: "Union pour la Nation Congolaise eandami na arrêté ministériel n°111 ya 19 juin 2010." },
  },
};

export function getLocalizedHistory(locale: Locale) {
  const translations = historyTranslations[locale];
  if (!translations) return historyEvents;
  return historyEvents.map((event) => ({ ...event, ...translations[event.year] }));
}
