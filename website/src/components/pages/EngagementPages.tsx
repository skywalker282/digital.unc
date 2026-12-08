import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocalizedNews } from "@/data/news";
import { provinces } from "@/data/provinces";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";

function resolvePostUrl(value: string | undefined, variableName: string) {
  const postUrl = value?.trim();
  if (!postUrl) return undefined;

  let url: URL;
  try {
    url = new URL(postUrl);
  } catch {
    throw new Error(`${variableName} must be an absolute HTTP or HTTPS URL.`);
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`${variableName} must use HTTP or HTTPS.`);
  }

  return url.toString();
}

const contactPostUrl = resolvePostUrl(
  process.env.NEXT_PUBLIC_CONTACT_FORM_POST_URL,
  "NEXT_PUBLIC_CONTACT_FORM_POST_URL",
);
const membershipPostUrl = resolvePostUrl(
  process.env.NEXT_PUBLIC_MEMBERSHIP_FORM_POST_URL,
  "NEXT_PUBLIC_MEMBERSHIP_FORM_POST_URL",
);

const engagementCopy: Record<Locale, {
  membershipKicker: string;
  membershipDescription: string;
  membershipValues: [string, string, string];
  membershipFormHeading: string;
  membershipFieldset: string;
  fullName: string;
  phone: string;
  emailOptional: string;
  province: string;
  chooseProvince: string;
  locality: string;
  interestOptional: string;
  chooseInterest: string;
  interests: [string, string, string, string, string, string];
  messageOptional: string;
  membershipConsent: string;
  privacyPolicy: string;
  contactKicker: string;
  contactDescription: string;
  institutionalContact: string;
  contactRole: string;
  contactFormHeading: string;
  contactFieldset: string;
  email: string;
  phoneOptional: string;
  organizationOptional: string;
  subject: string;
  chooseSubject: string;
  subjects: [string, string, string, string, string];
  yourMessage: string;
  contactConsent: string;
  channelAvailable: string;
  channelUnavailable: string;
  sendRequest: string;
  sendMessage: string;
  sendUnavailable: string;
  searchTopics: string;
  topics: [string, string, string, string];
  searchResults: (count: number, query: string) => string;
  openResult: (title: string) => string;
  noResults: string;
}> = {
  fr: {
    membershipKicker: "Engagement · Adhésion",
    membershipDescription: "Faire entendre ses idées, mettre ses compétences au service de la nation et participer à une dynamique d’engagement collectif.",
    membershipValues: ["Faire entendre sa voix", "Mettre ses compétences en partage", "Agir pour l’avenir commun"],
    membershipFormHeading: "Adhésion · Demande en ligne",
    membershipFieldset: "Informations d’adhésion",
    fullName: "Nom complet",
    phone: "Téléphone",
    emailOptional: "Adresse e-mail (facultative)",
    province: "Province",
    chooseProvince: "Choisir une province",
    locality: "Ville ou territoire",
    interestOptional: "Domaine d’engagement (facultatif)",
    chooseInterest: "Choisir un domaine",
    interests: ["Activités locales", "Jeunesse", "Femmes", "Développement", "Communication", "Autre"],
    messageOptional: "Message (facultatif)",
    membershipConsent: "J’accepte que mes informations soient utilisées pour traiter ma demande et j’ai lu la",
    privacyPolicy: "politique de confidentialité",
    contactKicker: "Échange · Information",
    contactDescription: "Une question, une proposition ou une demande d’information ? Le {role} est le point de contact institutionnel.",
    institutionalContact: "Contact institutionnel",
    contactRole: "Secrétariat général",
    contactFormHeading: "Contact · Demande d’information",
    contactFieldset: "Informations de contact",
    email: "Adresse e-mail",
    phoneOptional: "Téléphone (facultatif)",
    organizationOptional: "Organisation (facultatif)",
    subject: "Sujet",
    chooseSubject: "Choisir un sujet",
    subjects: ["Demande d’information", "Presse et médias", "Structures territoriales", "Proposition ou partenariat", "Autre"],
    yourMessage: "Votre message",
    contactConsent: "J’accepte que mes informations soient utilisées pour répondre à ma demande et j’ai lu la",
    channelAvailable: "Le canal de réception est configuré. Votre demande sera transmise à l’organisme indiqué.",
    channelUnavailable: "Le canal de réception n’est pas encore configuré. Les champs et l’envoi sont désactivés ; aucune information n’est recueillie.",
    sendRequest: "Envoyer ma demande",
    sendMessage: "Envoyer le message",
    sendUnavailable: "Envoi indisponible",
    searchTopics: "Thèmes à explorer",
    topics: ["Histoire", "Organisation", "Ressources", "Actualités"],
    searchResults: (count, query) => `${count} résultat${count > 1 ? "s" : ""} pour « ${query} »`,
    openResult: (title) => `Ouvrir : ${title}`,
    noResults: "Aucun résultat. Essayez un autre mot-clé.",
  },
  en: {
    membershipKicker: "Get involved · Membership",
    membershipDescription: "Make your ideas heard, put your skills at the service of the nation, and take part in a shared commitment.",
    membershipValues: ["Make your voice heard", "Share your skills", "Act for our shared future"],
    membershipFormHeading: "Membership · Online application",
    membershipFieldset: "Membership information",
    fullName: "Full name",
    phone: "Phone",
    emailOptional: "Email address (optional)",
    province: "Province",
    chooseProvince: "Select a province",
    locality: "City or territory",
    interestOptional: "Area of interest (optional)",
    chooseInterest: "Select an area",
    interests: ["Local activities", "Youth", "Women", "Development", "Communications", "Other"],
    messageOptional: "Message (optional)",
    membershipConsent: "I agree to the use of my information to process my application and have read the",
    privacyPolicy: "privacy policy",
    contactKicker: "Exchange · Information",
    contactDescription: "Have a question, proposal, or request for information? The General Secretariat is the institutional point of contact.",
    institutionalContact: "Institutional contact",
    contactRole: "General Secretariat",
    contactFormHeading: "Contact · Information request",
    contactFieldset: "Contact information",
    email: "Email address",
    phoneOptional: "Phone (optional)",
    organizationOptional: "Organization (optional)",
    subject: "Subject",
    chooseSubject: "Select a subject",
    subjects: ["Request for information", "Press and media", "Territorial structures", "Proposal or partnership", "Other"],
    yourMessage: "Your message",
    contactConsent: "I agree to the use of my information to respond to my request and have read the",
    channelAvailable: "The receiving channel is configured. Your request will be sent to the designated organization.",
    channelUnavailable: "The receiving channel is not configured yet. Fields and submission are disabled; no information is being collected.",
    sendRequest: "Send my application",
    sendMessage: "Send message",
    sendUnavailable: "Submission unavailable",
    searchTopics: "Topics to explore",
    topics: ["History", "Organization", "Resources", "News"],
    searchResults: (count, query) => `${count} result${count === 1 ? "" : "s"} for “${query}”`,
    openResult: (title) => `Open: ${title}`,
    noResults: "No results. Try another keyword.",
  },
  ln: {
    membershipKicker: "Komipesa · Kokoma mondimi",
    membershipDescription: "Yebisa bato makanisi na yo, pesa mayele na yo mpo na ekolo, mpe kɔta na mosala ya komipesa elongo.",
    membershipValues: ["Yebisa mongongo na yo", "Kabola mayele na yo", "Sala mpo na mikolo ezali koya ya biso nyonso"],
    membershipFormHeading: "Kokoma mondimi · Kotinda bosengi na internet",
    membershipFieldset: "Makambo ya kokoma mondimi",
    fullName: "Kombo mobimba",
    phone: "Nimero ya telefone",
    emailOptional: "Adresɛ ya email (soki olingi)",
    province: "Etuka",
    chooseProvince: "Pona etuka moko",
    locality: "Engumba to teritware",
    interestOptional: "Mosala oyo olingi kosala (soki olingi)",
    chooseInterest: "Pona mosala moko",
    interests: ["Misala ya mboka", "Bilenge", "Basi", "Botomboli", "Bopanzi-sango", "Mosusu"],
    messageOptional: "Nsango (soki olingi)",
    membershipConsent: "Nandimi ete basalela makambo na ngai mpo na kotalela bosengi na ngai, mpe natángi",
    privacyPolicy: "mibeko ya kobatela makambo ya moto",
    contactKicker: "Kosolola · Sango",
    contactDescription: "Ozali na motuna, likanisi to bosengi ya sango? {role} ezali esika ya boyokani ya Leta.",
    institutionalContact: "Boyokani ya Leta",
    contactRole: "Biro ya Sekretariat ya monene",
    contactFormHeading: "Boyokani · Bosengi ya sango",
    contactFieldset: "Makambo ya boyokani",
    email: "Adresɛ ya email",
    phoneOptional: "Nimero ya telefone (soki olingi)",
    organizationOptional: "Ebongiseli (soki olingi)",
    subject: "Motó ya likambo",
    chooseSubject: "Pona motó ya likambo",
    subjects: ["Bosengi ya sango", "Bapanzi-sango mpe bapanzi-nsango", "Bibongiseli ya bitúká", "Likanisi to boyokani ya mosala", "Mosusu"],
    yourMessage: "Nsango na yo",
    contactConsent: "Nandimi ete basalela makambo na ngai mpo na kopesa eyano na bosengi na ngai, mpe natángi",
    channelAvailable: "Esika ya koyamba bosengi ebongisami. Bakotinda bosengi na yo epai ya ebongiseli oyo etángami.",
    channelUnavailable: "Esika ya koyamba bosengi ebongisami naino te. Bakangi bisika ya kotondisa mpe ya kotinda; bazali kosangisa makambo te.",
    sendRequest: "Tinda bosengi na ngai",
    sendMessage: "Tinda nsango",
    sendUnavailable: "Kotinda ezali kosalema te",
    searchTopics: "Makanisi ya koluka",
    topics: ["Lisolo", "Ebongiseli", "Biloko ya kotánga", "Bansango"],
    searchResults: (count, query) => `Makambo ${count} emonani mpo na “${query}”`,
    openResult: (title) => `Fungola: ${title}`,
    noResults: "Mokanda moko te emonani. Meká liloba mosusu.",
  },
  sw: {
    membershipKicker: "Kujitolea · Uanachama",
    membershipDescription: "Toa maoni yako, tumia ujuzi wako kuitumikia nchi, na ushiriki katika juhudi za pamoja.",
    membershipValues: ["Sauti yako isikike", "Shiriki ujuzi wako", "Tenda kwa ajili ya mustakabali wetu wa pamoja"],
    membershipFormHeading: "Uanachama · Ombi la mtandaoni",
    membershipFieldset: "Taarifa za uanachama",
    fullName: "Jina kamili",
    phone: "Nambari ya simu",
    emailOptional: "Anwani ya barua pepe (si lazima)",
    province: "Mkoa",
    chooseProvince: "Chagua mkoa",
    locality: "Jiji au eneo",
    interestOptional: "Eneo la kujitolea (si lazima)",
    chooseInterest: "Chagua eneo",
    interests: ["Shughuli za eneo", "Vijana", "Wanawake", "Maendeleo", "Mawasiliano", "Nyingine"],
    messageOptional: "Ujumbe (si lazima)",
    membershipConsent: "Ninakubali taarifa zangu zitumike kushughulikia ombi langu na nimesoma",
    privacyPolicy: "sera ya faragha",
    contactKicker: "Mawasiliano · Taarifa",
    contactDescription: "Una swali, pendekezo au ombi la taarifa? {role} ndiyo kituo rasmi cha mawasiliano.",
    institutionalContact: "Mawasiliano rasmi",
    contactRole: "Sekretarieti Kuu",
    contactFormHeading: "Mawasiliano · Ombi la taarifa",
    contactFieldset: "Taarifa za mawasiliano",
    email: "Anwani ya barua pepe",
    phoneOptional: "Nambari ya simu (si lazima)",
    organizationOptional: "Shirika (si lazima)",
    subject: "Mada",
    chooseSubject: "Chagua mada",
    subjects: ["Ombi la taarifa", "Vyombo vya habari", "Miundo ya maeneo", "Pendekezo au ushirikiano", "Nyingine"],
    yourMessage: "Ujumbe wako",
    contactConsent: "Ninakubali taarifa zangu zitumike kujibu ombi langu na nimesoma",
    channelAvailable: "Njia ya kupokea imewekwa tayari. Ombi lako litatumwa kwa shirika lililotajwa.",
    channelUnavailable: "Njia ya kupokea bado haijawekwa. Sehemu na utumaji umezimwa; hakuna taarifa inayokusanywa.",
    sendRequest: "Tuma ombi langu",
    sendMessage: "Tuma ujumbe",
    sendUnavailable: "Utumaji haupatikani",
    searchTopics: "Mada za kuchunguza",
    topics: ["Historia", "Shirika", "Rasilimali", "Habari"],
    searchResults: (count, query) => `Matokeo ${count} ya utafutaji wa “${query}”`,
    openResult: (title) => `Fungua: ${title}`,
    noResults: "Hakuna matokeo. Jaribu neno lingine.",
  },
  kg: {
    membershipKicker: "Kudipesa · Kukuma membre",
    membershipDescription: "Monisa mabanza na nge, sadila mayele na nge sambu na nsi, mpi kota na kisalu ya kudipesa yina beto ke sala kisika mosi.",
    membershipValues: ["Monisa ndinga na nge", "Kabula mayele na nge", "Sala sambu na bilumbu ke kwisa ya beto yonso"],
    membershipFormHeading: "Kukuma membre · Lusenga na internet",
    membershipFieldset: "Mambu ya kukuma membre",
    fullName: "Nkumbu yonso",
    phone: "Nimero ya telefone",
    emailOptional: "Adresɛ ya email (ve na nsatu)",
    province: "Province",
    chooseProvince: "Solula province mosi",
    locality: "Mbanza to teritware",
    interestOptional: "Kisalu yina nge ke zola (ve na nsatu)",
    chooseInterest: "Solula kisalu mosi",
    interests: ["Misalu ya bwala", "Baleke", "Bantu ya nkento", "Nkuwukusu", "Kusolola bansangu", "Ya nkaka"],
    messageOptional: "Nsangu (ve na nsatu)",
    membershipConsent: "Mono me ndima nde mambu na mono sadila sambu na kutadila lusenga na mono, mpi mono me tanga",
    privacyPolicy: "minsiku ya kubumba mambu",
    contactKicker: "Kusolola · Nsangu",
    contactDescription: "Nge kele na ngyufula, dibanza to lusenga ya nsangu? {role} kele kisika ya kusolola ya Leta.",
    institutionalContact: "Kusolola ya Leta",
    contactRole: "Sekretariat ya nene",
    contactFormHeading: "Kusolola · Lusenga ya nsangu",
    contactFieldset: "Mambu ya kusolola",
    email: "Adresɛ ya email",
    phoneOptional: "Nimero ya telefone (ve na nsatu)",
    organizationOptional: "Luyalu (ve na nsatu)",
    subject: "Dibanza ya nsangu",
    chooseSubject: "Solula dibanza ya nsangu",
    subjects: ["Lusenga ya nsangu", "Bansangu mpi bamedia", "Bimvuka ya bituka", "Dibanza to kisalu ya kisika mosi", "Ya nkaka"],
    yourMessage: "Nsangu na nge",
    contactConsent: "Mono me ndima nde mambu na mono sadila sambu na kupesa mvutu na lusenga na mono, mpi mono me tanga",
    channelAvailable: "Nzila ya kuyamba lusenga me yidikwa. Beto ta tindila lusenga na nge na luyalu yina me tubama.",
    channelUnavailable: "Nzila ya kuyamba lusenga me yidikwa ntete ve. Bisika ya kufuluka mpi kutinda me kangama; ata mambu mosi ke kubakana ve.",
    sendRequest: "Tinda lusenga na mono",
    sendMessage: "Tinda nsangu",
    sendUnavailable: "Kutinda kele ve",
    searchTopics: "Mambu ya kusosa",
    topics: ["Disolo", "Luyalu", "Bima ya kutanga", "Bansangu"],
    searchResults: (count, query) => `Bima ${count} me monana sambu na “${query}”`,
    openResult: (title) => `Fungula: ${title}`,
    noResults: "Ata kima mosi ve me monana. Sadila ngogo ya nkaka.",
  },
  lu: {
    membershipKicker: "Kudipesha · Kukwata bu membere",
    membershipDescription: "Monesha meji a kuenu, bikila mayele a kuenu mu mudimu wa ditunga, ne kudifila mu mudimu wa bonso.",
    membershipValues: ["Monesha mêyi a kuenu", "Kabanya mayele a kuenu", "Kudimika bua matuku aa kudi bonso"],
    membershipFormHeading: "Kukwata bu membere · Kulomba mu internet",
    membershipFieldset: "Malu a kukwata bu membere",
    fullName: "Dîna ne dîna dia kumpala",
    phone: "Nimero wa telefone",
    emailOptional: "Adresɛ wa email (bulelela ve)",
    province: "Etuka",
    chooseProvince: "Sungula etuka umue",
    locality: "Dibaka anyi teritware",
    interestOptional: "Mudimu udi udiandila (bulelela ve)",
    chooseInterest: "Sungula mudimu umue",
    interests: ["Milimo ya mu dibaka", "Balumuka", "Bakaji", "Tshibambalu", "Malu a disolola", "Mukwabo"],
    messageOptional: "Meyi (bulelela ve)",
    membershipConsent: "Ndi ndima ne malu a meme adi asadila bua kutangila kulomba kwanyi, ne ndi ndisomene",
    privacyPolicy: "mikenji ya kubumba malu",
    contactKicker: "Disolola · Lumu",
    contactDescription: "Udi ne tshilombo, tshilombelu anyi kulomba lumu? {role} udi musambu wa disolola wa Leta.",
    institutionalContact: "Disolola dia Leta",
    contactRole: "Sekretariat wa pankatshi",
    contactFormHeading: "Disolola · Kulomba lumu",
    contactFieldset: "Malu a disolola",
    email: "Adresɛ wa email",
    phoneOptional: "Nimero wa telefone (bulelela ve)",
    organizationOptional: "Mubidi (bulelela ve)",
    subject: "Mutu wa tshilumbu",
    chooseSubject: "Sungula mutu wa tshilumbu",
    subjects: ["Kulomba lumu", "Bapanyishi ba lumu ne media", "Mibidi ya bituka", "Tshilombelu anyi mudimu wa buobumue", "Mukwabo"],
    yourMessage: "Meyi enu",
    contactConsent: "Ndi ndima ne malu a meme adi asadila bua kupesha mvutu ku kulomba kwanyi, ne ndi ndisomene",
    channelAvailable: "Nzila wa kutambula kulomba wulongoloke. Kulomba kwenu kutumibua ku mubidi udi utangila.",
    channelUnavailable: "Nzila wa kutambula kulomba kawulongoloke bua mpindiewu. Bisalu ne kutuma bimanyishibwe; malu kakuakudibu.",
    sendRequest: "Tuma kulomba kwanyi",
    sendMessage: "Tuma meyi",
    sendUnavailable: "Kutuma kukumanyike",
    searchTopics: "Mitu ya kutangila",
    topics: ["Malu a kale", "Mubidi", "Bintu bia kusoma", "Lumu"],
    searchResults: (count, query) => `Bimuenenu ${count} bua “${query}”`,
    openResult: (title) => `Bikula: ${title}`,
    noResults: "Kakuena bimuenenu. Tangila ne dîna dikuabo.",
  },
};

