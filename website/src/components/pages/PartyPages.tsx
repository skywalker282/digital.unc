import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getLocalizedHistory } from "@/data/history";
import type { Locale } from "@/i18n/config";

type ProfileContent = {
  role: string;
  section: string;
  summary: string;
  details: [string, string][];
  visionTitle: string;
  visionCopy: string;
  values: [string, string][];
  portraitNote?: string;
};

type PartyCopy = {
  overview: string[];
  history: string[];
  historyMilestones: [string, string, string][];
  vision: string[];
  visionPrinciples: [string, string][];
  profile: string[];
  leaders: [ProfileContent, ProfileContent];
};

const partyCopy: Record<Locale, PartyCopy> = {
  fr: {
    overview: [
      "Union pour la Nation Congolaise", "Le Parti", "La nation nous unit.", "L’avenir nous engage.",
      "Un mouvement politique congolais porté par l’unité nationale, la compétence, le travail productif et le progrès social.",
      "Découvrir notre histoire", "Nos convictions", "Un parti politique congolais", "Fondé en 2010",
      "Session du Sénat congolais à Kinshasa", "Photographie d’illustration", "Depuis",
      "République démocratique du Congo", "Reconnaissance officielle", "Juin", "01 / Les origines",
      "Une ambition nationale, inscrite dans la durée.",
      "L’Union pour la Nation Congolaise est agréée par l’arrêté ministériel n° 111 du 19 juin 2010. Depuis sa fondation, son parcours s’inscrit dans la vie politique de la République démocratique du Congo.",
      "Son engagement met au cœur du débat public l’unité du pays, la responsabilité dans l’action et l’amélioration des conditions de vie.",
      "Lire les repères historiques", "02 / Nos convictions", "Des principes pour faire avancer le pays.",
      "Une vision nationale se construit par des choix lisibles et un engagement partagé.",
      "Unité nationale", "Faire de la diversité congolaise une force commune.", "Compétence",
      "Mettre le mérite, l’éthique et la responsabilité au cœur de l’action.", "Travail productif",
      "Encourager l’initiative, la création de valeur et le développement des territoires.", "Justice sociale",
      "Faire du progrès une ambition qui bénéficie à chaque citoyen.", "Explorer notre vision",
      "03 / Notre parcours", "Des étapes qui comptent.", "Toute l’histoire", "Source :",
      "04 / Aller plus loin", "Découvrir le mouvement.",
      "Explorez les repères, les idées et les structures qui donnent corps à l’engagement.",
      "Notre avenir se construit ensemble", "Faites vivre votre engagement.", "Rejoindre l’UNC",
      "Histoire", "Les repères et les dates clés de notre parcours politique.", "Vision",
      "Les principes qui guident notre engagement pour le pays.", "Présidence", "La direction nationale et ses responsabilités.",
      "Organisation", "Les structures qui portent l’action de l’UNC.",
    ],
    history: [
      "Chronologie / 2010—2024", "Des origines documentées aux engagements du Parti.",
      "Les Statuts présentent l’UNC comme un parti national, attaché à l’unité du pays et à la conquête pacifique et démocratique du pouvoir.",
      "Palais du Peuple à Kinshasa", "Photographie d’illustration", "Archives",
      "Les textes fondateurs du Parti.",
      "Les Statuts modifiés par le 3e Congrès, le 19 août 2023, énoncent l’idéologie sociale-démocrate de l’UNC, ses valeurs doctrinales et ses engagements fondamentaux.",
      "Consulter les ressources", "Notre récit", "Depuis", "Les origines",
      "Un parti créé pour porter une vision nationale.",
      "Les Statuts décrivent l’UNC comme un parti créé par ses membres fondateurs pour porter une vision nationale. Il est enregistré par l’arrêté ministériel n° 111 du 19 juin 2010. Les Statuts publiés ont été modifiés par le 3e Congrès du 19 août 2023.",
      "L’UNC affirme vouloir conquérir le pouvoir d’État par des moyens pacifiques et démocratiques.",
      "Des dates et des textes de référence", "Les étapes majeures",
      "Chaque étape est présentée avec sa source. Les Statuts de 2023 établissent l’idéologie, la doctrine, les engagements et les principes du Parti.", "Source :",
      "Architecture institutionnelle", "Trois espaces d’action.",
    ],
    historyMilestones: [
      ["Reconnaissance officielle", "Créée par ses membres fondateurs, l’UNC est enregistrée par l’arrêté ministériel n° 111 du 19 juin 2010.", ""],
      ["Une voie pacifique", "Le préambule inscrit la conquête du pouvoir d’État dans une démarche pacifique et démocratique.", ""],
      ["Les Statuts de 2023", "Le 3e Congrès du 19 août 2023 adopte des Statuts qui précisent idéologie, doctrine, engagements et principes fondamentaux.", ""],
    ],
    vision: [
      "Notre philosophie", "Une République de compétence,", "unie par le travail.",
      "Notre regard associe souveraineté nationale, efficacité publique, justice sociale et participation citoyenne.",
      "Notre projet", "Le développement au service de chaque citoyen.",
      "Une ambition nationale doit relier les grandes politiques publiques aux réalités quotidiennes.",
      "Découvrir nos engagements",
    ],
    visionPrinciples: [
      ["Unité nationale", "Faire de la diversité du pays une force commune."],
      ["Gouvernance compétente", "Servir l’intérêt général avec efficacité, intégrité et responsabilité."],
      ["Justice sociale", "Promouvoir l’égalité des chances et l’accès aux services essentiels."],
      ["Travail productif", "Créer de la valeur et des emplois durables dans tous les territoires."],
      ["Mérite", "Reconnaître l’effort, les compétences et l’engagement citoyen."],
      ["Démocratie", "Renforcer les institutions, le débat pluraliste et la participation citoyenne."],
    ],
    profile: [
      "Découvrir le parcours", "Parcours public", "Un engagement", "au service du pays.",
      "Vision et responsabilités", "Liens publics et références", "Pour aller plus loin.",
      "Les biographies synthétisent des sources publiques et restent à valider par les intéressés. Les comptes personnels et coordonnées sont affichés uniquement lorsqu’ils peuvent être reliés à une source vérifiable.",
      "Réseaux et profils", "Aucun compte social personnel vérifié pour publication.", "Sources biographiques",
      "Portrait de", "Notice biographique",
    ],
    leaders: [
      {
        role: "Président national de l’UNC", section: "Direction nationale · UNC",
        summary: "Économiste et homme politique congolais, Vital Kamerhe a lancé l’Union pour la Nation Congolaise en 2010. Son parcours public comprend des responsabilités gouvernementales et parlementaires.",
        details: [
          ["Formation", "Licence en sciences économiques, Université de Kinshasa (1987)."],
          ["Engagement politique", "Fondateur de l’UNC, lancée en décembre 2010."],
          ["Responsabilités publiques", "Président de l’Assemblée nationale de 2006 à 2009, puis de 2024 à 2025."],
        ],
        visionTitle: "Unité, compétence et progrès partagé.",
        visionCopy: "Cette présentation reprend les principes généraux portés par l’UNC ; elle ne constitue pas une citation personnelle attribuée à Vital Kamerhe.",
        values: [
          ["Unité nationale", "Faire de la diversité du pays une force collective."],
          ["Compétence", "Placer le mérite et la responsabilité au cœur de l’action."],
          ["Travail productif", "Encourager la création de valeur et le développement des territoires."],
          ["Justice sociale", "Faire du progrès une ambition partagée."],
        ],
      },
      {
        role: "Secrétaire général de l’UNC", section: "Secrétariat général · UNC",
        summary: "Politologue congolais, Billy Kambale a exercé des responsabilités dans le secteur public et au sein de l’UNC. Il a été nommé Secrétaire général du parti en 2021.",
        details: [
          ["Formation", "Licence en politiques internationales, Université de Kinshasa."],
          ["Parcours public", "Ancien ministre de la Jeunesse et de la Nouvelle citoyenneté (2019–2021) et conseiller politique à la Présidence de la République."],
          ["Responsabilité à l’UNC", "Nommé Secrétaire général en juin 2021."],
        ],
        visionTitle: "Jeunesse, citoyenneté et engagement collectif.",
        visionCopy: "Ces thèmes sont documentés dans son parcours ministériel. Aucune déclaration de vision personnelle ou de programme du Secrétariat général n’est attribuée ici sans publication officielle vérifiable.",
        values: [
          ["Jeunesse", "Un domaine central de son expérience gouvernementale."],
          ["Nouvelle citoyenneté", "Un portefeuille ministériel consacré à la participation citoyenne."],
          ["Coordination politique", "Une responsabilité exercée auprès de la Présidence de la République."],
        ],
        portraitNote: "Secrétariat général · UNC",
      },
    ],
  },
  en: {
    overview: [
      "Union for the Congolese Nation", "The Party", "Our nation unites us.", "Our future calls on us.",
      "A Congolese political movement driven by national unity, competence, productive work and social progress.",
      "Discover our history", "Our beliefs", "A Congolese political party", "Founded in 2010",
      "Session of the Congolese Senate in Kinshasa", "Illustrative photograph", "Since",
      "Democratic Republic of the Congo", "Official recognition", "June", "01 / Our origins",
      "A national ambition built to last.",
      "The Union for the Congolese Nation was authorized by Ministerial Order No. 111 of June 19, 2010. Since its founding, its journey has been part of the political life of the Democratic Republic of the Congo.",
      "Its commitment places national unity, responsible action and improved living conditions at the heart of public debate.",
      "Explore the historical milestones", "02 / Our beliefs", "Principles to move the country forward.",
      "A national vision is built through clear choices and shared commitment.",
      "National unity", "Make Congo’s diversity a shared strength.", "Competence",
      "Put merit, ethics and accountability at the heart of action.", "Productive work",
      "Encourage initiative, value creation and the development of local communities.", "Social justice",
      "Make progress an ambition that benefits every citizen.", "Explore our vision",
      "03 / Our journey", "Milestones that matter.", "Our full history", "Source:",
      "04 / Explore further", "Discover the movement.",
      "Explore the milestones, ideas and structures that bring our commitment to life.",
      "We build our future together", "Make your commitment count.", "Join the UNC",
      "History", "Milestones and key dates in our political journey.", "Vision",
      "The principles that guide our commitment to the country.", "Presidency", "National leadership and its responsibilities.",
      "Organization", "The structures that carry out the UNC’s work.",
    ],
    history: [
      "Timeline / 2010—2024", "From documented origins to the party’s commitments.",
      "The Statutes describe the UNC as a national party committed to national unity and to seeking state power through peaceful, democratic means.",
      "Palace of the People in Kinshasa", "Illustrative photograph", "Archives",
      "The party’s founding texts.",
      "Amended by the 3rd Congress on August 19, 2023, the Statutes set out the UNC’s social-democratic ideology, doctrinal values and fundamental commitments.",
      "Browse resources", "Our story", "Since", "Origins",
      "A party founded to advance a national vision.",
      "The Statutes describe the UNC as a party created by its founding members to carry a national vision. It was registered under Ministerial Order No. 111 on June 19, 2010. The published Statutes were amended by the 3rd Congress on August 19, 2023.",
      "The UNC states that it seeks state power through peaceful and democratic means.",
      "Dates and source documents", "Major milestones",
      "Each milestone includes its source. The 2023 Statutes set out the party’s ideology, doctrine, commitments and principles.", "Source:",
      "Institutional framework", "Three areas of action.",
    ],
    historyMilestones: [
      ["Official recognition", "Created by its founding members, the UNC was registered under Ministerial Order No. 111 on June 19, 2010.", ""],
      ["A peaceful path", "The preamble commits the party to seeking state power through peaceful and democratic means.", ""],
      ["The 2023 Statutes", "At its 3rd Congress on August 19, 2023, the party adopted Statutes defining its ideology, doctrine, commitments and principles.", ""],
    ],
    vision: [
      "Our philosophy", "A Republic built on competence,", "united through work.",
      "Our vision brings together national sovereignty, effective public services, social justice and civic participation.",
      "Our vision", "Development in service of every citizen.",
      "A national ambition must connect major public policies with everyday realities.",
      "Discover our commitments",
    ],
    visionPrinciples: [
      ["National unity", "Make the country’s diversity a shared strength."],
      ["Competent governance", "Serve the public interest with effectiveness, integrity and accountability."],
      ["Social justice", "Promote equal opportunity and access to essential services."],
      ["Productive work", "Create value and sustainable jobs in every region."],
      ["Merit", "Recognize effort, skills and civic commitment."],
      ["Democracy", "Strengthen institutions, pluralistic debate and civic participation."],
    ],
    profile: [
      "Discover the career", "Public career", "A commitment", "in service of the country.",
      "Vision and responsibilities", "Public links and references", "Learn more.",
      "These biographies summarize public sources and should be validated by the people concerned. Personal accounts and contact details are shown only when they can be linked to a verifiable source.",
      "Networks and profiles", "No verified personal social media account available for publication.", "Biographical sources",
      "Portrait of", "Biographical profile",
    ],
    leaders: [
      {
        role: "National President of the UNC", section: "National leadership · UNC",
        summary: "Congolese economist and politician Vital Kamerhe launched the Union for the Congolese Nation in 2010. His public career includes government and parliamentary responsibilities.",
        details: [
          ["Education", "Bachelor’s degree in economics, University of Kinshasa (1987)."],
          ["Political commitment", "Founder of the UNC, launched in December 2010."],
          ["Public responsibilities", "President of the National Assembly from 2006 to 2009, then from 2024 to 2025."],
        ],
        visionTitle: "Unity, competence and shared progress.",
        visionCopy: "This presentation reflects the general principles promoted by the UNC; it is not a personal quotation attributed to Vital Kamerhe.",
        values: [
          ["National unity", "Make the country’s diversity a collective strength."],
          ["Competence", "Put merit and accountability at the heart of action."],
          ["Productive work", "Encourage value creation and local development."],
          ["Social justice", "Make progress a shared ambition."],
        ],
      },
      {
        role: "Secretary-General of the UNC", section: "General Secretariat · UNC",
        summary: "Congolese political scientist Billy Kambale has held responsibilities in the public sector and within the UNC. He was appointed the party’s Secretary-General in 2021.",
        details: [
          ["Education", "Bachelor’s degree in international politics, University of Kinshasa."],
          ["Public career", "Former Minister of Youth and New Citizenship (2019–2021) and political adviser to the Presidency of the Republic."],
          ["Responsibility at the UNC", "Appointed Secretary-General in June 2021."],
        ],
        visionTitle: "Youth, citizenship and collective commitment.",
        visionCopy: "These themes are documented in his ministerial career. No personal vision statement or General Secretariat program is attributed here without a verifiable official publication.",
        values: [
          ["Youth", "A central area of his government experience."],
          ["New citizenship", "A ministerial portfolio focused on civic participation."],
          ["Political coordination", "A responsibility carried out with the Presidency of the Republic."],
        ],
        portraitNote: "General Secretariat · UNC",
      },
    ],
  },
  ln: {
    overview: [
      "Union pour la Nation Congolaise", "Parti", "Ekolo na biso esangisaka biso.", "Lobi na biso ezali mokumba na biso.",
      "Lisangá ya politiki ya Kongó oyo etongami na bomoko ya ekolo, mayele, mosala ya kobimisa biloko mpe bokóli ya bomoi ya bato.",
      "Yeba lisolo na biso", "Makanisi na biso", "Parti ya politiki ya Kongó", "Etongamaki na 2010",
      "Likita ya Sénat ya Kongó na Kinshasa", "Foto ya ndakisa", "Kobanda",
      "Republiki démocratique ya Kongó", "Boyebi ya Leta", "Sanza ya motoba", "01 / Ebandeli na biso",
      "Mposa ya ekolo oyo etongami mpo na koumela.",
      "Union pour la Nation Congolaise endimami na mokano ya ministre n° 111 ya 19 juin 2010. Banda ebandeli na yango, etamboli na yango ezali na kati ya bomoi ya politiki ya République démocratique du Congo.",
      "Komipesa na yango etie bomoko ya ekolo, mokumba na misala mpe kobongisa bomoi ya bato na motema ya lisolo ya bato nyonso.",
      "Tanga makambo minene ya lisolo", "02 / Makanisi na biso", "Mibeko mpo na kotombola ekolo.",
      "Mposa ya ekolo etongamaka na maponi ya polele mpe komipesa ya bato nyonso.",
      "Bomoko ya ekolo", "Kokómisa bokeseni ya Kongó nguya ya biso nyonso.", "Mayele",
      "Kotia bolamu, bizaleli malamu mpe mokumba na motema ya mosala.", "Mosala ya kobimisa biloko",
      "Kolendisa makanisi ya sika, bokeli ya motuya mpe bokoli ya bituka.", "Boyengebene ya bomoi",
      "Kokómisa bokóli mposa oyo ekosalisa mwana-mboka nyonso.", "Yeba mposa na biso",
      "03 / Mobembo na biso", "Makambo ya ntina.", "Lisolo mobimba", "Liziba :",
      "04 / Kokende mosika", "Yeba lisangá.",
      "Tala makambo ya ntina, makanisi mpe biteni oyo epesaka bomoi na komipesa na biso.",
      "Totosaka lobi na biso elongo", "Salá ete komipesa na yo ezala na bomoi.", "Kota na UNC",
      "Lisolo", "Makambo ya ntina mpe badati ya mobembo na biso ya politiki.", "Mposa",
      "Mibeko oyo etambwisaka komipesa na biso mpo na ekolo.", "Bokambi", "Bakambi ya ekolo mpe mikumba na bango.",
      "Bongiseli", "Bibongiseli oyo ememaka misala ya UNC.",
    ],
    history: [
      "Molongo ya ntango / 2010—2024", "Ebandeli ya UNC mpe mibeko ya mosala na yango.",
      "Statuts elobeli UNC lokola parti ya ekolo oyo ezali kotombola bomoko ya ekolo mpe koluka bokonzi na nzela ya kimia mpe demokrasi.",
      "Palais du Peuple na Kinshasa", "Foto ya ndakisa", "Babombami",
      "Mikanda ya ebandeli ya Parti.",
      "Statuts oyo ebongisamaki na Kongres ya misato ya 19 sanza ya mwambe 2023 elobi ete ideoloji ya UNC ezali social-démocratie, mpe emonisi mateya, komipesa mpe mibeko na yango ya ntina.",
      "Tala biloko", "Lisolo na biso", "Kobanda", "Ebandeli",
      "Parti esalemaki mpo na komema mposa ya ekolo.",
      "Statuts elobi ete UNC esalemaki na bato oyo babandisaki yango mpo na komema mposa ya ekolo. Endimami na arrêté ministériel n° 111 ya 19 juin 2010. Statuts oyo ebimisami ebongisamaki na Kongres ya misato ya 19 août 2023.",
      "UNC elobi ete ekoluka bokonzi ya Leta na nzela ya kimia mpe demokrasi.",
      "Mikolo mpe mikanda ya motuya", "Makambo minene",
      "Etape nyonso ezali na liziba na yango. Statuts ya 2023 emonisi ideoloji, doctrine, komipesa mpe mibeko ya Parti.", "Liziba :",
      "Ndenge ya bibongiseli", "Bisika misato ya mosala.",
    ],
    historyMilestones: [
      ["Boyambi ya Leta", "Bato oyo babandisaki UNC basalaki parti yango, mpe arrêtè ministériel n° 111 endimaki yango na 19 juin 2010.", ""],
      ["Nzela ya kimia", "Préambule elobi ete UNC ekoluka bokonzi ya Leta na nzela ya kimia mpe demokrasi.", ""],
      ["Statuts ya 2023", "Kongres ya misato ya 19 août 2023 endimaki Statuts oyo emonisi ideoloji, doctrine, komipesa mpe mibeko ya ntina.", ""],
    ],
    vision: [
      "Makanisi na biso", "Republiki ya mayele,", "esangisami na mosala.",
      "Makanisi na biso esangisi bokonzi ya ekolo, mosala malamu ya Leta, boyengebene ya bomoi mpe kosangana ya bana-mboka.",
      "Mposa na biso", "Bokoli mpo na kosalisa mwana-mboka nyonso.",
      "Mposa ya ekolo esengeli kosangisa mibeko minene ya Leta na bomoi ya mokolo na mokolo.",
      "Yeba komipesa na biso",
    ],
    visionPrinciples: [
      ["Bomoko ya ekolo", "Kokómisa bokeseni ya ekolo nguya ya biso nyonso."],
      ["Boyangeli ya mayele", "Kosalela bolamu ya bato nyonso na mosala malamu, bosembo mpe mokumba."],
      ["Boyengebene ya bomoi", "Kolendisa mabaku ndenge moko mpe kozwa misala ya ntina."],
      ["Mosala ya kobimisa biloko", "Kobimisa motuya mpe misala ya ntango molai na bituka nyonso."],
      ["Bolamu", "Kopesa lokumu na milende, mayele mpe komipesa ya bana-mboka."],
      ["Demokrasi", "Kolendisa bibongiseli, lisolo ya makanisi ebele mpe kosangana ya bana-mboka."],
    ],
    profile: [
      "Yeba mobembo na ye", "Mobembo ya Leta", "Komipesa", "mpo na kosalela ekolo.",
      "Makanisi mpe mikumba", "Ba lien ya bato nyonso mpe mikanda", "Mpo na koyeba mosusu.",
      "Biografi oyo esangisi mikanda ya bato nyonso mpe esengeli kondimisama na bato oyo etali yango. Ba compte ya moto mpe ba coordonnées elakisami kaka soki ezali na liziba oyo ekoki kondimisama.",
      "Ba réseaux mpe ba profils", "Compte social ya moto oyo endimisami mpo na kobimisa ezali te.", "Mikanda ya biografi",
      "Foto ya", "Biografi",
    ],
    leaders: [
      {
        role: "Prezida ya ekolo ya UNC", section: "Bakambi ya ekolo · UNC",
        summary: "Vital Kamerhe, moto ya nkita mpe politiki ya Kongó, abandisaki Union pour la Nation Congolaise na 2010. Mobembo na ye ya Leta ezali na mikumba ya guvɛrnema mpe ya parlement.",
        details: [
          ["Mateya", "Diplôme ya nkita, Université de Kinshasa (1987)."],
          ["Komipesa na politiki", "Motongi ya UNC, oyo ebandaki na décembre 2010."],
          ["Mikumba ya Leta", "Prezida ya Assemblée nationale kobanda 2006 tii 2009, mpe lisusu 2024 tii 2025."],
        ],
        visionTitle: "Bomoko, mayele mpe bokóli ya bato nyonso.",
        visionCopy: "Ndimbola oyo elandi mibeko ya monene ya UNC; ezali maloba ya moto moko te oyo epesami na Vital Kamerhe.",
        values: [
          ["Bomoko ya ekolo", "Kokómisa bokeseni ya ekolo nguya ya biso nyonso."],
          ["Mayele", "Kotia bolamu mpe mokumba na motema ya mosala."],
          ["Mosala ya kobimisa biloko", "Kolendisa bokeli ya motuya mpe bokoli ya bituka."],
          ["Boyengebene ya bomoi", "Kokómisa bokóli mposa ya biso nyonso."],
        ],
      },
      {
        role: "Sekrétaire général ya UNC", section: "Sekrétaire général · UNC",
        summary: "Billy Kambale, moto ya boyekoli ya politiki ya Kongó, azalaki na mikumba na secteur public mpe na UNC. Aponamaki secrétaire général ya parti na 2021.",
        details: [
          ["Mateya", "Diplôme ya politiki ya mokili, Université de Kinshasa."],
          ["Mobembo ya Leta", "Ministre ya kala ya Bilenge mpe Citoyenneté ya Sika (2019–2021) mpe conseiller politique na Présidence ya République."],
          ["Mokumba na UNC", "Aponamaki Secrétaire général na juin 2021."],
        ],
        visionTitle: "Bilenge, citoyenneté mpe komipesa ya bato nyonso.",
        visionCopy: "Makambo oyo emonisami na mobembo na ye ya ministre. Tokangisi te maloba ya mposa na ye moko to program ya Secrétariat général soki ebimaki na mokanda ya Leta oyo endimisami te.",
        values: [
          ["Bilenge", "Eteni ya ntina na mosala na ye ya guvɛrnema."],
          ["Citoyenneté ya sika", "Mokumba ya ministre etali kosangana ya bana-mboka."],
          ["Boyokani ya politiki", "Mokumba oyo asalaka elongo na Présidence ya République."],
        ],
        portraitNote: "Secrétariat général · UNC",
      },
    ],
  },
  sw: {
    overview: [
      "Union pour la Nation Congolaise", "Chama", "Taifa letu linatuunganisha.", "Mustakabali wetu unatuhusu.",
      "Harakati ya kisiasa ya Kongo inayosukumwa na umoja wa kitaifa, umahiri, kazi yenye tija na maendeleo ya kijamii.",
      "Gundua historia yetu", "Imani zetu", "Chama cha kisiasa cha Kongo", "Kilianzishwa mwaka 2010",
      "Kikao cha Seneti ya Kongo mjini Kinshasa", "Picha ya mfano", "Tangu",
      "Jamhuri ya Kidemokrasia ya Kongo", "Kutambuliwa rasmi", "Juni", "01 / Asili yetu",
      "Dhamira ya kitaifa iliyojengwa kudumu.",
      "Union pour la Nation Congolaise iliidhinishwa kwa amri ya waziri Na. 111 ya tarehe 19 Juni 2010. Tangu kuanzishwa kwake, safari yake imekuwa sehemu ya maisha ya kisiasa ya Jamhuri ya Kidemokrasia ya Kongo.",
      "Dhamira yake inaweka umoja wa nchi, uwajibikaji katika utekelezaji na kuboresha hali ya maisha katika kiini cha mjadala wa umma.",
      "Soma hatua muhimu za historia", "02 / Imani zetu", "Kanuni za kuendeleza nchi.",
      "Dira ya kitaifa hujengwa kwa maamuzi yaliyo wazi na kujitolea kwa pamoja.",
      "Umoja wa kitaifa", "Kufanya tofauti za Kongo kuwa nguvu ya pamoja.", "Umahiri",
      "Kuweka ustahili, maadili na uwajibikaji katika kiini cha utekelezaji.", "Kazi yenye tija",
      "Kuhimiza ubunifu, uundaji wa thamani na maendeleo ya maeneo.", "Haki ya kijamii",
      "Kufanya maendeleo kuwa lengo linalomnufaisha kila raia.", "Gundua dira yetu",
      "03 / Safari yetu", "Hatua muhimu.", "Historia nzima", "Chanzo:",
      "04 / Endelea kuchunguza", "Gundua vuguvugu.",
      "Chunguza hatua muhimu, mawazo na miundo inayoipa dhamira yetu uhai.",
      "Tunajenga mustakabali wetu pamoja", "Tekeleza dhamira yako.", "Jiunge na UNC",
      "Historia", "Hatua muhimu na tarehe kuu za safari yetu ya kisiasa.", "Dira",
      "Kanuni zinazoongoza dhamira yetu kwa ajili ya nchi.", "Urais", "Uongozi wa kitaifa na majukumu yake.",
      "Shirika", "Miundo inayotekeleza kazi ya UNC.",
    ],
    history: [
      "Mfuatano wa matukio / 2010—2024", "Asili ya UNC na misingi ya chama.",
      "Katiba inaieleza UNC kama chama cha kitaifa kinachotetea umoja wa nchi na kutafuta madaraka kwa njia za amani na kidemokrasia.",
      "Palais du Peuple mjini Kinshasa", "Picha ya mfano", "Kumbukumbu",
      "Nyaraka za msingi za chama.",
      "Katiba iliyorekebishwa na Kongamano la 3 tarehe 19 Agosti 2023 inaeleza itikadi ya demokrasia ya kijamii, maadili ya chama na ahadi zake za msingi.",
      "Tazama rasilimali", "Hadithi yetu", "Tangu", "Asili",
      "Chama kilichoanzishwa kutekeleza dira ya kitaifa.",
      "Katiba inaeleza kuwa UNC ilianzishwa na wanachama waanzilishi ili kuendeleza dira ya kitaifa; ilisajiliwa kwa Amri ya Wizara Na. 111 tarehe 19 Juni 2010. Katiba iliyochapishwa ilirekebishwa na Kongamano la 3 tarehe 19 Agosti 2023.",
      "UNC inasema inalenga kupata mamlaka ya dola kwa njia za amani na kidemokrasia.",
      "Tarehe na nyaraka za rejea", "Hatua kuu",
      "Kila hatua ina chanzo chake. Katiba ya 2023 inaeleza itikadi, mafundisho, ahadi na misingi ya chama.", "Chanzo:",
      "Muundo wa taasisi", "Maeneo matatu ya utekelezaji.",
    ],
    historyMilestones: [
      ["Usajili rasmi", "UNC ilianzishwa na wanachama waanzilishi na kusajiliwa kwa Amri ya Wizara Na. 111 tarehe 19 Juni 2010.", ""],
      ["Njia ya amani", "Dibaji ya Katiba inaeleza dhamira ya kutafuta mamlaka ya dola kwa njia za amani na kidemokrasia.", ""],
      ["Katiba ya 2023", "Kongamano la 3 la tarehe 19 Agosti 2023 lilipitisha Katiba inayofafanua itikadi, mafundisho, ahadi na misingi ya chama.", ""],
    ],
    vision: [
      "Falsafa yetu", "Jamhuri ya umahiri,", "iliyounganishwa kwa kazi.",
      "Dira yetu inaunganisha uhuru wa kitaifa, huduma bora za umma, haki ya kijamii na ushiriki wa wananchi.",
      "Dira yetu", "Maendeleo kwa ajili ya kila raia.",
      "Dhamira ya kitaifa inapaswa kuunganisha sera kuu za umma na hali halisi ya kila siku.",
      "Gundua ahadi zetu",
    ],
    visionPrinciples: [
      ["Umoja wa kitaifa", "Kufanya tofauti za nchi kuwa nguvu ya pamoja."],
      ["Utawala wenye uwezo", "Kutumikia maslahi ya umma kwa ufanisi, uadilifu na uwajibikaji."],
      ["Haki ya kijamii", "Kukuza fursa sawa na upatikanaji wa huduma muhimu."],
      ["Kazi yenye tija", "Kuunda thamani na ajira endelevu katika maeneo yote."],
      ["Ustahili", "Kutambua juhudi, ujuzi na kujitolea kwa wananchi."],
      ["Demokrasia", "Kuimarisha taasisi, mijadala yenye mitazamo mingi na ushiriki wa wananchi."],
    ],
    profile: [
      "Gundua safari yake", "Safari ya umma", "Kujitolea", "kwa ajili ya nchi.",
      "Dira na majukumu", "Viungo vya umma na marejeo", "Pata maelezo zaidi.",
      "Wasifu huu unafupisha vyanzo vya umma na unapaswa kuthibitishwa na wahusika. Akaunti binafsi na mawasiliano huonyeshwa tu yanapoweza kuhusishwa na chanzo kinachothibitishika.",
      "Mitandao na wasifu", "Hakuna akaunti binafsi ya mitandao ya kijamii iliyothibitishwa kwa uchapishaji.", "Vyanzo vya wasifu",
      "Picha ya", "Wasifu",
    ],
    leaders: [
      {
        role: "Rais wa kitaifa wa UNC", section: "Uongozi wa kitaifa · UNC",
        summary: "Vital Kamerhe, mchumi na mwanasiasa wa Kongo, alianzisha Union pour la Nation Congolaise mwaka 2010. Safari yake ya umma inajumuisha majukumu ya serikali na bunge.",
        details: [
          ["Elimu", "Shahada ya uchumi, Université de Kinshasa (1987)."],
          ["Kujitolea kisiasa", "Mwanzilishi wa UNC, iliyoanzishwa Desemba 2010."],
          ["Majukumu ya umma", "Rais wa Assemblée nationale kuanzia 2006 hadi 2009, na tena kuanzia 2024 hadi 2025."],
        ],
        visionTitle: "Umoja, umahiri na maendeleo ya pamoja.",
        visionCopy: "Uwasilishaji huu unaakisi kanuni za jumla za UNC; si nukuu binafsi inayohusishwa na Vital Kamerhe.",
        values: [
          ["Umoja wa kitaifa", "Kufanya tofauti za nchi kuwa nguvu ya pamoja."],
          ["Umahiri", "Kuweka ustahili na uwajibikaji katika kiini cha utekelezaji."],
          ["Kazi yenye tija", "Kuhimiza uundaji wa thamani na maendeleo ya maeneo."],
          ["Haki ya kijamii", "Kufanya maendeleo kuwa lengo la pamoja."],
        ],
      },
      {
        role: "Katibu Mkuu wa UNC", section: "Sekretarieti Kuu · UNC",
        summary: "Billy Kambale, mwanasayansi wa siasa wa Kongo, amewahi kushika majukumu katika sekta ya umma na ndani ya UNC. Aliteuliwa kuwa Katibu Mkuu wa chama mwaka 2021.",
        details: [
          ["Elimu", "Shahada ya siasa za kimataifa, Université de Kinshasa."],
          ["Safari ya umma", "Waziri wa zamani wa Vijana na Uraia Mpya (2019–2021) na mshauri wa kisiasa katika Ofisi ya Rais wa Jamhuri."],
          ["Wajibu ndani ya UNC", "Aliteuliwa kuwa Katibu Mkuu Juni 2021."],
        ],
        visionTitle: "Vijana, uraia na kujitolea kwa pamoja.",
        visionCopy: "Mada hizi zimeandikwa katika safari yake ya uwaziri. Hakuna kauli binafsi ya dira au mpango wa Sekretarieti Kuu unaohusishwa naye bila chapisho rasmi linaloweza kuthibitishwa.",
        values: [
          ["Vijana", "Eneo kuu la uzoefu wake serikalini."],
          ["Uraia mpya", "Wadhifa wa uwaziri unaohusu ushiriki wa wananchi."],
          ["Uratibu wa kisiasa", "Jukumu lililotekelezwa pamoja na Ofisi ya Rais wa Jamhuri."],
        ],
        portraitNote: "Sekretarieti Kuu · UNC",
      },
    ],
  },
  kg: {
    overview: [
      "Union pour la Nation Congolaise", "Dyaka", "Lumbu lua betu lutusangisha.", "Lobi wetu utulomba.",
      "Dyaka dia politiki dia Kongó, ditungamena ku bumue bua ntenta, bukole bua meji, mudimu udi uleta bintu ne majikidilu a bantu.",
      "Meneka dibala dietu", "Meji etu", "Dyaka dia politiki dia Kongó", "Dibandishibua mu 2010",
      "Mukanu wa Sénat ya Kongó mu Kinshasa", "Foto ya kifananyi", "Kutanga",
      "Republiki wa Demokrasi wa Kongó", "Kutiyibwa mu mushinga", "Juni", "01 / Mabandilu etu",
      "Mudimu wa ntenta udi utungama bua kudia.",
      "Union pour la Nation Congolaise udi mu mushinga wa ministre n° 111 wa 19 juin 2010. Katataka ku kudibandisha, nzila yandi idi mu buloba bua politiki bua République démocratique du Congo.",
      "Mudimu wandi udi utula bumue bua ntenta, bujitu mu mudimu ne kunokonona mikalo ya mushindu wa moyo mu mutshima wa maloba a bantu.",
      "Bala makambo manene a dibala", "02 / Meji etu", "Misangu ya kutuala ntenta kumpala.",
      "Meji a ntenta atungama ku misangu ya luse ne mudimu wa bantu bonso.",
      "Bumue bua ntenta", "Kuenza bupambane bua bantu ba Kongó bube bukole bua bantu bonso.", "Bukole bwa meji",
      "Kutula malongesha, bujitu ne bukokeshi mu mutshima wa mudimu.", "Mudimu udi uleta bintu",
      "Kupesha meji a mibuya, kuenza bintu ne kukula kwa bitupa bukole.", "Lulengu lua bantu",
      "Kuenza majikidilu abe mposa ya kupelela muntu yonso.", "Meneka meji etu",
      "03 / Nzila yetu", "Makambo a mushinga.", "Dibala dionso", "Mushinga:",
      "04 / Kuenza malu manene", "Meneka dyaka.",
      "Meneka makambo a mushinga, meji ne mishindu idi yenza mudimu wetu ube na moyo.",
      "Tutungama lobi yetu pamue", "Pesha mudimu wako moyo.", "Kota mu UNC",
      "Nsangu", "Makambo ma mfunu ye bilumbu bia nzila ya politiki yina.", "Mokeni",
      "Mimbu mina mitwadila kisalu kieto muna zula.", "Kuyala", "Bakuyali ba zula ye mikumba mia bau.",
      "Lungisa", "Mimvundu mina mitwadila kisalu kia UNC.",
    ],
    history: [
      "Mushindu wa nshiku / 2010—2024", "Mabandilu a UNC ne minsiku ya Pati.",
      "Minsiku ya UNC ke monisa Pati ya nsi yina ke sadila kimosi ya nsi mpi ke sosa kiyeka ya Leta na nzila ya ngemba mpi demokrasi.",
      "Palais du Peuple mu Kinshasa", "Foto ya kifananyi", "Mabombami",
      "Mikanda ya kubandama ya Pati.",
      "Minsiku ya UNC yina mebongolama na Kongɔ ya tatu ya 19 Août 2023 ke tuba ideoloji social-democratie, doctrine, mambu ya Pati mpi minsiku ya mfunu.",
      "Tala bintu", "Dibala dietu", "Kutanga", "Mabandilu",
      "Pati ya politiki yina mebandama sambu na kunata luyindu ya nsi.",
      "Minsiku ke tuba nde UNC mebandama na bantu ya ntete sambu na kunata luyindu ya nsi. Yo meyitukila na arrêté ministériel n° 111 ya 19 juin 2010. Minsiku yina mebimiswa mebongolama na Kongɔ ya tatu ya 19 Août 2023.",
      "UNC ke tuba nde yo ke sosa kiyeka ya Leta na nzila ya ngemba mpi demokrasi.",
      "Bilumbu mpi mikanda ya mfunu", "Makambo ya mfunu",
      "Konso diambu kele na nsangu na yo. Minsiku ya 2023 ke tendula ideoloji, doctrine, mambu mpi minsiku ya Pati.", "Nsangu:",
      "Mishindu ya mushinga", "Mishindu isatu ya mudimu.",
    ],
    historyMilestones: [
      ["Kuyitukila ya nsi", "Bantu ya ntete mebandama UNC, mpi arrêté ministériel n° 111 meyitukila yo na 19 juin 2010.", ""],
      ["Nzila ya ngemba", "Préambule ke tuba nde Pati ke sosa kiyeka ya Leta na nzila ya ngemba mpi demokrasi.", ""],
      ["Minsiku ya 2023", "Kongɔ ya tatu ya 19 Août 2023 mebongisa minsiku ya ideoloji, doctrine, mambu mpi minsiku ya Pati.", ""],
    ],
    vision: [
      "Meji etu", "Republiki wa bukole bwa meji,", "usangishibua ku mudimu.",
      "Meji etu asangisha bukokeshi bua ntenta, mudimu wa leta, lulengu lua bantu ne kuikala kwa bantu mu malu.",
      "Meji etu", "Kukula bua muntu yonso.",
      "Mposa ya ntenta ifwaninwe kusangisha mikano ya mushinga ya leta ne malu a dituku ku dituku.",
      "Meneka mikumba yetu",
    ],
    visionPrinciples: [
      ["Bumue bua ntenta", "Kuenza bupambane bua ntenta bube bukole bua bantu bonso."],
      ["Kuyala ne bukole bwa meji", "Kusadila bululami bua bantu ne bukole, bulemu ne bujitu."],
      ["Lulengu lua bantu", "Kupesha mabaku a luse ne kuangata misangu ya mushinga."],
      ["Mudimu udi uleta bintu", "Kuuta bintu ne mikumba ya mudimu ya nshiku yonso mu bitupa bionso."],
      ["Malongesha", "Kuabika mudimu, bukole bwa meji ne mudimu wa bantu."],
      ["Demokrasi", "Kukolesha mishindu, malongesha a meji a bupambane ne mudimu wa bantu."],
    ],
    profile: [
      "Meneka nzila yandi", "Nzila ya leta", "Mudimu", "bua kusadila ntenta.",
      "Meji ne mikumba", "Mikanda ya bantu ne mishinga", "Bua kuyuka malu makuabu.",
      "Mikanda ya bantu idi ilongola mu mishinga ya bantu ne ifwaninwe kutiyibwa na bantu badi ne bua. Bintu bia bantu bidi bitangibwa pabuipi ne mushinga udi utabuija.",
      "Mishindu ne mikanda", "Tshidi ne compte ya bantu udi utiyibwa bua kubimika katuena katshidi.", "Mikanda ya dibala",
      "Foto ya", "Dibala dia muntu",
    ],
    leaders: [
      {
        role: "Prezida wa ntenta wa UNC", section: "Bakokeshi ba ntenta · UNC",
        summary: "Vital Kamerhe, muntu wa bukokeshi bwa bintu ne politiki wa Kongó, udi ubanda Union pour la Nation Congolaise mu 2010. Nzila yandi ya bantu idi ne mikumba ya leta ne parlement.",
        details: [
          ["Malongesha", "Diplôme wa bukokeshi bwa bintu, Université de Kinshasa (1987)."],
          ["Mudimu wa politiki", "Mutungidi wa UNC, dibandishibua mu décembre 2010."],
          ["Mikumba ya bantu", "Prezida wa Assemblée nationale ku 2006 tii 2009, ne ku 2024 tii 2025."],
        ],
        visionTitle: "Bumue, bukole bwa meji ne kukula kwa bantu bonso.",
        visionCopy: "Malu aa adi alondola misangu ya UNC; ka maloba a muntu amene a Vital Kamerhe kakuyi.",
        values: [
          ["Bumue bua ntenta", "Kuenza bupambane bua ntenta bube bukole bua bantu bonso."],
          ["Bukole bwa meji", "Kutula malongesha ne bujitu mu mutshima wa mudimu."],
          ["Mudimu udi uleta bintu", "Kupesha kuenza bintu ne kukula kwa bitupa bukole."],
          ["Lulengu lua bantu", "Kuenza kukula kube mposa ya bantu bonso."],
        ],
      },
      {
        role: "Sekretali mukuru wa UNC", section: "Sekretali mukuru · UNC",
        summary: "Billy Kambale, muntu wa masomo a politiki wa Kongó, wakwata mikumba mu mudimu wa bantu ne mu UNC. Wasungidibua sekretali mukuru wa dyaka mu 2021.",
        details: [
          ["Malongesha", "Diplôme wa politiki ya ntenta, Université de Kinshasa."],
          ["Nzila ya bantu", "Ministre wa kala wa Bana bakese ne Citoyenneté ya Mibuya (2019–2021) ne conseiller politique ku Présidence de la République."],
          ["Mukumbe mu UNC", "Wasungidibua sekretali mukuru mu juin 2021."],
        ],
        visionTitle: "Bana bakese, citoyenneté ne mudimu wa bantu bonso.",
        visionCopy: "Malu aa adi mu nzila yandi ya ministre. Katuyi na mikanda ya mushinga udi utiyibwa, ka maloba a meji a muntu to program ya Secrétariat général tuyikanganyi.",
        values: [
          ["Bana bakese", "Malu a mushinga mu mudimu wandi wa guvɛrnema."],
          ["Citoyenneté ya mibuya", "Mudimu wa ministre udi utangila kuikala kwa bantu mu malu."],
          ["Kuangata politiki", "Mukumbe udi wenza pamo ne Présidence de la République."],
        ],
        portraitNote: "Sekretali mukuru · UNC",
      },
    ],
  },
  lu: {
    overview: [
      "Union pour la Nation Congolaise", "Parti", "Ekolo na biso esangisaka biso.", "Lobi na biso ezali mokumba na biso.",
      "Lisangá ya politiki ya Kongó oyo etongami na bomoko ya ekolo, mayele, mosala ya kobimisa biloko mpe bokóli ya bomoi ya bato.",
      "Yeba lisolo na biso", "Makanisi na biso", "Parti ya politiki ya Kongó", "Etongamaki na 2010",
      "Likita ya Sénat ya Kongó na Kinshasa", "Foto ya ndakisa", "Kobanda",
      "Republiki démocratique ya Kongó", "Boyebi ya Leta", "Sanza ya motoba", "01 / Ebandeli na biso",
      "Mposa ya ekolo oyo etongami mpo na koumela.",
      "Union pour la Nation Congolaise endimami na mokano ya ministre n° 111 ya 19 juin 2010. Banda ebandeli na yango, etamboli na yango ezali na kati ya bomoi ya politiki ya République démocratique du Congo.",
      "Komipesa na yango etie bomoko ya ekolo, mokumba na misala mpe kobongisa bomoi ya bato na motema ya lisolo ya bato nyonso.",
      "Tanga makambo minene ya lisolo", "02 / Makanisi na biso", "Mibeko mpo na kotombola ekolo.",
      "Mposa ya ekolo etongamaka na maponi ya polele mpe komipesa ya bato nyonso.",
      "Bomoko ya ekolo", "Kokómisa bokeseni ya Kongó nguya ya biso nyonso.", "Mayele",
      "Kotia bolamu, bizaleli malamu mpe mokumba na motema ya mosala.", "Mosala ya kobimisa biloko",
      "Kolendisa makanisi ya sika, bokeli ya motuya mpe bokoli ya bituka.", "Boyengebene ya bomoi",
      "Kokómisa bokóli mposa oyo ekosalisa mwana-mboka nyonso.", "Yeba mposa na biso",
      "03 / Mobembo na biso", "Makambo ya ntina.", "Lisolo mobimba", "Liziba :",
      "04 / Kokende mosika", "Yeba lisangá.",
      "Tala makambo ya ntina, makanisi mpe biteni oyo epesaka bomoi na komipesa na biso.",
      "Totosaka lobi na biso elongo", "Salá ete komipesa na yo ezala na bomoi.", "Kota na UNC",
      "Lisolo", "Makambo ya ntina mpe badati ya mobembo na biso ya politiki.", "Mposa",
      "Mibeko oyo etambwisaka komipesa na biso mpo na ekolo.", "Bokambi", "Bakambi ya ekolo mpe mikumba na bango.",
      "Bongiseli", "Bibongiseli oyo ememaka misala ya UNC.",
    ],
    history: [
      "Matuku a mushinga / 2010—2024", "Nzila ya UNC ne mianda yandi ya mushinga.",
      "Minsiku idi imonisha UNC bu tshisumbu tshia ditunga, tshidi tshilonda bumue bua ditunga ne kusosa bukokeshi bua Leta mu nzila wa ditalala ne demokrasi.",
      "Palais du Peuple mu Kinshasa", "Foto wa kifananyi", "Mikanda ya tshisumbu",
      "Mikanda ya kubandisha tshisumbu.",
      "Minsiku mibongolole kudi Kongiresi wa busatu wa 19 Mpungulayi 2023 idi itangila ideoloji ya UNC, milayi ne midimu ya mushinga.",
      "Tangila mikanda", "Dibala dietu", "Kutanga", "Mabandilu",
      "Tshisumbu tshia politiki tshitupibua bua kuasa mposa ya ditunga.",
      "Minsiku idi ilomba bua UNC ikatshibue kudi bantu babandishi bua kutuala mposa ya ditunga. Tshitiyibua ku arrêté ministériel n° 111 wa dituku dia 19 juin 2010. Minsiku mibongolole kudi Kongiresi wa busatu wa 19 Mpungulayi 2023.",
      "UNC udi usosa bukokeshi bua Leta mu nzila ya ditalala ne demokrasi.",
      "Matuku ne mikanda ya mushinga", "Makambo a mushinga",
      "Etape yonso idi ne mushinga wayi. Minsiku ya 2023 idi itangila ideoloji, milayi, midimu ne mianda ya mushinga ya tshisumbu.", "Mushinga:",
      "Ndenge ya bibongiseli", "Bisika misato ya mosala.",
    ],
    historyMilestones: [
      ["Diumvuija dia ditunga", "UNC wakabandishibua kudi bena-mabandilu ne wakatambuluja arrêté ministériel n° 111 wa dituku dia 19 juin 2010.", ""],
      ["Nzila ya ditalala", "Préambule wa Minsiku udi utangila kupeta bukokeshi bua Leta mu nzila ya ditalala ne demokrasi.", ""],
      ["Minsiku ya 2023", "Kongiresi wa busatu wa 19 Mpungulayi 2023 wakabongolola ideoloji, milayi ne mianda ya mushinga ya UNC.", ""],
    ],
    vision: [
      "Makanisi na biso", "Republiki ya mayele,", "esangisami na mosala.",
      "Makanisi na biso esangisi bokonzi ya ekolo, mosala malamu ya Leta, boyengebene ya bomoi mpe kosangana ya bana-mboka.",
      "Mposa na biso", "Bokoli mpo na kosalisa mwana-mboka nyonso.",
      "Mposa ya ekolo esengeli kosangisa mibeko minene ya Leta na bomoi ya mokolo na mokolo.",
      "Yeba komipesa na biso",
    ],
    visionPrinciples: [
      ["Bomoko ya ekolo", "Kokómisa bokeseni ya ekolo nguya ya biso nyonso."],
      ["Boyangeli ya mayele", "Kosalela bolamu ya bato nyonso na mosala malamu, bosembo mpe mokumba."],
      ["Boyengebene ya bomoi", "Kolendisa mabaku ndenge moko mpe kozwa misala ya ntina."],
      ["Mosala ya kobimisa biloko", "Kobimisa motuya mpe misala ya ntango molai na bituka nyonso."],
      ["Bolamu", "Kopesa lokumu na milende, mayele mpe komipesa ya bana-mboka."],
      ["Demokrasi", "Kolendisa bibongiseli, lisolo ya makanisi ebele mpe kosangana ya bana-mboka."],
    ],
    profile: [
      "Yeba mobembo na ye", "Mobembo ya Leta", "Komipesa", "mpo na kosalela ekolo.",
      "Makanisi mpe mikumba", "Ba lien ya bato nyonso mpe mikanda", "Mpo na koyeba mosusu.",
      "Biografi oyo esangisi mikanda ya bato nyonso mpe esengeli kondimisama na bato oyo etali yango. Ba compte ya moto mpe ba coordonnées elakisami kaka soki ezali na liziba oyo ekoki kondimisama.",
      "Ba réseaux mpe ba profils", "Compte social ya moto oyo endimisami mpo na kobimisa ezali te.", "Mikanda ya biografi",
      "Foto ya", "Biografi",
    ],
    leaders: [
      {
        role: "Prezida ya ekolo ya UNC", section: "Bakambi ya ekolo · UNC",
        summary: "Vital Kamerhe, moto ya nkita mpe politiki ya Kongó, abandisaki Union pour la Nation Congolaise na 2010. Mobembo na ye ya Leta ezali na mikumba ya guvɛrnema mpe ya parlement.",
        details: [
          ["Mateya", "Diplôme ya nkita, Université de Kinshasa (1987)."],
          ["Komipesa na politiki", "Motongi ya UNC, oyo ebandaki na décembre 2010."],
          ["Mikumba ya Leta", "Prezida ya Assemblée nationale kobanda 2006 tii 2009, mpe lisusu 2024 tii 2025."],
        ],
        visionTitle: "Bomoko, mayele mpe bokóli ya bato nyonso.",
        visionCopy: "Ndimbola oyo elandi mibeko ya monene ya UNC; ezali maloba ya moto moko te oyo epesami na Vital Kamerhe.",
        values: [
          ["Bomoko ya ekolo", "Kokómisa bokeseni ya ekolo nguya ya biso nyonso."],
          ["Mayele", "Kotia bolamu mpe mokumba na motema ya mosala."],
          ["Mosala ya kobimisa biloko", "Kolendisa bokeli ya motuya mpe bokoli ya bituka."],
          ["Boyengebene ya bomoi", "Kokómisa bokóli mposa ya biso nyonso."],
        ],
      },
      {
        role: "Sekrétaire général ya UNC", section: "Sekrétaire général · UNC",
        summary: "Billy Kambale, moto ya boyekoli ya politiki ya Kongó, azalaki na mikumba na secteur public mpe na UNC. Aponamaki secrétaire général ya parti na 2021.",
        details: [
          ["Mateya", "Diplôme ya politiki ya mokili, Université de Kinshasa."],
          ["Mobembo ya Leta", "Ministre ya kala ya Bilenge mpe Citoyenneté ya Sika (2019–2021) mpe conseiller politique na Présidence ya République."],
          ["Mokumba na UNC", "Aponamaki Secrétaire général na juin 2021."],
        ],
        visionTitle: "Bilenge, citoyenneté mpe komipesa ya bato nyonso.",
        visionCopy: "Makambo oyo emonisami na mobembo na ye ya ministre. Tokangisi te maloba ya mposa na ye moko to program ya Secrétariat général soki ebimaki na mokanda ya Leta oyo endimisami te.",
        values: [
          ["Bilenge", "Eteni ya ntina na mosala na ye ya guvɛrnema."],
          ["Citoyenneté ya sika", "Mokumba ya ministre etali kosangana ya bana-mboka."],
          ["Boyokani ya politiki", "Mokumba oyo asalaka elongo na Présidence ya République."],
        ],
        portraitNote: "Secrétariat général · UNC",
      },
    ],
  },
};

