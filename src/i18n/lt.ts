import type { Dictionary } from "./types";

const dict: Dictionary = {
  meta: {
    title: "CargoPort — krovinių gabenimas iš bet kurio Europos miesto į visą pasaulį",
    description:
      "CargoPort — krovinių logistikos įmonė, įsikūrusi Vilniuje. Pasiimame jūsų krovinį iš bet kurio adreso Europoje ir pristatome jūra arba oru į bet kurį pasaulio miestą. Muitinės formalumai ir pristatymas „nuo durų iki durų“ įskaičiuoti.",
    keywords: [
      "krovinių gabenimas Vilnius",
      "krovinių ekspedijavimas Lietuva",
      "jūrų krovinių gabenimas Europa",
      "oro krovinių gabenimas",
      "pristatymas nuo durų iki durų",
      "muitinės tarpininkas Lietuva",
      "tarptautinis krovinių ekspeditorius",
      "MB Cargoport",
    ],
  },
  nav: {
    links: [
      { label: "Paslaugos", href: "#services" },
      { label: "Kryptys", href: "#globe" },
      { label: "Parkas", href: "#slides" },
      { label: "Eiga", href: "#process" },
      { label: "Kontaktai", href: "#contact" },
    ],
    cta: "Užsakyti krovinį",
    menuLabel: "Meniu",
  },
  marquee: {
    caption: "Partneriai didžiausiuose Europos uostuose ir oro uostuose",
    partners: [
      "AeroFreight",
      "OceanLine",
      "TransGlobal",
      "PolarCargo",
      "NovaPort",
      "SkyBridge",
      "TerraHaul",
      "OrbitLogix",
    ],
  },
  philosophy: {
    eyebrow: "Mūsų filosofija",
    title: "Gera logistika nesimato — ",
    titleAccent: "ji tiesiog veikia",
    paragraph:
      "Būtent tai yra mūsų misija: kiekvieną siuntą tvarkome taip, tarsi ji būtų mūsų pačių — be begalinių derinimų, be smulkaus šrifto, be netikėtumų atvykus. CargoPort remiasi trimis principais, kurių laikomės kiekvieną dieną.",
    pillars: [
      {
        title: "FAST",
        desc: "Parenkame greičiausią prasmingą maršrutą — jūra ar oru — ir nurodome terminus, kuriais tikrai galite pasikliauti.",
      },
      {
        title: "SAFE",
        desc: "Apdrausta, išsamiai dokumentuota ir sekama realiu laiku — jūsų krovinys saugus nuo pirmo iki paskutinio kilometro.",
      },
      {
        title: "WORLDWIDE",
        desc: "Iš Vilniaus pasiekiame beveik kiekvieną uostą ir oro uostą pasaulyje — be nereikalingų tarpininkų.",
      },
    ],
  },
  services: {
    eyebrow: "Krovinių paslaugos",
    title: "Kaip vyksta gabenimas — ",
    titleAccent: "nusprendžiame mes",
    subtitle:
      "Jūs nurodote du adresus — atsiėmimo ir pristatymo. Mes parenkame maršrutą jūra arba oru ir pasirūpiname likusiu: nuo atsiėmimo iki muitinės dokumentų.",
    items: [
      {
        title: "Jūrų krovinių gabenimas",
        desc: "Ekonomiškas sprendimas didelėms ir sunkioms siuntoms: sujungiame jūsų krovinį su kitais mūsų partnerių uostuose Europoje ir siunčiame konteineriu į bet kurį pasaulio kampelį.",
        tag: "FCL / LCL",
        features: [
          "Partnerių tinklas didžiausiuose Europos uostuose",
          "Dalinis arba pilnas konteineris",
          "Pigiau nei oro gabenimas didelėms apimtims",
        ],
      },
      {
        title: "Oro krovinių gabenimas",
        desc: "Kai svarbiausia greitis — pakeliame jūsų krovinį į orą ir pristatome per Europos oro uostų mazgus per kelias dienas.",
        tag: "2–5 dienos",
        features: [
          "Prioritetas mazginiuose oro uostuose",
          "Skubūs ir trapūs kroviniai",
          "Greičiausias kelias bet kur pasaulyje",
        ],
      },
      {
        title: "Atsiėmimas ir pristatymas „nuo durų iki durų“",
        desc: "Tiesiog nurodykite siuntėjo ir gavėjo adresus — patys atsiimsime krovinį ir nugabensime tiksliai ten, kur reikia.",
        tag: "Nuo durų iki durų",
        features: [
          "Atsiėmimas iš bet kurio adreso Europoje",
          "Pristatymas tiesiai gavėjui",
          "Vienas kontaktinis asmuo visam maršrutui",
        ],
      },
    ],
  },
  globe: {
    eyebrow: "Pristatymo tinklas",
    title: "Iš Vilniaus — ",
    titleAccent: "į bet kurį pasaulio tašką",
    paragraph:
      "Pasukite gaublį — ir pamatykite, kaip CargoPort nukreipia krovinius iš bet kurio Europos miesto į visą pasaulį. Kiekvienas šviečiantis taškas — tai uostas, oro uostas ar adresas, į kurį jau esame pristatę krovinį.",
    points: [
      "Būstinė Vilniuje — atsiimame krovinius iš bet kurio Europos miesto",
      "Pagrindinis dėmesys Europai, bet krovinį atsiimame bet kur pasaulyje",
      "Dispečerinė pasiekiama 24/7 lietuvių, anglų ir rusų kalbomis",
    ],
    stats: [
      { value: "Europa", label: "pagrindinė mūsų atsiėmimų teritorija" },
      { value: "24/7", label: "visada pasiekiami jums" },
    ],
  },
  slides: {
    eyebrow: "Kaip keliauja jūsų krovinys",
    title: "Gabenimas, kuris ",
    titleAccent: "niekada nestovi vietoje",
    items: [
      {
        tag: "Jūrų gabenimas",
        title: "Konteineriai iš Europos uostų į visą pasaulį",
        desc: "Ekonomiškas sprendimas didelėms siuntoms: sujungiame krovinį uoste ir siunčiame konteineriu į bet kurį žemyną.",
      },
      {
        tag: "Oro gabenimas",
        title: "Krovininiai skrydžiai į bet kurį pasaulio tašką",
        desc: "Kai svarbios dienos, o ne savaitės — pakeliame jūsų krovinį į orą per Europos oro uostų mazgus.",
      },
      {
        tag: "Atsiėmimas",
        title: "Atsiėmimas vietoje — sandėlis ar privatūs namai",
        desc: "Mūsų vairuotojai partneriai pasiekiami 24/7 ir atsiima krovinį ten, kur jums patogu.",
      },
    ],
    prevLabel: "Atgal",
    nextLabel: "Toliau",
    slideLabel: "Skaidrė {n}",
  },
  process: {
    eyebrow: "Kaip tai veikia",
    title: "Tik keturi žingsniai ",
    titleAccent: "nuo adreso iki adreso",
    steps: [
      {
        n: "01",
        title: "Du adresai ir užklausa",
        desc: "Tiesiog parašykite mums: iš kur atsiimti krovinį ir kur jį pristatyti. Kainą ir terminą paskaičiuosime per kelias minutes.",
      },
      {
        n: "02",
        title: "Parenkame maršrutą",
        desc: "Nusprendžiame, kas ekonomiškiau — jūra ar oru, atsižvelgdami į laiką, biudžetą ir muitinės reikalavimus.",
      },
      {
        n: "03",
        title: "Atsiimame krovinį",
        desc: "Mūsų vairuotojas ar partneris atsiima krovinį tiksliai nurodytu adresu — sandėlyje, parduotuvėje ar privačiuose namuose.",
      },
      {
        n: "04",
        title: "Pristatome gavėjui",
        desc: "Pasirūpiname dokumentais, draudimu ir muitine bei pristatome krovinį tiksliai jūsų nurodytu adresu.",
      },
    ],
  },
  contacts: {
    eyebrow: "Kontaktai",
    title: "Pasiekiami iš Vilniaus — ",
    titleAccent: "rašykite arba skambinkite",
    paragraph:
      "Atsakome per vieną darbo dieną ir paskaičiuojame jūsų krovinio maršrutą — telefonu, el. paštu ar per pasiuntinį.",
    details: [
      { label: "Adresas", value: "Kauno g. 32B-48, LT-03202 Vilnius" },
      { label: "Telefonas", value: "+49 (0) 170 11 02 651" },
      { label: "El. paštas", value: "info@cargo-port.net" },
      { label: "Darbo laikas", value: "I–V 9:00–18:00" },
    ],
    form: {
      name: "Jūsų vardas",
      company: "Įmonės pavadinimas (nebūtina)",
      email: "Jūsų el. paštas",
      message: "Iš kur į kur? Aprašykite savo krovinį.",
      submit: "Siųsti žinutę",
      sending: "Siunčiama…",
      success: "Ačiū! Jūsų žinutė išsiųsta — atsakysime per vieną darbo dieną.",
      error: "Įvyko klaida. Pabandykite dar kartą arba parašykite mums tiesiogiai el. paštu.",
      disclaimer:
        "Pateikdami šią formą sutinkate, kad jūsų duomenys būtų tvarkomi tam, kad galėtume susisiekti dėl jūsų siuntos.",
    },
  },
  footer: {
    tagline:
      "Krovinių logistikos įmonė, įsikūrusi Vilniuje. Pasiimame jūsų krovinį iš bet kurio adreso ir pristatome jūra arba oru į bet kurį pasaulio tašką.",
    servicesTitle: "Paslaugos",
    services: ["Jūrų gabenimas", "Oro gabenimas", "Atsiėmimas vietoje"],
    navTitle: "Navigacija",
    nav: [
      { label: "Paslaugos", href: "#services" },
      { label: "Kryptys", href: "#globe" },
      { label: "Parkas", href: "#slides" },
      { label: "Eiga", href: "#process" },
    ],
    legalTitle: "Teisinė informacija",
    legal: [
      { label: "Rekvizitai", href: "/impressum" },
      { label: "Privatumo politika", href: "/datenschutz" },
      { label: "Kontaktai", href: "#contact" },
    ],
    copyright: "© 2026 CargoPort. Vilnius, Lietuva. Visos teisės saugomos.",
    cookieSettings: "Slapukų nustatymai",
  },
  cookie: {
    message:
      "Naudojame slapukus, kad galėtume pateikti ir tobulinti šią svetainę. Būtini slapukai visada aktyvūs; pasirenkami slapukai naudojami tik gavus jūsų sutikimą.",
    acceptAll: "Sutikti su visais",
    reject: "Tik būtini",
    settings: "Nustatymai",
    privacyLink: "Privatumo politika",
  },
  legalPages: {
    backHome: "← Grįžti į pradžią",
    impressum: {
      title: "Rekvizitai",
      sections: [
        {
          heading: "Įmonės rekvizitai",
          body: [
            "MB Cargoport",
            "Kauno g. 32B-48",
            "LT-03202 Vilnius, Lietuva",
          ],
        },
        {
          heading: "Atstovaujama",
          body: ["Pavel Kinsfator"],
        },
        {
          heading: "Kontaktai",
          body: ["Mobilus: +49 (0) 170 11 02 651", "El. paštas: info@cargo-port.net"],
        },
        {
          heading: "Atsakingas už turinį",
          body: ["Pavel Kinsfator, Kauno g. 32B-48, LT-03202 Vilnius, Lietuva"],
        },
        {
          heading: "ES ginčų sprendimas",
          body: [
            "Europos Komisija teikia elektroninę ginčų sprendimo (EGS) platformą: https://ec.europa.eu/consumers/odr/. Mūsų el. pašto adresą rasite aukščiau.",
            "Nesame įsipareigoję ir neketiname dalyvauti ginčų sprendimo procedūrose vartotojų arbitražo institucijoje.",
          ],
        },
        {
          heading: "Atsakomybė už turinį",
          body: [
            "Kaip paslaugų teikėjas, esame atsakingi už nuosavą šių puslapių turinį pagal bendruosius teisės aktus. Tačiau neprivalome stebėti trečiųjų šalių perduodamos ar saugomos informacijos, nei aktyviai ieškoti aplinkybių, rodančių neteisėtą veiklą.",
          ],
        },
        {
          heading: "Atsakomybė už nuorodas",
          body: [
            "Mūsų svetainėje gali būti nuorodų į išorines trečiųjų šalių svetaines, kurių turiniui neturime jokios įtakos. Už susietų puslapių turinį visada atsako atitinkamas paslaugos teikėjas ar valdytojas.",
          ],
        },
        {
          heading: "Pastaba dėl vaizdinės medžiagos ir DI",
          body: [
            "Svetainės viršuje esantis foninis vaizdo įrašas ir atskiros grafinės iliustracijos yra simbolinio pobūdžio ir iš dalies sukurti naudojant dirbtinį intelektą (DI) arba licencijuotą medžiagą. Jie neatspindi tiesioginio mūsų patalpų, konkrečių transporto priemonių ar procesų atvaizdo.",
          ],
        },
      ],
    },
    datenschutz: {
      title: "Privatumo politika",
      sections: [
        {
          heading: "1. Duomenų valdytojas",
          body: [
            "Už asmens duomenų tvarkymą šioje svetainėje atsakinga:",
            "MB Cargoport, Kauno g. 32B-48, LT-03202 Vilnius, Lietuva",
            "El. paštas: info@cargo-port.net · Mobilus: +49 (0) 170 11 02 651",
          ],
        },
        {
          heading: "2. Bendra informacija apie duomenų tvarkymą",
          body: [
            "Mūsų naudotojų asmens duomenis tvarkome tik tiek, kiek to reikia veikiančiai svetainei bei mūsų turiniui ir paslaugoms teikti.",
            "Duomenys tvarkomi vadovaujantis BDAR (ES) 2016/679 6 straipsnio 1 dalimi — visų pirma sutarties ar ikisutartinių priemonių vykdymui (b punktas) arba jūsų sutikimo pagrindu (a punktas).",
          ],
        },
        {
          heading: "3. Jūsų teisės",
          body: [
            "Bet kuriuo metu turite teisę gauti informaciją apie pas mus saugomus jūsų asmens duomenis, jų kilmę, gavėjus ir tvarkymo tikslą.",
            "Taip pat turite teisę į duomenų ištaisymą, tvarkymo apribojimą, ištrynimą, duomenų perkeliamumą ir teisę nesutikti su duomenų tvarkymu.",
            "Be to, turite teisę pateikti skundą duomenų apsaugos priežiūros institucijai dėl jūsų asmens duomenų tvarkymo.",
          ],
        },
        {
          heading: "4. Duomenys, renkami lankantis svetainėje",
          body: [
            "Lankantis šioje svetainėje, mūsų prieglobos paslaugų teikėjas automatiškai renka informaciją vadinamuosiuose serverio žurnalo failuose, kuriuos perduoda jūsų naršyklė (pvz., IP adresą, užklausos datą ir laiką, naršyklės tipą, naudojamą operacinę sistemą).",
            "Šie duomenys nėra priskiriami konkretiems asmenims ir naudojami išimtinai sklandžiam svetainės veikimui užtikrinti bei mūsų paslaugoms tobulinti.",
          ],
        },
        {
          heading: "5. Slapukai ir vietinė saugykla",
          body: [
            "Ši svetainė nenaudoja slapukų sekimo ar rinkodaros tikslais. Jūsų pasirinkimas slapukų juostoje techniškai išsaugomas naršyklės vietinėje saugykloje (Local Storage), kad pranešimas nebūtų rodomas kiekvieno apsilankymo metu.",
            "Jei ateityje būtų pradėti naudoti analitikos ar rinkodaros slapukai, tai vyks tik gavus jūsų išankstinį sutikimą slapukų juostoje; ši privatumo politika bus atitinkamai atnaujinta.",
          ],
        },
        {
          heading: "6. Kontaktų forma",
          body: [
            "Jei atsiunčiate mums užklausą per kontaktų formą, jūsų pateiktus duomenis, įskaitant nurodytus kontaktinius duomenis, saugome tam, kad galėtume apdoroti užklausą ir atsakyti į galimus tolesnius klausimus.",
            "Šių duomenų neperduodame tretiesiems asmenims be jūsų sutikimo. Kontaktų formoje įvestų duomenų tvarkymas grindžiamas jūsų sutikimu (BDAR 6 straipsnio 1 dalies a punktas).",
          ],
        },
        {
          heading: "7. Šriftai (Web Fonts)",
          body: [
            "Ši svetainė naudoja žiniatinklio šriftus vienodam teksto atvaizdavimui užtikrinti. Naudojami šriftai talpinami lokaliai (self-hosting) — atidarant puslapį nesijungiama prie šriftų teikėjo serverių.",
          ],
        },
        {
          heading: "8. SSL/TLS šifravimas",
          body: [
            "Saugumo sumetimais ši svetainė naudoja SSL/TLS šifravimą, kad apsaugotų konfidencialaus turinio, pavyzdžiui, jūsų mums siunčiamų užklausų, perdavimą.",
          ],
        },
        {
          heading: "9. Šios privatumo politikos pakeitimai",
          body: [
            "Pasiliekame teisę koreguoti šią privatumo politiką taip, kad ji visada atitiktų galiojančius teisės aktų reikalavimus, arba atspindėti mūsų paslaugų pokyčius.",
          ],
        },
        {
          heading: "Pastaba",
          body: [
            "Tai yra bendro pobūdžio šablonas, kuris nepakeičia individualios teisinės konsultacijos. Prieš publikuodami šį puslapį, paprašykite advokato ar duomenų apsaugos pareigūno jį peržiūrėti ir užpildyti visus laukus, pažymėtus [UŽPILDYTI].",
          ],
        },
      ],
    },
  },
};

export default dict;