export function MembershipPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const copy = engagementCopy[locale];
  const t = getMessages(locale);
  return (
    <section className="container form-page membership-form-page">
      <div className="form-page-aside">
        <span className="form-page-kicker">{copy.membershipKicker}</span>
        <h2>{t("forms.membershipTitle")}</h2>
        <p>{copy.membershipDescription}</p>
        <div className="form-page-values">
          <div><b>01</b><span>{copy.membershipValues[0]}</span></div>
          <div><b>02</b><span>{copy.membershipValues[1]}</span></div>
          <div><b>03</b><span>{copy.membershipValues[2]}</span></div>
        </div>
      </div>
      <form
        action={membershipPostUrl}
        method="post"
        aria-labelledby="membership-form-title"
        aria-describedby="membership-form-status"
      >
        <div className="form-page-heading">
          <span>{copy.membershipFormHeading}</span>
          <h3 id="membership-form-title">{t("forms.membershipHeading")}</h3>
        </div>
        <fieldset className="form-page-fields" disabled={!membershipPostUrl} aria-label={copy.membershipFieldset}>
          <input type="hidden" name="formType" value="membership"/>
          <label htmlFor="membership-name">
            {copy.fullName}
            <input id="membership-name" name="fullName" type="text" autoComplete="name" required/>
          </label>
          <label htmlFor="membership-phone">
            {copy.phone}
            <input id="membership-phone" name="phone" type="tel" autoComplete="tel" required/>
          </label>
          <label htmlFor="membership-email">
            {copy.emailOptional}
            <input id="membership-email" name="email" type="email" autoComplete="email"/>
          </label>
          <label htmlFor="membership-province">
            {copy.province}
            <select id="membership-province" name="province" defaultValue="" required>
              <option value="" disabled>{copy.chooseProvince}</option>
              {provinces.map((province) => <option key={province} value={province}>{province}</option>)}
            </select>
          </label>
          <label htmlFor="membership-locality">
            {copy.locality}
            <input id="membership-locality" name="locality" type="text" autoComplete="address-level2" required/>
          </label>
          <label htmlFor="membership-interest">
            {copy.interestOptional}
            <select id="membership-interest" name="interest" defaultValue="">
              <option value="">{copy.chooseInterest}</option>
              <option value="local-activities">{copy.interests[0]}</option>
              <option value="youth">{copy.interests[1]}</option>
              <option value="women">{copy.interests[2]}</option>
              <option value="development">{copy.interests[3]}</option>
              <option value="communications">{copy.interests[4]}</option>
              <option value="other">{copy.interests[5]}</option>
            </select>
          </label>
          <label className="form-field-wide" htmlFor="membership-message">
            {copy.messageOptional}
            <textarea id="membership-message" name="message" rows={4} maxLength={3000}/>
          </label>
          <label className="checkbox form-field-wide" htmlFor="membership-consent">
            <input id="membership-consent" name="privacyConsent" type="checkbox" value="yes" required/>
            <span>{copy.membershipConsent} <Link href={`${prefix}/politique-de-confidentialite`}>{copy.privacyPolicy}</Link>.</span>
          </label>
        </fieldset>
        <p className={`form-page-status${membershipPostUrl ? " is-available" : ""}`} id="membership-form-status" role="status">
          {membershipPostUrl
            ? copy.channelAvailable
            : copy.channelUnavailable}
        </p>
        <button className="button button-primary" type="submit" disabled={!membershipPostUrl}>
          {membershipPostUrl ? copy.sendRequest : copy.sendUnavailable} <ArrowRight size={18}/>
        </button>
      </form>
    </section>
  );
}

