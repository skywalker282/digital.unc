export type NewsArticle = {
  id: number;
  publishedAt: string;
  date: string;
  category: string;
  categorySlug: string;
  title: string;
  summary: string;
  lead: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
  keyPoints: string[];
  tags: string[];
};

export const newsCategories = [
  { slug: "vie-publique", label: "Vie publique" },
  { slug: "economie", label: "Économie" },
  { slug: "territoires", label: "Territoires" },
  { slug: "jeunesse", label: "Jeunesse" },
  { slug: "femmes", label: "Femmes" },
  { slug: "cohesion", label: "Cohésion nationale" },
] as const;

type NewsCategorySlug = (typeof newsCategories)[number]["slug"];
type NonFrenchLocale = Exclude<Locale, "fr">;

const newsCategoryTranslations: Record<NonFrenchLocale, Record<NewsCategorySlug, string>> = {
  en: {
    "vie-publique": "Public life",
    economie: "Economy",
    territoires: "Territories",
    jeunesse: "Youth",
    femmes: "Women",
    cohesion: "National cohesion",
  },
  ln: {
    "vie-publique": "Bomoi ya Leta",
    economie: "Ekonomie",
    territoires: "Bituka",
    jeunesse: "Bilenge",
    femmes: "Basi",
    cohesion: "Boyokani ya ekolo",
  },
  sw: {
    "vie-publique": "Maisha ya umma",
    economie: "Uchumi",
    territoires: "Maeneo",
    jeunesse: "Vijana",
    femmes: "Wanawake",
    cohesion: "Umoja wa kitaifa",
  },
  kg: {
    "vie-publique": "Moyo ya leta",
    economie: "Ekonomi",
    territoires: "Bitini",
    jeunesse: "Bana-bana",
    femmes: "Bankento",
    cohesion: "Kimosi ya nsi",
  },
  lu: {
    "vie-publique": "Midimu ya bantu",
    economie: "Ekonomi",
    territoires: "Bipango",
    jeunesse: "Bana-bana",
    femmes: "Bakaji",
    cohesion: "Bumue bua ditunga",
  },
};

export function getLocalizedNewsCategories(locale: Locale) {
  if (locale === "fr") return newsCategories;
  const translations = newsCategoryTranslations[locale];
  return newsCategories.map((category) => ({
    ...category,
    label: translations[category.slug],
  }));
}