export function PartyOverviewPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const c = partyCopy[locale].overview;
  const historyEvents = getLocalizedHistory(locale);
  const milestones = historyEvents.filter((event) =>
    ["2010", "2018", "2024"].includes(event.year),
  );
  const sections = [
    ["01", c[42], c[43], "histoire"],
    ["02", c[44], c[45], "vision"],
    ["03", c[46], c[47], "direction"],
    ["04", c[48], c[49], "organisation"],
  ];

  return (
    <main className="party-overview">
      <section className="party-overview-hero">
        <div className="party-overview-hero-copy">
          <div className="party-overview-kicker"><span/>{c[0]}</div>
          <p className="party-overview-label">{c[1]}</p>
          <h1>{c[2]}<br/><em>{c[3]}</em></h1>
          <p className="party-overview-lead">{c[4]}</p>
          <div className="party-overview-actions">
            <Link href={`${prefix}/le-parti/histoire`} className="button button-primary">
              {c[5]} <ArrowRight size={17}/>
            </Link>
            <Link href={`${prefix}/le-parti/vision`} className="party-overview-text-link">
              {c[6]} <ArrowRight size={16}/>
            </Link>
          </div>
          <div className="party-overview-signature">
            <span>{c[7]}</span>
            <span>{c[8]}</span>
          </div>
        </div>
        <figure className="party-overview-photo">
          <Image
            src="/images/activities/conference.jpg"
            alt={c[9]}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div className="party-overview-photo-shade"/>
          <div className="party-overview-photo-mark"><span>{c[11]}</span><strong>2010</strong><span>{c[12]}</span></div>
          <figcaption>{c[10]}</figcaption>
        </figure>
      </section>

      <section className="party-overview-origin">
        <div className="container party-overview-origin-grid">
          <div className="party-overview-date" aria-label={`${c[13]} 19 ${c[14]} 2010`}>
            <span>{c[13]}</span>
            <strong>19</strong>
            <b>{c[14]}<br/>2010</b>
          </div>
          <div className="party-overview-origin-copy">
            <div className="party-overview-index">{c[15]}</div>
            <h2>{c[16]}</h2>
            <p>{c[17]}</p>
            <p>{c[18]}</p>
            <Link href={`${prefix}/le-parti/histoire`} className="text-link">
              {c[19]} <ArrowRight size={16}/>
            </Link>
          </div>
        </div>
      </section>

      <section className="party-overview-principles">
        <div className="container">
          <div className="party-overview-principles-heading">
            <div className="party-overview-index">{c[20]}</div>
            <h2>{c[21]}</h2>
            <p>{c[22]}</p>
          </div>
          <div className="party-overview-principles-list">
            <article><span>01</span><h3>{c[23]}</h3><p>{c[24]}</p></article>
            <article><span>02</span><h3>{c[25]}</h3><p>{c[26]}</p></article>
            <article><span>03</span><h3>{c[27]}</h3><p>{c[28]}</p></article>
            <article><span>04</span><h3>{c[29]}</h3><p>{c[30]}</p></article>
          </div>
          <Link href={`${prefix}/le-parti/vision`} className="party-overview-light-link">
            {c[31]} <ArrowRight size={16}/>
          </Link>
        </div>
      </section>

      <section className="party-overview-journey">
        <div className="container">
          <div className="party-overview-journey-heading">
            <div>
              <div className="party-overview-index">{c[32]}</div>
              <h2>{c[33]}</h2>
            </div>
            <Link href={`${prefix}/le-parti/histoire`} className="text-link">
              {c[34]} <ArrowRight size={16}/>
            </Link>
          </div>
          <div className="party-overview-milestones">
            {milestones.map((event) => (
              <article key={event.year}>
                <span>{event.category}</span>
                <strong>{event.year}</strong>
                <h3>{event.title}</h3>
                <p>{event.text}</p>
                <small>{c[35]} {event.source}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="party-overview-pathways">
        <div className="container party-overview-pathways-grid">
          <div className="party-overview-pathways-heading">
            <div className="party-overview-index">{c[36]}</div>
            <h2>{c[37]}</h2>
            <p>{c[38]}</p>
          </div>
          <div className="party-overview-pathways-list">
            {sections.map(([number, title, description, slug]) => (
              <Link href={`${prefix}/le-parti/${slug}`} key={slug}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowRight size={19}/>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="party-overview-join">
        <div className="container party-overview-join-inner">
          <div>
            <span>{c[39]}</span>
            <h2>{c[40]}</h2>
          </div>
          <Link href={`${prefix}/rejoindre`} className="button button-white">
            {c[41]} <ArrowRight size={18}/>
          </Link>
        </div>
      </section>
    </main>
  );
}

export function HistoryPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const c = partyCopy[locale].history;
  return (
    <main className="history-experience">
      <section className="history-hero">
        <Image src="/images/history/history-hero.jpeg" alt={c[3]} fill priority sizes="100vw"/>
        <div className="history-hero-shade"/>
        <div className="container history-hero-inner">
          <div className="section-index light">{c[0]}</div>
          <h1>{c[1]}</h1>
          <p>{c[2]}</p>
        </div>
        <span className="history-hero-caption">{c[4]}</span>
      </section>
      <HistoryOrigins locale={locale}/>
      <HistoryTimeline locale={locale}/>
      <HistoryMilestones locale={locale}/>
      <section className="history-archives">
        <div className="container history-archives-grid">
          <div>
            <span>{c[5]}</span>
            <h2>{c[6]}</h2>
            <p>{c[7]}</p>
          </div>
          <Link href={`${prefix}/ressources`} className="button button-primary">{c[8]} <ArrowRight size={18}/></Link>
        </div>
      </section>
    </main>
  );
}

function HistoryOrigins({ locale }: { locale: Locale }) {
  const c = partyCopy[locale].history;
  return (
    <section className="history-opening">
      <div className="container history-opening-grid">
        <aside><span>{c[9]}</span><b>{c[10]}<br/><em>2010</em></b></aside>
        <div>
          <span className="history-label">{c[11]}</span>
          <h2>{c[12]}</h2>
          <p>{c[13]}</p>
        </div>
        <p className="history-pullquote">{c[14]}</p>
      </div>
    </section>
  );
}

function HistoryTimeline({ locale = "fr" }: { locale?: Locale }) {
  const c = partyCopy[locale].history;
  const historyEvents = getLocalizedHistory(locale);
  return (
    <section className="history-timeline-section">
      <div className="container history-timeline-header">
        <div><span>{c[15]}</span><h2>{c[16]}</h2></div>
        <p>{c[17]}</p>
      </div>
      <div className="container history-timeline">
        {historyEvents.map((event,index) => (
          <article key={event.year}>
            <div className="timeline-year"><span>{String(index + 1).padStart(2,"0")}</span><b>{event.year}</b></div>
            <div className="timeline-rule"><i/></div>
            <div className="timeline-content">
              <div className="timeline-meta"><span>{event.category}</span><time>{event.date}</time></div>
              <h3>{event.title}</h3>
              <p>{event.text}</p>
              <cite>{c[18]} {event.source}</cite>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HistoryMilestones({ locale }: { locale: Locale }) {
  const c = partyCopy[locale].history;
  const milestones = partyCopy[locale].historyMilestones;
  return (
    <section className="history-milestones">
      <div className="container">
        <div className="history-milestones-title"><span>{c[19]}</span><h2>{c[20]}</h2></div>
        <div className="milestone-columns">{milestones.map(([title,text], index) => (
          <article key={title}><b>{String(index + 1).padStart(2, "0")}</b><h3>{title}</h3><p>{text}</p></article>
        ))}</div>
      </div>
    </section>
  );
}

export function VisionPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const c = partyCopy[locale].vision;
  const principles = partyCopy[locale].visionPrinciples;
  return (
    <main className="vision-experience">
      <section className="vision-opening">
        <div className="container vision-opening-grid">
          <div className="section-index">{c[0]}</div>
          <h2>{c[1]}<br/><em>{c[2]}</em></h2>
          <p>{c[3]}</p>
        </div>
      </section>
      <section className="vision-principles">
        <div className="container">{principles.map(([title,text], index) => (
          <article key={title}><b>{String(index + 1).padStart(2, "0")}</b><h3>{title}</h3><p>{text}</p><ArrowRight/></article>
        ))}</div>
      </section>
      <section className="vision-development">
        <div className="container vision-development-grid">
          <div><span>{c[4]}</span><h2>{c[5]}</h2></div>
          <div>
            <p>{c[6]}</p>
            <Link href={`${prefix}/nos-actions/developpement`} className="text-link">{c[7]} <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

type LeaderDetail = { label: string; value: string };
type LeaderValue = { title: string; description: string };
type LeaderSource = { label: string; href: string };
type LeaderProfileProps = {
  locale: Locale;
  name: string;
  role: string;
  sectionLabel: string;
  summary: string;
  image?: string;
  initials: string;
  details: LeaderDetail[];
  visionTitle: string;
  visionCopy: string;
  values: LeaderValue[];
  socials: LeaderSource[];
  sources: LeaderSource[];
  portraitNote?: string;
};

function LeaderProfile({
  locale,
  name,
  role,
  sectionLabel,
  summary,
  image,
  initials,
  details,
  visionTitle,
  visionCopy,
  values,
  socials,
  sources,
  portraitNote,
}: LeaderProfileProps) {
  const c = partyCopy[locale].profile;
  return (
    <main className="leader-profile-page">
      <section className="leader-profile-hero">
        <div className="container leader-profile-hero-inner">
          <div className={`leader-profile-portrait${image ? "" : " has-monogram"}`}>
            {image ? (
              <Image src={image} alt={`${c[11]} ${name}`} fill sizes="(max-width:800px) 100vw, 42vw"/>
            ) : (
              <span className="leader-profile-monogram" aria-hidden="true">{initials}</span>
            )}
            <span className="leader-profile-portrait-label">{portraitNote ?? role}</span>
          </div>
          <div className="leader-profile-heading">
            <span>{sectionLabel}</span>
            <h1>{name}</h1>
            <p className="leader-profile-role">{role}</p>
            <p className="leader-profile-summary">{summary}</p>
            <a className="leader-profile-more" href="#parcours">{c[0]} <ArrowRight size={17}/></a>
          </div>
        </div>
        <span className="leader-profile-watermark" aria-hidden="true">UNC</span>
      </section>

      <section className="container leader-profile-details" id="parcours">
        <div className="leader-profile-story">
          <span className="leader-profile-kicker">{c[1]}</span>
          <h2>{c[2]}<br/><em>{c[3]}</em></h2>
          <p>{summary}</p>
          <div className="leader-profile-timeline">
            {details.map((detail, index) => (
              <article key={detail.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{detail.label}</h3><p>{detail.value}</p></div>
              </article>
            ))}
          </div>
        </div>
        <aside className="leader-profile-vision">
          <span>{c[4]}</span>
          <h2>{visionTitle}</h2>
          <p>{visionCopy}</p>
          <div className="leader-profile-values">
            {values.map((value, index) => (
              <article key={value.title}><b>{String(index + 1).padStart(2, "0")}</b><div><h3>{value.title}</h3><p>{value.description}</p></div></article>
            ))}
          </div>
        </aside>
      </section>

      <section className="leader-profile-links">
        <div className="container leader-profile-links-inner">
          <div>
            <span>{c[5]}</span>
            <h2>{c[6]}</h2>
            <p>{c[7]}</p>
          </div>
          <div className="leader-profile-link-groups">
            <div><h3>{c[8]}</h3>
              {socials.length ? socials.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={16}/></a>
              )) : <p className="leader-profile-unconfirmed">{c[9]}</p>}
            </div>
            <div><h3>{c[10]}</h3>
              {sources.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={16}/></a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function DirectionPage({ locale = "fr" }: { locale?: Locale } = {}) {
  const content = partyCopy[locale].leaders[0];
  return (
    <LeaderProfile
      locale={locale}
      name="Vital Kamerhe"
      role={content.role}
      sectionLabel={content.section}
      summary={content.summary}
      image="/images/leadership/vital-kamerhe-president.png"
      initials="VK"
      details={content.details.map(([label, value]) => ({ label, value }))}
      visionTitle={content.visionTitle}
      visionCopy={content.visionCopy}
      values={content.values.map(([title, description]) => ({ title, description }))}
      socials={[{ label: "X · Vital Kamerhe", href: "https://x.com/VitalKamerhe1" }]}
      sources={[
        { label: `${partyCopy[locale].profile[12]} (Wikipédia)`, href: "https://fr.wikipedia.org/wiki/Vital_Kamerhe" },
        { label: `${partyCopy[locale].profile[12]} (Wikidata)`, href: "https://www.wikidata.org/wiki/Q981106" },
      ]}
    />
  );
}

export function SecretaryGeneralPage({ locale = "fr" }: { locale?: Locale } = {}) {
  const content = partyCopy[locale].leaders[1];
  return (
    <LeaderProfile
      locale={locale}
      name="Billy Kambale"
      role={content.role}
      sectionLabel={content.section}
      summary={content.summary}
      image="/images/leadership/billy%20kambale.jpeg"
      initials="BK"
      portraitNote={content.portraitNote}
      details={content.details.map(([label, value]) => ({ label, value }))}
      visionTitle={content.visionTitle}
      visionCopy={content.visionCopy}
      values={content.values.map(([title, description]) => ({ title, description }))}
      socials={[{ label: "X · Billy Kambale", href: "https://x.com/BillyKambale1" }]}
      sources={[
        { label: `${partyCopy[locale].profile[12]} · Banque africaine de développement`, href: "https://aec.afdb.org/fr/speakers/billy-eraston-kambale-tsongo" },
        { label: `${partyCopy[locale].profile[12]} (Wikipédia)`, href: "https://fr.wikipedia.org/wiki/Billy_Kambale" },
      ]}
    />
  );
}