export function ContactPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const copy = engagementCopy[locale];
  const t = getMessages(locale);
  return (
    <section className="container form-page contact-form-page">
      <div className="form-page-aside">
        <span className="form-page-kicker">{copy.contactKicker}</span>
        <h2>{t("forms.contactTitle")}</h2>
        <p>{copy.contactDescription.replace("{role}", copy.contactRole)}</p>
        <div className="form-page-contact-note"><span>{copy.institutionalContact}</span><strong>{copy.contactRole}</strong><small>Union pour la Nation Congolaise</small></div>
      </div>
      <form
        action={contactPostUrl}
        method="post"
        aria-labelledby="contact-form-title"
        aria-describedby="contact-form-status"
      >
        <div className="form-page-heading">
          <span>{copy.contactFormHeading}</span>
          <h3 id="contact-form-title">{t("forms.contactHeading")}</h3>
        </div>
        <fieldset className="form-page-fields" disabled={!contactPostUrl} aria-label={copy.contactFieldset}>
          <input type="hidden" name="formType" value="contact"/>
          <label htmlFor="contact-name">
            {copy.fullName}
            <input id="contact-name" name="fullName" type="text" autoComplete="name" required/>
          </label>
          <label htmlFor="contact-email">
            {copy.email}
            <input id="contact-email" name="email" type="email" autoComplete="email" required/>
          </label>
          <label htmlFor="contact-phone">
            {copy.phoneOptional}
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel"/>
          </label>
          <label htmlFor="contact-organization">
            {copy.organizationOptional}
            <input id="contact-organization" name="organization" type="text" autoComplete="organization"/>
          </label>
          <label className="form-field-wide" htmlFor="contact-subject">
            {copy.subject}
            <select id="contact-subject" name="subject" defaultValue="" required>
              <option value="" disabled>{copy.chooseSubject}</option>
              <option value="general">{copy.subjects[0]}</option>
              <option value="press">{copy.subjects[1]}</option>
              <option value="structures">{copy.subjects[2]}</option>
              <option value="partnership">{copy.subjects[3]}</option>
              <option value="other">{copy.subjects[4]}</option>
            </select>
          </label>
          <label className="form-field-wide" htmlFor="contact-message">
            {copy.yourMessage}
            <textarea id="contact-message" name="message" rows={5} maxLength={5000} required/>
          </label>
          <label className="checkbox form-field-wide" htmlFor="contact-consent">
            <input id="contact-consent" name="privacyConsent" type="checkbox" value="yes" required/>
            <span>{copy.contactConsent} <Link href={`${prefix}/politique-de-confidentialite`}>{copy.privacyPolicy}</Link>.</span>
          </label>
        </fieldset>
        <p className={`form-page-status${contactPostUrl ? " is-available" : ""}`} id="contact-form-status" role="status">
          {contactPostUrl
            ? copy.channelAvailable
            : copy.channelUnavailable}
        </p>
        <button className="button button-primary" type="submit" disabled={!contactPostUrl}>
          {contactPostUrl ? copy.sendMessage : copy.sendUnavailable} <ArrowRight size={18}/>
        </button>
      </form>
    </section>
  );
}