export const news: NewsArticle[] = [
  {
    id: 1,
    publishedAt: "2026-11-28",
    date: "28 novembre 2026",
    category: "Vie publique",
    categorySlug: "vie-publique",
    title: "Dialogue public : rapprocher les institutions des attentes quotidiennes",
    summary: "Une action publique lisible commence par l’écoute, des responsabilités clairement établies et un dialogue constant avec les citoyens.",
    lead: "La confiance se construit au quotidien. Elle grandit lorsque les citoyens comprennent les décisions qui les concernent et peuvent faire entendre les réalités de leur communauté.",
    readingTime: "4 min",
    image: "/images/activities/conference.jpg",
    imageAlt: "Session du Sénat congolais à Kinshasa",
    sections: [
      {
        heading: "Partir des réalités vécues",
        paragraphs: [
          "Les priorités nationales prennent leur sens lorsqu’elles répondent aux besoins concrets des familles, des entrepreneurs et des communautés. L’écoute permet de mieux comprendre les écarts entre une décision et ses effets sur le terrain.",
          "Les échanges réguliers avec les citoyens, les associations et les acteurs économiques aident à faire remonter ces réalités et à préciser les réponses attendues.",
        ],
      },
      {
        heading: "Rendre les responsabilités lisibles",
        paragraphs: [
          "Une politique publique est plus compréhensible lorsque chacun sait quelle institution décide, qui la met en œuvre et comment ses résultats seront évalués.",
          "Cette clarté facilite le dialogue, renforce la redevabilité et permet de corriger les mesures qui ne produisent pas les effets attendus.",
        ],
      },
      {
        heading: "Faire vivre le dialogue dans la durée",
        paragraphs: [
          "La concertation ne se limite pas à une rencontre ponctuelle. Elle suppose des échanges suivis, des informations accessibles et une attention portée aux propositions venues de toutes les provinces.",
          "C’est dans cette continuité que peut se construire une confiance utile à l’unité nationale et au progrès partagé.",
        ],
      },
    ],
    keyPoints: ["Écouter les besoins exprimés", "Clarifier les responsabilités", "Évaluer les résultats avec les citoyens"],
    tags: ["Dialogue", "Institutions", "Citoyenneté"],
  },
  {
    id: 2,
    publishedAt: "2026-11-24",
    date: "24 novembre 2026",
    category: "Économie",
    categorySlug: "economie",
    title: "Entreprendre ici : faire circuler les talents et les ressources",
    summary: "Les initiatives locales peuvent créer davantage de valeur lorsque les compétences, les financements et les marchés se rencontrent.",
    lead: "Partout dans le pays, des femmes et des hommes portent des idées, des savoir-faire et l’envie de bâtir. Leur énergie mérite des conditions qui transforment l’initiative en activité durable.",
    readingTime: "5 min",
    image: "/images/youth/young-entrepreneurs.jpg",
    imageAlt: "Étudiante à l’Université de Kinshasa",
    sections: [
      {
        heading: "Faire grandir les compétences",
        paragraphs: [
          "La formation professionnelle, l’apprentissage et le partage d’expérience rapprochent les talents des besoins réels de l’économie. Ces parcours gagnent à être accessibles dans les villes comme dans les territoires éloignés des grands centres.",
          "L’accompagnement des jeunes entreprises peut également renforcer les savoir-faire en gestion, en production et en commercialisation.",
        ],
      },
      {
        heading: "Relier production et débouchés",
        paragraphs: [
          "Un projet économique devient plus solide lorsqu’il peut accéder aux outils de production, aux infrastructures et à des circuits de vente fiables. Le dialogue entre producteurs, transformateurs et consommateurs aide à faire émerger ces liens.",
          "La transformation locale, notamment dans l’agriculture et les services, offre des pistes pour mieux valoriser les ressources et créer des emplois.",
        ],
      },
      {
        heading: "Créer un environnement favorable",
        paragraphs: [
          "Des règles compréhensibles, des services accessibles et des possibilités de financement adaptées peuvent encourager l’initiative et soutenir la croissance des petites entreprises.",
          "L’ambition est de faire de l’entrepreneuriat un chemin concret vers l’autonomie, la création de valeur et la prospérité partagée.",
        ],
      },
    ],
    keyPoints: ["Investir dans les savoir-faire", "Soutenir la transformation locale", "Faciliter l’accès aux marchés"],
    tags: ["Entrepreneuriat", "Emploi", "Production locale"],
  },
  {
    id: 3,
    publishedAt: "2026-11-19",
    date: "19 novembre 2026",
    category: "Territoires",
    categorySlug: "territoires",
    title: "Des politiques publiques pensées au plus près des territoires",
    summary: "Les réalités provinciales appellent des réponses adaptées, construites avec les communautés et reliées aux priorités nationales.",
    lead: "Un même objectif de progrès peut nécessiter des chemins différents. Prendre en compte les réalités locales aide à concevoir des politiques plus justes et plus efficaces.",
    readingTime: "4 min",
    image: "/images/development/agriculture.jpg",
    imageAlt: "Rizières dans la plaine de la Ruzizi en République démocratique du Congo",
    sections: [
      {
        heading: "Reconnaître la diversité des provinces",
        paragraphs: [
          "Les territoires n’ont ni les mêmes ressources ni les mêmes besoins. Les enjeux d’accès à l’eau, à l’énergie, aux soins, à l’éducation et aux marchés varient selon les communautés.",
          "Des diagnostics locaux permettent de mieux définir les urgences et de tenir compte des atouts propres à chaque région.",
        ],
      },
      {
        heading: "Construire avec les communautés",
        paragraphs: [
          "Les habitants, les autorités locales et les acteurs de terrain possèdent une connaissance précieuse des défis et des solutions possibles. Les associer à la réflexion améliore la pertinence des projets.",
          "La participation doit s’accompagner d’informations claires sur les objectifs, les responsabilités et l’avancement des initiatives.",
        ],
      },
      {
        heading: "Relier le local au national",
        paragraphs: [
          "Une approche territoriale ne signifie pas renoncer à une ambition commune. Elle permet plutôt de relier les projets locaux aux infrastructures et aux services qui soutiennent l’ensemble du pays.",
          "La coordination entre les échelles d’action peut ainsi favoriser un développement plus équilibré et mieux réparti.",
        ],
      },
    ],
    keyPoints: ["Adapter les réponses aux besoins locaux", "Associer les communautés aux choix", "Relier les projets aux priorités nationales"],
    tags: ["Provinces", "Services publics", "Développement"],
  },
  {
    id: 4,
    publishedAt: "2026-11-14",
    date: "14 novembre 2026",
    category: "Jeunesse",
    categorySlug: "jeunesse",
    title: "Compétences et initiative : ouvrir des chemins aux jeunes",
    summary: "L’accès à la formation, à l’expérience et aux réseaux peut aider les jeunes à transformer leurs idées en projets durables.",
    lead: "La jeunesse n’est pas seulement une promesse pour demain. Elle participe déjà à la vie économique et sociale du pays, par ses idées, son travail et sa capacité à inventer.",
    readingTime: "4 min",
    image: "/images/development/technology.jpg",
    imageAlt: "Centre-ville de Lubumbashi",
    sections: [
      {
        heading: "Apprendre des compétences recherchées",
        paragraphs: [
          "Les formations gagnent à s’appuyer sur les besoins des employeurs, des entreprises et des communautés. Les métiers techniques, agricoles, numériques et de service peuvent ouvrir des perspectives variées.",
          "La combinaison de cours, d’apprentissage pratique et de mentorat facilite le passage de la formation à l’activité professionnelle.",
        ],
      },
      {
        heading: "Faire confiance aux idées nouvelles",
        paragraphs: [
          "Des espaces de création et des réseaux d’entraide permettent aux jeunes de tester leurs projets, de trouver des partenaires et de partager leurs expériences.",
          "L’accès à des outils, à un accompagnement et à des débouchés aide à transformer une initiative isolée en activité capable de durer.",
        ],
      },
      {
        heading: "Donner une place à la participation",
        paragraphs: [
          "Les jeunes doivent pouvoir contribuer aux discussions qui concernent leur avenir et celui de leurs communautés. Leur participation enrichit les décisions et nourrit le renouvellement des idées.",
          "Écouter cette génération, c’est aussi reconnaître sa responsabilité et ses capacités à prendre part au développement du pays.",
        ],
      },
    ],
    keyPoints: ["Relier la formation aux métiers", "Accompagner les initiatives", "Reconnaître la voix des jeunes"],
    tags: ["Formation", "Innovation", "Emploi"],
  },
  {
    id: 5,
    publishedAt: "2026-11-07",
    date: "7 novembre 2026",
    category: "Femmes",
    categorySlug: "femmes",
    title: "Les initiatives des femmes, une force pour l’économie locale",
    summary: "Mieux relier les entrepreneures aux compétences, aux financements et aux marchés renforce les communautés et l’activité économique.",
    lead: "Dans les quartiers, les villes et les villages, les femmes font vivre des entreprises, des coopératives et des réseaux de solidarité. Leurs initiatives contribuent à la vitalité de l’économie.",
    readingTime: "5 min",
    image: "/images/women/women-entrepreneurs.jpg",
    imageAlt: "Électrice congolaise lors du scrutin de 2023",
    sections: [
      {
        heading: "Reconnaître les activités déjà à l’œuvre",
        paragraphs: [
          "Commerce, agriculture, transformation, services et artisanat mobilisent de nombreuses entrepreneures. Rendre ces activités plus visibles permet de mieux comprendre leur contribution à l’emploi et aux revenus des ménages.",
          "Les réseaux professionnels et les coopératives peuvent aussi faciliter le partage de connaissances et la mutualisation des moyens.",
        ],
      },
      {
        heading: "Élargir l’accès aux opportunités",
        paragraphs: [
          "La formation, l’accompagnement administratif et l’accès à des financements adaptés peuvent aider les projets à franchir de nouvelles étapes.",
          "Des circuits de vente plus accessibles et des liens avec les entreprises locales offrent également des perspectives de croissance.",
        ],
      },
      {
        heading: "Faire progresser la représentation",
        paragraphs: [
          "La participation des femmes aux espaces de décision apporte des expériences et des priorités essentielles au débat public.",
          "Créer les conditions d’une représentation plus équitable renforce la qualité des choix collectifs et la confiance dans les institutions.",
        ],
      },
    ],
    keyPoints: ["Valoriser les entrepreneures", "Faciliter l’accès aux marchés", "Renforcer la participation"],
    tags: ["Entrepreneuriat", "Égalité", "Communautés"],
  },
  {
    id: 6,
    publishedAt: "2026-10-30",
    date: "30 octobre 2026",
    category: "Cohésion nationale",
    categorySlug: "cohesion",
    title: "Faire de la diversité congolaise une force commune",
    summary: "Le dialogue entre les communautés et le respect mutuel sont des fondations essentielles pour construire un avenir partagé.",
    lead: "L’unité nationale se construit sans effacer les différences. Elle prend forme lorsque chaque communauté peut participer pleinement à un projet commun.",
    readingTime: "4 min",
    image: "/images/activities/congress.jpg",
    imageAlt: "Salle parlementaire du Palais du Peuple à Kinshasa",
    sections: [
      {
        heading: "Un héritage de diversité",
        paragraphs: [
          "La République démocratique du Congo rassemble une grande richesse de langues, de cultures et d’expériences. Cette diversité fait partie de l’identité du pays et de sa capacité à imaginer son avenir.",
          "La reconnaître dans les échanges publics contribue à faire vivre un sentiment d’appartenance commun.",
        ],
      },
      {
        heading: "Faire place au dialogue",
        paragraphs: [
          "Écouter des points de vue différents permet de mieux comprendre les préoccupations et de rechercher des solutions acceptables pour tous.",
          "Le dialogue exige du respect, une parole responsable et des espaces où les citoyens peuvent participer sans être réduits à leur origine ou à leur appartenance.",
        ],
      },
      {
        heading: "Partager une ambition nationale",
        paragraphs: [
          "L’unité prend corps dans des objectifs concrets : l’accès aux services, la sécurité, l’éducation, le travail et la possibilité de contribuer à la vie du pays.",
          "Un avenir partagé repose sur la solidarité entre les territoires et la conviction que le progrès de chacun renforce la nation.",
        ],
      },
    ],
    keyPoints: ["Respecter la diversité", "Privilégier une parole responsable", "Partager les fruits du progrès"],
    tags: ["Unité", "Dialogue", "Solidarité"],
  },
];

