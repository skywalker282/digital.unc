import type { Locale } from "./config";

const translations = {
  fr: {
    elected: {
      eyebrow: "Représentation nationale · RDC",
      title: "Nos élus,",
      titleEmphasis: "au service du pays.",
      intro: "Retrouvez les chiffres de représentation par province, sans données nominatives.",
      demo: "Chiffres de démonstration · à remplacer par les données officielles",
      selectedCategory: "Catégorie sélectionnée",
      seats: "sièges indicatifs",
      categoryLabel: "Catégorie de représentation",
      types: ["Sénateurs", "Députés nationaux", "Députées provinciales", "Conseillers communaux"],
    },
    branches: {
      eyebrow: "Compétences · Engagement · Action",
      title: "Des branches spécialisées,",
      titleEmphasis: "une force collective.",
      intro: "Neuf structures thématiques mobilisent les expertises et les énergies au sein de l’UNC.",
      sectionTitle: "Structures nationales",
      sectionNote: "Les descriptions résument les missions d’après l’intitulé de chaque structure.",
      names: [
        "Cellule d’Études et de Stratégies",
        "Comité National des Femmes",
        "Comité National des Jeunes",
        "Centrale Électorale Nationale",
        "Cellule de Communication et de Publication",
        "Cellule d’Implantation et de Recrutement",
        "Cellule de Relation avec la Société civile",
        "Commission de Mobilisation et de Propagande",
        "École du Parti",
      ],
      descriptions: [
        "Études, analyse et réflexion stratégique.",
        "Engagement et représentation des femmes.",
        "Participation et initiatives de la jeunesse.",
        "Coordination des activités électorales.",
        "Communication et diffusion des publications.",
        "Implantation territoriale et accueil des membres.",
        "Dialogue avec les organisations de la société civile.",
        "Mobilisation et diffusion des idées du parti.",
        "Formation politique et transmission des valeurs.",
      ],
    },
    interfederation: {
      eyebrow: "Réseau territorial de l’UNC",
      title: "Interfédérations",
      worldLabel: "MONDE",
      titleDiaspora: "à travers le monde.",
      titleRdc: "en République démocratique du Congo.",
      introDiaspora: "Les communautés congolaises à l’étranger, réunies au sein d’un réseau de proximité.",
      introRdc: "Les provinces, relais de l’engagement et de l’action sur le territoire national.",
      linkRdc: "Provinces de la RDC",
      linkDiaspora: "Pays de la diaspora",
      diasporaCount: "{count} pays de démonstration",
      provinceCount: "26 provinces",
      diasporaHeading: "Le réseau de la diaspora.",
      provinceHeading: "Une présence dans chaque province.",
      searchCountry: "Rechercher un pays",
      searchProvince: "Rechercher une province",
      demoNote: "Données de démonstration · les responsables et coordonnées seront ajoutés après validation.",
      coordination: "Coordination à confirmer",
      example: "exemple",
      empty: "Aucun résultat ne correspond à cette recherche.",
    },
    organization: {
      brand: "Union pour la Nation Congolaise · Organisation",
      title: "Six organes.",
      titleEmphasis: "Une même ambition.",
      intro: "Les instances nationales structurent la réflexion, la direction et l’action de l’UNC.",
      stampLabel: "Six organes",
      stampTop: "Instances",
      stampBottom: "nationales",
      sectionTitle: "Les instances",
      sectionNote: "Descriptions synthétiques et photographies d’illustration, à confirmer auprès des instances.",
      organs: [
        {
          name: "Le Congrès",
          role: "Instance souveraine",
          description: "Le grand rendez-vous des membres pour délibérer sur les orientations et la vie du parti.",
          imageAlt: "Salle de réunion au Palais du Peuple, photographie d’illustration",
        },
        {
          name: "La Direction Politique Nationale",
          role: "Coordination nationale",
          description: "Un espace de coordination politique pour porter les orientations du mouvement à l’échelle nationale.",
          imageAlt: "Séance institutionnelle en République démocratique du Congo, photographie d’illustration",
        },
        {
          name: "Le Président National",
          role: "Direction du parti",
          description: "La présidence incarne la représentation et l’impulsion politique de l’Union pour la Nation Congolaise.",
          imageAlt: "Portrait de Vital Kamerhe, président national de l’UNC",
        },
        {
          name: "Le Conseil National",
          role: "Délibération et suivi",
          description: "Le Conseil accompagne les décisions et relie les orientations nationales aux structures du parti.",
          imageAlt: "Palais du Peuple à Kinshasa, photographie d’illustration",
        },
        {
          name: "Le Secrétariat Politique National",
          role: "Organisation et exécution",
          description: "Le Secrétariat coordonne l’organisation politique et la mise en œuvre des décisions.",
          imageAlt: "Réunion institutionnelle, photographie d’illustration",
        },
        {
          name: "L’Inspection Générale",
          role: "Contrôle et conformité",
          description: "Une instance de contrôle qui contribue à la régularité et au suivi des activités du parti.",
          imageAlt: "Outils numériques, photographie d’illustration",
        },
      ],
    },
  },
  en: {
    elected: {
      eyebrow: "National representation · DRC",
      title: "Our elected officials,",
      titleEmphasis: "serving the country.",
      intro: "Explore representation figures by province, without personal data.",
      demo: "Demonstration figures · to be replaced with official data",
      selectedCategory: "Selected category",
      seats: "indicative seats",
      categoryLabel: "Representation category",
      types: ["Senators", "National deputies", "Provincial deputies", "Municipal councillors"],
    },
    branches: {
      eyebrow: "Expertise · Commitment · Action",
      title: "Specialized branches,",
      titleEmphasis: "one collective force.",
      intro: "Nine thematic bodies bring expertise and energy together within UNC.",
      sectionTitle: "National bodies",
      sectionNote: "These descriptions summarize each body's mission based on its name.",
      names: [
        "Studies and Strategy Unit",
        "National Women's Committee",
        "National Youth Committee",
        "National Electoral Center",
        "Communication and Publications Unit",
        "Organization and Recruitment Unit",
        "Civil Society Relations Unit",
        "Mobilization and Advocacy Commission",
        "Party School",
      ],
      descriptions: [
        "Research, analysis and strategic thinking.",
        "Women's participation and representation.",
        "Youth participation and initiatives.",
        "Coordination of electoral activities.",
        "Communication and distribution of publications.",
        "Building a territorial presence and welcoming members.",
        "Dialogue with civil society organizations.",
        "Mobilization and sharing the party's ideas.",
        "Political training and passing on values.",
      ],
    },
    interfederation: {
      eyebrow: "UNC territorial network",
      title: "Interfederations",
      worldLabel: "WORLD",
      titleDiaspora: "around the world.",
      titleRdc: "in the Democratic Republic of the Congo.",
      introDiaspora: "Congolese communities abroad, connected through a local network.",
      introRdc: "Provinces are hubs for commitment and action across the national territory.",
      linkRdc: "DRC provinces",
      linkDiaspora: "Diaspora countries",
      diasporaCount: "{count} demonstration countries",
      provinceCount: "26 provinces",
      diasporaHeading: "The diaspora network.",
      provinceHeading: "A presence in every province.",
      searchCountry: "Search for a country",
      searchProvince: "Search for a province",
      demoNote: "Demonstration data · officials and contact details will be added after confirmation.",
      coordination: "Coordination to be confirmed",
      example: "example",
      empty: "No results match this search.",
    },
    organization: {
      brand: "Union pour la Nation Congolaise · Organization",
      title: "Six bodies.",
      titleEmphasis: "One shared ambition.",
      intro: "National bodies shape the UNC's thinking, leadership and action.",
      stampLabel: "Six bodies",
      stampTop: "National",
      stampBottom: "bodies",
      sectionTitle: "The bodies",
      sectionNote: "Brief descriptions and illustrative photographs, to be confirmed with the bodies.",
      organs: [
        {
          name: "The Congress",
          role: "Supreme body",
          description: "The main gathering of members to deliberate on the party's direction and affairs.",
          imageAlt: "Meeting room at the Palais du Peuple, illustrative photograph",
        },
        {
          name: "The National Political Directorate",
          role: "National coordination",
          description: "A political coordination body that advances the movement's direction nationwide.",
          imageAlt: "Institutional session in the Democratic Republic of the Congo, illustrative photograph",
        },
        {
          name: "The National President",
          role: "Party leadership",
          description: "The presidency represents and provides political leadership for the Union pour la Nation Congolaise.",
          imageAlt: "Portrait of Vital Kamerhe, UNC National President",
        },
        {
          name: "The National Council",
          role: "Deliberation and oversight",
          description: "The Council supports decisions and connects national direction with the party's bodies.",
          imageAlt: "Palais du Peuple in Kinshasa, illustrative photograph",
        },
        {
          name: "The National Political Secretariat",
          role: "Organization and implementation",
          description: "The Secretariat coordinates political organization and the implementation of decisions.",
          imageAlt: "Institutional meeting, illustrative photograph",
        },
        {
          name: "The Inspectorate General",
          role: "Oversight and compliance",
          description: "An oversight body that helps ensure the regularity and follow-up of party activities.",
          imageAlt: "Digital tools, illustrative photograph",
        },
      ],
    },
  },
  ln: {
    elected: {
      eyebrow: "Botalisi ya ekolo mobimba · RDC",
      title: "Bamonisi na biso,",
      titleEmphasis: "mpo na kosalela mboka.",
      intro: "Talá motángo ya bamonisi na etuka mokomoko, kozanga makambo ya moto na moto.",
      demo: "Mitángo ya ndakisa · esengeli kozwa esika ya mitángo ya solo",
      selectedCategory: "Lolenge oyo eponami",
      seats: "bisika ya botalisi ya ndakisa",
      categoryLabel: "Lolenge ya botalisi",
      types: ["Basénateur", "Badepite ya ekolo", "Badepite ya bituka", "Batali ya ba-komine"],
    },
    branches: {
      eyebrow: "Mayele · Komipesa · Misala",
      title: "Biteni ya mosala oyo ebongisami,",
      titleEmphasis: "makasi moko ya bato nyonso.",
      intro: "Bituluku libwa ya makambo ndenge na ndenge esangisaka mayele mpe makasi na kati ya UNC.",
      sectionTitle: "Bituluku ya ekolo",
      sectionNote: "Bandimbola oyo ezali koloba na mokuse mosala ya etuluku mokomoko.",
      names: [
        "Etuluku ya Bolukiluki mpe Mabongisi",
        "Komite ya Basi ya Ekolo",
        "Komite ya Bilenge ya Ekolo",
        "Biro ya Maponami ya Ekolo",
        "Etuluku ya Bopanzi Sango mpe Mikanda",
        "Etuluku ya Kotia Misala mpe Kozwa Bato",
        "Etuluku ya Boyokani na Lisanga ya Bato",
        "Komisyo ya Kosangisa Bato mpe Kopanza makanisi",
        "Eteyelo ya Parti",
      ],
      descriptions: [
        "Bolukiluki, botali makambo mpe makanisi ya mabongisi.",
        "Komipesa mpe botalisi ya basi.",
        "Kokota na misala mpe makanisi ya bilenge.",
        "Boyokanisi ya misala ya maponami.",
        "Bopanzi sango mpe kokabola mikanda.",
        "Kotonga misala na bituka mpe koyamba bandimi.",
        "Masolo na bituluku ya lisanga ya bato.",
        "Kosangisa bato mpe kopanza makanisi ya parti.",
        "Mateya ya politiki mpe kopesa bizaleli epai ya bato mosusu.",
      ],
    },
    interfederation: {
      eyebrow: "Moniseli ya bituka ya UNC",
      title: "Bafederasyon ya bituka",
      worldLabel: "MOKILI",
      titleDiaspora: "na mokili mobimba.",
      titleRdc: "na République démocratique du Congo.",
      introDiaspora: "Bato ya Congo oyo bafandi na mikili mosusu, basangani na moniseli ya pene.",
      introRdc: "Bituka ezali bisika ya komipesa mpe ya kosala na mabele ya ekolo.",
      linkRdc: "Bituka ya RDC",
      linkDiaspora: "Mikili ya bapaya",
      diasporaCount: "Mikili {count} ya ndakisa",
      provinceCount: "Bituka 26",
      diasporaHeading: "Moniseli ya bato na mikili mosusu.",
      provinceHeading: "Tozali na etuka mokomoko.",
      searchCountry: "Luka ekolo",
      searchProvince: "Luka etuka",
      demoNote: "Makambo ya ndakisa · bakambi mpe ndenge ya kokutana na bango ekobakisama nsima ya kondimisama.",
      coordination: "Boyokanisi esengeli kondimisama",
      example: "ndakisa",
      empty: "Eloko moko te ekokani na boluki oyo.",
    },
    organization: {
      brand: "Union pour la Nation Congolaise · Ebongiseli",
      title: "Bituluku motoba.",
      titleEmphasis: "Mposa moko.",
      intro: "Bituluku ya ekolo ebongisaka makanisi, bokambi mpe misala ya UNC.",
      stampLabel: "Bituluku motoba",
      stampTop: "Bituluku",
      stampBottom: "ya ekolo",
      sectionTitle: "Bituluku",
      sectionNote: "Bandimbola ya mokuse mpe bafɔtɔ ya ndakisa, esengeli kondimisama epai ya bituluku.",
      organs: [
        {
          name: "Kongre",
          role: "Etuluku oyo eleki nyonso",
          description: "Likita monene ya bandimi mpo na kotalela nzela mpe bomoi ya parti.",
          imageAlt: "Ndako ya makita na Palais du Peuple, fɔtɔ ya ndakisa",
        },
        {
          name: "Bokambi ya Politiki ya Ekolo",
          role: "Boyokanisi ya ekolo",
          description: "Esika ya boyokanisi ya politiki mpo na komema nzela ya lisanga na ekolo mobimba.",
          imageAlt: "Likita ya bibongiseli na République démocratique du Congo, fɔtɔ ya ndakisa",
        },
        {
          name: "Mokambi ya Ekolo",
          role: "Bokambi ya parti",
          description: "Bokambi ezali komonisa mpe kopesa makasi ya politiki na Union pour la Nation Congolaise.",
          imageAlt: "Fɔtɔ ya Vital Kamerhe, mokambi ya ekolo ya UNC",
        },
        {
          name: "Conseil National",
          role: "Kotalela mpe kolandela",
          description: "Conseil esungaka mikano mpe ekangisaka nzela ya ekolo na bituluku ya parti.",
          imageAlt: "Palais du Peuple na Kinshasa, fɔtɔ ya ndakisa",
        },
        {
          name: "Sekretaria ya Politiki ya Ekolo",
          role: "Ebongiseli mpe bosaleli",
          description: "Sekretaria ebongisaka misala ya politiki mpe bosaleli ya mikano.",
          imageAlt: "Likita ya bibongiseli, fɔtɔ ya ndakisa",
        },
        {
          name: "Biro Monene ya Botali",
          role: "Bokengeli mpe mibeko",
          description: "Etuluku ya bokengeli oyo esungaka ete misala ya parti elanda mibeko mpe elandama.",
          imageAlt: "Bisaleli ya nimero, fɔtɔ ya ndakisa",
        },
      ],
    },
  },
  sw: {
    elected: {
      eyebrow: "Uwakilishi wa kitaifa · DRC",
      title: "Wawakilishi wetu,",
      titleEmphasis: "kwa ajili ya kuitumikia nchi.",
      intro: "Tazama takwimu za uwakilishi kwa kila jimbo, bila taarifa binafsi.",
      demo: "Takwimu za mfano · zitabadilishwa na takwimu rasmi",
      selectedCategory: "Aina iliyochaguliwa",
      seats: "viti vya makadirio",
      categoryLabel: "Aina ya uwakilishi",
      types: ["Maseneta", "Wabunge wa kitaifa", "Wabunge wa majimbo", "Madiwani wa manispaa"],
    },
    branches: {
      eyebrow: "Utaalamu · Kujitolea · Hatua",
      title: "Matawi maalumu,",
      titleEmphasis: "nguvu moja ya pamoja.",
      intro: "Vyombo tisa vya mada mbalimbali vinaunganisha utaalamu na nguvu ndani ya UNC.",
      sectionTitle: "Vyombo vya kitaifa",
      sectionNote: "Maelezo haya yanafupisha jukumu la kila chombo kulingana na jina lake.",
      names: [
        "Kitengo cha Tafiti na Mikakati",
        "Kamati ya Kitaifa ya Wanawake",
        "Kamati ya Kitaifa ya Vijana",
        "Kituo cha Kitaifa cha Uchaguzi",
        "Kitengo cha Mawasiliano na Machapisho",
        "Kitengo cha Uenezi na Uandikishaji",
        "Kitengo cha Mahusiano na Asasi za Kiraia",
        "Tume ya Uhamasishaji na Uenezi",
        "Shule ya Chama",
      ],
      descriptions: [
        "Utafiti, uchambuzi na fikra za kimkakati.",
        "Ushiriki na uwakilishi wa wanawake.",
        "Ushiriki na mipango ya vijana.",
        "Uratibu wa shughuli za uchaguzi.",
        "Mawasiliano na usambazaji wa machapisho.",
        "Kujenga uwepo katika maeneo na kuwakaribisha wanachama.",
        "Mazungumzo na mashirika ya asasi za kiraia.",
        "Uhamasishaji na kusambaza mawazo ya chama.",
        "Mafunzo ya kisiasa na kupitisha maadili.",
      ],
    },
    interfederation: {
      eyebrow: "Mtandao wa maeneo wa UNC",
      title: "Mashirikisho ya maeneo",
      worldLabel: "DUNIA",
      titleDiaspora: "duniani kote.",
      titleRdc: "katika Jamhuri ya Kidemokrasia ya Kongo.",
      introDiaspora: "Jamii za Wakongo walio nje ya nchi, zimeunganishwa katika mtandao wa karibu.",
      introRdc: "Majimbo ni nguzo za kujitolea na kuchukua hatua katika eneo lote la taifa.",
      linkRdc: "Majimbo ya DRC",
      linkDiaspora: "Nchi za diaspora",
      diasporaCount: "nchi {count} za mfano",
      provinceCount: "majimbo 26",
      diasporaHeading: "Mtandao wa diaspora.",
      provinceHeading: "Uwepo katika kila jimbo.",
      searchCountry: "Tafuta nchi",
      searchProvince: "Tafuta jimbo",
      demoNote: "Taarifa za mfano · viongozi na mawasiliano vitaongezwa baada ya kuthibitishwa.",
      coordination: "Uratibu utathibitishwa",
      example: "mfano",
      empty: "Hakuna matokeo yanayolingana na utafutaji huu.",
    },
    organization: {
      brand: "Union pour la Nation Congolaise · Muundo",
      title: "Vyombo sita.",
      titleEmphasis: "Lengo moja la pamoja.",
      intro: "Vyombo vya kitaifa vinaongoza fikra, uongozi na shughuli za UNC.",
      stampLabel: "Vyombo sita",
      stampTop: "Vyombo",
      stampBottom: "vya kitaifa",
      sectionTitle: "Vyombo",
      sectionNote: "Maelezo mafupi na picha za mfano, zithibitishwe na vyombo husika.",
      organs: [
        {
          name: "Kongamano",
          role: "Chombo kikuu",
          description: "Mkutano mkuu wa wanachama kujadili mwelekeo na shughuli za chama.",
          imageAlt: "Ukumbi wa mikutano katika Palais du Peuple, picha ya mfano",
        },
        {
          name: "Uongozi wa Kitaifa wa Kisiasa",
          role: "Uratibu wa kitaifa",
          description: "Chombo cha uratibu wa kisiasa kinachosimamia mwelekeo wa vuguvugu kitaifa.",
          imageAlt: "Kikao cha taasisi katika Jamhuri ya Kidemokrasia ya Kongo, picha ya mfano",
        },
        {
          name: "Rais wa Kitaifa",
          role: "Uongozi wa chama",
          description: "Urais unawakilisha na kutoa msukumo wa kisiasa kwa Union pour la Nation Congolaise.",
          imageAlt: "Picha ya Vital Kamerhe, Rais wa Kitaifa wa UNC",
        },
        {
          name: "Baraza la Kitaifa",
          role: "Majadiliano na ufuatiliaji",
          description: "Baraza linaunga mkono maamuzi na kuunganisha mwelekeo wa kitaifa na vyombo vya chama.",
          imageAlt: "Palais du Peuple mjini Kinshasa, picha ya mfano",
        },
        {
          name: "Sekretarieti ya Kitaifa ya Kisiasa",
          role: "Mpangilio na utekelezaji",
          description: "Sekretarieti huratibu mpangilio wa kisiasa na utekelezaji wa maamuzi.",
          imageAlt: "Mkutano wa taasisi, picha ya mfano",
        },
        {
          name: "Ukaguzi Mkuu",
          role: "Udhibiti na uzingatiaji",
          description: "Chombo cha udhibiti kinachosaidia kuhakikisha shughuli za chama zinafuatwa na kusimamiwa.",
          imageAlt: "Zana za kidijitali, picha ya mfano",
        },
      ],
    },
  },
  kg: {
    elected: {
      eyebrow: "Mimonisa ya nsi · RDC",
      title: "Bantu bamingi beto,",
      titleEmphasis: "sala sambu na nsi.",
      intro: "Tala bamemba ya mimonisa na ntoto mosi na mosi, kukonda mambu ya muntu mosi.",
      demo: "Bimvungu ya kimbangi · bikatuka na bimvungu ya solo",
      selectedCategory: "Kisalu kisobulama",
      seats: "bisika ya kimbangi",
      categoryLabel: "Kisalu ya mimonisa",
      types: ["Basénateur", "Badepite ya nsi", "Badepite ya ntoto", "Bankengi ya komine"],
    },
    branches: {
      eyebrow: "Mayele · Kukitulanga · Kisalu",
      title: "Babitini ya kisalu ya mfunu,",
      titleEmphasis: "ngolo mosi ya bantu yonso.",
      intro: "Bimvuka iya yayi ke sangisa mayele ti ngolo na kati ya UNC.",
      sectionTitle: "Bimvuka ya nsi",
      sectionNote: "Masonama yayi ke monisa na bunkufi kisalu ya kivuka mosi na mosi.",
      names: [
        "Kivuka ya Kulukuta ti Mayela",
        "Komite ya Bankento ya Nsi",
        "Komite ya Bilenge ya Nsi",
        "Kibanza ya Maponami ya Nsi",
        "Kivuka ya Nsangu ti Mikanda",
        "Kivuka ya Kubaka Bantu ti Kubaka Bampangi",
        "Kivuka ya Kuwakana ti Bimvuka ya Bantu",
        "Komisyo ya Kusangisa Bantu ti Kusamuna Bangindu",
        "Eteyelo ya Parti",
      ],
      descriptions: [
        "Kulukuta, kutala mambu ti bangindu ya mayela.",
        "Kukitulanga ti kumonisa bankento.",
        "Kukota na bisalu ti bangindu ya bilenge.",
        "Kuyokanisa bisalu ya maponami.",
        "Kusamuna nsangu ti kukaba mikanda.",
        "Kutunga bisalu na ntoto ti kuyamba bandimi.",
        "Kusolula ti bimvuka ya bantu.",
        "Kusangisa bantu ti kusamuna bangindu ya parti.",
        "Kulonga ya politiki ti kupesa mambu ya mbote.",
      ],
    },
    interfederation: {
      eyebrow: "Meso ya ntoto ya UNC",
      title: "Bimvuka ya ntoto",
      worldLabel: "NZA",
      titleDiaspora: "na nsi ya mvimba.",
      titleRdc: "na République démocratique du Congo.",
      introDiaspora: "Bantu ya Kongo ke zingaka na banza ya nkaka, bo kele na kimvuka ya pene.",
      introRdc: "Ntoto kele kisika ya kukitulanga ti kusala na nsi ya mvimba.",
      linkRdc: "Ntoto ya RDC",
      linkDiaspora: "Bansi ya nzenza",
      diasporaCount: "bansi {count} ya kimbangi",
      provinceCount: "ntoto 26",
      diasporaHeading: "Kimvuka ya bantu ya nzenza.",
      provinceHeading: "Beto kele na ntoto yonso.",
      searchCountry: "Sosa nsi",
      searchProvince: "Sosa ntoto",
      demoNote: "Mambu ya kimbangi · bamfumu ti nzila ya kusolola ta kwisa na nima ya kundima.",
      coordination: "Kuyokanisa ta kundimama",
      example: "kimbangi",
      empty: "Kima mosi ve me kutana ti kusosa yayi.",
    },
    organization: {
      brand: "Union pour la Nation Congolaise · Mutindu ya kisalu",
      title: "Bimvuka sambanu.",
      titleEmphasis: "Mfunu mosi.",
      intro: "Bimvuka ya nsi ke yidika bangindu, luyalu ti bisalu ya UNC.",
      stampLabel: "Bimvuka sambanu",
      stampTop: "Bimvuka",
      stampBottom: "ya nsi",
      sectionTitle: "Bimvuka",
      sectionNote: "Masonama ya bunkufi ti bifwanisu ya kimbangi, bifwanisu yina fwete ndimama na bimvuka.",
      organs: [
        {
          name: "Kongre",
          role: "Kivuka ya luyalu ya zulu",
          description: "Luyantiku ya nene ya bandimi sambu na kusolola na nzila ti luzingu ya parti.",
          imageAlt: "Kibanza ya lukutakanu na Palais du Peuple, kifwanisu ya kimbangi",
        },
        {
          name: "Luyalu ya Politiki ya Nsi",
          role: "Kuyokanisa ya nsi",
          description: "Kibanza ya kuyokanisa politiki sambu na nata nzila ya kimvuka na nsi ya mvimba.",
          imageAlt: "Lukutakanu ya luyalu na République démocratique du Congo, kifwanisu ya kimbangi",
        },
        {
          name: "Mfumu ya Nsi",
          role: "Luyalu ya parti",
          description: "Luyalu ke monisa ti kupesa ngolo ya politiki na Union pour la Nation Congolaise.",
          imageAlt: "Kifwanisu ya Vital Kamerhe, mfumu ya nsi ya UNC",
        },
        {
          name: "Conseil National",
          role: "Kusolola ti kulanda",
          description: "Conseil ke sadisa na banzengolo ti ke kangisa nzila ya nsi na bimvuka ya parti.",
          imageAlt: "Palais du Peuple na Kinshasa, kifwanisu ya kimbangi",
        },
        {
          name: "Sekretaria ya Politiki ya Nsi",
          role: "Kuyidika ti kusadila",
          description: "Sekretaria ke yidika bisalu ya politiki ti kusadila banzengolo.",
          imageAlt: "Lukutakanu ya luyalu, kifwanisu ya kimbangi",
        },
        {
          name: "Kisalu ya Kutala Mambu Yonso",
          role: "Kukengila ti kulanda bansiku",
          description: "Kivuka ya kukengila yina ke sadisa sambu bisalu ya parti kulanda bansiku ti kulandama.",
          imageAlt: "Bima ya nimero, kifwanisu ya kimbangi",
        },
      ],
    },
  },
  lu: {
    elected: {
      eyebrow: "Bantu ba bimanisha ba ditunga · RDC",
      title: "Bantu betu ba bimanisha,",
      titleEmphasis: "mu kusadila ditunga.",
      intro: "Tala milangilu ya bimanisha mu ntanda yonso, kukonda mambu a muntu.",
      demo: "Milangilu ya kimonelo · mifukidi na milangilu ya kidi",
      selectedCategory: "Nshila isungudibue",
      seats: "bisika bia kimonelo",
      categoryLabel: "Nshila ya kimonelo",
      types: ["Basenatere", "Badepite ba ditunga", "Badepite ba ntanda", "Baconselere ba komine"],
    },
    branches: {
      eyebrow: "Mayele · Kuditanga · Bikorwa",
      title: "Bitupa bia misala ya mpito,",
      titleEmphasis: "ngolo umue wa bonso.",
      intro: "Bitupa mwanda wa mambu bisangisha mayele ne ngolo mu kati ka UNC.",
      sectionTitle: "Bitupa bia ditunga",
      sectionNote: "Malanduluidi aa mafunda mu bufupi misala ya kitupa ne kitupa.",
      names: [
        "Kitupa kia Kulonga ne Malongesha",
        "Komite wa Bakaji ba Ditunga",
        "Komite wa Bilenge ba Ditunga",
        "Kibanza kia Maponami a Ditunga",
        "Kitupa kia Nsangu ne Mikanda",
        "Kitupa kia Kusangisha ne Kusemuna Bantu",
        "Kitupa kia Bualu ne Baana ba Bantu",
        "Komisyo wa Kusangisha Bantu ne Kusemuna Mayi",
        "Ekolu wa Parti",
      ],
      descriptions: [
        "Kulonga, kulangila mambu ne mayi a bujadiki.",
        "Kuditanga ne bimanisha bakaji.",
        "Kukota mu misala ne mayi a bilenge.",
        "Kusangisha misala ya maponami.",
        "Kusemuna nsangu ne kukaba mikanda.",
        "Kutunga misala mu ntanda ne kuyamba bandimi.",
        "Malu a buakane ne bitupa bia bantu.",
        "Kusangisha bantu ne kusemuna mayi a parti.",
        "Mayisha a politiki ne kupana misangu ya bulelela.",
      ],
    },
    interfederation: {
      eyebrow: "Nshila wa ntanda wa UNC",
      title: "Bifederasyon bia ntanda",
      worldLabel: "MUNGUA",
      titleDiaspora: "mu buloba bonso.",
      titleRdc: "mu République démocratique du Congo.",
      introDiaspora: "Bantu ba Kongo ba mu makanda a bende, basangishibue mu nshila wa bualu.",
      introRdc: "Ntanda idi nshila wa kuditanga ne misala mu ditunga dia bonso.",
      linkRdc: "Ntanda ya RDC",
      linkDiaspora: "Makanda a bende",
      diasporaCount: "makanda {count} a kimonelo",
      provinceCount: "ntanda 26",
      diasporaHeading: "Nshila wa bantu ba makanda a bende.",
      provinceHeading: "Tudi mu ntanda yonso.",
      searchCountry: "Londa ditunga",
      searchProvince: "Londa ntanda",
      demoNote: "Mambu a kimonelo · bakokeshi ne mianda ya kuakula bifukidi panyima pa kulondolola.",
      coordination: "Kusangisha kufukidi kulondolola",
      example: "kimonelo",
      empty: "Tshintu tshia kuakidila tshiena tshiku mu bulongolodi ebu.",
    },
    organization: {
      brand: "Union pour la Nation Congolaise · Mitekelu",
      title: "Bitupa bitanu ne bimo.",
      titleEmphasis: "Malu mamo a bikengela.",
      intro: "Bitupa bia ditunga bitungila mayi, bukokeshi ne misala ya UNC.",
      stampLabel: "Bitupa bitanu ne bimo",
      stampTop: "Bitupa",
      stampBottom: "bia ditunga",
      sectionTitle: "Bitupa",
      sectionNote: "Malanduluidi mafupi ne bifwana bia kimonelo, bifukidi kulondolola ku bitupa.",
      organs: [
        {
          name: "Kongre",
          role: "Kitupa tshia bukokeshi",
          description: "Lukoka lunene lua bandimi bua kuakula ku mianda ya nshila ne muoyo wa parti.",
          imageAlt: "Tshibanza tshia lukoka ku Palais du Peuple, tshifwana tshia kimonelo",
        },
        {
          name: "Bukokeshi bwa Politiki bwa Ditunga",
          role: "Kusangisha kwa ditunga",
          description: "Kitupa tshia kusangisha politiki bua kutuala nshila ya tshisumbu mu ditunga dionso.",
          imageAlt: "Lukoka lua bukokeshi mu République démocratique du Congo, tshifwana tshia kimonelo",
        },
        {
          name: "Mukokeshi wa Ditunga",
          role: "Bukokeshi bwa parti",
          description: "Bukokeshi bumanisha ne bupeela ngolo wa politiki ku Union pour la Nation Congolaise.",
          imageAlt: "Tshifwana tshia Vital Kamerhe, mukokeshi wa ditunga wa UNC",
        },
        {
          name: "Conseil National",
          role: "Kuakula ne kulonda",
          description: "Conseil usadila mikanu ne usangisha nshila ya ditunga ne bitupa bia parti.",
          imageAlt: "Palais du Peuple mu Kinshasa, tshifwana tshia kimonelo",
        },
        {
          name: "Sekretaria wa Politiki wa Ditunga",
          role: "Mitekelu ne misala",
          description: "Sekretaria usangisha mitekelu ya politiki ne kusadila mikanu.",
          imageAlt: "Lukoka lua bukokeshi, tshifwana tshia kimonelo",
        },
        {
          name: "Tshilombola Tshinene",
          role: "Kukengela ne kulonda mikenji",
          description: "Kitupa tshia kukengela tshisadila bua misala ya parti itumikile mikenji ne ilondibue.",
          imageAlt: "Bintu bia nimero, tshifwana tshia kimonelo",
        },
      ],
    },
  },
} satisfies Record<Locale, {
  elected: {
    eyebrow: string;
    title: string;
    titleEmphasis: string;
    intro: string;
    demo: string;
    selectedCategory: string;
    seats: string;
    categoryLabel: string;
    types: readonly string[];
  };
  branches: {
    eyebrow: string;
    title: string;
    titleEmphasis: string;
    intro: string;
    sectionTitle: string;
    sectionNote: string;
    names: readonly string[];
    descriptions: readonly string[];
  };
  interfederation: {
    eyebrow: string;
    title: string;
    worldLabel: string;
    titleDiaspora: string;
    titleRdc: string;
    introDiaspora: string;
    introRdc: string;
    linkRdc: string;
    linkDiaspora: string;
    diasporaCount: string;
    provinceCount: string;
    diasporaHeading: string;
    provinceHeading: string;
    searchCountry: string;
    searchProvince: string;
    demoNote: string;
    coordination: string;
    example: string;
    empty: string;
  };
  organization: {
    brand: string;
    title: string;
    titleEmphasis: string;
    intro: string;
    stampLabel: string;
    stampTop: string;
    stampBottom: string;
    sectionTitle: string;
    sectionNote: string;
    organs: readonly {
      name: string;
      role: string;
      description: string;
      imageAlt: string;
    }[];
  };
}>;

export function getPoliticalPageTranslations(locale: Locale) {
  return translations[locale];
}