const searchablePages: Record<Locale, { title: string; href: string; description: string }[]> = {
  fr: [
    { title: "Notre histoire", href: "/le-parti/histoire", description: "Repères historiques et étapes documentées du parcours de l’UNC." },
    { title: "Présidence nationale", href: "/le-parti/direction", description: "La présidence et les organes de l’Union pour la Nation Congolaise." },
    { title: "Secrétariat général", href: "/le-parti/secretariat-general", description: "Le Secrétariat général de l’Union pour la Nation Congolaise." },
    { title: "Organisation", href: "/le-parti/organisation", description: "Organisation nationale et structures territoriales." },
    { title: "Nos élus", href: "/nos-elus", description: "Les élus de l’Union pour la Nation Congolaise." },
    { title: "Branches spécialisées", href: "/branches-specialisees", description: "Les branches spécialisées de l’UNC." },
    { title: "Interfédérations de la RDC", href: "/interfederations/rdc", description: "Les interfédérations de l’UNC en RDC." },
    { title: "Interfédérations de la diaspora", href: "/interfederations/diaspora", description: "Les interfédérations de l’UNC dans la diaspora." },
    { title: "Ressources", href: "/ressources", description: "Repères documentaires et types de ressources institutionnelles." },
    { title: "Actualités", href: "/actualites", description: "Les actualités de l’Union pour la Nation Congolaise." },
  ],
  en: [
    { title: "Our history", href: "/le-parti/histoire", description: "Historical milestones and documented stages in UNC’s journey." },
    { title: "National leadership", href: "/le-parti/direction", description: "The leadership and bodies of the Union pour la Nation Congolaise." },
    { title: "General Secretariat", href: "/le-parti/secretariat-general", description: "The General Secretariat of the Union pour la Nation Congolaise." },
    { title: "Organization", href: "/le-parti/organisation", description: "National organization and territorial structures." },
    { title: "Our elected officials", href: "/nos-elus", description: "Elected officials of the Union pour la Nation Congolaise." },
    { title: "Specialized branches", href: "/branches-specialisees", description: "The UNC’s specialized branches." },
    { title: "DRC inter-federations", href: "/interfederations/rdc", description: "UNC inter-federations in the DRC." },
    { title: "Diaspora inter-federations", href: "/interfederations/diaspora", description: "UNC inter-federations in the diaspora." },
    { title: "Resources", href: "/ressources", description: "Institutional reference documents and resource types." },
    { title: "News", href: "/actualites", description: "News from the Union pour la Nation Congolaise." },
  ],
  ln: [
    { title: "Lisolo na biso", href: "/le-parti/histoire", description: "Makambo minene ya kala mpe makambo ya mobembo ya UNC oyo ekomamaki." },
    { title: "Bakambi ya ekolo", href: "/le-parti/direction", description: "Bakambi mpe bibongiseli ya Union pour la Nation Congolaise." },
    { title: "Biro ya Sekretariat ya monene", href: "/le-parti/secretariat-general", description: "Biro ya Sekretariat ya monene ya Union pour la Nation Congolaise." },
    { title: "Ebongiseli", href: "/le-parti/organisation", description: "Ebongiseli ya ekolo mpe bibongiseli ya bitúká." },
    { title: "Baponi na biso", href: "/nos-elus", description: "Baponi ya Union pour la Nation Congolaise." },
    { title: "Biteni ya mosala", href: "/branches-specialisees", description: "Biteni ya mosala ya UNC." },
    { title: "Interfédérations ya RDC", href: "/interfederations/rdc", description: "Interfédérations ya UNC na RDC." },
    { title: "Interfédérations ya bapaya", href: "/interfederations/diaspora", description: "Interfédérations ya UNC na mikili mosusu." },
    { title: "Biloko ya kotánga", href: "/ressources", description: "Mikanda ya ebongiseli mpe mitindo ya biloko ya kotánga." },
    { title: "Bansango", href: "/actualites", description: "Bansango ya Union pour la Nation Congolaise." },
  ],
  sw: [
    { title: "Historia yetu", href: "/le-parti/histoire", description: "Matukio muhimu ya kihistoria na hatua zilizorekodiwa katika safari ya UNC." },
    { title: "Uongozi wa kitaifa", href: "/le-parti/direction", description: "Uongozi na vyombo vya Union pour la Nation Congolaise." },
    { title: "Sekretarieti Kuu", href: "/le-parti/secretariat-general", description: "Sekretarieti Kuu ya Union pour la Nation Congolaise." },
    { title: "Shirika", href: "/le-parti/organisation", description: "Shirika la kitaifa na miundo ya maeneo." },
    { title: "Wawakilishi wetu waliochaguliwa", href: "/nos-elus", description: "Wawakilishi waliochaguliwa wa Union pour la Nation Congolaise." },
    { title: "Matawi maalumu", href: "/branches-specialisees", description: "Matawi maalumu ya UNC." },
    { title: "Mashirikisho ya DRC", href: "/interfederations/rdc", description: "Mashirikisho ya UNC ndani ya DRC." },
    { title: "Mashirikisho ya diaspora", href: "/interfederations/diaspora", description: "Mashirikisho ya UNC katika diaspora." },
    { title: "Rasilimali", href: "/ressources", description: "Nyaraka za marejeo za taasisi na aina za rasilimali." },
    { title: "Habari", href: "/actualites", description: "Habari za Union pour la Nation Congolaise." },
  ],
  kg: [
    { title: "Disolo na beto", href: "/le-parti/histoire", description: "Mambu ya mfunu ya ntama mpi matambu ya nzyetelo ya UNC yina me sonama." },
    { title: "Bamfumu ya nsi", href: "/le-parti/direction", description: "Bamfumu mpi bimvuka ya Union pour la Nation Congolaise." },
    { title: "Sekretariat ya nene", href: "/le-parti/secretariat-general", description: "Sekretariat ya nene ya Union pour la Nation Congolaise." },
    { title: "Luyalu", href: "/le-parti/organisation", description: "Luyalu ya nsi mpi bimvuka ya bituka." },
    { title: "Bantu na beto ya kuponama", href: "/nos-elus", description: "Bantu ya Union pour la Nation Congolaise yina me ponama." },
    { title: "Bimvuka ya kisalu ya mfunu", href: "/branches-specialisees", description: "Bimvuka ya kisalu ya mfunu ya UNC." },
    { title: "Bimvuka ya kusangisa ya RDC", href: "/interfederations/rdc", description: "Bimvuka ya UNC ya kusangisa na kati ya RDC." },
    { title: "Bimvuka ya kusangisa ya bampangi na nsi ya nkaka", href: "/interfederations/diaspora", description: "Bimvuka ya UNC ya kusangisa na bampangi na nsi ya nkaka." },
    { title: "Bima ya kutanga", href: "/ressources", description: "Mikanda ya luyalu mpi mitindu ya bima ya kutanga." },
    { title: "Bansangu", href: "/actualites", description: "Bansangu ya Union pour la Nation Congolaise." },
  ],
  lu: [
    { title: "Malu etu a kale", href: "/le-parti/histoire", description: "Malu makole a kale ne mitende ya dijila dia UNC adi aandikibwe." },
    { title: "Bakokeshi ba ditunga", href: "/le-parti/direction", description: "Bakokeshi ne mibidi ya Union pour la Nation Congolaise." },
    { title: "Sekretariat wa pankatshi", href: "/le-parti/secretariat-general", description: "Sekretariat wa pankatshi wa Union pour la Nation Congolaise." },
    { title: "Mubidi", href: "/le-parti/organisation", description: "Mubidi wa ditunga ne mibidi ya bituka." },
    { title: "Basungulua betu", href: "/nos-elus", description: "Basungulua ba Union pour la Nation Congolaise." },
    { title: "Mibidi ya mudimu wa bulenga", href: "/branches-specialisees", description: "Mibidi ya mudimu wa bulenga ya UNC." },
    { title: "Mibidi ya kusangisha ya RDC", href: "/interfederations/rdc", description: "Mibidi ya kusangisha ya UNC mu RDC." },
    { title: "Mibidi ya kusangisha ya bantu ba kule", href: "/interfederations/diaspora", description: "Mibidi ya kusangisha ya UNC mu bantu ba kule." },
    { title: "Bintu bia kusoma", href: "/ressources", description: "Mikanda ya ditunga ne mitundu ya bintu bia kusoma." },
    { title: "Lumu", href: "/actualites", description: "Lumu lua Union pour la Nation Congolaise." },
  ],
};