import type { Locale } from "@/i18n/config";

type NewsListTranslation = Pick<
  NewsArticle,
  "date" | "category" | "title" | "summary" | "readingTime" | "imageAlt"
>;

const newsTranslations: Record<NonFrenchLocale, Record<number, NewsListTranslation>> = {
  en: {
    1: { date: "28 November 2026", category: "Public life", title: "Public dialogue: bringing institutions closer to everyday expectations", summary: "Clear public action begins with listening, clearly established responsibilities and ongoing dialogue with citizens.", readingTime: "4 min", imageAlt: "Congolese Senate session in Kinshasa" },
    2: { date: "24 November 2026", category: "Economy", title: "Starting locally: connecting talent and resources", summary: "Local initiatives can create more value when skills, financing and markets come together.", readingTime: "5 min", imageAlt: "Female student at the University of Kinshasa" },
    3: { date: "19 November 2026", category: "Territories", title: "Public policies designed close to our communities", summary: "Provincial realities call for tailored responses, built with communities and linked to national priorities.", readingTime: "4 min", imageAlt: "Rice fields in the Ruzizi Plain in the Democratic Republic of the Congo" },
    4: { date: "14 November 2026", category: "Youth", title: "Skills and initiative: opening paths for young people", summary: "Access to training, experience and networks can help young people turn their ideas into lasting projects.", readingTime: "4 min", imageAlt: "Downtown Lubumbashi" },
    5: { date: "7 November 2026", category: "Women", title: "Women’s initiatives: a force for the local economy", summary: "Better linking women entrepreneurs to skills, financing and markets strengthens communities and economic activity.", readingTime: "5 min", imageAlt: "Congolese voter during the 2023 election" },
    6: { date: "30 October 2026", category: "National cohesion", title: "Making Congolese diversity a shared strength", summary: "Dialogue between communities and mutual respect are essential foundations for building a shared future.", readingTime: "4 min", imageAlt: "Parliamentary chamber of the Palais du Peuple in Kinshasa" },
  },
  ln: {
    1: { date: "Mokolo 28 ya sanza ya zomi na mibale 2026", category: "Bomoi ya Leta", title: "Masolo ya bato na bato: kokanga na eteni bandako ya Leta na makambo ya mokolo na mokolo", summary: "Misala ya Leta ekomaka polele ntango yo banda na koyoka, koyebisa misala sembo mpe kosala masolo na bavandi mbala na mbala.", readingTime: "miniti 4", imageAlt: "Lisangisi ya Sénat ya Kongó na Kinshasa" },
    2: { date: "Mokolo 24 ya sanza ya zomi na mibale 2026", category: "Ekonomie", title: "Kobimisa misala awa: kosangisa mayele na bima", summary: "Baprojet ya mboka ekoki kobimisa motuya mingi soki mayele, mbongo mpe bazando ekuti esika moko.", readingTime: "miniti 5", imageAlt: "Elandi ya kelasi na Université ya Kinshasa" },
    3: { date: "Mokolo 19 ya sanza ya zomi na mibale 2026", category: "Bituka", title: "Mibeko ya Leta oyo ebongami pene ya bavandi ya bituka", summary: "Bosolo ya ba-province esengaka biyano ya sika, oyo ezalaka elongo na basangani mpe na mabaku ya ekolo.", readingTime: "miniti 4", imageAlt: "Bilanga ya loso na etando ya Ruzizi na Republiki demokratiki ya Kongó" },
    4: { date: "Mokolo 14 ya sanza ya zomi na mibale 2026", category: "Bilenge", title: "Mayele mpe bokeli: kofungola nzela mpo na bilenge", summary: "Kozwa mateya, bozwi ya mosala mpe basanganisi ekoki kosalisa bilenge kobongola makanisi na bango na baprojɛ ya solo.", readingTime: "miniti 4", imageAlt: "Esika ya kati ya Lubumbashi" },
    5: { date: "Mokolo 7 ya sanza ya zomi na mibale 2026", category: "Basi", title: "Baprojet ya basi, nguya mpo na ekonomi ya esika", summary: "Kosangisa basi ya misala na mayele, mbongo mpe bazando ezali kokolesa basangani mpe mosala ya ekonomi.", readingTime: "miniti 5", imageAlt: "Moboti ya Kongó na bopɔlɔ ya 2023" },
    6: { date: "Mokolo 30 ya sanza ya zomi 2026", category: "Boyokani ya ekolo", title: "Kosala bokokani ya Kongó nguya ya biso nyonso", summary: "Masolo kati na basangani mpe kotosa bango na bango ezali mabase ya kotonga molai ya esika moko.", readingTime: "miniti 4", imageAlt: "Ndako ya Parlement na Palais du Peuple na Kinshasa" },
  },
  sw: {
    1: { date: "28 Novemba 2026", category: "Maisha ya umma", title: "Mazungumzo ya umma: kuleta taasisi karibu na mahitaji ya kila siku", summary: "Utendaji wa umma unafaa unaoanza kwa kusikiliza, uwajibikaji uliofafanuliwa wazi na mazungumzo ya mara kwa mara na wananchi.", readingTime: "dakika 4", imageAlt: "Kikao cha Seneti ya Jamhuri ya Kidemokrasia ya Congo katika Kinshasa" },
    2: { date: "24 Novemba 2026", category: "Uchumi", title: "Kujenga biashara hapa: kuunganisha talanta na rasilimali", summary: "Miradi ya ndani inaweza kuunda thamani zaidi ujuzi, ufadhili na masoko vinapoungana.", readingTime: "dakika 5", imageAlt: "Mwanafunzi wa kike katika Chuo Kikuu cha Kinshasa" },
    3: { date: "19 Novemba 2026", category: "Maeneo", title: "Sera za umma zilizoundwa karibu na maeneo ya wananchi", summary: "Hali za mikoa zinahitaji majibu yanayolingana nayo, yaliyoundwa pamoja na jamii na kuunganishwa na malengo ya kitaifa.", readingTime: "dakika 4", imageAlt: "Mashamba ya mpunga katika bonde la Ruzizi katika Jamhuri ya Kidemokrasia ya Kongo" },
    4: { date: "14 Novemba 2026", category: "Vijana", title: "Ujuzi na ubunifu: kufungua njia kwa vijana", summary: "Upatikanaji wa mafunzo, uzoefu na mitandao unaweza kuwasaidia vijana kugeuza mawazo yao kuwa miradi endelevu.", readingTime: "dakika 4", imageAlt: "Mji wa Lubumbashi katikati ya jiji" },
    5: { date: "7 Novemba 2026", category: "Wanawake", title: "Miradi ya wanawake, nguvu kwa uchumi wa eneo", summary: "Kuunganisha wanawake wajasiriamali vyema na ujuzi, ufadhili na masoko huimarisha jamii na shughuli za kiuchumi.", readingTime: "dakika 5", imageAlt: "Mpiga kura wa Kikongo wakati wa uchaguzi wa 2023" },
    6: { date: "30 Oktoba 2026", category: "Umoja wa kitaifa", title: "Kuigeuza utofauti wa Kikongo kuwa nguvu ya pamoja", summary: "Mazungumzo kati ya jamii na heshima ya kuheshimiana ni misingi muhimu ya kujenga mustakabali wa pamoja.", readingTime: "dakika 4", imageAlt: "Ukumbi wa bunge katika Palais du Peuple, Kinshasa" },
  },
  kg: {
    1: { date: "28 Novembre 2026", category: "Moyo ya leta", title: "Masolo ya bantu: kubaka bikonzoni pene ya makambu ya kilumbu-kilumbu", summary: "Bisalu ya nsi ke monikaka polele kana bantu ke wa, kisalu kele na mayindu ya polele mpi masolo ke landaka na bantu.", readingTime: "miniti 4", imageAlt: "Mbungana ya Sénat ya Kongo na Kinsasa" },
    2: { date: "24 Novembre 2026", category: "Ekonomi", title: "Kusala awa: kusangisa mayele mpi bimvwama", summary: "Bisalu ya mbanza kele na lulendo ya kutudisa ntalu mingi kana mayele, mbongo mpi bazandu ke basangana.", readingTime: "miniti 5", imageAlt: "Mwana-nkento ya kelasi na Université ya Kinsasa" },
    3: { date: "19 Novembre 2026", category: "Bitini", title: "Minsiku ya nsi yenda pene ya bavandi ya bitini", summary: "Bikalulu ya maprovins ke lombaka biyano ya bunkaka, kutongama na bantu mpi kukangama na bantalu ya nsi.", readingTime: "miniti 4", imageAlt: "Bilanga ya loso na luzingu ya Ruzizi na République démocratique du Congo" },
    4: { date: "14 Novembre 2026", category: "Bana-bana", title: "Mayele mpi kisalu: kubula nzila sambu na bana-bana", summary: "Kuzola mateya, luzingu mpi bayikila ke sadisa bana-bana kubalula bantina na bisalu ya lutundu.", readingTime: "miniti 4", imageAlt: "Kati ya mbanza ya Lubumbashi" },
    5: { date: "7 Novembre 2026", category: "Bankento", title: "Bisalu ya bankento, ngolo ya ekonomi ya bitini", summary: "Kubaka bankento ya bisalu na mayele, mbongo mpi bazandu ke kindisa luzingu mpi kisalu ya ekonomi.", readingTime: "miniti 5", imageAlt: "Muntu ya nkento ya Kongo na bopɔlɔ ya 2023" },
    6: { date: "30 Okto 2026", category: "Kimosi ya nsi", title: "Kubalula luzindama ya Kongo na ngolo ya kimosi", summary: "Masolo kati ya bikunda mpi kima ya bantu na bantu kele mamve ya lutumu ya kutunga luyindu ya kimosi.", readingTime: "miniti 4", imageAlt: "Nzo ya Parlement na Palais du Peuple na Kinsasa" },
  },
  lu: {
    1: { date: "28 Kasumbu 2026", category: "Midimu ya bantu", title: "Diyukila dia bantu: kusendela bibidilu ku makumbi a dituku ne dituku", summary: "Mudimu wa ditunga udi ulenga patupu pandi utangila diumvuija, butontome bwa midimu bujidika ne diyukila dia dikema ne bafidi ba ditunga.", readingTime: "miniti 4", imageAlt: "Tshisangilu tshia Sénat wa Kongu mu Kinshasa" },
    2: { date: "24 Kasumbu 2026", category: "Ekonomi", title: "Kuenza mudimu muaba eu: kusangisha mayele ne bintu", summary: "Midimu ya muaba idi mua kufila bintu bia bungi patu mayele, biuma ne bisalu bisangila.", readingTime: "miniti 5", imageAlt: "Mukaji wa kalasa ku Université wa Kinshasa" },
    3: { date: "19 Kasumbu 2026", category: "Bipango", title: "Malongolodi a ditunga adisambila pabuipi ne bipango", summary: "Bikadilu bia bimue bipango bidi bisangila ne bipeta biapangila, bitungula ne bikondo bia bantu ne bisangisha ne malu a ditunga.", readingTime: "miniti 4", imageAlt: "Bimenga bia lose mu mpala wa Ruzizi mu République démocratique du Congo" },
    4: { date: "14 Kasumbu 2026", category: "Bana-bana", title: "Mayele ne dikeba: kuumbula njila kudi bansonga", summary: "Kudiola kulongesha, bidimu ne malunda kudi mua kuambuluisha bansonga ku balulula nanganji wabu mu midimu ya bushuwa.", readingTime: "miniti 4", imageAlt: "Muenji wa Lubumbashi" },
    5: { date: "7 Kasumbu 2026", category: "Bakaji", title: "Midimu ya bakaji, bukole bua ekonomi ya muaba", summary: "Kulunda bakaji badi balambula mudimu bimpe ne mayele, biuma ne bisalu bidi bikolesha bikondo ne mudimu wa ekonomi.", readingTime: "miniti 5", imageAlt: "Muenji wa Kongu mu dibo dia 2023" },
    6: { date: "30 Tshimungu 2026", category: "Bumue bua ditunga", title: "Kuenza bungi bua bena Kongu bukole bua bonso", summary: "Diyukila pankatshi pa bikondo ne buneme bua mukuabu kudi ntuadilu wa kutunga matuku a buena.", readingTime: "miniti 4", imageAlt: "Nzubu wa Parlement mu Palais du Peuple mu Kinshasa" },
  },
};

export function getLocalizedNews(locale: Locale): NewsArticle[] {
  if (locale === "fr") return news;
  const translations = newsTranslations[locale];
  return news.map((item) => ({ ...item, ...translations[item.id] }));
}

for (const locale of Object.keys(newsTranslations) as NonFrenchLocale[]) {
  for (const article of news) {
    if (!newsTranslations[locale][article.id]) {
      throw new Error(`Missing ${locale} news list translation for article ${article.id}`);
    }
  }
}
