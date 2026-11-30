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
];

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