function normalizeSearchText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function SearchPage({ prefix, query = "", locale = "fr" }: { prefix: string; query?: string; locale?: Locale }) {
  const copy = engagementCopy[locale];
  const t = getMessages(locale);
  const news = getLocalizedNews(locale);
  const normalizedQuery = normalizeSearchText(query.trim());
  const pageResults = normalizedQuery
    ? searchablePages[locale].filter((item) =>
        normalizeSearchText(`${item.title} ${item.description}`).includes(normalizedQuery),
      )
    : [];
  const newsResults = normalizedQuery
    ? news.filter((item) =>
          normalizeSearchText(`${item.title} ${item.summary} ${item.category}`).includes(normalizedQuery),
        )
    : [];

  return (
    <main className="container search-page">
      <div className="search-page-intro"><span>{t("search.explore")}</span><h2>{t("search.title")}</h2><p>{t("search.copy")}</p></div>
      <form action={`${prefix}/recherche`} method="get" role="search"><input aria-label={t("search.aria")} name="q" placeholder={t("search.placeholder")} defaultValue={query}/><button className="button button-primary">{t("common.search")} <ArrowRight size={18}/></button></form>
      {normalizedQuery ? (
        <section className="search-results" aria-live="polite">
          <h3>{copy.searchResults(pageResults.length + newsResults.length, query.trim())}</h3>
          {[...pageResults.map((item) => ({ ...item, href: `${prefix}${item.href}` })),
            ...newsResults.map((item) => ({
              title: item.title,
              description: item.summary,
              href: `${prefix}/actualites`,
            }))].map((item) => (
            <article key={`${item.href}-${item.title}`}>
              <div><h4>{item.title}</h4><p>{item.description}</p></div>
              <Link href={item.href} aria-label={copy.openResult(item.title)}><ArrowRight size={18}/></Link>
            </article>
          ))}
          {pageResults.length + newsResults.length === 0 && <p>{copy.noResults}</p>}
        </section>
      ) : (
        <nav className="search-page-topics" aria-label={copy.searchTopics}>
          <Link href={`${prefix}/le-parti/histoire`}>{copy.topics[0]}</Link>
          <Link href={`${prefix}/le-parti/organisation`}>{copy.topics[1]}</Link>
          <Link href={`${prefix}/ressources`}>{copy.topics[2]}</Link>
          <Link href={`${prefix}/actualites`}>{copy.topics[3]}</Link>
        </nav>
      )}
    </main>
  );
}
