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
    date: "19 août 2023",
    category: "Révision statutaire",
    title: "Le 3e Congrès modifie les Statuts de l’UNC",
    text: "Réunis le 19 août 2023, les membres adoptent des Statuts qui précisent l’idéologie, la doctrine, les engagements et les principes fondamentaux du Parti.",
    source: "Statuts de l’UNC modifiés par le 3e Congrès, 19 août 2023",
  },
  {
    year: "2024",
    date: "22 mai 2024",
    category: "Responsabilité institutionnelle",
    title: "Vital Kamerhe élu président de l’Assemblée nationale",
    text: "Vital Kamerhe est élu président de l’Assemblée nationale, chambre basse du Parlement.",
    source: "Assemblée nationale de la RDC",
  },
] as const;

import type { Locale } from "@/i18n/config";

type HistoryTranslation = {
  date: string;
  category: string;
  title: string;
  text: string;
  source: string;
};

type HistoryYear = (typeof historyEvents)[number]["year"];

const historyTranslations: Record<
  Exclude<Locale, "fr">,
  Record<HistoryYear, HistoryTranslation>
> = {
  en: {
    "2010": { date: "June 19, 2010", category: "Foundation", title: "Official recognition of UNC", text: "The Union for the Congolese Nation was officially recognized by Ministerial Order No. 111 of June 19, 2010.", source: "Ministerial Order No. 111 of June 19, 2010" },
    "2011": { date: "November 28, 2011", category: "Elections", title: "Vital Kamerhe ran in the presidential election", text: "The candidate received 1,403,372 votes, or 7.74%, placing third nationwide.", source: "CENI results, 2011 presidential election" },
    "2018": { date: "Presidential election", category: "Political alliance", title: "Participation in the Cap for Change coalition", text: "UNC supported Félix Tshisekedi’s candidacy within the CACH coalition.", source: "Official results of the 2018 presidential election" },
    "2019": { date: "May 2019", category: "Institutional responsibility", title: "Taking on national responsibilities", text: "Vital Kamerhe became Chief of Staff to the President of the Republic.", source: "Official communication from the Presidency" },
    "2023": { date: "August 19, 2023", category: "Statutory revision", title: "The 3rd Congress amends the UNC Statutes", text: "Meeting on August 19, 2023, members adopt revised Statutes that define the party’s ideology, doctrine, commitments and fundamental principles.", source: "UNC Statutes amended by the 3rd Congress, August 19, 2023" },
    "2024": { date: "May 22, 2024", category: "Institutional responsibility", title: "Vital Kamerhe elected President of the National Assembly", text: "Vital Kamerhe was elected President of the National Assembly, the lower house of Parliament.", source: "National Assembly of the DRC" },
  },
  ln: {
    "2010": { date: "Mokolo 19 ya sanza ya motoba 2010", category: "Ntina ya mobongo", title: "Boyambi ya UNC na mayele", text: "Union pour la Nation Congolaise ebandaki na boyambi ya arrêté ministériel n°111 ya mokolo 19 ya sanza ya motoba 2010.", source: "Arrêté ministériel n°111 ya mokolo 19 ya sanza ya motoba 2010" },
    "2011": { date: "Mokolo 28 ya sanza ya zomi na moko 2011", category: "Bapɔ́lɔmɛ", title: "Vital Kamerhe azwaki nzela na bopesi ya mokonzi", text: "Mokandida azwaki makomi 1 403 372, elingi koloba 7,74 %, mpe azalaki ya misato na ekolo mobimba.", source: "Baresultat ya CENI, bopɔlɔ ya mokonzi 2011" },
    "2018": { date: "Bopɔlɔ ya mokonzi", category: "Boyokani ya politiki", title: "Kozala na boyokani Cap pour le changement", text: "UNC esimbaki kandidatɛ Félix Tshisekedi na kati ya boyokani CACH.", source: "Baresultat ya sembo ya bopɔlɔ ya mokonzi 2018" },
    "2019": { date: "Sanza ya mitano 2019", category: "Mosala ya Leta", title: "Kozala na misala ya mokolo moko", text: "Vital Kamerhe akómaki mokambi ya biro ya mokonzi wa Republiki.", source: "Sango ya sembo ya Présidence" },
    "2023": { date: "19 sanza ya mwambe 2023", category: "Bobongisi ya Statuts", title: "Kongres ya misato ebongoli Statuts ya UNC", text: "Na 19 sanza ya mwambe 2023, Kongres ya misato endimaki Statuts ya sika oyo elobeli ideoloji, doctrine, komipesa mpe mibeko ya ntina ya Parti.", source: "Statuts ya UNC ebongolami na Kongres ya misato, 19 sanza ya mwambe 2023" },
    "2024": { date: "Mokolo 22 ya sanza ya mitano 2024", category: "Mosala ya Leta", title: "Vital Kamerhe apɔlɔmi mokambi ya Assemblée nationale", text: "Vital Kamerhe apɔlɔmi mokambi ya Assemblée nationale, ndako ya se ya Parlement.", source: "Assemblée nationale ya RDC" },
  },
  sw: {
    "2010": { date: "19 Juni 2010", category: "Uanzilishi", title: "UNC itambuliwa rasmi", text: "Umoja wa Taifa wa Kongo ulitambuliwa rasmi kwa Amri ya Wizara namba 111 ya tarehe 19 Juni 2010.", source: "Amri ya Wizara namba 111 ya tarehe 19 Juni 2010" },
    "2011": { date: "28 Novemba 2011", category: "Uchaguzi", title: "Vital Kamerhe anashiriki katika uchaguzi wa urais", text: "Mgombea alipata kura 1,403,372, yaani asilimia 7.74, akishika nafasi ya tatu nchini.", source: "Matokeo ya CENI, uchaguzi wa urais wa 2011" },
    "2018": { date: "Uchaguzi wa urais", category: "Umoja wa kisiasa", title: "USHIRIKI katika muungano Cap pour le changement", text: "UNC iliunga mkono ugombea wa Félix Tshisekedi ndani ya muungano wa CACH.", source: "Matokeo rasmi ya uchaguzi wa urais wa 2018" },
    "2019": { date: "Mei 2019", category: "Uwajibikaji wa kitaasisi", title: "Kushiriki katika majukumu ya kitaifa", text: "Vital Kamerhe akawa Mkuu wa Wakala wa Rais wa Jamhuri.", source: "Taarifa rasmi ya Rais" },
    "2023": { date: "19 Agosti 2023", category: "Marekebisho ya Katiba ya chama", title: "Kongamano la 3 la UNC larekebisha Katiba ya chama", text: "Katika mkutano wa tarehe 19 Agosti 2023, wanachama walipitisha Katiba iliyorekebishwa inayobainisha itikadi, mafundisho, ahadi na misingi ya chama.", source: "Katiba ya UNC iliyorekebishwa na Kongamano la 3, 19 Agosti 2023" },
    "2024": { date: "22 Mei 2024", category: "Uwajibikaji wa kitaasisi", title: "Vital Kamerhe achaguliwa kuwa Rais wa Bunge la Kitaifa", text: "Vital Kamerhe alichaguliwa kuwa Rais wa Bunge la Kitaifa, chumba cha chini cha Bunge.", source: "Bunge la Kitaifa la DRC" },
  },
  kg: {
    "2010": { date: "19 Yuni 2010", category: "Kutadila", title: "Kukiyandisa ya UNC na luzingu", text: "Union pour la Nation Congolaise meyitukila na mabaya ya arrêté ministériel n°111 ya kilumbu 19 Yuni 2010.", source: "Arrêté ministériel n°111 ya kilumbu 19 Yuni 2010" },
    "2011": { date: "28 Novembre 2011", category: "Bapɔlɔ", title: "Vital Kamerhe mekwisa na bopɔlɔ ya mupresi", text: "Mpandi kabaka 1 403 372 ya voti, disongisongu 7,74 %, mpi vandaka ya tatu na nsi nyonso.", source: "Bapɔlɔ ya CENI, bopɔlɔ ya mupresi 2011" },
    "2018": { date: "Bopɔlɔ ya mupresi", category: "Luvingama ya politiki", title: "Kusangana na luvingama Cap pour le changement", text: "UNC meyinda na kandidatɛ Félix Tshisekedi na kati ya luvingama CACH.", source: "Bapɔlɔ ya kisalu ya bopɔlɔ ya mupresi 2018" },
    "2019": { date: "Mai 2019", category: "Kisalu ya nsi", title: "Kusala na bisalu ya nsi", text: "Vital Kamerhe kukumaka nkambi ya biro ya President wa Republiki.", source: "Lutangu ya kisalu ya Présidence" },
    "2023": { date: "19 Awiti 2023", category: "Kubongisa minsiku", title: "Kongɔ ya tatu mebongisa minsiku ya UNC", text: "Na kilumbu 19 ya Awiti 2023, bantu mekutana meyamba minsiku ya mpa yina ke tendula ideoloji, doctrine, miadi mpi minsiku ya mfunu ya Pati.", source: "Minsiku ya UNC yina Kongɔ ya tatu mebongisa, 19 Awiti 2023" },
    "2024": { date: "22 Mai 2024", category: "Kisalu ya nsi", title: "Vital Kamerhe mekwama Presidente ya Assemblée nationale", text: "Vital Kamerhe mekwama Presidente ya Assemblée nationale, nzo ya se ya Parlement.", source: "Assemblée nationale ya RDC" },
  },
  lu: {
    "2010": { date: "19 Kunkuja 2010", category: "Ntendekelu", title: "Diumvuija dia UNC mu muanda mulelela", text: "Union pour la Nation Congolaise yakitabuja kudi arrêté ministériel n°111 wa dituku 19 dia Kunkuja 2010.", source: "Arrêté ministériel n°111 wa dituku 19 dia Kunkuja 2010" },
    "2011": { date: "28 Kasumbu 2011", category: "Malu a dibo", title: "Vital Kamerhe udi uditeka mu dibo dia prezident", text: "Muena dibo wakapeta makasa 1 403 372, mmumue ne 7,74 %, ne wakashala muaba wa busatu mu ditunga dijima.", source: "Malu a CENI, dibo dia prezident wa 2011" },
    "2018": { date: "Dibo dia prezident", category: "Dilongolola dia politiki", title: "Kudifila mu tshisumbu tshia Cap pour le changement", text: "UNC yakutanga disua dia Félix Tshisekedi mu tshisumbu tshia CACH.", source: "Malu a dibo dia prezident wa 2018" },
    "2019": { date: "Tshisanga 2019", category: "Diakalenga dia bimfumu", title: "Kudifila mu midimu ya ditunga", text: "Vital Kamerhe wakalua mfumu wa biro wa Président wa Republika.", source: "Diyisha dia kudi Présidence" },
    "2023": { date: "19 Mpungulayi 2023", category: "Kubongolola kwa minsiku", title: "Kongiresi wa busatu wakabongolola Minsiku ya UNC", text: "Mu dituku dia 19 Mpungulayi 2023, bena tshisumbu bakatambula Minsiku mibongolole, idi itangila ideoloji, milayi, midimu ne mianda ya mushinga ya tshisumbu.", source: "Minsiku ya UNC mibongolole kudi Kongiresi wa busatu, 19 Mpungulayi 2023" },
    "2024": { date: "22 Tshisanga 2024", category: "Diakalenga dia bimfumu", title: "Vital Kamerhe udi mulomba bu president wa Assemblée nationale", text: "Vital Kamerhe wakasangudibua bu president wa Assemblée nationale, nzubu wa kuinshi wa Parlement.", source: "Assemblée nationale wa RDC" },
  },
};

export function getLocalizedHistory(locale: Locale) {
  if (locale === "fr") return historyEvents;
  const translations = historyTranslations[locale];
  return historyEvents.map((event) => ({ ...event, ...translations[event.year] }));
}
