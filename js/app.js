(function () {
    const WEB3FORMS_KEY = "4a7d9765-b8ad-450d-9c22-73559e0d88c4";
    const FALLBACK_PUBLIC_URL = "https://draghiciu75-svg.github.io/observator-civic-ro/";
    const SITE_URL = (/^https?:\/\//i.test(window.location.origin) && !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname))
      ? `${window.location.origin}${window.location.pathname}`
      : FALLBACK_PUBLIC_URL;

    const MONTHS = {
      ro: ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"],
      en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    };

    const ABUSE_CATEGORIES = [
      { id: "psihologic", ro: "Intimidare / Teroare psihologică", en: "Intimidation / Psychological harassment" },
      { id: "purtare-abuziva", ro: "Purtare abuzivă (amenințări, jigniri, umilire)", en: "Abusive conduct (threats, insults, humiliation)" },
      { id: "abuz-serviciu", ro: "Abuz în serviciu / Sancțiune sau reținere abuzivă", en: "Abuse of office / Unlawful fine or detention" },
      { id: "refuz-plangere", ro: "Refuz de înregistrare a plângerii / Mușamalizare", en: "Refusal to register a complaint / Cover-up" },
      { id: "forta", ro: "Forță fizică disproporționată", en: "Disproportionate physical force" },
      { id: "hartuire", ro: "Hărțuire repetată / Controale abuzive", en: "Repeated harassment / Targeted checks" },
      { id: "drept-aparare", ro: "Încălcarea dreptului la apărare sau informare", en: "Denial of right to counsel or information" }
    ];

    const UNIT_TYPES = [
      { id: "sectie-urbana", ro: "Secție urbană / municipală", en: "Urban / municipal station" },
      { id: "politie-rutiera", ro: "Poliția Rutieră", en: "Traffic Police" },
      { id: "politia-transporturi", ro: "Poliția Transporturi / Frontieră / Aeroport", en: "Transport / Border / Airport Police" },
      { id: "post-rural", ro: "Post de poliție rural", en: "Rural police post" },
      { id: "ordine-publica", ro: "Ordine publică / Intervenție / Jandarmerie", en: "Public order / patrol / Gendarmerie" },
      { id: "politia-locala", ro: "Poliția Locală", en: "Local Police" },
      { id: "alte-structuri", ro: "Altă structură / Nespecificat", en: "Other / Unspecified" }
    ];

    const COMPLAINT_STATUSES = [
      { id: "nu-teama", ro: "Nu (teamă / lipsă încredere)", en: "No (fear / lack of trust)" },
      { id: "da-clasata", ro: "Da — fără răspuns sau clasată", en: "Yes — unanswered or dismissed" },
      { id: "da-in-curs", ro: "Da — în curs de soluționare", en: "Yes — currently pending" },
      { id: "intentionez", ro: "Urmează să depun plângere", en: "Planning to file a complaint" }
    ];

    const ROMANIAN_COUNTIES = [
      "București", "Ilfov", "Alba", "Arad", "Argeș", "Bacău", "Bihor", "Bistrița-Năsăud",
      "Botoșani", "Brașov", "Brăila", "Buzău", "Caraș-Severin", "Călărași", "Cluj",
      "Constanța", "Covasna", "Dâmbovița", "Dolj", "Galați", "Giurgiu", "Gorj",
      "Harghita", "Hunedoara", "Ialomița", "Iași", "Maramureș", "Mehedinți",
      "Mureș", "Neamț", "Olt", "Prahova", "Satu Mare", "Sălaj", "Sibiu", "Suceava",
      "Teleorman", "Timiș", "Tulcea", "Vaslui", "Vâlcea", "Vrancea", "Diaspora / Nespecificat"
    ];

    const SAMPLE_TESTIMONIES = [
      {
        id: "#EX-001", isSample: true, category: "psihologic", county: "București", period: "Octombrie 2026",
        unit: "sectie-urbana", complaint: "nu-teama", alias: "Cetățean Anonim",
        summary: "Exemplu de redactare faptică: În urma unei sesizări depuse, am fost chemat în mod repetat fără citație scrisă și supus unor întrebări intimidante menite să mă determine să îmi retrag plângerea. Situația a produs anxietate severă și lipsă de somn, documentate ulterior medical.",
        impact: "Stres psihologic sever, teamă de a mai apela la autorități", solidarity: 14, createdAt: "2026-11-12"
      },
      {
        id: "#EX-002", isSample: true, category: "refuz-plangere", county: "Cluj", period: "Septembrie 2026",
        unit: "ordine-publica", complaint: "da-clasata", alias: "Cetățean Anonim",
        summary: "Exemplu de redactare faptică: După ce am solicitat înregistrarea unei plângeri scrise și un număr de înregistrare, agentul de serviciu a refuzat inițial primirea documentului și a ridicat tonul, insistând că «nu are rost». Numărul de înregistrare a fost eliberat abia după ce am menționat depunerea direct la Parchet.",
        impact: "Îngrădirea accesului la justiție și pierderea încrederii instituționale", solidarity: 11, createdAt: "2026-11-18"
      },
      {
        id: "#EX-003", isSample: true, category: "purtare-abuziva", county: "Iași", period: "August 2026",
        unit: "politie-rutiera", complaint: "intentionez", alias: "Cetățean Anonim",
        summary: "Exemplu de redactare faptică: În timpul unui control de rutină, mi s-a vorbit cu amenințări și expresii umilitoare în fața familiei, deși am cooperat integral și am prezentat toate actele. Camera corporală (body-cam) nu a fost pornită sau nu mi s-a comunicat dacă înregistrează.",
        impact: "Umilire publică, stres emoțional asupra membrilor familiei", solidarity: 9, createdAt: "2026-11-24"
      }
    ];

    const LEGAL_RESOURCES = [
      { scope: "Național", scopeEn: "National", title: "Parchetul de pe lângă Judecătorie / Tribunal", titleEn: "Public Prosecutor's Office (Parchet)", desc: "Plângere penală directă pentru purtare abuzivă (art. 296 Cod Penal) sau abuz în serviciu (art. 297 Cod Penal). Depunerea direct la Parchet evită filtrarea de către aceeași secție.", descEn: "Direct criminal complaint for abusive conduct (Art. 296 Criminal Code) or abuse of office (Art. 297). Filing directly with prosecutors avoids internal police filtering.", url: "https://www.mpublic.ro/", urlLabel: "mpublic.ro" },
      { scope: "Național", scopeEn: "National", title: "Avocatul Poporului (Ombudsman)", titleEn: "Romanian Ombudsman (Avocatul Poporului)", desc: "Primește petiții gratuite de la orice cetățean ale cărui drepturi constituționale au fost încălcate de autoritățile publice, inclusiv structuri de ordine publică.", descEn: "Receives free petitions from any citizen whose constitutional rights were violated by public authorities.", url: "https://avp.ro/", urlLabel: "avp.ro" },
      { scope: "Național", scopeEn: "National", title: "Direcția Generală Anticorupție (DGA)", titleEn: "General Anti-Corruption Directorate (DGA)", desc: "Linie telefonică gratuită 0800.806.806 pentru sesizarea faptelor de corupție sau șantaj comise de personalul MAI.", descEn: "Toll-free hotline 0800.806.806 for reporting corruption or extortion involving Ministry of Internal Affairs personnel.", url: "https://www.mai-dga.ro/", urlLabel: "mai-dga.ro" },
      { scope: "Internațional (UE)", scopeEn: "International (EU)", title: "Comisia pentru Petiții a Parlamentului European (PETI)", titleEn: "European Parliament Committee on Petitions (PETI)", desc: "Orice cetățean al UE poate depune online o petiție oficială privind încălcări sistemice ale statului de drept și ale Cartei Drepturilor Fundamentale a UE.", descEn: "Any EU citizen can submit an official online petition regarding systemic breaches of the rule of law and the EU Charter of Fundamental Rights.", url: "https://www.europarl.europa.eu/petitions/ro/home", urlLabel: "europarl.europa.eu/petitions" },
      { scope: "Consiliul Europei", scopeEn: "Council of Europe", title: "Curtea Europeană a Drepturilor Omului (CEDO) & CPT", titleEn: "European Court of Human Rights (ECHR) & CPT", desc: "CEDO analizează încălcările Art. 3 (tratamente inumane/degradante), Art. 6 și Art. 13. Comitetul CPT monitorizează abuzurile și condițiile de reținere.", descEn: "ECHR reviews violations of Art. 3 (degrading treatment), Art. 6 & Art. 13 after domestic remedies. The CPT monitors detention safeguards.", url: "https://www.echr.coe.int/", urlLabel: "echr.coe.int" },
      { scope: "ONG Drepturile Omului", scopeEn: "Human Rights NGO", title: "APADOR-CH (Comitetul Helsinki din România)", titleEn: "APADOR-CH (Romanian Helsinki Committee)", desc: "Organizație independentă cu experiență îndelungată în monitorizarea abuzurilor poliției din România, rapoarte internaționale și litigii strategice.", descEn: "Independent NGO with decades of experience documenting police misconduct in Romania and strategic litigation.", url: "https://apador.org/", urlLabel: "apador.org" }
    ];

    const DEFAULT_VIDEOS = [
      {
        id: "vid-sapte-ore-teroare",
        source: "local-path",
        url: "sapte-ore-de-teroare-la-otopeni.mp4",
        title: "Șapte ore de teroare la Otopeni (22 iulie 2026)",
        titleEn: "Seven Hours of Terror at Otopeni Airport (22 July 2026)",
        category: "cazuri",
        format: "vertical",
        desc: "Relatarea completă (1:15) despre cele 7 ore și jumătate de presiune la Aeroportul Otopeni, ridicarea plăcuțelor mașinii asigurate, încercuirea de 4 agenți și amenințările adresate.",
        descEn: "Full 1:15 account of the 7.5 hours under pressure at Otopeni Airport, seizure of insured vehicle plates, encirclement by 4 officers, and direct threats.",
        tags: "#DreptulDeAIntreba #Otopeni #SapteOreDeTeroare #ObservatorCivic",
        isDefault: true,
        createdAt: "2026-12-13"
      }
    ];

    const RIGHTS_DATA = {
      ro: {
        stop: [
          {
            law: "LEGEA 218/2002 • ART. 57 & ART. 34",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/104553",
            sourceLabel: "legislatie.just.ro — Legea 218/2002 (rep. 2020)",
            verifiedAt: "20.12.2026",
            title: "Ai dreptul să ceri identitatea agentului și motivul legal",
            text: "Polițistul are obligația să se prezinte (nume, prenume, unitate; și legitimația/insigna în ținută civilă — Art. 57) și să îți comunice verbal motivul legitimării (Art. 34).",
            say: "„Vă rog respectuos să îmi comunicați numele, gradul, unitatea și articolul de lege în baza căruia dispuneți această măsură.”"
          },
          {
            law: "CONSTITUȚIA ROMÂNIEI • ART. 31",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/47355",
            sourceLabel: "legislatie.just.ro — Constituția României",
            verifiedAt: "20.12.2026",
            title: "Ai dreptul să filmezi intervenția în spațiu public",
            text: "Filmarea unui funcționar public în exercitarea atribuțiilor de serviciu pe domeniul public nu este ilegală, atâta timp cât nu îi împiedici fizic activitatea.",
            say: "„Filmez strict intervenția în spațiul public pentru siguranța și dovada mea legală, fără a vă obstrucționa activitatea.”"
          },
          {
            law: "CONSTITUȚIA ART. 26 & ART. 28 · GDPR",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/47355",
            sourceLabel: "legislatie.just.ro — Viață privată & secretul corespondenței",
            verifiedAt: "20.12.2026",
            title: "Nu ești obligat să predai telefonul personal sau numărul privat",
            text: "Fără mandat de percheziție informatică sau temei legal expres, nu ești obligat să deblochezi telefonul sau să îți predai numărul personal sub presiune.",
            say: "„Îmi exercit dreptul la viață privată; nu ofer numărul personal și nu deblochez telefonul fără un mandat judecătoresc.”"
          },
          {
            law: "DIRECTIVA UE 2009/103/CE",
            sourceUrl: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32009L0103",
            sourceLabel: "eur-lex.europa.eu — Directiva 2009/103/CE",
            verifiedAt: "20.12.2026",
            title: "Vehicule înmatriculate în state membre UE (Cartea Verde)",
            text: "Plăcuța de înmatriculare valabilă dintr-un stat membru UE (ex. Germania) constituie dovada de asigurare conform acordurilor europene multilaterale — verificabilă digital.",
            say: "„Vehiculul este înmatriculat într-un stat membru UE; conform Directivei 2009/103/CE, plăcuța valabilă face dovada asigurării.”"
          }
        ],
        detain: [
          {
            law: "LEGEA 218/2002 • ART. 36",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/104553",
            sourceLabel: "legislatie.just.ro — Legea 218/2002 Art. 36",
            verifiedAt: "20.12.2026",
            title: "Conducerea la secție are durată limitată și motiv strict",
            text: "Conducerea la sediul poliției se dispune doar în cazurile expres prevăzute de lege, pentru maximum 8 ore (prelungibil la cel mult 12 ore doar dacă identitatea nu a putut fi stabilită), cu proces-verbal detaliat.",
            say: "„Solicit consemnarea exactă a orei opririi și a temeiului legal în procesul-verbal de conducere la sediul poliției.”"
          },
          {
            law: "LEGEA 218/2002 • ART. 43 & ART. 41",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/104553",
            sourceLabel: "legislatie.just.ro — Legea 218/2002 Art. 41 & 43",
            verifiedAt: "20.12.2026",
            title: "Încătușarea fără pericol iminent sau refuz violent este abuz",
            text: "Conform Art. 43 (coroborat cu principiul gradualității din Art. 41), cătușele se folosesc doar proporțional pentru neutralizarea violenței, prevenirea autovătămării ori a fugii în cazurile expres prevăzute — nu ca mijloc de intimidare.",
            say: "„Cooperez pașnic și nu opun rezistență; vă rog să consemnați că nu există niciun pericol care să justifice încătușarea.”"
          },
          {
            law: "COD PROCEDURĂ PENALĂ • ART. 89–92",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/120611",
            sourceLabel: "legislatie.just.ro — Codul de Procedură Penală",
            verifiedAt: "20.12.2026",
            title: "Dreptul la avocat și la tăcere din primul minut",
            text: "Ai dreptul să nu dai nicio declarație fără un avocat ales sau din oficiu și dreptul de a anunța un membru al familiei despre locul în care te afli.",
            say: "„Îmi rezerv dreptul la tăcere până la prezența unui avocat și solicit să anunț un membru al familiei.”"
          }
        ],
        after: [
          {
            law: "BODY-CAM: 6 LUNI (IGPR) · CCTV: ~20–30 ZILE",
            sourceUrl: "https://www.politiaromana.ro/",
            sourceLabel: "politiaromana.ro · Legea 363/2018 & GDPR",
            verifiedAt: "20.12.2026",
            title: "Trimite imediat cerere de conservare Body-Cam / CCTV",
            text: "Înregistrările Body-Cam ale Poliției Române se păstrează standard 6 luni (și mai mult dacă devin probe într-un dosar), însă camerele CCTV din aeroporturi/străzi se suprascriu adesea în 20–30 de zile. Cere conservarea imediat!",
            say: "„Solicit de urgență conservarea și neștergerea tuturor imaginilor Body-Cam și CCTV din intervalul incidentului.”"
          },
          {
            law: "COD PENAL • ART. 296 & ART. 297",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/109855",
            sourceLabel: "legislatie.just.ro — Codul Penal Art. 296–297",
            verifiedAt: "20.12.2026",
            title: "Depune plângerea direct la Parchet, nu la secția implicată",
            text: "Purtarea abuzivă (amenințări, jigniri, violență) și abuzul în serviciu se investighează de procuror. Depune plângerea la Parchetul de pe lângă Judecătorie/Tribunal și cere număr de înregistrare.",
            say: "„Depun plângerea penală direct la Parchet și solicit eliberarea imediată a numărului de înregistrare cu dată.”"
          },
          {
            law: "COD PROCEDURĂ PENALĂ • PROBE & MARTORI",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/120611",
            sourceLabel: "legislatie.just.ro — Codul de Procedură Penală",
            verifiedAt: "20.12.2026",
            title: "Documentează impactul psihologic sau fizic",
            text: "Un consult psihologic, o adeverință medicală sau un certificat medico-legal (IML) și declarațiile scrise ale martorilor transformă o poveste într-un dosar solid.",
            say: "„Solicit consemnarea în fișa medicală / IML a tuturor simptomelor fizice și a impactului psihologic acut.”"
          }
        ]
      },
      en: {
        stop: [
          {
            law: "LAW 218/2002 • ART. 57 & ART. 34",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/104553",
            sourceLabel: "legislatie.just.ro — Law 218/2002 (rep. 2020)",
            verifiedAt: "2026-12-20",
            title: "Right to ask officer's identity and exact legal grounds",
            text: "Officers must state their name and unit (plus badge/ID if in plain clothes — Art. 57) and verbally state the legal reason for an ID check (Art. 34).",
            say: "“Could you please state your full name, rank, unit, and the exact legal basis for this measure?”"
          },
          {
            law: "CONSTITUTION • ART. 31",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/47355",
            sourceLabel: "legislatie.just.ro — Romanian Constitution",
            verifiedAt: "2026-12-20",
            title: "Right to film public-space police interactions",
            text: "Filming public officials performing their duties in public spaces is lawful in Romania as long as you do not physically obstruct their work.",
            say: "“I am calmly recording this public-space interaction for my safety and legal record without obstructing your duties.”"
          },
          {
            law: "CONSTITUTION ART. 26 & 28 · GDPR",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/47355",
            sourceLabel: "legislatie.just.ro — Privacy & Communications",
            verifiedAt: "2026-12-20",
            title: "No duty to unlock your phone or give your personal number",
            text: "Without a judicial warrant or explicit legal requirement, you are not required to unlock your personal device or hand over your private phone number under intimidation.",
            say: "“I do not consent to unlocking my phone or sharing my personal number without a judicial warrant.”"
          },
          {
            law: "EU DIRECTIVE 2009/103/EC",
            sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009L0103",
            sourceLabel: "eur-lex.europa.eu — Directive 2009/103/EC",
            verifiedAt: "2026-12-20",
            title: "EU-registered vehicles & Green Card rules",
            text: "Valid license plates from an EU member state (e.g., Germany) serve as proof of motor insurance under the EU multilateral agreement.",
            say: "“This vehicle is registered in an EU Member State; under EU Directive 2009/103/EC, valid plates serve as insurance proof.”"
          }
        ],
        detain: [
          {
            law: "LAW 218/2002 • ART. 36",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/104553",
            sourceLabel: "legislatie.just.ro — Law 218/2002 Art. 36",
            verifiedAt: "2026-12-20",
            title: "Station transport requires legal grounds & strict time cap",
            text: "Taking a citizen to a station is strictly limited, capped at 8 hours (extendable up to 12 hours only if identity cannot be established), and requires a written record.",
            say: "“Please record the exact time of my stop and the specific legal grounds in the written station-transport report.”"
          },
          {
            law: "LAW 218/2002 • ART. 43 & ART. 41",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/104553",
            sourceLabel: "legislatie.just.ro — Law 218/2002 Art. 41 & 43",
            verifiedAt: "2026-12-20",
            title: "Handcuffing without threat or resistance is unlawful",
            text: "Under Art. 43 (read with proportionality/graduality in Art. 41), handcuffs may only be used against violence, self-harm, or statutory flight risk — never for intimidation.",
            say: "“I am cooperating peacefully and pose no threat; please note there is no legal justification for handcuffs.”"
          },
          {
            law: "CRIMINAL PROCEDURE CODE • ART. 89–92",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/120611",
            sourceLabel: "legislatie.just.ro — Criminal Procedure Code",
            verifiedAt: "2026-12-20",
            title: "Right to legal counsel & right to remain silent",
            text: "You have the right to refuse questioning until a lawyer is present and the right to notify a family member of your whereabouts.",
            say: "“I exercise my right to remain silent until my lawyer is present and request to notify my family.”"
          }
        ],
        after: [
          {
            law: "BODY-CAM: 6 MONTHS (IGPR) · CCTV: ~20–30 DAYS",
            sourceUrl: "https://www.politiaromana.ro/",
            sourceLabel: "politiaromana.ro · Law 363/2018 & GDPR",
            verifiedAt: "2026-12-20",
            title: "Request Body-Cam & CCTV preservation immediately",
            text: "Romanian Police Body-Cam footage is retained for 6 months by default (longer when entered as evidence), while airport/street CCTV is often overwritten in 20–30 days. Freeze evidence promptly.",
            say: "“I urgently request preservation of all Body-Cam and CCTV footage covering the incident timeframe.”"
          },
          {
            law: "CRIMINAL CODE • ART. 296–297",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/109855",
            sourceLabel: "legislatie.just.ro — Criminal Code Art. 296–297",
            verifiedAt: "2026-12-20",
            title: "File directly with the Prosecutor (Parchet)",
            text: "Abusive conduct (Art. 296) and abuse of office (Art. 297) are investigated by prosecutors, not by the police station involved. Always demand a written registration number.",
            say: "“I am filing this criminal complaint directly with the Prosecutor's Office and request a stamped registration number.”"
          },
          {
            law: "CRIMINAL PROCEDURE CODE • EVIDENCE",
            sourceUrl: "https://legislatie.just.ro/Public/DetaliiDocument/120611",
            sourceLabel: "legislatie.just.ro — Criminal Procedure Code",
            verifiedAt: "2026-12-20",
            title: "Document psychological or physical impact promptly",
            text: "Medical/psychological consultations, forensic certificates (IML), and witness contacts significantly strengthen criminal and ECHR/PETI filings.",
            say: "“Please document all physical symptoms and acute psychological distress in my official medical record.”"
          }
        ]
      }
    };

    const UI_STRINGS = {
      ro: {
        brandName: "DREPTUL DE A ÎNTREBA", brandSub: "OBSERVATOR CIVIC • ROMÂNIA",
        navStory: "Cazul Otopeni", navProtest: "Protest", navDosar: "Dosar Public", navVideos: "Videouri", navRights: "Drepturi", navReport: "Raportează",
        navGenerator: "Modele", navArchive: "Arhivă", navPetition: "Petiție UE", navResources: "Instituții", navPromoKit: "Kit Promovare (6 Canale)",
        heroTitle: "Dreptul de a <em>întreba</em>.<br />Spune anonim ce ți s-a întâmplat.",
        heroMotto: "„Nu trebuie să fii avocat ca să întrebi un polițist în baza cărei legi acționează.”",
        dosarEyebrow: "Responsabilizare Civică • Transparență Metodologică",
        dosarTitle: "Dosar Public: Fapte documentate, Întrebări juridice & Status instituții",
        dosarDesc: "Pentru credibilitate totală, separăm clar faptele documentate, întrebările juridice care cer un răspuns oficial și stadiul verificărilor instituționale.",
        dTab1: "1. Fapte Documentate vs. Verificări Necesare",
        dTab2: "2. 5 Întrebări Juridice fără Răspuns",
        dTab3: "3. Demersuri & Răspunsuri Instituții",
        promoEyebrow: "Campanie Civică Organică • 6 Canale Gratuite",
        promoTitle: "Kit de Distribuire: Facebook, TikTok, YouTube, Reddit, Instagram & WhatsApp",
        promoDesc: "Alege canalul dorit pentru a copia un text gata redactat (echilibrat, factual și convingător) sau generează instant un card vizual pătrat (1080×1080 PNG) pentru Instagram și Facebook.",
        promoScriptsTitle: "Texte & scenarii gata de publicat",
        btnCopyChannel: "📋 Copiază textul pentru acest canal",
        quoteStudioTitle: "Card Vizual Citat (1080×1080 PNG)",
        quoteStudioSub: "Perfect pentru Instagram, Facebook & WhatsApp Status",
        lblQuotePreset: "Alege un citat din campanie",
        lblQuoteCustom: "Sau scrie un citat personalizat (opțional)",
        btnDlQuotePng: "⬇ Descarcă Cardul Citat (1080×1080 PNG)",
        quickExit: "Ieșire rapidă", dockRights: "⚡ Mod Urgență",
        imp1: "Reținut la Otopeni pe 22.07.2026 fără temei legal comunicat",
        imp2: "Încercuire timp de 1 oră după întrebarea „În baza cărei legi?”",
        imp3: "Termen critic înainte de ștergerea imaginilor Body-Cam & CCTV",
        imp4: "Anonim, gratuit & transmisibil spre Parchet, AvP și Comisia PETI",
        timelineInteractiveLbl: "CRONOLOGIE INTERACTIVĂ • APASĂ PE FIECARE ETAPĂ SAU REDĂ AUTOMAT",
        btnPlayTimeline: "▶ Redă cronologia (11:00 → 18:30)",
        btnEmergencyMode: "⚡ Ești oprit ACUM? Deschide Mod Urgență",
        emergTitle: "Ești oprit sau intimidat acum? Rămâi calm & citește astea:",
        emergGoBodycam: "Cerere conservare Body-Cam →",
        protestEyebrow: "Protest Public • Declarație Civică • 22 Iulie 2026",
        protestTitle: "PROTEST PUBLIC: Când ceri respectarea legii, nu ar trebui să fii amenințat de cei care trebuie să o aplice!",
        protestLead: "22 iulie 2026. Aeroportul Otopeni. O experiență pe care nu ar trebui să o trăiască niciun cetățean într-un stat care se pretinde democratic.",
        protestBody: `<p>Mă aflam la volanul unui autoturism în leasing, aparținând companiei germane la care lucram. În urma unui control, polițiștii au decis să îmi ridice plăcuțele de înmatriculare și documentele mașinii, invocând lipsa Cărții Verzi pe care nu o aveam atunci asupra mea. Autoturismul era însă asigurat.</p><p>Au urmat aproximativ șapte ore și jumătate de control, verificări și incertitudine, între orele 11:00 și 18:30, cu o singură pauză de aproximativ o oră.</p><p>Dar ceea ce m-a revoltat cel mai mult nu a fost doar măsura luată asupra mașinii.</p><p>După ce mi-au reținut permisul și documentele autoturismului, polițiștii au încercat să mă încătușeze și să mă conducă la secție. Am avut o singură întrebare: <strong>Care este temeiul legal?</strong></p><p>În locul unui răspuns clar, au chemat încă doi jandarmi. Patru oameni m-au înconjurat timp de aproximativ o oră.</p><p>Am refuzat să cedez intimidării. Am continuat să cer explicații. Apoi mi-au solicitat numărul de telefon. Am refuzat să îl comunic.</p><p>Replica lor a fost greu de crezut:</p><blockquote class="protest-threat-quote">„O să vină poliția acasă la tine și o să te ducă forțat la secție!”</blockquote><p>După această amenințare, au plecat.</p><p>Mă întreb și astăzi: de când a devenit o întrebare despre temeiul legal al unei măsuri de poliție un motiv pentru intimidarea unui cetățean?</p><p>Nu susțin că un cetățean trebuie să fie deasupra legii. Dimpotrivă! Tocmai de aceea cred că nici cei care poartă uniformă nu trebuie să fie deasupra ei.</p><p>Un polițist are autoritate, dar autoritatea nu înseamnă putere nelimitată. O uniformă nu înlocuiește legea, iar legitimația nu transformă intimidarea într-o procedură legală.</p><div class="protest-rights-callout"><strong>Un cetățean are dreptul să întrebe. Are dreptul să primească explicații. Are dreptul să conteste o măsură pe care o consideră nelegală. Și are dreptul să fie tratat cu demnitate, chiar și atunci când este suspectat că a încălcat legea.</strong></div><p>Nu cer privilegii. Nu cer tratament special. Nu cer ca polițiștii să fie judecați înainte de verificarea faptelor.</p><p>Cer ceva mult mai simplu: transparență, responsabilitate și respectarea legii de către cei care au primit autoritatea de a o aplica.</p><p>Solicit verificarea independentă a modului în care s-a desfășurat intervenția din 22 iulie 2026, a legalității ridicării documentelor și plăcuțelor de înmatriculare, a încercării de încătușare și conducere la secție, precum și a amenințărilor adresate.</p><p>Nu vreau o vendetă personală. Vreau răspunsuri și responsabilitate.</p><p>Pentru că, într-un stat de drept, uniforma ar trebui să inspire încredere, nu teamă.</p><div class="protest-closing"><p class="protest-closing-main">Iar dacă un cetățean trebuie să se teamă să întrebe un polițist „în baza cărei legi?”, atunci problema depășește cu mult experiența unui singur om.</p><span class="protest-closing-stamp">Legea trebuie respectată de toți. Inclusiv de cei care o aplică.</span></div>`,
        protestAsideTitle: "Susține & distribuie protestul",
        protestAsideDesc: "Fiecare distribuire și semnătură crește presiunea publică pentru o verificare independentă și responsabilitate reală.",
        pp1Head: "01 • TRANSPARENȚĂ", pp1Body: "Răspunsuri clare privind temeiul legal al fiecărei măsuri.",
        pp2Head: "02 • VERIFICARE INDEPENDENTĂ", pp2Body: "Anchetă externă a intervenției din 22 iulie 2026 (Otopeni).",
        pp3Head: "03 • NIMENI DEASUPRA LEGII", pp3Body: "Uniforma trebuie să inspire încredere, nu teamă.",
        btnCopyProtest: "📋 Copiază textul protestului", btnDlProtest: "⬇ Descarcă Protestul (.txt)", shareProtestLbl: "Distribuie:",
        videosEyebrow: "Video & Dovezi • Campania Observator Civic",
        videosTitle: "Videoclipuri explicative & mărturii video",
        videosDesc: "Urmărește materialele campaniei despre Cazul Otopeni și drepturile tale sau adaugă propriile tale videouri (fișier local .mp4/.webm sau link YouTube, Shorts, TikTok, Vimeo).",
        btnAddVideo: "+ Adaugă video", btnExportVideos: "📋 Exportă lista video",
        uploaderTitle: "Adaugă un video nou în galerie",
        uploaderSub: "Fișierele locale se salvează persistent în browser (IndexedDB), iar linkurile externe se integrează instant.",
        modeLocalFile: "📁 Încarcă fișier video (.mp4 / .webm / .mov)",
        modeExternalUrl: "🔗 Link YouTube / TikTok / Vimeo / .mp4",
        dropzoneTitle: "Trage un fișier video aici sau apasă pentru a alege",
        dropzoneHint: "Acceptă MP4, WebM, MOV — salvat local în browser, gata de redare imediată",
        lblVidUrl: "Link video (YouTube, YouTube Shorts, TikTok, Vimeo sau URL direct .mp4) *",
        lblVidTitle: "Titlul videoului *", lblVidCat: "Categorie", lblVidFormat: "Format ecran",
        lblVidDesc: "Descriere scurtă & hashtag-uri (opțional)", btnSaveVideo: "✓ Publică în galerie",
        vidStorageHint: "Videourile adăugate apar imediat în galeria de mai jos și rămân salvate în browserul tău.",
        vfAll: "Toate videourile", vfCases: "Cazuri & Mărturii", vfRights: "Drepturile Tale", vfEvidence: "Dovezi / Comunitate",
        lblRepVideo: "Link probă video (opțional — YouTube nelistat, TikTok, Drive, .mp4)",
        heroPill: "Inițiativă civică independentă • Constantin Daniel • 100% Anonim",
        heroTitle: "Dreptul de a <em>întreba</em>.<br />Spune anonim ce ți s-a întâmplat.",
        heroDesc: "Am creat această platformă după ce am fost personal supus unui abuz de putere și presiuni psihologice la Aeroportul Otopeni pe 22.07.2026. Dacă ai trecut prin intimidare, reținere abuzivă sau teroare psihică din partea poliției, mărturia ta anonimă contează pentru <strong>petiția națională și internațională</strong>.",
        heroCtaPrimary: "Depune mărturie anonimă", heroCtaPetition: "Semnează petiția RO & UE", heroCtaRights: "Cunoaște-ți drepturile →",
        sharePrompt: "Distribuie cauza:", btnCopyLink: "Copiază link",
        panelTitle: "ACȚIUNE CIVICĂ • ROMÂNIA & UE", panelLive: "TRANSMISIE SECURIZATĂ",
        heroStat1: "Cazuri & modele în arhivă", heroStat2: "Semnături (obiectiv 1.000)",
        heroGoalLabel: "Obiectiv petiție națională & UE",
        hs1Title: "Descarcă Cardul Drepturilor (PNG)", hs1Sub: "Ce faci legal dacă ești oprit sau intimidat",
        hs2Title: "Trimite o mărturie 100% anonimă", hs2Sub: "Fără CNP, nume real sau telefon — primești cod #CIV",
        hs3Title: "Generează Cerere Body-Cam / Plângere", hs3Sub: "Modele legale gata de depus la Parchet sau Avocatul Poporului",
        trust1Title: "100% Anonim & Securizat", trust1Desc: "Nu cerem nume real, CNP, telefon sau adresă de domiciliu. Ai buton de Ieșire Rapidă (sau 2× ESC) mereu la îndemână.",
        trust2Title: "Bazat pe Legea din România & UE", trust2Desc: "Art. 51 Constituție, Art. 296–297 Cod Penal, Legea 218/2002 și Carta Drepturilor Fundamentale a UE.",
        trust3Title: "Dosar Național + Comisia PETI", trust3Desc: "Generare automată a petiției bilingve (RO/EN) pentru Parchet, Avocatul Poporului, PETI și CEDO.",
        storyEyebrow: "De ce există această platformă • Mărturia Inițiatorului",
        storyTitle: "Cazul meu — 22 iulie 2026, Aeroportul Otopeni",
        storyIntro: "Acest site nu s-a născut din teorie — s-a născut din <strong>7 ore și jumătate de umilință, abuz de putere și amenințări în uniformă</strong>. Abuzul rezistă doar atât timp cât tăcem. <em>Eu refuz să tac</em> — iar dacă ai trecut prin ceva similar, aici vocea ta contează: <strong>100% anonim, în siguranță</strong>.",
        storyQuote: "<p>La data de 22.07.2026, mă aflam la Aeroportul Internațional Henri Coandă (Otopeni), conducând un autoturism în leasing, pus la dispoziție de compania germană la care eram angajat.</p><p>Întrucât nu aveam asupra mea Cartea Verde în format fizic sau electronic, polițiștii au dispus ridicarea plăcuțelor de înmatriculare și a documentelor autoturismului, măsură pe care o consider nelegală, în condițiile în care vehiculul era asigurat. Am fost ținut sub controlul poliției timp de aproximativ șapte ore și jumătate, între orele 11:00 și 18:30, cu o singură întrerupere de aproximativ o oră.</p><p>După ce mi-au reținut permisul de conducere și documentele mașinii, polițiștii au încercat să mă încătușeze și să mă conducă la secție. Când am solicitat să mi se indice temeiul legal al unei asemenea măsuri, au chemat încă doi jandarmi. Cei patru m-au înconjurat și au menținut această situație timp de aproximativ o oră.</p><p>Întrucât nu am cedat presiunilor și am continuat să solicit explicații privind legalitatea măsurilor luate împotriva mea, mi-au cerut numărul de telefon. Am refuzat să îl comunic. Reacția lor a fost una intimidantă: au ridicat vocea și m-au amenințat că „o să vină poliția acasă la tine și o să te ducă forțat la secție”.</p><p>În cele din urmă, au plecat, fără să îmi ofere explicațiile legale pe care le solicitasem și fără ca amenințarea să se concretizeze în acel moment.</p>",
        storyAuthor: "Constantin Daniel", storyAuthorRole: "Inițiatorul platformei și al petiției civice • 22.07.2026, Otopeni",
        storyTimelineHint: "Apasă pe fiecare etapă pentru detalii legale",
        durationBadge: "⏱ 7h 30min la control (limita legală: 8h doar cu temei)",
        tl1Time: "11:00 — Otopeni", tl1Title: "Ridicarea plăcuțelor și a actelor", tl1Text: "Mașină în leasing din Germania; invocând lipsa Cărții Verzi în format fizic sau electronic, poliția a ridicat plăcuțele de înmatriculare, documentele autoturismului și permisul.",
        tl2Time: "11:00 – 18:30", tl2Title: "Reținere de 7 ore și jumătate", tl2Text: "Ținut la control aproape întreaga zi (cu o singură pauză de o oră), în condiții de presiune continuă.",
        tl3Time: "Încercuire — 1 oră", tl3Title: "Tentativă de încătușare & 4 agenți", tl3Text: "La întrebarea «pe ce motiv legal?», au mai fost aduși 2 jandarmi; 4 oameni în uniformă m-au încercuit timp de o oră.",
        tl4Time: "Amenințări directe", tl4Title: "Presiune pentru telefon & intimidare", tl4Text: "După refuzul de a oferi numărul personal, au strigat că poliția va veni acasă pentru a mă duce forțat la secție.",
        storyCtaNote: "Ai trecut și tu printr-un abuz, intimidare sau umilire din partea poliției? Adaugă-ți mărturia anonim mai jos — împreună nu mai putem fi ignorați.",
        rightsEyebrow: "Ghid de Urgență • Cunoaște-ți Drepturile", rightsTitle: "Ce drepturi ai legal dacă ești oprit sau intimidat de poliție",
        rightsDesc: "Abuzurile scad dramatic atunci când cetățeanul își cunoaște calm și exact drepturile. Salvează acest ghid, copiază replicile legale exacte sau descarcă cardul de buzunar pe telefon.",
        rTab1: "1. Control Rutier & Legitimare", rTab2: "2. Conducere la Secție & Încătușare", rTab3: "3. Primele 24h după un Abuz",
        pocketEyebrow: "INSTRUMENT VIRAL • 1080×1350 PNG", pocketTitle: "Card de Buzunar: „5 Reguli de Aur la Controlul Poliției”",
        pocketDesc: "Descarcă instant o imagine clară pe care să o păstrezi în galeria telefonului sau să o distribui pe WhatsApp, Instagram Stories și TikTok.",
        btnDownloadPocket: "⬇ Descarcă Cardul pe Telefon (PNG)",
        reportEyebrow: "Pasul 1 • Mărturie Anonimă", reportTitle: "Povestește anonim ce s-a întâmplat",
        reportDesc: "Mărturia ta primește un cod anonim (#CIV), este transmisă securizat către centralizatorul inițiatorului și intră în raportul statistic al petiției naționale și europene.",
        safetyTitle: "Recomandare importantă de siguranță și validitate juridică", safetyBody: "Nu introduce CNP, adresa exactă de domiciliu sau date personale ale unor terți. Concentrează-te pe fapte concrete: dată, județ, comportamentul constatat și impactul psihic sau juridic asupra ta.",
        formProgressLbl: "Completare mărturie",
        lblCategory: "Tipul abuzului *", lblCounty: "Județ / Regiune *", lblPeriod: "Luna și anul incidentului *", lblUnit: "Structura implicată (general)",
        lblComplaint: "Ai depus o plângere oficială?", lblAlias: "Pseudonim opțional (implicit: Cetățean Anonim)",
        lblSummary: "Descrierea faptică a incidentului *", lblImpact: "Cum te-a afectat (psihic, emoțional, profesional sau juridic) *",
        lblConsent: "Sunt de acord ca această mărturie anonimizată să fie inclusă în arhiva civică și în dosarul petiției naționale și internaționale.",
        btnSubmitReport: "Trimite mărturia anonimă",
        asideGuideEyebrow: "Ghid de protecție", asideGuideTitle: "Cum îți protejezi probele după un abuz",
        asideTransEyebrow: "Transparență totală", asideTransTitle: "Cum sunt folosite datele?",
        asideTransBody: "Nu cerem și nu stocăm date de identificare. Mărturiile anonimizate sunt transmise securizat inițiatorului și agregate statistic pe județe și tipuri de abuzuri pentru dosarul înaintat către <strong>Avocatul Poporului</strong>, <strong>Parlamentul României</strong> și <strong>Comisia PETI a Parlamentului European</strong>.",
        genEyebrow: "Instrument Juridic Gratuit • 30 Secunde", genTitle: "Generator de Cerere Conservare Body-Cam & Model Plângere Penală",
        genDesc: "Nu lăsa probele video să se șteargă după 30 de zile. Calculează mai jos câte zile mai ai la dispoziție, completează 4 detalii opționale și descarcă imediat documentul structurat juridic.",
        countdownTitle: "⏱ Calculator Urgență: Fereastra de 30 de zile Body-Cam / CCTV",
        countdownSub: "Selectează data incidentului pentru a verifica automat câte zile au rămas înainte de ștergerea automată a înregistrărilor (data se completează automat în model).",
        genLblType: "Alege tipul documentului", genLblDate: "Data & ora incidentului", genLblCity: "Localitate / Județ",
        genLblUnit: "Instituția / Structura vizată", genLblFacts: "Descrierea pe scurt a faptelor (opțional)",
        btnCopyLegal: "Copiază textul", btnDlLegal: "⬇ Descarcă document (.txt)",
        genPreviewTitle: "Previzualizare live (câmpurile tale apar evidențiate)",
        archiveEyebrow: "Pasul 2 • Arhiva & Statistici", archiveTitle: "Mărturii colectate & tabloul abuzurilor",
        archiveDesc: "Transparența și datele concrete fac o petiție imposibil de ignorat. Apasă pe orice bară din grafic sau pe un județ pentru filtrare instantă.",
        statTotalReports: "Intrări în arhivă", statUserReports: "Mărturii depuse în sesiune", statCounties: "Județe reprezentate", statSignatures: "Semnături petiție",
        chartTitle: "Distribuția mărturiilor după tipul abuzului", chartHint: "Apasă pe o categorie pentru filtrare rapidă",
        petitionEyebrow: "Pasul 3 • Acțiune Colectivă Națională & Europeană", petitionTitle: "Petiție împotriva abuzurilor de putere și a intimidării psihologice",
        petitionDesc: "Semnează petiția (chiar și doar cu inițiale afișate public) — semnătura se transmite securizat inițiatorului și actualizează automat dosarul oficial în Română și Engleză.",
        sigGoal: "Obiectiv etapă: 1.000", signFormTitle: "Susține și semnează petiția",
        lblSigName: "Nume sau Inițiale *", lblSigLoc: "Județ / Țară *",
        lblSigEmail: "E-mail (opțional — strict pentru anunțul depunerii oficiale)",
        lblSigAnon: "Afișează public doar inițialele și județul (confidențialitate protejată).",
        btnSignPetition: "Semnează petiția acum", recentSignersLbl: "Semnături înregistrate:",
        resourcesEyebrow: "Pasul 4 • Protecție & Canale Oficiale", resourcesTitle: "Unde poți depune oficial plângere și petiții",
        resourcesDesc: "Pe lângă documentarea civică anonimă, iată instituțiile naționale și internaționale care au competență legală să investigheze abuzurile.",
        footerDisclaimer: "Observator Civic Independent — inițiativă civică fondată de Constantin Daniel pentru documentarea anonimă a abuzurilor și exercitarea dreptului constituțional la petiționare (Art. 51 Constituția României). Nu oferă consultanță juridică formală."
      },
      en: {
        brandName: "RIGHT TO ASK", brandSub: "CIVIC OBSERVATORY • ROMANIA",
        navStory: "Otopeni Case", navProtest: "Protest", navDosar: "Public File", navVideos: "Videos", navRights: "Rights", navReport: "Report",
        navGenerator: "Templates", navArchive: "Archive", navPetition: "EU Petition", navResources: "Institutions", navPromoKit: "Share Kit (6 Channels)",
        heroMotto: "“You shouldn't have to be a lawyer to ask a police officer which law they are acting under.”",
        dosarEyebrow: "Civic Accountability • Methodological Transparency",
        dosarTitle: "Public File: Documented Facts, Legal Questions & Institutional Status",
        dosarDesc: "For full credibility, we clearly separate documented facts, open legal questions requiring official answers, and the status of institutional reviews.",
        dTab1: "1. Documented Facts vs. Open Inquiries",
        dTab2: "2. 5 Unanswered Legal Questions",
        dTab3: "3. Institutional Filings & Replies",
        promoEyebrow: "Organic Civic Campaign • 6 Free Channels",
        promoTitle: "Distribution Kit: Facebook, TikTok, YouTube, Reddit, Instagram & WhatsApp",
        promoDesc: "Pick a channel to copy a balanced, factual post or script, or instantly generate a square visual quote card (1080×1080 PNG) for Instagram and Facebook.",
        promoScriptsTitle: "Ready-to-publish posts & scripts",
        btnCopyChannel: "📋 Copy post for this channel",
        quoteStudioTitle: "Visual Quote Card (1080×1080 PNG)",
        quoteStudioSub: "Built for Instagram, Facebook & WhatsApp Status",
        lblQuotePreset: "Choose a campaign quote",
        lblQuoteCustom: "Or write a custom quote (optional)",
        btnDlQuotePng: "⬇ Download Quote Card (1080×1080 PNG)",
        quickExit: "Quick Exit", dockRights: "⚡ Emergency Mode",
        imp1: "Held at Otopeni Airport on 22.07.2026 without stated legal grounds",
        imp2: "Surrounded for 1 hour after asking “Under which law?”",
        imp3: "Critical window before Body-Cam & CCTV footage is overwritten",
        imp4: "Anonymous, free & ready for Prosecutors, Ombudsman & EU PETI",
        timelineInteractiveLbl: "INTERACTIVE TIMELINE • CLICK ANY PHASE OR AUTO-PLAY",
        btnPlayTimeline: "▶ Play Timeline (11:00 → 18:30)",
        btnEmergencyMode: "⚡ Stopped RIGHT NOW? Open Emergency Mode",
        emergTitle: "Stopped or intimidated right now? Stay calm & read this:",
        emergGoBodycam: "Body-Cam Preservation Request →",
        protestEyebrow: "Public Protest • Civic Statement • 22 July 2026",
        protestTitle: "PUBLIC PROTEST: When you ask for the law to be respected, you should not be threatened by those sworn to enforce it!",
        protestLead: "22 July 2026. Otopeni Airport. An experience no citizen should ever endure in a state that claims to be democratic.",
        protestBody: `<p>I was driving a leased car belonging to the German company where I worked. During a check, police officers decided to confiscate the vehicle’s license plates and documents, citing the absence of the Green Card which I did not have with me at that moment. The vehicle, however, was insured.</p><p>Approximately seven and a half hours of control, checks, and uncertainty followed, between 11:00 and 18:30, with only a single break of about one hour.</p><p>Yet what outraged me most was not merely the measure taken regarding the car.</p><p>After retaining my driver’s license and vehicle papers, officers attempted to handcuff me and take me to the station. I had only one question: <strong>What is the legal basis?</strong></p><p>Instead of a clear answer, they called in two gendarmes. Four officers surrounded me for roughly an hour.</p><p>I refused to give in to intimidation. I kept asking for explanations. Then they demanded my phone number. I refused to provide it.</p><p>Their reply was hard to believe:</p><blockquote class="protest-threat-quote">“The police will come to your home and take you to the station by force!”</blockquote><p>After making this threat, they left.</p><p>I still ask myself today: since when has asking about the legal grounds of a police measure become a reason to intimidate a citizen?</p><p>I do not claim any citizen should be above the law. On the contrary! That is precisely why I believe those wearing a uniform must not be above it either.</p><p>A police officer has authority, but authority does not mean unlimited power. A uniform does not replace the law, and a badge does not turn intimidation into lawful procedure.</p><div class="protest-rights-callout"><strong>A citizen has the right to ask. The right to receive explanations. The right to challenge a measure they consider unlawful. And the right to be treated with dignity, even when suspected of breaking the law.</strong></div><p>I am not asking for privileges. I am not asking for special treatment. I am not asking for officers to be judged before the facts are verified.</p><p>I am asking for something much simpler: transparency, accountability, and respect for the law by those entrusted with enforcing it.</p><p>I request an independent review of how the 22 July 2026 intervention was conducted, the legality of seizing the documents and license plates, the attempt to handcuff and take me to the station, and the threats made against me.</p><p>I do not want a personal vendetta. I want answers and accountability.</p><p>Because in a state governed by the rule of law, a uniform should inspire trust, not fear.</p><div class="protest-closing"><p class="protest-closing-main">And if a citizen must fear asking a police officer “under which law?”, then the problem goes far beyond the experience of one individual.</p><span class="protest-closing-stamp">The law must be respected by everyone. Including those who enforce it.</span></div>`,
        protestAsideTitle: "Support & share this protest",
        protestAsideDesc: "Every share and signature builds public pressure for an independent review and real accountability.",
        pp1Head: "01 • TRANSPARENCY", pp1Body: "Clear answers on the legal basis for every police measure.",
        pp2Head: "02 • INDEPENDENT INQUIRY", pp2Body: "External review of the 22 July 2026 Otopeni intervention.",
        pp3Head: "03 • NO ONE ABOVE THE LAW", pp3Body: "A uniform must inspire trust, not fear.",
        btnCopyProtest: "📋 Copy protest text", btnDlProtest: "⬇ Download Protest (.txt)", shareProtestLbl: "Share:",
        videosEyebrow: "Videos & Evidence • Civic Observatory Campaign",
        videosTitle: "Explainer Videos & Video Testimonies",
        videosDesc: "Watch our campaign explainers on the Otopeni Case and your legal rights, or add your own videos (local .mp4/.webm files or YouTube, Shorts, TikTok, Vimeo links).",
        btnAddVideo: "+ Add Video", btnExportVideos: "📋 Export Video List",
        uploaderTitle: "Add a new video to the gallery",
        uploaderSub: "Local video files are persisted in your browser (IndexedDB), and external links embed instantly.",
        modeLocalFile: "📁 Upload video file (.mp4 / .webm / .mov)",
        modeExternalUrl: "🔗 YouTube / TikTok / Vimeo / .mp4 Link",
        dropzoneTitle: "Drag & drop a video file here or click to browse",
        dropzoneHint: "Supports MP4, WebM, MOV — saved locally in your browser for instant playback",
        lblVidUrl: "Video link (YouTube, YouTube Shorts, TikTok, Vimeo, or direct .mp4 URL) *",
        lblVidTitle: "Video title *", lblVidCat: "Category", lblVidFormat: "Aspect ratio",
        lblVidDesc: "Short description & hashtags (optional)", btnSaveVideo: "✓ Publish to gallery",
        vidStorageHint: "Added videos appear immediately in the gallery below and persist in your browser.",
        vfAll: "All videos", vfCases: "Cases & Testimonies", vfRights: "Know Your Rights", vfEvidence: "Evidence / Community",
        lblRepVideo: "Video evidence link (optional — unlisted YouTube, TikTok, Drive, .mp4)",
        heroPill: "Independent civic initiative • Constantin Daniel • 100% Anonymous",
        heroTitle: "The Right to <em>Ask</em>.<br />Share anonymously what happened.",
        heroDesc: "I created this platform after personally experiencing abuse of power and psychological intimidation at Otopeni Airport on 22 July 2026. If you suffered intimidation, unlawful detention, or psychological pressure by Romanian police, your anonymous testimony strengthens our <strong>national and international petition</strong>.",
        heroCtaPrimary: "Submit Anonymous Testimony", heroCtaPetition: "Sign National & EU Petition", heroCtaRights: "Know Your Rights →",
        sharePrompt: "Share this cause:", btnCopyLink: "Copy Link",
        panelTitle: "CIVIC ACTION • ROMANIA & EU", panelLive: "SECURE DELIVERY",
        heroStat1: "Cases & templates in archive", heroStat2: "Signatures (goal: 1,000)",
        heroGoalLabel: "National & EU Petition Goal",
        hs1Title: "Download Pocket Rights Card (PNG)", hs1Sub: "What to do legally if stopped or intimidated",
        hs2Title: "Submit a 100% Anonymous Testimony", hs2Sub: "No real name, ID, or phone — instant #CIV case code",
        hs3Title: "Generate Body-Cam / Prosecutor Filing", hs3Sub: "Ready-to-use legal drafts for Prosecutors or Ombudsman",
        trust1Title: "100% Anonymous & Safe", trust1Desc: "No national ID, real name, phone number, or home address required. Quick Exit button (or 2× ESC) always available.",
        trust2Title: "Grounded in Romanian & EU Law", trust2Desc: "Art. 51 Constitution, Art. 296–297 Criminal Code, Law 218/2002 & EU Charter of Fundamental Rights.",
        trust3Title: "National + EU PETI Dossier", trust3Desc: "Auto-generated bilingual petition (RO/EN) for Prosecutors, Ombudsman, EU PETI & ECHR.",
        storyEyebrow: "Why This Platform Exists • Founder's Testimony", storyTitle: "My Case — 22 July 2026, Bucharest Otopeni Airport",
        storyIntro: "This platform was not born out of theory — it was born out of <strong>7.5 hours of humiliation, abuse of power, and threats in uniform</strong>. Abuse survives only through silence. <em>I refuse to stay silent</em> — and if you experienced something similar, your voice counts here: <strong>100% anonymous and safe</strong>.",
        storyQuote: "<p>On 22 July 2026, I was at Henri Coandă International Airport (Otopeni), driving a leased vehicle provided by the German company where I was employed.</p><p>Because I did not have the Green Card with me in physical or electronic format, police officers ordered the confiscation of the vehicle’s license plates and documents — a measure I consider unlawful, given that the vehicle was insured. I was kept under police control for approximately seven and a half hours, between 11:00 and 18:30, with only a single break of about one hour.</p><p>After retaining my driver’s license and vehicle documents, the officers attempted to handcuff me and take me to the police station. When I asked them to state the legal basis for such a measure, they called in two gendarmes. All four surrounded me and maintained this situation for approximately one hour.</p><p>Because I did not yield to pressure and continued asking for explanations regarding the legality of the measures taken against me, they demanded my phone number. I refused to provide it. Their reaction was intimidating: they raised their voices and threatened that “the police will come to your home and take you to the station by force.”</p><p>In the end, they left without providing the legal explanations I had requested and without carrying out the threat at that moment.</p>",
        storyAuthor: "Constantin Daniel", storyAuthorRole: "Founder & Petition Initiator • 22.07.2026, Otopeni Airport",
        storyTimelineHint: "Click each phase to inspect legal context",
        durationBadge: "⏱ 7h 30m held at stop (8h legal cap requires strict grounds)",
        tl1Time: "11:00 — Otopeni", tl1Title: "Plates & documents seized", tl1Text: "German-leased company vehicle; citing lack of a Green Card in physical or electronic format, police confiscated plates, vehicle documents, and driver’s license.",
        tl2Time: "11:00 – 18:30", tl2Title: "Held for 7.5 hours", tl2Text: "Kept at the control point for almost the entire day (with only a single one-hour break) under sustained pressure.",
        tl3Time: "Surrounded — 1 hr", tl3Title: "Handcuff attempt & 4 officers", tl3Text: "When asked for legal grounds, 2 gendarmes were called in; 4 uniformed officers encircled me for an entire hour.",
        tl4Time: "Direct threats", tl4Title: "Phone demand & intimidation", tl4Text: "After refusing to hand over my personal phone number, officers shouted threats to raid my home and take me by force.",
        storyCtaNote: "Have you also experienced police abuse, intimidation, or humiliation in Romania? Share your testimony anonymously below — together we cannot be ignored.",
        rightsEyebrow: "Emergency Guide • Know Your Rights", rightsTitle: "Your Legal Rights When Stopped or Intimidated by Police",
        rightsDesc: "Abuse drops sharply when citizens calmly know their exact rights. Copy exact legal phrases or download the shareable pocket card to your phone.",
        rTab1: "1. Traffic Stop & ID Check", rTab2: "2. Station Transport & Handcuffs", rTab3: "3. First 24h After Abuse",
        pocketEyebrow: "SHAREABLE CARD • 1080×1350 PNG", pocketTitle: "Pocket Card: “5 Golden Rules at a Police Stop”",
        pocketDesc: "Download a crisp vertical card to keep in your phone gallery or share on WhatsApp, Instagram Stories, and TikTok.",
        btnDownloadPocket: "⬇ Download Pocket Card (PNG)",
        reportEyebrow: "Step 1 • Anonymous Testimony", reportTitle: "Tell anonymously what happened",
        reportDesc: "Your testimony receives an anonymous #CIV code, is securely transmitted to the organizer, and supports our national & EU petition.",
        safetyTitle: "Important safety & legal validity note", safetyBody: "Do not include national ID numbers, exact home addresses, or private personal data of third parties. Focus on clear facts: date, county, conduct observed, and impact.",
        formProgressLbl: "Testimony completion",
        lblCategory: "Type of abuse *", lblCounty: "County / Region *", lblPeriod: "Month & Year of incident *", lblUnit: "Unit involved (general)",
        lblComplaint: "Did you file an official complaint?", lblAlias: "Optional alias (default: Anonymous Citizen)",
        lblSummary: "Factual description of what happened *", lblImpact: "Impact on you (psychological, emotional, legal, or work) *",
        lblConsent: "I consent to this anonymized testimony being included in the civic archive and in the national & international petition dossier.",
        btnSubmitReport: "Submit Anonymous Testimony",
        asideGuideEyebrow: "Protection Guide", asideGuideTitle: "How to preserve evidence after abuse",
        asideTransEyebrow: "Full Transparency", asideTransTitle: "How is your data used?",
        asideTransBody: "We never ask for or store identifying data. Anonymized testimonies are transmitted securely to the initiator and aggregated by county and abuse type for filings with the <strong>Romanian Ombudsman</strong>, <strong>Parliament</strong>, and the <strong>EU Parliament PETI Committee</strong>.",
        genEyebrow: "Free Legal Tool • 30 Seconds", genTitle: "Body-Cam Preservation Request & Prosecutor Complaint Generator",
        genDesc: "Don't let video evidence get overwritten after 30 days. Check your remaining days below, fill in 4 quick details, and download a structured Romanian legal draft.",
        countdownTitle: "⏱ Urgency Calculator: 30-Day Body-Cam / CCTV Retention Window",
        countdownSub: "Pick the incident date to automatically calculate how many days remain before footage is overwritten (auto-syncs into the legal template below).",
        genLblType: "Choose document template", genLblDate: "Incident date & time", genLblCity: "City / County",
        genLblUnit: "Police unit / authority involved", genLblFacts: "Brief summary of facts (optional)",
        btnCopyLegal: "Copy document text", btnDlLegal: "⬇ Download document (.txt)",
        genPreviewTitle: "Live preview (your inputs are highlighted)",
        archiveEyebrow: "Step 2 • Archive & Statistics", archiveTitle: "Collected testimonies & abuse breakdown",
        archiveDesc: "Structured, transparent evidence makes a petition impossible to ignore. Click any chart bar or county chip to filter instantly.",
        statTotalReports: "Entries in archive", statUserReports: "Session citizen reports", statCounties: "Counties represented", statSignatures: "Petition signatures",
        chartTitle: "Breakdown of testimonies by abuse category", chartHint: "Click any bar to filter archive",
        petitionEyebrow: "Step 3 • National & European Collective Action", petitionTitle: "Petition against abuse of power and psychological intimidation",
        petitionDesc: "Sign the petition (initials-only display available) — securely sent to the initiator and reflected in the bilingual formal dossier.",
        sigGoal: "Stage goal: 1,000", signFormTitle: "Support and sign the petition",
        lblSigName: "Name or Initials *", lblSigLoc: "County / Country *",
        lblSigEmail: "Email (optional — strictly for official filing updates)",
        lblSigAnon: "Display only initials and county publicly (privacy protected).",
        btnSignPetition: "Sign petition now", recentSignersLbl: "Recorded signatures:",
        resourcesEyebrow: "Step 4 • Official Legal & International Channels", resourcesTitle: "Where to file formal complaints & petitions",
        resourcesDesc: "Alongside anonymous civic documentation, these national and European bodies hold legal jurisdiction to investigate abuses.",
        footerDisclaimer: "Independent Civic Observatory — citizen initiative founded by Constantin Daniel exercising the right to petition (Art. 51 Constitution of Romania & EU Charter). Does not constitute formal legal advice."
      }
    };

    const STORAGE = {
      testimonies: "obs_civic_testimonies_v1",
      solidarity: "obs_civic_solidarity_v1",
      signatures: "obs_civic_signatures_v1",
      videos: "obs_civic_videos_v1",
      protestSupport: "obs_civic_protest_support_v1",
      instTracker: "obs_civic_inst_tracker_v1"
    };

    let currentLang = "ro";
    let currentRightsTab = "stop";
    let currentDosarTab = "fapte";
    let currentPromoChannel = "facebook";
    let currentDossierLang = "ro";
    let activeCountyFilter = "all";
    let activeVideoFilter = "all";
    let activeTimelineStep = 0;
    let timelinePlayTimer = null;
    let uploadMode = "file";
    let pendingLocalFile = null;
    let lastSubmittedReport = null;
    let lastEscTime = 0;
    const activeBlobUrls = new Map();

    const KINETIC_LINES = {
      ro: [
        "7h 30min reținut la Otopeni fără explicații legale",
        "4 agenți în uniformă te înconjoară când întrebi „În baza cărei legi?”",
        "Imaginile Body-Cam se șterg în 30 de zile — acționează acum!",
        "Uniforma trebuie să inspire încredere, nu teamă. Rupe tăcerea!"
      ],
      en: [
        "Held 7.5 hours at Otopeni Airport with no stated legal basis",
        "4 uniformed officers surround you for asking “Under which law?”",
        "Body-Cam footage is overwritten in 30 days — freeze evidence now!",
        "A uniform should inspire trust, not fear. Break the silence!"
      ]
    };

    const TIMELINE_LEGAL_BREAKDOWN = {
      ro: [
        { pct: 25, fact: "11:00 — Polițiștii ridică plăcuțele de înmatriculare, actele mașinii în leasing din Germania și permisul, invocând lipsa Cărții Verzi, deși vehiculul era asigurat.", law: "Conform Directivei UE 2009/103/CE, plăcuța de înmatriculare valabilă dintr-un stat membru UE (ex. Germania) face dovada asigurării RCA — măsura ridicării plăcuțelor este abuzivă." },
        { pct: 55, fact: "11:00 – 18:30 — Cetățeanul este ținut sub controlul poliției timp de 7 ore și jumătate (cu o singură întrerupere de o oră), în incertitudine și presiune continuă.", law: "Legea 218/2002 (Art. 36) limitează strict măsura conducerii/reținerii administrative la cazuri expres prevăzute de lege, cu proces-verbal detaliat privind ora exactă și motivul legal." },
        { pct: 80, fact: "Tentativă de încătușare și conducere la secție. La întrebarea calmă „Care este temeiul legal?”, sunt aduși încă 2 jandarmi — 4 agenți îl înconjoară timp de o oră.", law: "Legea 218/2002 (Art. 43) interzice folosirea cătușelor fără rezistență violentă sau pericol concret. Încercuirea unui cetățean pașnic care cere temeiul legal este intimidare." },
        { pct: 100, fact: "După refuzul de a preda numărul personal de telefon, agenții ridică vocea și amenință: „O să vină poliția acasă la tine și o să te ducă forțat la secție!”, apoi pleacă.", law: "Art. 296 Cod Penal (Purtare abuzivă) sancționează expres amenințările și intimidarea exercitate de un funcționar public în exercitarea atribuțiilor de serviciu." }
      ],
      en: [
        { pct: 25, fact: "11:00 — Officers confiscate German license plates, leased vehicle papers, and driver's license over the Green Card, despite valid insurance.", law: "Under EU Directive 2009/103/EC, valid license plates from an EU Member State serve as proof of motor insurance; seizing plates is unlawful." },
        { pct: 55, fact: "11:00 – 18:30 — Citizen kept under police control for 7.5 hours (with only one ~1-hour break) under continuous pressure and uncertainty.", law: "Law 218/2002 (Art. 36) strictly limits administrative holds to legally defined situations, requiring a written record with exact times and legal grounds." },
        { pct: 80, fact: "Attempted handcuffing and station transport. After calmly asking “What is the legal basis?”, 2 gendarmes arrive and 4 officers surround him for an hour.", law: "Law 218/2002 (Art. 43) bars handcuffing peaceful, cooperative citizens. Encircling a citizen asking for legal grounds is unlawful intimidation." },
        { pct: 100, fact: "After refusing to share his personal phone number, officers shout threats to raid his home and take him by force, then leave without legal explanations.", law: "Art. 296 Romanian Criminal Code (Abusive Conduct) criminalizes threats and intimidation by public officials acting in the line of duty." }
      ]
    };

    const EMERGENCY_ITEMS = {
      ro: [
        ["1. CERE IDENTITATEA & TEMEIUL LEGAL", "Spune calm: „Vă rog respectuos să îmi comunicați numele, gradul, unitatea și articolul de lege în baza căruia acționați.”"],
        ["2. PORNEȘTE FILMAREA ÎN SPAȚIU PUBLIC", "Art. 31 Constituție: ai dreptul legal să filmezi intervenția pe domeniul public cât timp nu obstrucționezi fizic polițistul."],
        ["3. NU PREDA TELEFONUL & NU DA NUMĂRUL PERSONAL", "Nu ești obligat să deblochezi telefonul sau să dai numărul personal sub presiune, fără un mandat judecătoresc."],
        ["4. ÎNCĂTUȘAREA FĂRĂ VIOLENȚĂ ESTE ABUZ (ART. 44)", "Spune clar (pe filmare): „Cooperez pașnic, nu opun rezistență și nu există niciun pericol care să justifice încătușarea.”"],
        ["5. NOTEAZĂ ORA & CERE BODY-CAM ÎN 30 ZILE", "Reține numărul autospecialei, ora exactă și martorii. Trimite cererea de conservare Body-Cam și depune plângere direct la Parchet."]
      ],
      en: [
        ["1. ASK FOR IDENTITY & LEGAL BASIS", "Say calmly: “Please state your full name, rank, unit, and the exact article of law authorizing this measure.”"],
        ["2. FILM THE PUBLIC-SPACE INTERACTION", "Art. 31 Constitution: filming officers on duty in public is lawful as long as you do not physically obstruct them."],
        ["3. DO NOT UNLOCK PHONE OR SHARE YOUR NUMBER", "You have no duty to unlock your phone or hand over your private number under intimidation without a judicial warrant."],
        ["4. HANDCUFFING WITHOUT THREAT IS UNLAWFUL (ART. 44)", "State clearly (on camera): “I am cooperating peacefully, not resisting, and pose no threat justifying handcuffs.”"],
        ["5. NOTE THE TIME & FREEZE BODY-CAM IN 30 DAYS", "Record patrol car plate, exact time, and witnesses. File a Body-Cam preservation request & report directly to the Prosecutor."]
      ]
    };

    const byId = (id) => document.getElementById(id);
    const loadJSON = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } };
    const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
    const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

    function showToast(msg) {
      const box = byId("toast-container");
      while (box.children.length >= 2) box.firstElementChild?.remove();
      const el = document.createElement("div");
      el.className = "toast";
      el.innerHTML = `<span aria-hidden="true">✦</span><span>${esc(msg)}</span>`;
      box.appendChild(el);
      setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.25s"; setTimeout(() => el.remove(), 260); }, 3200);
    }

    function animateCounter(el, target) {
      if (!el) return;
      const from = parseInt(el.textContent, 10);
      const startVal = Number.isFinite(from) ? from : 0;
      if (startVal === target) { el.textContent = String(target); return; }
      const duration = 420;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(startVal + (target - startVal) * eased));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function downloadFile(filename, content, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
    }

    function toInitials(name) {
      const parts = name.trim().split(/\s+/).filter(Boolean);
      return parts.length ? parts.map((p) => `${p[0].toUpperCase()}.`).join("") : "C.A.";
    }

    const getCatLabel = (id, l = currentLang) => (ABUSE_CATEGORIES.find((c) => c.id === id) || {})[l] || id;
    const getUnitLabel = (id, l = currentLang) => (UNIT_TYPES.find((u) => u.id === id) || {})[l] || id;
    const getCompLabel = (id, l = currentLang) => (COMPLAINT_STATUSES.find((s) => s.id === id) || {})[l] || id;
    const getUserTestimonies = () => loadJSON(STORAGE.testimonies, []);
    const getAllTestimonies = () => [...getUserTestimonies(), ...SAMPLE_TESTIMONIES];
    const getSignatures = () => loadJSON(STORAGE.signatures, [{ displayName: "Constantin Daniel (Inițiator)", location: "Otopeni / România", date: "2026-11-30" }]);

    // REAL DELIVERY ON GITHUB PAGES VIA WEB3FORMS
    async function sendToWeb3Forms(payload) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...payload })
        });
        const data = await res.json();
        return Boolean(res.ok && data.success);
      } catch {
        return false;
      }
    }

    /* ================= HERO SPOTLIGHT & SCROLL REVEAL ================= */
    function initDynamicMotion() {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const hero = byId("hero-section");
      if (hero && !reduced) {
        hero.addEventListener("pointermove", (e) => {
          const rect = hero.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          hero.style.setProperty("--mx", `${x.toFixed(1)}%`);
          hero.style.setProperty("--my", `${y.toFixed(1)}%`);
        }, { passive: true });
      }

      // Live Hero Radar & Signal Telemetry Canvas
      initHeroRadarCanvas(reduced);
      initKineticRotator(reduced);
      initCardSpotlight(reduced);

      const revealEls = document.querySelectorAll(".reveal");
      const revealAboveViewport = () => {
        const bottom = window.innerHeight + 40;
        revealEls.forEach((el) => {
          if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= bottom) {
            el.classList.add("is-visible");
          }
        });
      };

      if (!reduced && "IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.05, rootMargin: "0px 0px 40px 0px" });
        revealEls.forEach((el) => io.observe(el));
        window.addEventListener("hashchange", () => setTimeout(revealAboveViewport, 120));
        window.addEventListener("scroll", revealAboveViewport, { passive: true });
        revealAboveViewport();
      } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
      }
    }

    function initScrollSpyAndChrome() {
      const masthead = byId("masthead");
      const dock = byId("floating-dock");
      const progressBar = byId("read-progress-bar");
      const sectionIds = ["marturia-mea", "protest-public", "dosar-public", "videouri", "drepturi", "raporteaza", "generator-legal", "arhiva", "petitie", "kit-promovare", "resurse"];
      const sections = sectionIds.map((id) => byId(id)).filter(Boolean);
      const navLinks = document.querySelectorAll(".nav-links a, .mobile-drawer a");

      function onScroll() {
        const y = window.scrollY;
        const h = document.documentElement;
        const max = Math.max(1, h.scrollHeight - window.innerHeight);
        progressBar.style.width = `${Math.min(100, (y / max) * 100)}%`;

        masthead.classList.toggle("scrolled", y > 24);
        dock.classList.toggle("visible", y > 440);

        let activeId = "";
        const offset = y + 150;
        sections.forEach((sec) => {
          if (sec.offsetTop <= offset) activeId = sec.id;
        });
        navLinks.forEach((a) => {
          const href = a.getAttribute("href");
          const isActive = Boolean(activeId && href === `#${activeId}`);
          a.classList.toggle("active", isActive);
          if (isActive) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      byId("back-to-top-btn").addEventListener("click", () => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      });

      // Double-ESC Quick Exit safety shortcut (single ESC closes open modals first)
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          const emModal = byId("emergency-modal");
          if (emModal && !emModal.hidden) { closeEmergencyModal(); return; }
          const modal = byId("cinema-modal");
          if (modal && !modal.hidden) { closeCinemaModal(); return; }
          const now = Date.now();
          if (now - lastEscTime < 750) {
            window.location.replace("https://www.google.com");
          } else {
            lastEscTime = now;
          }
        }
      });
    }

    function initHeroRadarCanvas(reduced) {
      const canvas = byId("hero-radar-canvas");
      const hero = byId("hero-section");
      if (!canvas || !hero) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let w = 0, h = 0, visible = true, rafId = 0;
      let mouse = { x: -999, y: -999 };
      const nodes = Array.from({ length: 34 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00038,
        vy: (Math.random() - 0.5) * 0.00038,
        r: 1.4 + Math.random() * 2.1,
        hot: Math.random() > 0.72
      }));

      function resize() {
        const rect = hero.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = rect.width; h = rect.height;
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener("resize", resize, { passive: true });
      hero.addEventListener("pointermove", (e) => {
        const rect = hero.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { mouse.x = -999; mouse.y = -999; });

      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          visible = Boolean(entries[0]?.isIntersecting);
          if (visible && !rafId && !reduced) rafId = requestAnimationFrame(draw);
        }, { threshold: 0.01 }).observe(hero);
      }

      function draw(t) {
        rafId = 0;
        if (!visible) return;
        ctx.clearRect(0, 0, w, h);

        // Pulsing radar rings centered near top-right investigative focal point
        const cx = w * 0.74, cy = h * 0.42;
        const maxR = Math.max(w, h) * 0.45;
        for (let i = 0; i < 3; i++) {
          const prog = (((t || 0) * 0.00022) + i * 0.33) % 1;
          const rad = 40 + prog * maxR;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(244, 63, 94, ${(1 - prog) * 0.17})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Update and draw network nodes + connections
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (!reduced) {
            n.x += n.vx; n.y += n.vy;
            if (n.x < 0 || n.x > 1) n.vx *= -1;
            if (n.y < 0 || n.y > 1) n.vy *= -1;
          }
          const px = n.x * w, py = n.y * h;
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const mx = m.x * w, my = m.y * h;
            const dist = Math.hypot(px - mx, py - my);
            if (dist < 145) {
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(mx, my);
              ctx.strokeStyle = `rgba(248, 113, 113, ${(1 - dist / 145) * 0.16})`;
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
          const mDist = Math.hypot(px - mouse.x, py - mouse.y);
          if (mDist < 170) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - mDist / 170) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(px, py, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.hot ? "rgba(244, 63, 94, 0.72)" : "rgba(226, 232, 240, 0.35)";
          ctx.fill();
        }

        if (!reduced) rafId = requestAnimationFrame(draw);
      }
      draw(0);
    }

    function initKineticRotator(reduced) {
      const el = byId("kinetic-rotator-text");
      if (!el) return;
      let idx = 0;
      const update = () => {
        const list = KINETIC_LINES[currentLang] || KINETIC_LINES.ro;
        idx = idx % list.length;
        el.textContent = list[idx];
      };
      update();
      if (reduced) return;
      setInterval(() => {
        el.classList.add("fade-out");
        setTimeout(() => {
          idx += 1;
          update();
          el.classList.remove("fade-out");
        }, 280);
      }, 3600);
    }

    function initCardSpotlight(reduced) {
      if (reduced) return;
      document.addEventListener("pointermove", (e) => {
        const card = e.target.closest(".card, .kpi-card, .testimony-card, .resource-card, .video-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--cx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--cy", `${e.clientY - rect.top}px`);
      }, { passive: true });
    }

    function spawnSparkBurst(originEl) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !originEl) return;
      const rect = originEl.getBoundingClientRect();
      const ox = rect.left + rect.width / 2;
      const oy = rect.top + rect.height / 2;
      const colors = ["#f43f5e", "#fbbf24", "#34d399", "#fda4af", "#ffffff"];
      for (let i = 0; i < 14; i++) {
        const p = document.createElement("span");
        p.className = "spark-particle";
        const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
        const dist = 34 + Math.random() * 44;
        p.style.left = `${ox}px`;
        p.style.top = `${oy}px`;
        p.style.background = colors[i % colors.length];
        p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        p.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 750);
      }
    }

    function setTimelineStep(idx) {
      const steps = document.querySelectorAll("#story-timeline .tl-step");
      const list = TIMELINE_LEGAL_BREAKDOWN[currentLang] || TIMELINE_LEGAL_BREAKDOWN.ro;
      activeTimelineStep = Math.max(0, Math.min(list.length - 1, idx));
      steps.forEach((s, i) => s.classList.toggle("active", i === activeTimelineStep));
      const item = list[activeTimelineStep];
      const bar = byId("duration-bar-fill");
      if (bar) bar.style.width = `${item.pct}%`;
      const spot = byId("timeline-spotlight");
      if (spot) {
        const factHead = currentLang === "en" ? `PHASE 0${activeTimelineStep + 1} • WHAT HAPPENED` : `ETAPA 0${activeTimelineStep + 1} • CE S-A ÎNTÂMPLAT`;
        const lawHead = currentLang === "en" ? "LEGAL ANALYSIS • WHAT THE LAW SAYS" : "ANALIZĂ JURIDICĂ • CE SPUNE LEGEA";
        spot.innerHTML = `
          <div class="tl-spot-col"><strong>${esc(factHead)}</strong><p>${esc(item.fact)}</p></div>
          <div class="tl-spot-col law"><strong>⚖️ ${esc(lawHead)}</strong><p>${esc(item.law)}</p></div>
        `;
      }
    }

    function renderEmergencyCards() {
      const items = EMERGENCY_ITEMS[currentLang] || EMERGENCY_ITEMS.ro;
      const box = byId("emergency-cards");
      if (!box) return;
      box.innerHTML = items.map(([head, body]) => `
        <div class="emergency-card">
          <strong>${esc(head)}</strong>
          <p>${esc(body)}</p>
        </div>
      `).join("");
    }

    let emergencyReturnFocus = null;

    function openEmergencyModal() {
      emergencyReturnFocus = document.activeElement;
      renderEmergencyCards();
      byId("emergency-modal").hidden = false;
      document.body.style.overflow = "hidden";
      byId("emergency-close-btn").focus();
    }

    function closeEmergencyModal() {
      byId("emergency-modal").hidden = true;
      document.body.style.overflow = "";
      if (emergencyReturnFocus instanceof HTMLElement) emergencyReturnFocus.focus();
      emergencyReturnFocus = null;
    }

    /* ================= VIDEO HUB (INDEXEDDB + EMBEDS + CINEMA MODAL) ================= */
    function openVideoDB() {
      return new Promise((resolve, reject) => {
        if (!("indexedDB" in window)) { reject(new Error("No IndexedDB")); return; }
        const req = indexedDB.open("obs_civic_video_db", 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains("blobs")) db.createObjectStore("blobs");
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function saveVideoBlob(id, file) {
      const db = await openVideoDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction("blobs", "readwrite");
        tx.objectStore("blobs").put(file, id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    }

    async function getVideoBlob(id) {
      try {
        const db = await openVideoDB();
        return await new Promise((resolve, reject) => {
          const tx = db.transaction("blobs", "readonly");
          const req = tx.objectStore("blobs").get(id);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
      } catch {
        return null;
      }
    }

    async function deleteVideoBlob(id) {
      try {
        const db = await openVideoDB();
        await new Promise((resolve) => {
          const tx = db.transaction("blobs", "readwrite");
          tx.objectStore("blobs").delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      } catch {}
    }

    function isSafeVideoUrl(url) {
      const u = String(url || "").trim();
      if (!u) return false;
      if (/^(https?:\/\/|videos\/|\.\/videos\/)/i.test(u)) return true;
      return false;
    }

    function parseVideoSource(url) {
      const clean = String(url || "").trim();
      // YouTube (watch, youtu.be, shorts, embed)
      const ytMatch = clean.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
      if (ytMatch) {
        const isShort = /youtube\.com\/shorts\//i.test(clean);
        return {
          kind: "iframe",
          embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0`,
          platform: isShort ? "YouTube Shorts" : "YouTube",
          inferredFormat: isShort ? "vertical" : "horizontal"
        };
      }
      // Vimeo
      const vimeoMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      if (vimeoMatch) {
        return {
          kind: "iframe",
          embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
          platform: "Vimeo",
          inferredFormat: "horizontal"
        };
      }
      // TikTok
      const ttMatch = clean.match(/tiktok\.com\/.*\/video\/(\d+)/);
      if (ttMatch) {
        return {
          kind: "iframe",
          embedUrl: `https://www.tiktok.com/embed/v2/${ttMatch[1]}`,
          platform: "TikTok",
          inferredFormat: "vertical"
        };
      }
      // Direct HTML5 video file or relative videos/ path
      if (/\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(clean) || /^(\.\/)?videos\//i.test(clean)) {
        return { kind: "native", src: clean, platform: "MP4", inferredFormat: "auto" };
      }
      return { kind: "external", href: clean, platform: "Link Video", inferredFormat: "horizontal" };
    }

    const getUserVideos = () => loadJSON(STORAGE.videos, []);
    const getAllVideos = () => [...getUserVideos(), ...DEFAULT_VIDEOS];

    function getVideoCatLabel(cat) {
      const map = {
        cazuri: { ro: "Cazuri & Mărturii", en: "Cases & Testimonies" },
        drepturi: { ro: "Drepturile Tale", en: "Know Your Rights" },
        dovezi: { ro: "Dovezi / Comunitate", en: "Evidence / Community" }
      };
      return (map[cat] || map.dovezi)[currentLang] || cat;
    }

    let cinemaReturnFocus = null;

    function openCinemaModal(videoItem, resolvedSrc) {
      const modal = byId("cinema-modal");
      const stage = byId("cinema-stage");
      const titleEl = byId("cinema-title");
      const capEl = byId("cinema-caption");

      titleEl.textContent = currentLang === "en" && videoItem.titleEn ? videoItem.titleEn : videoItem.title;
      capEl.textContent = (currentLang === "en" && videoItem.descEn ? videoItem.descEn : videoItem.desc) || "";
      cinemaReturnFocus = document.activeElement;

      if (videoItem.source === "indexeddb") {
        stage.innerHTML = `<video controls autoplay playsinline src="${esc(resolvedSrc)}"></video>`;
      } else if (videoItem.source === "local-path") {
        const sources = `<source src="${esc(resolvedSrc)}" type="video/mp4">${videoItem.fallbackUrl ? `<source src="${esc(videoItem.fallbackUrl)}" type="video/mp4">` : ""}`;
        stage.innerHTML = `<video controls autoplay playsinline>${sources}</video>`;
      } else {
        const parsed = parseVideoSource(videoItem.url);
        if (parsed.kind === "native") {
          stage.innerHTML = `<video controls autoplay playsinline src="${esc(parsed.src)}"></video>`;
        } else if (parsed.kind === "iframe") {
          stage.innerHTML = `<iframe src="${esc(parsed.embedUrl)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
        } else {
          stage.innerHTML = `<div class="video-external-fallback"><span>🎬</span><p>${esc(videoItem.url)}</p><a class="btn btn-crimson btn-sm" href="${esc(videoItem.url)}" target="_blank" rel="noopener noreferrer">${currentLang === "en" ? "Open video in new tab ↗" : "Deschide videoul în filă nouă ↗"}</a></div>`;
        }
      }
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      byId("cinema-close-btn").focus();
    }

    function closeCinemaModal() {
      const modal = byId("cinema-modal");
      byId("cinema-stage").innerHTML = "";
      modal.hidden = true;
      document.body.style.overflow = "";
      if (cinemaReturnFocus instanceof HTMLElement) cinemaReturnFocus.focus();
      cinemaReturnFocus = null;
    }

    async function renderVideos() {
      const grid = byId("videos-grid");
      if (!grid) return;

      const all = getAllVideos();
      const filtered = activeVideoFilter === "all" ? all : all.filter((v) => v.category === activeVideoFilter);

      byId("videos-count-label").textContent = currentLang === "en"
        ? `${filtered.length} ${filtered.length === 1 ? "video" : "videos"}`
        : `${filtered.length} ${filtered.length === 1 ? "video" : "videouri"}`;

      grid.classList.toggle("single-video", filtered.length === 1);

      if (!filtered.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">${currentLang === "en" ? "No videos in this category yet. Click “+ Add Video” above to add one!" : "Nu există încă videouri în această categorie. Apasă „+ Adaugă video” mai sus pentru a adăuga unul!"}</div>`;
        return;
      }

      // Resolve any IndexedDB blobs first
      const resolvedMap = new Map();
      for (const item of filtered) {
        if (item.source === "indexeddb") {
          if (activeBlobUrls.has(item.id)) {
            resolvedMap.set(item.id, activeBlobUrls.get(item.id));
          } else {
            const blob = await getVideoBlob(item.id);
            if (blob) {
              const objUrl = URL.createObjectURL(blob);
              activeBlobUrls.set(item.id, objUrl);
              resolvedMap.set(item.id, objUrl);
            }
          }
        } else {
          resolvedMap.set(item.id, item.url);
        }
      }

      grid.innerHTML = filtered.map((item) => {
        const title = currentLang === "en" && item.titleEn ? item.titleEn : item.title;
        const desc = currentLang === "en" && item.descEn ? item.descEn : (item.desc || "");
        const resolved = resolvedMap.get(item.id) || "";
        let mediaHtml = "";
        let platformLabel = "VIDEO";
        let isVertical = item.format === "vertical";

        if (item.source === "indexeddb") {
          platformLabel = currentLang === "en" ? "LOCAL FILE" : "FIȘIER LOCAL";
          mediaHtml = resolved
            ? `<video controls playsinline preload="metadata" src="${esc(resolved)}"></video>`
            : `<div class="video-external-fallback"><span>⚠️</span><p>${currentLang === "en" ? "Local file unavailable in this browser session." : "Fișierul local nu mai este disponibil în acest browser."}</p></div>`;
        } else if (item.source === "local-path") {
          platformLabel = "MP4 • 9:16";
          const sources = `<source src="${esc(resolved)}" type="video/mp4">${item.fallbackUrl ? `<source src="${esc(item.fallbackUrl)}" type="video/mp4">` : ""}`;
          mediaHtml = `<video controls playsinline preload="metadata">${sources}</video>`;
        } else {
          const parsed = parseVideoSource(item.url);
          platformLabel = parsed.platform.toUpperCase();
          if (item.format === "auto" && parsed.inferredFormat === "vertical") isVertical = true;
          if (parsed.kind === "native") {
            mediaHtml = `<video controls playsinline preload="metadata" src="${esc(parsed.src)}"></video>`;
          } else if (parsed.kind === "iframe") {
            mediaHtml = `<iframe src="${esc(parsed.embedUrl)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen title="${esc(title)}"></iframe>`;
          } else {
            mediaHtml = `<div class="video-external-fallback"><span>🎬</span><p>${currentLang === "en" ? "External video link" : "Link video extern"}</p><a class="btn btn-crimson btn-sm" href="${esc(parsed.href)}" target="_blank" rel="noopener noreferrer">${currentLang === "en" ? "Watch Video ↗" : "Deschide Video ↗"}</a></div>`;
          }
        }

        const badge = item.isDefault
          ? `<span class="badge badge-real">${currentLang === "en" ? "Campaign" : "Campanie"}</span>`
          : `<span class="badge badge-sample">${currentLang === "en" ? "Added by you" : "Adăugat de tine"}</span>`;

        return `
          <article class="video-card ${item.isDefault ? "" : "user-video"}" data-video-id="${esc(item.id)}">
            <div class="video-stage ${isVertical ? "is-vertical" : ""}">
              <div class="video-stage-badges">
                <span class="video-pill-tag">${esc(platformLabel)}</span>
                <button type="button" class="video-cinema-btn" data-cinema-id="${esc(item.id)}">⛶ ${currentLang === "en" ? "Cinema" : "Mare"}</button>
              </div>
              ${mediaHtml}
            </div>
            <div class="video-body">
              <div>
                <div class="video-meta-row">
                  ${badge}
                  <span class="badge badge-cat">${esc(getVideoCatLabel(item.category))}</span>
                </div>
                <h3>${esc(title)}</h3>
                ${desc ? `<p>${esc(desc)}</p>` : ""}
                ${item.tags ? `<div class="video-tags">${esc(item.tags)}</div>` : ""}
              </div>
              <div class="video-card-actions">
                <button type="button" class="video-mini-btn" data-copy-vid-id="${esc(item.id)}">📋 ${currentLang === "en" ? "Copy text" : "Copiază text"}</button>
                ${item.isDefault ? `<a class="video-mini-btn" href="${esc(item.url)}" download>⬇ MP4</a>` : `<button type="button" class="video-mini-btn danger" data-del-vid-id="${esc(item.id)}">🗑 ${currentLang === "en" ? "Remove" : "Șterge"}</button>`}
              </div>
            </div>
          </article>
        `;
      }).join("");

      // Auto-detect orientation for native <video> with format === "auto"
      grid.querySelectorAll(".video-card").forEach((card) => {
        const vidEl = card.querySelector("video");
        const item = filtered.find((v) => v.id === card.dataset.videoId);
        if (vidEl && item) {
          vidEl.addEventListener("loadedmetadata", () => {
            if (item.format === "auto" && vidEl.videoHeight > vidEl.videoWidth) {
              card.querySelector(".video-stage")?.classList.add("is-vertical");
            }
          });
          vidEl.addEventListener("error", () => {
            const stage = card.querySelector(".video-stage");
            if (stage && !stage.querySelector(".video-external-fallback")) {
              stage.innerHTML = `<div class="video-external-fallback"><span>🎞️</span><p>${currentLang === "en" ? "Video file not found at this path. Add a YouTube/TikTok link or upload a local file above." : "Fișierul video nu este încărcat la această cale. Încarcă-l local sau folosește un link YouTube/TikTok."}</p></div>`;
            }
          });
        }
      });

      // Cinema buttons
      grid.querySelectorAll("[data-cinema-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = filtered.find((v) => v.id === btn.dataset.cinemaId);
          if (item) openCinemaModal(item, resolvedMap.get(item.id) || item.url);
        });
      });

      // Copy description + link
      grid.querySelectorAll("[data-copy-vid-id]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const item = filtered.find((v) => v.id === btn.dataset.copyVidId);
          if (!item) return;
          const t = currentLang === "en" && item.titleEn ? item.titleEn : item.title;
          const d = currentLang === "en" && item.descEn ? item.descEn : (item.desc || "");
          const payload = `${t}\n\n${d}${item.tags ? `\n\n${item.tags}` : ""}\n${SITE_URL}`;
          try { await navigator.clipboard.writeText(payload); } catch {}
          showToast(currentLang === "en" ? "Video description copied!" : "Descrierea videoului a fost copiată!");
        });
      });

      // Delete user-added video
      grid.querySelectorAll("[data-del-vid-id]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.delVidId;
          const list = getUserVideos();
          const target = list.find((v) => v.id === id);
          if (target?.source === "indexeddb") {
            await deleteVideoBlob(id);
            if (activeBlobUrls.has(id)) {
              URL.revokeObjectURL(activeBlobUrls.get(id));
              activeBlobUrls.delete(id);
            }
          }
          saveJSON(STORAGE.videos, list.filter((v) => v.id !== id));
          renderVideos();
          showToast(currentLang === "en" ? "Video removed from gallery." : "Videoul a fost șters din galerie.");
        });
      });
    }

    /* ================= SHARE LINKS ================= */
    function initShareBar() {
      const textRo = "Nu ești singur — Observator Civic adună mărturii anonime, ghid de drepturi și petiția națională & UE împotriva abuzurilor poliției: ";
      const encUrl = encodeURIComponent(SITE_URL);
      const encMsg = encodeURIComponent(textRo + SITE_URL);
      if (byId("share-wa")) {
        byId("share-wa").href = `https://wa.me/?text=${encMsg}`;
        byId("share-tg").href = `https://t.me/share/url?url=${encUrl}&text=${encodeURIComponent(textRo)}`;
        byId("share-x").href = `https://x.com/intent/post?text=${encodeURIComponent(textRo)}&url=${encUrl}`;
        byId("share-li").href = `https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`;
        byId("share-copy").addEventListener("click", async () => {
          try { await navigator.clipboard.writeText(SITE_URL); } catch {}
          showToast(currentLang === "en" ? "Platform link copied!" : "Linkul platformei a fost copiat!");
        });
      }

      const protestShareMsg = "PROTEST PUBLIC: Când ceri respectarea legii, nu ar trebui să fii amenințat de cei care trebuie să o aplice! (22 iulie 2026, Otopeni) — ";
      const protestUrl = `${SITE_URL}#protest-public`;
      if (byId("protest-share-wa")) {
        byId("protest-share-wa").href = `https://wa.me/?text=${encodeURIComponent(protestShareMsg + protestUrl)}`;
        byId("protest-share-fb").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(protestUrl)}`;
        byId("protest-share-x").href = `https://x.com/intent/post?text=${encodeURIComponent(protestShareMsg)}&url=${encodeURIComponent(protestUrl)}`;
      }
    }

    function buildProtestPlainText(lang) {
      if (lang === "en") {
        return `PUBLIC PROTEST: When you ask for the law to be respected, you should not be threatened by those sworn to enforce it!

22 July 2026. Otopeni Airport. An experience no citizen should ever endure in a state that claims to be democratic.

I was driving a leased car belonging to the German company where I worked. During a check, police officers decided to confiscate the vehicle's license plates and documents, citing the absence of the Green Card which I did not have with me at that moment. The vehicle, however, was insured.

Approximately seven and a half hours of control, checks, and uncertainty followed, between 11:00 and 18:30, with only a single break of about one hour.

Yet what outraged me most was not merely the measure taken regarding the car.

After retaining my driver's license and vehicle papers, officers attempted to handcuff me and take me to the station. I had only one question: What is the legal basis?

Instead of a clear answer, they called in two gendarmes. Four officers surrounded me for roughly an hour.

I refused to give in to intimidation. I kept asking for explanations. Then they demanded my phone number. I refused to provide it.

Their reply was hard to believe:
"The police will come to your home and take you to the station by force!"

After making this threat, they left.

I still ask myself today: since when has asking about the legal grounds of a police measure become a reason to intimidate a citizen?

I do not claim any citizen should be above the law. On the contrary! That is precisely why I believe those wearing a uniform must not be above it either.

A police officer has authority, but authority does not mean unlimited power. A uniform does not replace the law, and a badge does not turn intimidation into lawful procedure.

A citizen has the right to ask. The right to receive explanations. The right to challenge a measure they consider unlawful. And the right to be treated with dignity, even when suspected of breaking the law.

I am not asking for privileges. I am not asking for special treatment. I am not asking for officers to be judged before the facts are verified.

I am asking for something much simpler: transparency, accountability, and respect for the law by those entrusted with enforcing it.

I request an independent review of how the 22 July 2026 intervention was conducted, the legality of seizing the documents and license plates, the attempt to handcuff and take me to the station, and the threats made against me.

I do not want a personal vendetta. I want answers and accountability.

Because in a state governed by the rule of law, a uniform should inspire trust, not fear.

And if a citizen must fear asking a police officer "under which law?", then the problem goes far beyond the experience of one individual.

The law must be respected by everyone. Including those who enforce it.

— Constantin Daniel | ${SITE_URL}#protest-public`;
      }

      return `PROTEST PUBLIC: Când ceri respectarea legii, nu ar trebui să fii amenințat de cei care trebuie să o aplice!

22 iulie 2026. Aeroportul Otopeni. O experiență pe care nu ar trebui să o trăiască niciun cetățean într-un stat care se pretinde democratic.

Mă aflam la volanul unui autoturism în leasing, aparținând companiei germane la care lucram. În urma unui control, polițiștii au decis să îmi ridice plăcuțele de înmatriculare și documentele mașinii, invocând lipsa Cărții Verzi pe care nu o aveam atunci asupra mea. Autoturismul era însă asigurat.

Au urmat aproximativ șapte ore și jumătate de control, verificări și incertitudine, între orele 11:00 și 18:30, cu o singură pauză de aproximativ o oră.

Dar ceea ce m-a revoltat cel mai mult nu a fost doar măsura luată asupra mașinii.

După ce mi-au reținut permisul și documentele autoturismului, polițiștii au încercat să mă încătușeze și să mă conducă la secție. Am avut o singură întrebare: Care este temeiul legal?

În locul unui răspuns clar, au chemat încă doi jandarmi. Patru oameni m-au înconjurat timp de aproximativ o oră.

Am refuzat să cedez intimidării. Am continuat să cer explicații. Apoi mi-au solicitat numărul de telefon. Am refuzat să îl comunic.

Replica lor a fost greu de crezut:
„O să vină poliția acasă la tine și o să te ducă forțat la secție!”

După această amenințare, au plecat.

Mă întreb și astăzi: de când a devenit o întrebare despre temeiul legal al unei măsuri de poliție un motiv pentru intimidarea unui cetățean?

Nu susțin că un cetățean trebuie să fie deasupra legii. Dimpotrivă! Tocmai de aceea cred că nici cei care poartă uniformă nu trebuie să fie deasupra ei.

Un polițist are autoritate, dar autoritatea nu înseamnă putere nelimitată. O uniformă nu înlocuiește legea, iar legitimația nu transformă intimidarea într-o procedură legală.

Un cetățean are dreptul să întrebe. Are dreptul să primească explicații. Are dreptul să conteste o măsură pe care o consideră nelegală. Și are dreptul să fie tratat cu demnitate, chiar și atunci când este suspectat că a încălcat legea.

Nu cer privilegii. Nu cer tratament special. Nu cer ca polițiștii să fie judecați înainte de verificarea faptelor.

Cer ceva mult mai simplu: transparență, responsabilitate și respectarea legii de către cei care au primit autoritatea de a o aplica.

Solicit verificarea independentă a modului în care s-a desfășurat intervenția din 22 iulie 2026, a legalității ridicării documentelor și plăcuțelor de înmatriculare, a încercării de încătușare și conducere la secție, precum și a amenințărilor adresate.

Nu vreau o vendetă personală. Vreau răspunsuri și responsabilitate.

Pentru că, într-un stat de drept, uniforma ar trebui să inspire încredere, nu teamă.

Iar dacă un cetățean trebuie să se teamă să întrebe un polițist „în baza cărei legi?”, atunci problema depășește cu mult experiența unui singur om.

Legea trebuie respectată de toți. Inclusiv de cei care o aplică.

— Constantin Daniel | ${SITE_URL}#protest-public`;
    }

    function renderProtestSupport() {
      const supported = Boolean(loadJSON(STORAGE.protestSupport, false));
      const baseCount = Math.max(1, getSignatures().length);
      const total = baseCount + (supported ? 1 : 0);
      const btn = byId("protest-support-btn");
      if (!btn) return;
      btn.classList.toggle("active", supported);
      byId("protest-support-label").textContent = supported
        ? (currentLang === "en" ? "You support this protest" : "Susții acest protest")
        : (currentLang === "en" ? "I support this protest" : "Susțin acest protest");
      byId("protest-support-count").textContent = String(total);
    }

    /* ================= DOSAR PUBLIC (FAPTE / ÎNTREBĂRI / INSTITUȚII) ================= */
    const DEFAULT_INST_TRACKER = [
      { id: "inst-bodycam", title: "Cerere urgentă conservare Body-Cam & CCTV (Otopeni)", titleEn: "Urgent Body-Cam & CCTV Preservation Request (Otopeni)", inst: "Poliția Transporturi Aeroport Otopeni / IGPR", status: "ready", note: "Model pregătit în generatorul juridic — așteaptă confirmarea numărului de înregistrare.", noteEn: "Prepared in legal generator — awaiting official registration number." },
      { id: "inst-parchet", title: "Plângere penală — Art. 296 & Art. 297 Cod Penal", titleEn: "Criminal Complaint — Art. 296 & Art. 297 Criminal Code", inst: "Parchetul de pe lângă Judecătoria Buftea / Tribunal", status: "ready", note: "Solicită verificarea independentă a ridicării plăcuțelor, încercuirii și amenințărilor.", noteEn: "Requests independent prosecutor inquiry into plate seizure, encirclement, and threats." },
      { id: "inst-avp", title: "Sesizare oficială încălcare drepturi constituționale", titleEn: "Formal Constitutional Rights Complaint", inst: "Instituția Avocatul Poporului (petitii@avp.ro)", status: "ready", note: "Verificare independentă privind proporționalitatea și respectarea Legii 218/2002.", noteEn: "Independent review on proportionality and compliance with Law 218/2002." },
      { id: "inst-peti", title: "Petiție Europeană (Directiva 2009/103/CE & Carta UE)", titleEn: "European Petition (EU Directive 2009/103/EC & EU Charter)", inst: "Comisia PETI — Parlamentul European", status: "ready", note: "Colectare semnături și mărturii anonime pentru dosarul bilingv RO/EN.", noteEn: "Collecting signatures and anonymous testimonies for bilingual RO/EN submission." }
    ];

    const DOSAR_FACTS = {
      ro: {
        verified: [
          ["Data & locul incidentului", "22 iulie 2026, Aeroportul Internațional Henri Coandă (Otopeni), în intervalul 11:00 – 18:30 (aprox. 7h 30min, cu o singură întrerupere de ~1 oră)."],
          ["Vehiculul & asigurarea", "Autoturism în leasing aparținând companiei germane la care lucra inițiatorul; vehiculul era asigurat, dar Cartea Verde nu era asupra șoferului în format fizic/electronic."],
          ["Măsurile aplicate pe loc", "Ridicarea plăcuțelor de înmatriculare, a documentelor autoturismului și reținerea permisului de conducere."],
          ["Încercuirea & cererea telefonului", "Tentativă de încătușare; după solicitarea temeiului legal, au venit încă 2 jandarmi (4 agenți timp de ~1 oră). Refuzul predării numărului personal de telefon."]
        ],
        pending: [
          ["Temeiul legal invocat pentru plăcuțe", "Necesită răspuns oficial scris: în baza cărui text legal au fost ridicate plăcuțele unui vehicul UE asigurat (raportat la Directiva 2009/103/CE)?"],
          ["Existența imaginilor Body-Cam & CCTV", "Necesită confirmare oficială dacă agenții au pornit camerele corporale și dacă imaginile din Aeroportul Otopeni au fost conservate."],
          ["Proporționalitatea tentativei de încătușare", "Necesită verificare independentă în raport cu Art. 43 din Legea 218/2002, în absența oricărei rezistențe violente."],
          ["Evaluarea amenințărilor raportate", "Necesită anchetă de către Parchet (nu de către aceeași secție) privind afirmația „o să vină poliția acasă la tine și o să te ducă forțat la secție”."]
        ]
      },
      en: {
        verified: [
          ["Date & location", "22 July 2026, Henri Coandă International Airport (Otopeni), between 11:00 and 18:30 (~7.5 hours, with a single ~1-hour break)."],
          ["Vehicle & insurance", "Leased vehicle from the initiator's German employer; insured vehicle, though the Green Card was not carried in physical/electronic format at that moment."],
          ["Immediate measures taken", "Confiscation of license plates, vehicle registration documents, and retention of driver's license."],
          ["Encirclement & phone demand", "Attempted handcuffing; after asking for legal grounds, 2 gendarmes arrived (4 officers for ~1 hour). Personal phone number refused."]
        ],
        pending: [
          ["Exact legal grounds for plate seizure", "Requires official written answer on the legal basis used to seize plates of an insured EU vehicle (EU Directive 2009/103/EC)."],
          ["Body-Cam & Airport CCTV footage", "Requires official confirmation whether officers activated body-worn cameras and whether Otopeni CCTV footage was preserved."],
          ["Proportionality of handcuffing attempt", "Requires independent review under Art. 43 Law 218/2002 given the absence of violence or active resistance."],
          ["Review of reported verbal threats", "Requires independent Prosecutor investigation (Art. 296 Criminal Code) into the threat to raid the citizen's home."]
        ]
      }
    };

    const LEGAL_QUESTIONS = {
      ro: [
        { q: "1. Care a fost temeiul legal exact pentru ridicarea plăcuțelor unui vehicul UE asigurat?", ref: "Raportat la Directiva UE 2009/103/CE, potrivit căreia plăcuța valabilă dintr-un stat membru UE face dovada asigurării obligatorii RCA." },
        { q: "2. Ce dispoziție legală justifică ținerea unui cetățean la control timp de aproximativ 7 ore și jumătate?", ref: "Raportat la Art. 36 din Legea 218/2002 și obligația de proporționalitate și consemnare exactă în proces-verbal." },
        { q: "3. Ce pericol concret a justificat tentativa de încătușare a unui cetățean care a cooperat pașnic?", ref: "Art. 43 din Legea 218/2002 limitează strict folosirea cătușelor la rezistență activă, comportament violent sau pericol real de fugă." },
        { q: "4. De ce întrebarea „Care este temeiul legal?” a dus la chemarea a încă 2 jandarmi și încercuire timp de o oră?", ref: "Art. 41 din Legea 218/2002 obligă polițistul să comunice clar identitatea și motivul legal al măsurii dispuse." },
        { q: "5. Au fost pornite camerele Body-Cam și conservate imaginile CCTV din Aeroportul Otopeni (22.07.2026, 11:00–18:30)?", ref: "Înregistrările audio-video elimină orice dubiu și protejează deopotrivă cetățeanul și polițiștii corecți." }
      ],
      en: [
        { q: "1. What exact legal article authorized seizing license plates of an insured EU-registered vehicle?", ref: "In light of EU Directive 2009/103/EC, under which valid EU member-state plates serve as proof of motor insurance." },
        { q: "2. Which legal provision justifies keeping a citizen under police control for ~7.5 hours?", ref: "Under Art. 36 Law 218/2002, proportionality standards, and mandatory written time-stamped records." },
        { q: "3. What concrete threat justified attempting to handcuff a peaceful, cooperative citizen?", ref: "Art. 43 Law 218/2002 strictly limits handcuffs to active resistance, violence, or real flight risk." },
        { q: "4. Why did asking “What is the legal basis?” result in calling 2 gendarmes and a 1-hour encirclement?", ref: "Art. 41 Law 218/2002 requires officers to clearly state their identity and legal grounds." },
        { q: "5. Were Body-Cam devices active and Otopeni Airport CCTV recordings (22.07.2026, 11:00–18:30) preserved?", ref: "Objective video records protect both citizens and law-abiding officers." }
      ]
    };

    function renderDosarPublic() {
      const box = byId("dosar-content");
      if (!box) return;

      if (currentDosarTab === "fapte") {
        const d = DOSAR_FACTS[currentLang] || DOSAR_FACTS.ro;
        box.innerHTML = `
          <div class="dosar-split rights-panel-animate">
            <div>
              <div class="dosar-col-head">
                <h4>✓ ${currentLang === "en" ? "Documented Facts (22 July 2026)" : "Fapte Consemnate (22 iulie 2026)"}</h4>
                <span class="badge badge-ok">${currentLang === "en" ? "FACTS" : "FAPTE"}</span>
              </div>
              <ul class="dosar-list verified">${d.verified.map(([t, b]) => `<li><strong>${esc(t)}</strong>${esc(b)}</li>`).join("")}</ul>
            </div>
            <div>
              <div class="dosar-col-head">
                <h4>⏳ ${currentLang === "en" ? "Open Issues Requiring Official Inquiry" : "Aspecte care Necesită Verificare Oficială"}</h4>
                <span class="badge badge-sample">${currentLang === "en" ? "INQUIRY" : "DE VERIFICAT"}</span>
              </div>
              <ul class="dosar-list pending">${d.pending.map(([t, b]) => `<li><strong>${esc(t)}</strong>${esc(b)}</li>`).join("")}</ul>
            </div>
          </div>`;
        return;
      }

      if (currentDosarTab === "intrebari") {
        const qs = LEGAL_QUESTIONS[currentLang] || LEGAL_QUESTIONS.ro;
        box.innerHTML = `<div class="legal-q-grid rights-panel-animate">${qs.map((item, idx) => `
          <div class="legal-q-card">
            <div>
              <h4>${esc(item.q)}</h4>
              <p>${esc(item.ref)}</p>
            </div>
            <button type="button" class="say-copy-btn" data-copy-q="${idx}">📋 ${currentLang === "en" ? "Copy" : "Copiază"}</button>
          </div>`).join("")}</div>`;
        box.querySelectorAll("[data-copy-q]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            const item = qs[Number(btn.dataset.copyQ)];
            try { await navigator.clipboard.writeText(`${item.q}\n${item.ref}\n${SITE_URL}#dosar-public`); } catch {}
            showToast(currentLang === "en" ? "Legal question copied!" : "Întrebarea juridică a fost copiată!");
          });
        });
        return;
      }

      // Tab 3: Institutional Tracker
      const tracker = loadJSON(STORAGE.instTracker, DEFAULT_INST_TRACKER);
      const statusLabels = {
        ready: { ro: "⏳ Pregătit / În pregătire", en: "⏳ Prepared / Pending", cls: "st-ready" },
        sent: { ro: "📨 Depus oficial (așteaptă răspuns)", en: "📨 Officially filed (awaiting reply)", cls: "st-sent" },
        answered: { ro: "✓ Răspuns oficial primit", en: "✓ Official reply received", cls: "st-answered" }
      };
      box.innerHTML = `
        <div class="rights-panel-animate">
          <p class="mono-muted" style="margin-bottom:14px;">${currentLang === "en" ? "Click any status pill to update progress locally as filings are submitted and replies arrive:" : "Apasă pe orice etichetă de status pentru a actualiza local progresul demersurilor pe măsură ce depui actele și primești răspunsuri:"}</p>
          <div class="inst-tracker-grid">${tracker.map((row) => {
            const st = statusLabels[row.status] || statusLabels.ready;
            return `
              <div class="inst-row">
                <div>
                  <h4>${esc(currentLang === "en" && row.titleEn ? row.titleEn : row.title)}</h4>
                  <p><strong>${esc(row.inst)}</strong> — ${esc(currentLang === "en" && row.noteEn ? row.noteEn : row.note)}</p>
                </div>
                <button type="button" class="status-pill ${st.cls}" data-cycle-inst="${esc(row.id)}" style="cursor:pointer;">${esc(st[currentLang])}</button>
              </div>`;
          }).join("")}</div>
        </div>`;

      box.querySelectorAll("[data-cycle-inst]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const order = ["ready", "sent", "answered"];
          const cur = loadJSON(STORAGE.instTracker, DEFAULT_INST_TRACKER);
          const next = cur.map((r) => {
            if (r.id !== btn.dataset.cycleInst) return r;
            const nextStatus = order[(order.indexOf(r.status) + 1) % order.length];
            return { ...r, status: nextStatus };
          });
          saveJSON(STORAGE.instTracker, next);
          renderDosarPublic();
          showToast(currentLang === "en" ? "Institutional status updated." : "Statusul demersului a fost actualizat.");
        });
      });
    }

    /* ================= 6-CHANNEL PROMO KIT & 1080x1080 QUOTE CARD ================= */
    function getChannelPostData(channel) {
      const url = SITE_URL;
      const map = {
        facebook: {
          tip: "Ideal pentru pagina dedicată „Dreptul de a întreba” și grupuri civice",
          text: `PROTEST PUBLIC: „Nu trebuie să fii avocat ca să întrebi un polițist în baza cărei legi acționează.”\n\nPe 22 iulie 2026, la Aeroportul Otopeni, am fost ținut la control timp de 7 ore și jumătate, încercuit de 4 agenți timp de o oră după ce am întrebat care este temeiul legal al tentativei de încătușare, și amenințat când am refuzat să îmi dau numărul de telefon.\n\nAm deschis platforma civică „Dreptul de a întreba” unde am publicat cronologia completă, întrebările juridice care așteaptă răspuns oficial, ghidul gratuit de drepturi la controlul poliției și petiția națională & UE.\n\nNu cer privilegii. Cer transparență, responsabilitate și respectarea legii — inclusiv de cei care o aplică.\n\n👉 Citește dosarul, descarcă ghidul de drepturi și semnează petiția: ${url}\n\n#DreptulDeAIntreba #ObservatorCivic #Otopeni #StatDeDrept #DrepturileCetatenilor`
        },
        tiktok: {
          tip: "Scenariu video scurt (40–55 sec) — format vertical 9:16",
          text: `[0–5 sec • HOOK]:\n„Ce faci când întrebi un polițist «în baza cărei legi?» și, în loc de răspuns, cheamă încă doi jandarmi?”\n\n[5–20 sec • POVESTEA SCURTĂ]:\n„Pe 22 iulie 2026, la Aeroportul Otopeni, am stat 7 ore și jumătate la control. După ce mi-au luat plăcuțele și actele unei mașini asigurate din Germania, au vrut să mă încătușeze. Când am cerut temeiul legal, m-au înconjurat 4 oameni timp de o oră.”\n\n[20–38 sec • 3 DREPTURI ESENȚIALE]:\n„Ține minte 3 reguli legale:\n1. Polițistul e obligat să îți spună numele, gradul și articolul de lege (Legea 218/2002).\n2. Ai dreptul legal să filmezi în spațiu public (Art. 31 Constituție).\n3. Imaginile Body-Cam se șterg în 30 de zile — cere conservarea lor imediat!”\n\n[38–48 sec • CTA]:\n„Am pus gratuit pe site Cardul de Buzunar cu drepturile tale, modelul de cerere Body-Cam și petiția RO/UE. Link în bio: ${url}”\n\n#DreptulDeAIntreba #DrepturileTale #Legea218 #Romania #Otopeni`
        },
        youtube: {
          tip: "Structură video documentar 5–8 minute (cronologic, factual, credibil)",
          text: `TITLU: Dreptul de a întreba — 7 ore și jumătate la Aeroportul Otopeni (22 iulie 2026) | Cronologie & Întrebări Juridice\n\nDESCRIERE:\n„Nu trebuie să fii avocat ca să întrebi un polițist în baza cărei legi acționează.”\n\nÎn acest video prezint cronologic și factual ce s-a întâmplat pe 22 iulie 2026 la Aeroportul Otopeni, ce prevede legea (Directiva UE 2009/103/CE, Legea 218/2002 Art. 34, 36, 43, 57 și Art. 296 Cod Penal) și cele 5 întrebări juridice care necesită un răspuns oficial.\n\nCAPITOLE:\n00:00 — De ce am lansat „Dreptul de a întreba”\n00:45 — 11:00 Otopeni: controlul și ridicarea plăcuțelor (mașină în leasing Germania)\n02:30 — 7 ore și jumătate de așteptare & tentativa de încătușare\n04:15 — 4 agenți, refuzul predării telefonului și amenințarea finală\n05:30 — Ce spune legea exact & cum îți protejezi probele Body-Cam (30 zile)\n06:45 — Petiția RO/UE și cum poți raporta anonim\n\n🔗 Platformă, Ghid Drepturi, Modele Cerere Body-Cam & Petiție: ${url}`
        },
        reddit: {
          tip: "Ideal pentru r/Romania sau r/juridice — ton echilibrat, focus pe întrebările juridice",
          text: `TITLU: [Discuție juridică & civică] 22 iulie 2026, Otopeni: 7h 30m la control, plăcuțe ridicate pe mașină UE asigurată și încercuire de 4 agenți după întrebarea „care e temeiul legal?”\n\nSalut comunitate,\n\nSepar intenționat faptele de emoții și vreau să deschid o discuție serioasă despre limitele legale ale unui control de poliție în România.\n\nFaptele pe scurt (22.07.2026, Aeroportul Otopeni):\n- Conduceam o mașină în leasing a firmei din Germania (asigurată, dar nu aveam Cartea Verde asupra mea).\n- Poliția a ridicat plăcuțele și actele mașinii și m-a ținut la control de la 11:00 la 18:30 (o pauză de ~1h).\n- Au încercat să mă încătușeze; când am întrebat pe ce temei legal, au chemat încă 2 jandarmi (4 agenți în jurul meu ~1h).\n- După ce am refuzat să dau numărul personal de telefon, au amenințat verbal că „o să vină poliția acasă la tine și o să te ducă forțat la secție”, apoi au plecat.\n\nÎntrebările juridice pe care le ridic public:\n1. În baza cărui articol se ridică plăcuțele unei mașini înmatriculate și asigurate în Germania (Directiva UE 2009/103/CE)?\n2. Cum se justifică 7h 30m sub control raportat la Art. 36 Legea 218/2002?\n3. În ce condiții Art. 43 permite încătușarea unui cetățean pașnic?\n\nAm strâns dosarul complet, un ghid gratuit „Drepturile tale” și un generator de cerere conservare Body-Cam (termen 30 zile) aici: ${url}\n\nCe părere aveți juridic și ați trecut prin situații similare?`
        },
        instagram: {
          tip: "Folosește împreună cu Cardul Citat 1080×1080 PNG descărcat din dreapta!",
          text: `„Nu trebuie să fii avocat ca să întrebi un polițist în baza cărei legi acționează.”\n\nÎntr-un stat de drept, uniforma trebuie să inspire încredere, nu teamă. ⚖️\n\nPe 22 iulie 2026, la Aeroportul Otopeni, o simplă întrebare — „Care este temeiul legal?” — a dus la 4 agenți, 7 ore și jumătate de presiune și amenințări.\n\nSalvează postarea, descarcă gratuit Cardul de Buzunar cu cele 5 drepturi ale tale și trimite-l familiei și prietenilor. 🔗 Link în bio: ${url}\n\n#DreptulDeAIntreba #ObservatorCivic #DrepturileTale #StatDeDrept #Romania #Otopeni #NuEstiSingur`
        },
        whatsapp: {
          tip: "Mesaj scurt, ușor de redirecționat către familie, prieteni și grupuri",
          text: `Salut! Îți trimit o platformă civică gratuită care merită salvată pe telefon — „Dreptul de a întreba”:\n\n✅ Ghid rapid + Mod Urgență: ce drepturi ai legal dacă ești oprit sau intimidat de poliție\n✅ Generator gratuit în 30 secunde pentru Cerere Conservare Body-Cam (se șterg după 30 zile!) și Plângere la Parchet\n✅ Cazul Otopeni (22.07.2026), Protest Public & Petiție RO/UE\n\n👉 ${url}`
        }
      };
      return map[channel] || map.facebook;
    }

    function renderChannelPost() {
      const data = getChannelPostData(currentPromoChannel);
      const box = byId("channel-post-preview");
      const tip = byId("channel-tip-text");
      if (box) box.textContent = data.text;
      if (tip) tip.textContent = data.tip;
    }

    const QUOTE_PRESETS = [
      "„Nu trebuie să fii avocat ca să întrebi un polițist în baza cărei legi acționează.”",
      "„Într-un stat de drept, uniforma ar trebui să inspire încredere, nu teamă.”",
      "„Legea trebuie respectată de toți. Inclusiv de cei care o aplică.”",
      "„Un cetățean are dreptul să întrebe, să primească explicații și să fie tratat cu demnitate.”"
    ];

    function renderQuoteCardCanvas() {
      const c = byId("quote-card-preview");
      if (!c) return;
      const ctx = c.getContext("2d");
      const custom = (byId("quote-custom-input")?.value || "").trim();
      const presetIdx = Number(byId("quote-preset-select")?.value || 0);
      const quote = custom || QUOTE_PRESETS[presetIdx] || QUOTE_PRESETS[0];

      // Obsidian gradient background
      const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
      grad.addColorStop(0, "#06090f");
      grad.addColorStop(1, "#111a2d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1080);

      // Radial crimson accent glow
      const rad = ctx.createRadialGradient(880, 200, 10, 880, 200, 520);
      rad.addColorStop(0, "rgba(225, 29, 72, 0.34)");
      rad.addColorStop(1, "rgba(225, 29, 72, 0)");
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, 1080, 1080);

      // Frame + left crimson accent bar
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 3;
      ctx.strokeRect(52, 52, 976, 976);
      ctx.fillStyle = "#f43f5e";
      ctx.fillRect(52, 52, 12, 976);

      // Top eyebrow
      ctx.fillStyle = "#fda4af";
      ctx.font = "700 24px monospace";
      ctx.textAlign = "left";
      ctx.fillText("DREPTUL DE A ÎNTREBA  •  OBSERVATOR CIVIC ROMÂNIA", 112, 152);

      // Decorative oversized quote mark
      ctx.fillStyle = "rgba(244, 63, 94, 0.28)";
      ctx.font = "700 180px Georgia, serif";
      ctx.fillText("„", 96, 330);

      // Wrapped Quote text
      ctx.fillStyle = "#ffffff";
      ctx.font = "italic 600 56px Georgia, serif";
      const words = quote.split(/\s+/);
      const lines = [];
      let line = "";
      words.forEach((w) => {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > 840) { lines.push(line); line = w; }
        else line = test;
      });
      if (line) lines.push(line);

      const lineH = 76;
      const startY = Math.max(360, 540 - (lines.length * lineH) / 2);
      lines.forEach((ln, idx) => {
        ctx.fillStyle = idx === lines.length - 1 ? "#fde68a" : "#ffffff";
        ctx.fillText(ln, 112, startY + idx * lineH);
      });

      // Footer rule & brand URL
      ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(112, 895);
      ctx.lineTo(968, 895);
      ctx.stroke();

      ctx.fillStyle = "#fb7185";
      ctx.font = "700 23px monospace";
      ctx.fillText("PROTEST PUBLIC • GHID DREPTURI • PETIȚIE RO/UE", 112, 948);

      ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
      ctx.font = "700 22px monospace";
      ctx.fillText(SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, ""), 112, 988);
    }

    /* ================= RIGHTS TABS & POCKET PNG CARD ================= */
    function renderRights() {
      const items = (RIGHTS_DATA[currentLang] || RIGHTS_DATA.ro)[currentRightsTab] || [];
      const sayLbl = currentLang === "en" ? "Say calmly:" : "Ce poți spune calm:";
      const copyLbl = currentLang === "en" ? "Copy phrase" : "Copiază";
      const container = byId("rights-content");

      container.innerHTML = `<div class="rights-panel-animate">${items.map((it, idx) => `
        <div class="right-item">
          <span class="right-law">${esc(it.law)}</span>
          <h4>${esc(it.title)}</h4>
          <p>${esc(it.text)}</p>
          ${it.sourceUrl ? `
            <div class="right-source-meta">
              <span>${currentLang === "en" ? "Official source:" : "Sursă oficială:"} <a href="${esc(it.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(it.sourceLabel || it.sourceUrl)} ↗</a></span>
              ${it.verifiedAt ? `<span class="verified-chip">✓ ${currentLang === "en" ? "Verified" : "Verificat"} ${esc(it.verifiedAt)}</span>` : ""}
            </div>
          ` : ""}
          ${it.say ? `
            <div class="say-box">
              <span><strong>${esc(sayLbl)}</strong> <em>${esc(it.say)}</em></span>
              <button type="button" class="say-copy-btn" data-say-idx="${idx}">${esc(copyLbl)}</button>
            </div>
          ` : ""}
        </div>
      `).join("")}</div>`;

      container.querySelectorAll(".say-copy-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const phrase = items[Number(btn.dataset.sayIdx)]?.say || "";
          try { await navigator.clipboard.writeText(phrase); } catch {}
          showToast(currentLang === "en" ? "Legal phrase copied!" : "Replica legală a fost copiată!");
        });
      });
    }

    function downloadRightsCardPng() {
      const c = document.createElement("canvas");
      c.width = 1080; c.height = 1350;
      const ctx = c.getContext("2d");

      ctx.fillStyle = "#0B111C";
      ctx.fillRect(0, 0, 1080, 1350);

      ctx.strokeStyle = "#C81E1E";
      ctx.lineWidth = 10;
      ctx.strokeRect(44, 44, 992, 1262);

      const isEn = currentLang === "en";
      ctx.fillStyle = "#FCA5A5";
      ctx.font = "700 24px monospace";
      ctx.textAlign = "center";
      ctx.fillText(isEn ? "CIVIC OBSERVATORY • POCKET RIGHTS CARD • ROMANIA" : "OBSERVATOR CIVIC • GHID DE BUZUNAR • ROMÂNIA", 540, 132);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 56px Georgia, serif";
      ctx.fillText(isEn ? "5 Golden Rules at a" : "5 Reguli de Aur la", 540, 225);
      ctx.fillStyle = "#FDE68A";
      ctx.fillText(isEn ? "Police Stop in Romania" : "Controlul Poliției", 540, 295);

      const rules = isEn ? [
        ["1. ASK FOR IDENTITY & LEGAL GROUNDS", "Officers must state their name, rank, unit, and the exact legal basis (Law 218/2002)."],
        ["2. YOU MAY FILM IN PUBLIC SPACES", "Recording public officials on duty in public is lawful if you do not obstruct them."],
        ["3. DO NOT UNLOCK PHONE OR SHARE NUMBER", "You have no duty to hand over your phone or private number without a court warrant."],
        ["4. HANDCUFFING WITHOUT THREAT IS ABUSE", "Handcuffs are only lawful against active resistance, violence, or flight risk (Art. 43)."],
        ["5. FREEZE BODY-CAM FOOTAGE IN 30 DAYS", "Submit a preservation request immediately & file directly with the Prosecutor (Art. 296)."]
      ] : [
        ["1. CERE IDENTITATEA & TEMEIUL LEGAL", "Polițistul trebuie să spună numele, gradul, unitatea și motivul legal (Legea 218/2002)."],
        ["2. AI DREPTUL SĂ FILMEZI ÎN SPAȚIU PUBLIC", "Filmarea intervenției pe domeniul public este legală cât timp nu blochezi activitatea."],
        ["3. NU PREDA TELEFONUL SAU PAROLA", "Nu ești obligat să oferi numărul personal sau telefonul fără mandat judecătoresc."],
        ["4. ÎNCĂTUȘAREA FĂRĂ PERICOL ESTE ABUZ", "Cătușele se aplică doar la rezistență violentă sau risc concret de fugă (Art. 43)."],
        ["5. CONSERVĂ IMAGINILE BODY-CAM ÎN 30 ZILE", "Trimite cerere scrisă de conservare și depune plângere direct la Parchet (Art. 296 CP)."]
      ];

      ctx.textAlign = "left";
      let y = 405;
      rules.forEach(([head, body]) => {
        ctx.fillStyle = "#162134";
        ctx.fillRect(92, y - 42, 896, 134);
        ctx.fillStyle = "#EF4444";
        ctx.fillRect(92, y - 42, 8, 134);
        ctx.fillStyle = "#FDE68A";
        ctx.font = "700 24px monospace";
        ctx.fillText(head, 124, y);
        ctx.fillStyle = "#E5E7EB";
        ctx.font = "400 25px sans-serif";
        const words = body.split(" ");
        let line = "", ly = y + 40;
        words.forEach((w) => {
          const test = line ? `${line} ${w}` : w;
          if (ctx.measureText(test).width > 830) { ctx.fillText(line, 124, ly); line = w; ly += 32; }
          else line = test;
        });
        if (line) ctx.fillText(line, 124, ly);
        y += 162;
      });

      ctx.textAlign = "center";
      ctx.fillStyle = "#FCA5A5";
      ctx.font = "700 24px monospace";
      ctx.fillText(isEn ? "REPORT ANONYMOUSLY & SIGN THE RO / EU PETITION:" : "RAPORTEAZĂ ANONIM & SEMNEAZĂ PETIȚIA RO / UE:", 540, 1230);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 24px sans-serif";
      ctx.fillText("draghiciu75-svg.github.io/observator-civic-ro", 540, 1272);

      const a = document.createElement("a");
      a.download = isEn ? "civic-observatory-rights-card.png" : "observator-civic-drepturile-tale.png";
      a.href = c.toDataURL("image/png");
      a.click();
      showToast(isEn ? "Pocket Rights Card PNG downloaded!" : "Cardul Drepturilor (PNG) a fost descărcat!");
    }

    /* ================= 30-DAY BODY-CAM COUNTDOWN & LEGAL GENERATOR ================= */
    function updateBodycamCountdown() {
      const picker = byId("bodycam-date-picker");
      const out = byId("bodycam-countdown-result");
      if (!picker || !out) return;
      const val = picker.value;
      if (!val) {
        out.className = "countdown-result";
        out.textContent = currentLang === "en" ? "Select incident date" : "Alege data incidentului";
        return;
      }

      const [yy, mm, dd] = val.split("-").map(Number);
      const incident = new Date(yy, mm - 1, dd);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = Math.floor((today - incident) / 86400000);
      const left = 30 - diffDays;

      const formattedRo = `${String(dd).padStart(2, "0")}.${String(mm).padStart(2, "0")}.${yy}`;
      byId("gen-date").value = formattedRo;
      renderLegalPreview();

      if (diffDays < 0) {
        out.className = "countdown-result status-ok";
        out.textContent = currentLang === "en" ? `Date synced: ${formattedRo}` : `Dată preluată: ${formattedRo}`;
      } else if (left > 10) {
        out.className = "countdown-result status-ok";
        out.textContent = currentLang === "en" ? `✓ ${left} days left (send request now)` : `✓ Mai ai ${left} zile — trimite cererea`;
      } else if (left >= 1) {
        out.className = "countdown-result status-warn";
        out.textContent = currentLang === "en" ? `⚠ URGENT: Only ${left} day(s) left!` : `⚠ URGENT: Doar ${left} zile rămase!`;
      } else {
        out.className = "countdown-result status-danger";
        out.textContent = currentLang === "en" ? `❗ Over 30 days (${diffDays}d ago) — file with Prosecutor` : `❗ Peste 30 zile (${diffDays} zile) — depune la Parchet`;
      }
    }

    function buildLegalTemplate(asHtml = false) {
      const type = byId("gen-type").value;
      const rawDate = byId("gen-date").value.trim();
      const rawCity = byId("gen-city").value.trim();
      const rawUnit = byId("gen-unit").value.trim();
      const rawFacts = byId("gen-facts").value.trim();

      const fmt = (val, placeholder) => {
        if (!asHtml) return val || placeholder;
        return val
          ? `<span class="hl-filled">${esc(val)}</span>`
          : `<span class="hl-var">${esc(placeholder)}</span>`;
      };

      const date = fmt(rawDate, "[DATA ȘI ORA INCIDENTULUI]");
      const city = fmt(rawCity, "[LOCALITATEA / JUDEȚUL]");
      const cityUpper = fmt(rawCity ? rawCity.toUpperCase() : "", "[LOCALITATEA / JUDEȚUL]");
      const unit = fmt(rawUnit, "[UNITATEA / SECȚIA DE POLIȚIE VIZATĂ]");
      const facts = fmt(rawFacts, "[Descrie cronologic faptele: reținere prelungită, refuzul motivării legale, amenințări sau comportament abuziv, numărul autospecialei / martori.]");
      const today = new Date().toISOString().slice(0, 10);

      if (type === "bodycam") {
        return `CĂTRE: Conducerea ${unit} (${city})
DATA: ${today}

OBIECT: CERERE URGENTĂ DE CONSERVARE A ÎNREGISTRĂRILOR AUDIO-VIDEO (BODY-CAM & CCTV)

Subsemnatul/a [NUME ȘI PRENUME], domiciliat/ă în [ADRESA / EMAIL DE CORESPONDENȚĂ], în temeiul art. 51 din Constituția României, al Regulamentului (UE) 2016/679 (GDPR) și în vederea constituirii de probe pentru o procedură judiciară / plângere penală,

SOLICIT DE URGENȚĂ CONSERVAREA ȘI NEȘTERGEREA următoarelor înregistrări audio-video:
1. Toate înregistrările efectuate de camerele corporale (body-cam) purtate de agenții implicați în interacțiunea din data de ${date}, în ${city};
2. Imaginile surprinse de camerele de supraveghere fixe (CCTV) din perimetrul unității / zonei de control în intervalul menționat;
3. Registrul de intervenții / procesul-verbal de conducere la secție sau de control întocmit în cauză.

SCURT CONTEXT FAPTIC:
${facts}

Menționez că prezenta solicitare este transmisă în termenul legal de stocare pentru a preveni ștergerea automată a probelor. Solicit confirmarea scrisă și numărul de înregistrare al prezentei cereri.

Cu stimă,
[NUME / SEMNĂTURĂ]`;
      }

      if (type === "parchet") {
        return `CĂTRE: PARCHETUL DE PE LÂNGĂ JUDECĂTORIA / TRIBUNALUL ${cityUpper}
DATA: ${today}

PLÂNGERE PENALĂ
pentru săvârșirea infracțiunilor de Purtare abuzivă (Art. 296 Cod Penal) și/sau Abuz în serviciu (Art. 297 Cod Penal)

Subsemnatul/a [NUME ȘI PRENUME], CNP [OPȚIONAL LA DEPUNERE], cu domiciliul ales pentru comunicări la [ADRESA / EMAIL], formulez prezenta PLÂNGERE PENALĂ împotriva lucrătorilor din cadrul ${unit} implicați în incidentul din data de ${date}, în ${city}.

I. SITUAȚIA DE FAPT:
${facts}

II. TEMEI DE DREPT:
Faptele descrise întrunesc elementele constitutive ale infracțiunilor prevăzute de Art. 296 Cod Penal (Purtarea abuzivă — amenințări, expresii jignitoare, violențe) și Art. 297 Cod Penal (Abuzul în serviciu), încălcând totodată Art. 22–23 din Constituția României și Art. 3 CEDO.

III. PROBE SOLICITATE:
1. Ridicarea de urgență de către organul de urmărire penală a imaginilor body-cam și CCTV din data de ${date};
2. Identificarea tuturor agenților prezenți pe baza registrului de tură și a foilor de parcurs;
3. Audierea subsemnatului/ei și a martorilor indicați; anexarea documentelor medicale / justificative.

Solicit eliberarea numărului de înregistrare al prezentei plângeri penale.

Semnătura,
[NUME ȘI PRENUME]`;
      }

      return `CĂTRE: INSTITUȚIA AVOCATUL POPORULUI (petitii@avp.ro)
DATA: ${today}

PETIȚIE PRIVIND ÎNCĂLCAREA DREPTURILOR FUNDAMENTALE DE CĂTRE ORGANE DE ORDINE PUBLICĂ

Subsemnatul/a [NUME ȘI PRENUME], contact [EMAIL / TELEFON], în temeiul Art. 51 și Art. 58 din Constituția României și al Legii nr. 35/1997, sesizez încălcarea drepturilor mele fundamentale de către lucrători ai ${unit}, în data de ${date}, în ${city}.

DESCRIEREA FAPTELOR:
${facts}

SOLICITĂRI:
1. Efectuarea de verificări independente privind legalitatea măsurilor dispuse și comportamentul agenților implicați;
2. Verificarea respectării obligațiilor legale privind utilizarea camerelor body-cam și motivarea legală a măsurilor restrictive;
3. Comunicarea în scris a rezultatului verificărilor și a recomandărilor formulate către conducerea MAI / IGPR.

Semnătura,
[NUME ȘI PRENUME]`;
    }

    function renderLegalPreview() {
      byId("legal-preview").innerHTML = buildLegalTemplate(true);
    }

    /* ================= FORM PROGRESS METER ================= */
    function updateFormProgress() {
      const summary = (byId("rep-summary").value || "").trim();
      const impact = (byId("rep-impact").value || "").trim();
      const consent = byId("rep-consent").checked;

      let score = 25; // dropdown defaults chosen
      if (summary.length >= 30) score += 35;
      else if (summary.length > 0) score += Math.round((summary.length / 30) * 25);
      if (impact.length >= 5) score += 20;
      if (consent) score += 20;

      const pct = Math.min(100, score);
      byId("form-progress-pct").textContent = pct === 100
        ? (currentLang === "en" ? "100% — Ready to submit ✓" : "100% — Gata de trimitere ✓")
        : `${pct}%`;
      byId("form-progress-fill").style.width = `${pct}%`;

      const charEl = byId("char-count");
      if (summary.length >= 30) {
        charEl.textContent = `${summary.length} / 2000 ✓`;
        charEl.style.color = "var(--emerald)";
      } else {
        charEl.textContent = `${summary.length} / 2000 (min. 30)`;
        charEl.style.color = "var(--muted)";
      }
    }

    /* ================= SELECTS & LANGUAGE ================= */
    function populateSelects() {
      const repCategory = byId("rep-category");
      const archiveFilter = byId("archive-filter-cat");
      const repUnit = byId("rep-unit");
      const repComplaint = byId("rep-complaint");
      const repMonth = byId("rep-month");
      const repCounty = byId("rep-county");
      const sigLocation = byId("sig-location");

      const prevCat = repCategory?.value;
      const prevFilterCat = archiveFilter?.value || "all";
      const prevUnit = repUnit?.value;
      const prevComp = repComplaint?.value;
      const prevMonth = repMonth?.value;

      if (repCategory) {
        repCategory.innerHTML = ABUSE_CATEGORIES.map((c) => `<option value="${esc(c.id)}">${esc(c[currentLang])}</option>`).join("");
        if (prevCat) repCategory.value = prevCat;
      }

      if (archiveFilter) {
        archiveFilter.innerHTML = `<option value="all">${currentLang === "en" ? "All abuse categories" : "Toate tipurile de abuz"}</option>` + ABUSE_CATEGORIES.map((c) => `<option value="${esc(c.id)}">${esc(c[currentLang])}</option>`).join("");
        archiveFilter.value = prevFilterCat;
      }

      if (repUnit) {
        repUnit.innerHTML = UNIT_TYPES.map((u) => `<option value="${esc(u.id)}">${esc(u[currentLang])}</option>`).join("");
        if (prevUnit) repUnit.value = prevUnit;
      }

      if (repComplaint) {
        repComplaint.innerHTML = COMPLAINT_STATUSES.map((s) => `<option value="${esc(s.id)}">${esc(s[currentLang])}</option>`).join("");
        if (prevComp) repComplaint.value = prevComp;
      }

      if (repMonth) {
        const mList = MONTHS[currentLang] || MONTHS.ro;
        repMonth.innerHTML = mList.map((m, idx) => `<option value="${esc(m)}" ${idx === 10 && !prevMonth ? "selected" : ""}>${esc(m)}</option>`).join("");
        if (prevMonth && mList.includes(prevMonth)) repMonth.value = prevMonth;
      }

      const countyHtml = ROMANIAN_COUNTIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
      if (repCounty && !repCounty.options.length) repCounty.innerHTML = countyHtml;
      if (sigLocation && !sigLocation.options.length) sigLocation.innerHTML = countyHtml;
    }

    function applyLanguage(lang) {
      currentLang = lang === "en" ? "en" : "ro";
      document.documentElement.lang = currentLang;
      const dict = UI_STRINGS[currentLang];
      document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
      document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.dataset.i18nAria;
        if (dict[key]) el.setAttribute("aria-label", dict[key]);
      });
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === currentLang));
      populateSelects();
      if (byId("story-timeline")) setTimelineStep(activeTimelineStep);
      if (byId("emergency-cards")) renderEmergencyCards();
      if (byId("protest-support-btn")) renderProtestSupport();
      if (byId("dosar-content")) renderDosarPublic();
      if (byId("channel-post-preview")) renderChannelPost();
      if (byId("quote-card-preview")) renderQuoteCardCanvas();
      if (byId("videos-grid")) renderVideos();
      if (byId("rights-content")) renderRights();
      if (byId("testimony-form")) updateFormProgress();
      if (byId("bodycam-date-picker")) updateBodycamCountdown();
      if (byId("kpi-total")) renderStatsAndArchive();
      if (byId("petition-preview")) renderPetitionDossier();
      if (byId("resources-grid")) renderResources();
    }

    /* ================= ARCHIVE, STATS & PETITION ================= */
    function renderStatsAndArchive() {
      const all = getAllTestimonies();
      const userOnly = getUserTestimonies();
      const sigs = getSignatures();
      const solSet = new Set(loadJSON(STORAGE.solidarity, []));
      // Real KPIs & petition metrics strictly exclude illustrative examples (isSample: true)
      const realCounties = [...new Set(["Ilfov / Otopeni", ...userOnly.map((t) => t.county)])];
      const uniqueCounties = [...new Set(all.map((t) => t.county))];

      animateCounter(byId("kpi-total"), userOnly.length + 1); // real citizen reports + initiator case #CIV-2026-0001
      animateCounter(byId("kpi-real"), userOnly.length);
      animateCounter(byId("kpi-counties"), realCounties.length);
      animateCounter(byId("kpi-signatures"), sigs.length);
      animateCounter(byId("hero-stat-reports"), userOnly.length + 1); // strictly excludes isSample demos
      animateCounter(byId("hero-stat-sigs"), sigs.length);

      const heroMiniFill = byId("hero-mini-fill");
      const heroGoalLabel = byId("hero-goal-pct");
      if (heroMiniFill && heroGoalLabel) {
        const heroProgress = Math.min(100, Math.max(3, Math.round((sigs.length / 1000) * 100)));
        heroMiniFill.style.width = `${heroProgress}%`;
        heroGoalLabel.textContent = `${sigs.length} / 1.000`;
      }

      const catFilter = byId("archive-filter-cat").value || "all";
      const counts = {};
      ABUSE_CATEGORIES.forEach((c) => { counts[c.id] = 0; });
      userOnly.forEach((t) => { counts[t.category] = (counts[t.category] || 0) + 1; });
      const maxCount = Math.max(...Object.values(counts), 1);

      const barsEl = byId("category-bars");
      barsEl.innerHTML = ABUSE_CATEGORIES.map((c) => {
        const val = counts[c.id] || 0;
        const pct = val === 0 ? 0 : Math.max(8, Math.round((val / maxCount) * 100));
        const activeCls = catFilter === c.id ? "active-filter" : "";
        return `<div class="bar-row ${activeCls}" role="button" tabindex="0" data-bar-cat="${esc(c.id)}"><span>${esc(c[currentLang])}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><span class="bar-count">${val}</span></div>`;
      }).join("");

      barsEl.querySelectorAll(".bar-row").forEach((row) => {
        const toggleCat = () => {
          const id = row.dataset.barCat;
          byId("archive-filter-cat").value = (byId("archive-filter-cat").value === id) ? "all" : id;
          renderStatsAndArchive();
        };
        row.addEventListener("click", toggleCat);
        row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleCat(); } });
      });

      // County Quick-Filter Chips
      const chipsWrap = byId("county-chips-wrap");
      if (activeCountyFilter !== "all" && !uniqueCounties.includes(activeCountyFilter)) {
        activeCountyFilter = "all";
      }
      const allLabel = currentLang === "en" ? "All counties" : "Toate județele";
      chipsWrap.innerHTML = `<span class="mono-muted" style="margin-right:4px;">${currentLang === "en" ? "County:" : "Județ:"}</span>` +
        `<button type="button" class="county-chip ${activeCountyFilter === "all" ? "active" : ""}" data-county="all">${esc(allLabel)}</button>` +
        uniqueCounties.map((cty) => `<button type="button" class="county-chip ${activeCountyFilter === cty ? "active" : ""}" data-county="${esc(cty)}">📍 ${esc(cty)}</button>`).join("");

      chipsWrap.querySelectorAll(".county-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          activeCountyFilter = chip.dataset.county;
          renderStatsAndArchive();
        });
      });

      const q = (byId("archive-search").value || "").trim().toLowerCase();
      const srcFilter = byId("archive-filter-source").value || "all";

      const filtered = all.filter((item) => {
        if (srcFilter === "real" && item.isSample) return false;
        if (catFilter !== "all" && item.category !== catFilter) return false;
        if (activeCountyFilter !== "all" && item.county !== activeCountyFilter) return false;
        if (q) {
          const hay = `${item.id} ${item.county} ${item.summary} ${item.impact} ${getCatLabel(item.category, "ro")} ${getCatLabel(item.category, "en")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const hasFilters = Boolean(q || catFilter !== "all" || srcFilter !== "all" || activeCountyFilter !== "all");
      byId("archive-result-count").textContent = currentLang === "en"
        ? `Showing ${filtered.length} of ${all.length} entries`
        : `Se afișează ${filtered.length} din ${all.length} intrări`;
      const resetBtn = byId("reset-filters-btn");
      resetBtn.hidden = !hasFilters;
      resetBtn.textContent = currentLang === "en" ? "✕ Reset filters" : "✕ Resetează filtrele";

      const grid = byId("testimonies-grid");
      if (!filtered.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">${currentLang === "en" ? "No testimonies match this filter yet." : "Nu există încă mărturii care corespund acestui filtru."}</div>`;
        return;
      }

      grid.innerHTML = filtered.map((item) => {
        const hasSol = solSet.has(item.id);
        const totalSol = (item.solidarity || 0) + (hasSol ? 1 : 0);
        const badge = item.isSample
          ? `<span class="badge badge-sample">${currentLang === "en" ? "ILLUSTRATIVE DEMO · NOT REAL" : "EXEMPLU ILUSTRATIV · NU E REAL"}</span>`
          : `<span class="badge badge-real">${currentLang === "en" ? "Citizen report" : "Mărturie cetățean"}</span>`;
        const sampleBanner = item.isSample
          ? `<div class="sample-banner" role="note">⚠️ ${currentLang === "en" ? "ILLUSTRATIVE FORMAT EXAMPLE — NOT A REAL COMPLAINT (excluded from petition totals)" : "EXEMPLU DEMONSTRATIV DE FORMAT — NU ESTE O PLÂNGERE REALĂ (exclus din statisticile petiției)"}</div>`
          : "";
        return `
          <article class="testimony-card ${item.isSample ? "sample-entry" : "real-entry"}">
            <div>
              ${sampleBanner}
              <div class="testimony-meta-top">
                <span class="case-id">${esc(item.id)}</span>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">${badge}<span class="badge badge-cat">${esc(getCatLabel(item.category))}</span></div>
              </div>
              <div class="testimony-submeta">📍 ${esc(item.county)} • 📅 ${esc(item.period)} • ${esc(getUnitLabel(item.unit))}</div>
              <p class="testimony-body">${esc(item.summary)}</p>
              <div class="testimony-impact"><strong>${currentLang === "en" ? "Reported impact:" : "Impact raportat:"}</strong> ${esc(item.impact)}</div>
              ${item.videoUrl && isSafeVideoUrl(item.videoUrl) ? `<a class="testimony-video-link" href="${esc(item.videoUrl)}" target="_blank" rel="noopener noreferrer">🎬 ${currentLang === "en" ? "View video evidence ↗" : "Vezi proba video ↗"}</a>` : ""}
            </div>
            <div class="testimony-footer">
              <span>${esc(item.alias)} • ${esc(getCompLabel(item.complaint))}</span>
              ${item.isSample ? `<span class="mono-muted" style="font-size:0.74rem;">${currentLang === "en" ? "Demo only" : "Doar exemplu"}</span>` : `<button type="button" class="solidarity-btn ${hasSol ? "active" : ""}" data-sol-id="${esc(item.id)}">${hasSol ? "✓" : "✊"} ${currentLang === "en" ? "Solidarity" : "Solidaritate"} (${totalSol})</button>`}
            </div>
          </article>
        `;
      }).join("");

      grid.querySelectorAll(".solidarity-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const set = new Set(loadJSON(STORAGE.solidarity, []));
          const id = btn.dataset.solId;
          const added = !set.has(id);
          if (added) set.add(id);
          else set.delete(id);
          saveJSON(STORAGE.solidarity, [...set]);
          renderStatsAndArchive();
          const newBtn = grid.querySelector(`.solidarity-btn[data-sol-id="${CSS.escape(id)}"]`);
          if (newBtn) newBtn.classList.add("pop");
        });
      });
    }

    function buildPetitionPlainText(lang) {
      const userReports = getUserTestimonies();
      const sigs = getSignatures();
      const today = new Date().toISOString().slice(0, 10);
      const counties = [...new Set(["Ilfov / Otopeni", ...userReports.map((t) => t.county)])].join(", ");
      const catBreakdown = ABUSE_CATEGORIES.map((c) => `- ${c[lang]}: ${userReports.filter((t) => t.category === c.id).length}`).join("\n");
      const appendix = userReports.length
        ? userReports.map((r, i) => `${i + 1}. [${r.id}] ${r.county} (${r.period}) — ${getCatLabel(r.category, lang)}\n   ${r.summary}\n   Impact: ${r.impact}`).join("\n\n")
        : (lang === "ro" ? "(Anexa include automat toate mărturiile depuse de cetățeni pe platformă.)" : "(The appendix automatically lists all citizen testimonies submitted on the platform.)");

      if (lang === "en") {
        return `NATIONAL & EUROPEAN CITIZEN PETITION
Subject: Urgent request for independent oversight, mandatory body-worn camera safeguards, and accountability for abuse of power and psychological intimidation by Romanian law enforcement

Initiator: Constantin Daniel | Date: ${today}
Addressed to: European Parliament Committee on Petitions (PETI), Council of Europe (CPT), EU Agency for Fundamental Rights (FRA), Romanian Ombudsman & Parliament of Romania

1. INITIATOR'S DOCUMENTED CASE (22 JULY 2026 — BUCHAREST OTOPENI AIRPORT)
On 22 July 2026, at Henri Coandă International Airport (Otopeni), initiator Constantin Daniel was driving a leased vehicle provided by the German company where he was employed. Because he did not have the Green Card in physical or electronic format (despite the vehicle being insured and registered in Germany under EU Directive 2009/103/EC), police officers ordered the confiscation of the vehicle's license plates and documents and kept him under police control for approximately 7.5 hours, from 11:00 to 18:30 (with only a single ~1-hour break). After retaining his driver's license and vehicle documents, officers attempted to handcuff him and take him to the station; when asked for the legal basis, two gendarmes were called in and all four surrounded him for about an hour. When he refused to give his phone number while continuing to request legal explanations, officers raised their voices and threatened that "the police will come to your home and take you to the station by force," before eventually leaving without providing any legal basis.

2. LEGAL BASIS & SNAPSHOT
- Petition signatories recorded: ${sigs.length}
- Citizen testimonies in session: ${userReports.length} (+ Initiator's case #CIV-2026-0001)
- Counties represented: ${counties}

Breakdown by abuse type:
${catBreakdown}

3. CONCRETE DEMANDS
1) Independent inquiry into the 22.07.2026 Otopeni Airport incident and systemic complaints across Romania.
2) Establishment of a genuinely independent external oversight body outside the Ministry of Internal Affairs chain of command.
3) Mandatory body-worn camera activation with tamper-proof external audit logs and citizen access rights.
4) Strict accountability under Art. 296–297 Criminal Code & EU Motor Insurance Directive compliance.
5) Anti-retaliation safeguards for citizens who file complaints.

4. ANONYMIZED TESTIMONIES APPENDIX
${appendix}`;
      }

      return `PETIȚIE CIVICĂ NAȚIONALĂ ȘI INTERNAȚIONALĂ
Obiect: Solicitare urgentă de anchetă independentă, măsuri legislative și control extern împotriva abuzurilor de putere, intimidării și presiunii psihologice exercitate de lucrători ai Poliției Române

Inițiator: Constantin Daniel | Data redactării: ${today}
Către: Avocatul Poporului, Comisiile pentru Drepturile Omului (Parlamentul României), Ministerul Afacerilor Interne, Parchetul General, Comisia pentru Petiții a Parlamentului European (PETI)

1. CAZUL CONCRET AL INIȚIATORULUI (22.07.2026 — AEROPORTUL OTOPENI)
La data de 22.07.2026, la Aeroportul Internațional Henri Coandă (Otopeni), inițiatorul petiției, Constantin Daniel, conducea un autoturism în leasing, pus la dispoziție de compania germană la care era angajat. Întrucât nu avea asupra sa Cartea Verde în format fizic sau electronic (în condițiile în care vehiculul era asigurat și înmatriculat în Germania, stat membru UE), polițiștii au dispus ridicarea plăcuțelor de înmatriculare și a documentelor autoturismului și l-au ținut sub controlul poliției aproximativ șapte ore și jumătate, între orele 11:00 și 18:30, cu o singură întrerupere de aproximativ o oră. După reținerea permisului de conducere și a documentelor mașinii, polițiștii au încercat să îl încătușeze și să îl conducă la secție; când a solicitat indicarea temeiului legal, au chemat încă doi jandarmi, iar cei patru l-au înconjurat timp de aproximativ o oră. Întrucât nu a cedat presiunilor și a refuzat să comunice numărul de telefon, au ridicat vocea și l-au amenințat că „o să vină poliția acasă la tine și o să te ducă forțat la secție”, plecând în cele din urmă fără a oferi explicațiile legale solicitate.

2. TEMEI LEGAL & DATE CENTRALIZATE
Temei: Art. 22, Art. 23, Art. 51, Art. 52 Constituția României; Art. 296–297 Cod Penal; Carta Drepturilor Fundamentale a UE.
- Semnături înregistrate: ${sigs.length}
- Mărturii depuse în sesiune: ${userReports.length} (+ Cazul inițiatorului #CIV-2026-0001)
- Județe reprezentate: ${counties}

Distribuția pe categorii de abuz:
${catBreakdown}

3. SOLICITĂRI CONCRETE
1) Verificarea independentă a incidentului din 22.07.2026 (Otopeni) și a cazurilor similare de intimidare raportate de cetățeni.
2) Crearea unui mecanism independent de control extern (în afara structurii MAI) pentru investigarea abuzurilor.
3) Obligativitatea camerelor corporale (body-cam) la toate interacțiunile, cu stocare securizată și acces legal în contestații.
4) Sancționarea fermă a amenințărilor, refuzului de motivare legală și hărțuirii psihologice (Art. 296–297 Cod Penal).
5) Garanții reale împotriva represaliilor asupra cetățenilor care depun plângeri.

4. ANEXĂ — MĂRTURII ANONIMIZATE
${appendix}`;
    }

    function renderPetitionDossier() {
      const sigs = getSignatures();
      animateCounter(byId("sig-count-display"), sigs.length);
      byId("sig-count-label").textContent = currentLang === "en"
        ? (sigs.length === 1 ? "signature recorded" : "signatures recorded")
        : (sigs.length === 1 ? "semnătură înregistrată" : "semnături înregistrate");
      byId("sig-progress-bar").style.width = `${Math.min(100, Math.max(3, Math.round((sigs.length / 1000) * 100)))}%`;

      byId("signers-pills").innerHTML = sigs.slice(0, 12).map((s) => `<span class="signer-pill">${esc(s.displayName)} • ${esc(s.location)}</span>`).join("");

      const plain = buildPetitionPlainText(currentDossierLang);
      const lines = plain.split("\n");
      byId("petition-preview").innerHTML = `<div class="rights-panel-animate"><h4>${esc(lines[0])}</h4><div style="white-space:pre-wrap;">${esc(lines.slice(1).join("\n"))}</div></div>`;
    }

    function renderResources() {
      byId("resources-grid").innerHTML = LEGAL_RESOURCES.map((r) => `
        <article class="resource-card">
          <div>
            <span class="badge badge-cat">${esc(currentLang === "en" ? r.scopeEn : r.scope)}</span>
            <h3>${esc(currentLang === "en" ? r.titleEn : r.title)}</h3>
            <p>${esc(currentLang === "en" ? r.descEn : r.desc)}</p>
          </div>
          <a class="resource-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.urlLabel)} ↗</a>
        </article>
      `).join("");
    }

    function initTabLists() {
      document.querySelectorAll('[role="tablist"]').forEach((list) => {
        const tabs = Array.from(list.querySelectorAll("button"));
        if (!tabs.length) return;

        const sync = (activeTab) => {
          tabs.forEach((tab) => {
            const selected = activeTab ? tab === activeTab : tab.classList.contains("active");
            tab.setAttribute("role", "tab");
            tab.setAttribute("aria-selected", String(selected));
            tab.tabIndex = selected ? 0 : -1;
          });
        };

        sync();
        list.addEventListener("click", (event) => {
          const tab = event.target.closest("button");
          if (tab && tabs.includes(tab)) sync(tab);
        });
        list.addEventListener("keydown", (event) => {
          const current = event.target.closest("button");
          if (!current || !tabs.includes(current)) return;
          const currentIndex = tabs.indexOf(current);
          let nextIndex = null;
          if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
          if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          if (event.key === "Home") nextIndex = 0;
          if (event.key === "End") nextIndex = tabs.length - 1;
          if (nextIndex === null) return;
          event.preventDefault();
          tabs[nextIndex].focus();
          tabs[nextIndex].click();
        });
      });
    }

    /* ================= INIT EVENTS ================= */
    document.addEventListener("DOMContentLoaded", () => {
      initDynamicMotion();
      initScrollSpyAndChrome();
      initTabLists();
      initShareBar();

      if (byId("story-timeline")) {
      // Interactive Playable Story Timeline
      const tlSteps = document.querySelectorAll("#story-timeline .tl-step");
      const stopTimelineAuto = () => {
        if (timelinePlayTimer) {
          clearInterval(timelinePlayTimer);
          timelinePlayTimer = null;
          byId("timeline-play-btn").textContent = UI_STRINGS[currentLang].btnPlayTimeline;
        }
      };
      tlSteps.forEach((step, idx) => {
        const activate = () => { stopTimelineAuto(); setTimelineStep(idx); };
        step.addEventListener("click", activate);
        step.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } });
      });
      byId("timeline-play-btn").addEventListener("click", () => {
        if (timelinePlayTimer) { stopTimelineAuto(); return; }
        let cur = 0;
        setTimelineStep(0);
        byId("timeline-play-btn").textContent = currentLang === "en" ? "⏸ Pause timeline" : "⏸ Oprește redarea";
        timelinePlayTimer = setInterval(() => {
          cur += 1;
          if (cur >= tlSteps.length) { stopTimelineAuto(); return; }
          setTimelineStep(cur);
        }, 2600);
      });

      }
      // Emergency Live Rights Mode
      if (byId("open-emergency-btn")) byId("open-emergency-btn").addEventListener("click", openEmergencyModal);
      byId("open-emergency-dock").addEventListener("click", openEmergencyModal);
      byId("emergency-close-btn").addEventListener("click", closeEmergencyModal);
      byId("emergency-modal").addEventListener("click", (e) => { if (e.target === byId("emergency-modal")) closeEmergencyModal(); });
      byId("emergency-download-png").addEventListener("click", downloadRightsCardPng);
      byId("emergency-go-bodycam").addEventListener("click", closeEmergencyModal);

      // Nav & Quick Exit
      byId("menu-toggle").addEventListener("click", () => {
        const open = byId("mobile-drawer").classList.toggle("open");
        byId("menu-toggle").setAttribute("aria-expanded", String(open));
      });
      byId("mobile-drawer").querySelectorAll("a").forEach((a) => a.addEventListener("click", () => byId("mobile-drawer").classList.remove("open")));
      const quickExitButton = byId("quick-exit-btn");
      if (quickExitButton) {
        quickExitButton.addEventListener("click", (event) => {
          event.preventDefault();
          window.location.replace("https://www.google.com");
        });
      }

      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          applyLanguage(btn.dataset.lang);
          showToast(btn.dataset.lang === "en" ? "Switched to English" : "Interfață în limba română");
        });
      });

      if (byId("protest-support-btn")) {
      // Public Protest support, copy & download
      byId("protest-support-btn").addEventListener("click", () => {
        const next = !Boolean(loadJSON(STORAGE.protestSupport, false));
        saveJSON(STORAGE.protestSupport, next);
        renderProtestSupport();
        if (next) {
          spawnSparkBurst(byId("protest-support-btn"));
          showToast(currentLang === "en" ? "Thank you for supporting this public protest!" : "Îți mulțumim că susții acest protest public!");
        }
      });
      byId("copy-protest-btn").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(buildProtestPlainText(currentLang)); } catch {}
        showToast(currentLang === "en" ? "Public protest text copied!" : "Textul protestului public a fost copiat!");
      });
      byId("download-protest-btn").addEventListener("click", () => {
        downloadFile(currentLang === "en" ? "public-protest-otopeni-2026.txt" : "protest-public-otopeni-2026.txt", buildProtestPlainText(currentLang), "text/plain;charset=utf-8");
        showToast(currentLang === "en" ? "Protest (.txt) downloaded!" : "Protestul public (.txt) a fost descărcat!");
      });

      }
      if (byId("dosar-content")) {
      // Dosar Public Tabs
      document.querySelectorAll(".dosar-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          currentDosarTab = tab.dataset.dosarTab;
          document.querySelectorAll(".dosar-tab").forEach((t) => t.classList.toggle("active", t === tab));
          renderDosarPublic();
        });
      });

      }
      if (byId("quote-card-preview")) {
      // 6-Channel Promotion Kit & 1080x1080 Quote Card Studio
      document.querySelectorAll(".channel-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          currentPromoChannel = tab.dataset.channel;
          document.querySelectorAll(".channel-tab").forEach((t) => t.classList.toggle("active", t === tab));
          renderChannelPost();
        });
      });
      byId("copy-channel-post-btn").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(byId("channel-post-preview").textContent || ""); } catch {}
        showToast(currentLang === "en" ? "Channel post copied!" : "Textul pentru acest canal a fost copiat!");
      });
      byId("quote-preset-select").addEventListener("change", renderQuoteCardCanvas);
      byId("quote-custom-input").addEventListener("input", renderQuoteCardCanvas);
      byId("download-quote-png-btn").addEventListener("click", () => {
        const c = byId("quote-card-preview");
        const a = document.createElement("a");
        a.download = "dreptul-de-a-intreba-citat.png";
        a.href = c.toDataURL("image/png");
        a.click();
        spawnSparkBurst(byId("download-quote-png-btn"));
        showToast(currentLang === "en" ? "1080×1080 Quote Card PNG downloaded!" : "Cardul Citat (1080×1080 PNG) a fost descărcat!");
      });

      }
      if (byId("cinema-modal")) {
      // Cinema Modal close events
      byId("cinema-close-btn").addEventListener("click", closeCinemaModal);
      byId("cinema-modal").addEventListener("click", (e) => {
        if (e.target === byId("cinema-modal")) closeCinemaModal();
      });

      }
      if (byId("videos-grid")) {
      // Video Gallery Filters & Studio Uploader
      const uploaderDrawer = byId("video-uploader-drawer");
      const toggleUploader = (forceState) => {
        const nextHidden = typeof forceState === "boolean" ? !forceState : !uploaderDrawer.hidden;
        uploaderDrawer.hidden = nextHidden;
        byId("toggle-video-uploader-btn").setAttribute("aria-expanded", String(!nextHidden));
        if (nextHidden) {
          byId("toggle-video-uploader-btn").focus();
        } else {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          uploaderDrawer.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
        }
      };
      byId("toggle-video-uploader-btn").addEventListener("click", () => toggleUploader());
      byId("close-video-uploader-btn").addEventListener("click", () => toggleUploader(false));

      document.querySelectorAll(".video-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeVideoFilter = btn.dataset.vidFilter;
          document.querySelectorAll(".video-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
          renderVideos();
        });
      });

      document.querySelectorAll(".uploader-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          uploadMode = btn.dataset.uploadMode;
          document.querySelectorAll(".uploader-mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
          byId("upload-mode-file").hidden = uploadMode !== "file";
          byId("upload-mode-url").hidden = uploadMode !== "url";
        });
      });

      const fileInput = byId("vid-file-input");
      const dropzone = byId("video-dropzone");
      const filePill = byId("selected-file-pill");

      const handlePickedFile = (file) => {
        if (!file) return;
        pendingLocalFile = file;
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        filePill.textContent = `✓ ${file.name} (${sizeMb} MB)`;
        filePill.hidden = false;
        if (!byId("vid-title").value.trim()) {
          byId("vid-title").value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
        }
      };

      fileInput.addEventListener("change", () => handlePickedFile(fileInput.files?.[0]));
      ["dragenter", "dragover"].forEach((ev) => dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.add("dragover"); }));
      ["dragleave", "drop"].forEach((ev) => dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.remove("dragover"); }));
      dropzone.addEventListener("drop", (e) => {
        const f = e.dataTransfer?.files?.[0];
        if (f && f.type.startsWith("video/")) handlePickedFile(f);
        else showToast(currentLang === "en" ? "Please drop a valid video file (.mp4, .webm, .mov)." : "Te rugăm să alegi un fișier video valid (.mp4, .webm, .mov).");
      });

      byId("add-video-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = byId("vid-title").value.trim();
        const category = byId("vid-cat").value;
        const format = byId("vid-format").value;
        const desc = byId("vid-desc").value.trim();

        if (title.length < 2) {
          showToast(currentLang === "en" ? "Please enter a video title." : "Te rugăm să introduci un titlu pentru video.");
          return;
        }

        const btn = byId("btn-save-video");
        btn.disabled = true;

        try {
          const id = `vid-user-${Date.now()}`;
          let newItem;

          if (uploadMode === "file") {
            if (!pendingLocalFile) {
              showToast(currentLang === "en" ? "Please select or drop a video file first." : "Te rugăm să alegi mai întâi un fișier video.");
              btn.disabled = false;
              return;
            }
            btn.textContent = currentLang === "en" ? "Saving video..." : "Se salvează videoul...";
            await saveVideoBlob(id, pendingLocalFile);
            newItem = {
              id, source: "indexeddb", url: "", filename: pendingLocalFile.name,
              title, category, format, desc, tags: "", isDefault: false,
              createdAt: new Date().toISOString().slice(0, 10)
            };
          } else {
            const rawUrl = byId("vid-url-input").value.trim();
            if (!isSafeVideoUrl(rawUrl)) {
              showToast(currentLang === "en" ? "Please enter a valid http(s) or videos/ link." : "Te rugăm să introduci un link valid (https://... sau videos/...).");
              btn.disabled = false;
              return;
            }
            newItem = {
              id, source: "url", url: rawUrl,
              title, category, format, desc, tags: "", isDefault: false,
              createdAt: new Date().toISOString().slice(0, 10)
            };
          }

          saveJSON(STORAGE.videos, [newItem, ...getUserVideos()]);
          byId("add-video-form").reset();
          pendingLocalFile = null;
          filePill.hidden = true;
          activeVideoFilter = "all";
          document.querySelectorAll(".video-filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.vidFilter === "all"));
          toggleUploader(false);
          await renderVideos();
          showToast(currentLang === "en" ? "Video added to gallery!" : "Videoul a fost adăugat în galerie!");
        } catch (err) {
          showToast(currentLang === "en" ? "Could not save local video (browser storage limit)." : "Nu s-a putut salva videoul local (limită spațiu browser).");
        } finally {
          btn.disabled = false;
          btn.textContent = UI_STRINGS[currentLang].btnSaveVideo;
        }
      });

      byId("export-videos-code-btn").addEventListener("click", async () => {
        const list = getAllVideos().map(({ id, source, url, filename, title, category, format, desc, tags }) => ({
          id,
          source: source === "indexeddb" ? "local-path" : source,
          url: source === "indexeddb" ? `videos/${filename || "video.mp4"}` : url,
          title, category, format, desc, tags
        }));
        const json = JSON.stringify(list, null, 2);
        try { await navigator.clipboard.writeText(json); } catch {}
        downloadFile("observator-civic-videos.json", json, "application/json;charset=utf-8");
        showToast(currentLang === "en" ? "Video list exported & copied!" : "Lista video a fost exportată (.json) și copiată!");
      });

      }
      if (byId("download-rights-png")) {
      // Rights Tabs + PNG
      document.querySelectorAll(".rights-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          currentRightsTab = tab.dataset.rightsTab;
          document.querySelectorAll(".rights-tab").forEach((t) => t.classList.toggle("active", t === tab));
          renderRights();
        });
      });
      byId("download-rights-png").addEventListener("click", downloadRightsCardPng);

      }
      if (byId("gen-type")) {
      // 30-Day Body-Cam Countdown & Legal Template Generator
      byId("bodycam-date-picker").addEventListener("change", updateBodycamCountdown);
      ["gen-type", "gen-date", "gen-city", "gen-unit", "gen-facts"].forEach((id) => {
        byId(id).addEventListener("input", renderLegalPreview);
        byId(id).addEventListener("change", renderLegalPreview);
      });
      byId("btn-copy-legal").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(buildLegalTemplate(false)); } catch {}
        showToast(currentLang === "en" ? "Document template copied!" : "Modelul de document a fost copiat!");
      });
      byId("btn-dl-legal").addEventListener("click", () => {
        const type = byId("gen-type").value;
        downloadFile(`observator-civic-${type}.txt`, buildLegalTemplate(false), "text/plain;charset=utf-8");
        showToast(currentLang === "en" ? "Document .txt downloaded!" : "Documentul .txt a fost descărcat!");
      });

      }
      if (byId("testimony-form")) {
      // Testimony Form (Live Web3Forms Delivery + Progress + Quick Impact Chips)
      const tForm = byId("testimony-form");
      const summaryEl = byId("rep-summary");
      const impactEl = byId("rep-impact");
      const consentEl = byId("rep-consent");

      [summaryEl, impactEl, consentEl].forEach((el) => {
        el.addEventListener("input", updateFormProgress);
        el.addEventListener("change", updateFormProgress);
      });

      byId("impact-chips").querySelectorAll(".impact-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const tag = chip.dataset.impact;
          const cur = impactEl.value.trim();
          if (!cur.toLowerCase().includes(tag.toLowerCase())) {
            impactEl.value = cur ? `${cur}; ${tag}` : tag;
          }
          impactEl.focus();
          updateFormProgress();
        });
      });

      tForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const summary = summaryEl.value.trim();
        const impact = impactEl.value.trim();
        if (summary.length < 30 || !impact || !consentEl.checked) {
          showToast(currentLang === "en" ? "Please complete all required fields (at least 30 characters) and consent." : "Te rugăm să completezi toate câmpurile obligatorii (minim 30 de caractere) și acordul.");
          return;
        }
        const btn = byId("btn-submit-report");
        btn.disabled = true;
        btn.textContent = currentLang === "en" ? "Submitting securely..." : "Se transmite securizat...";

        const code = `#CIV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const period = `${byId("rep-month").value} ${byId("rep-year").value}`;
        const rawVideoUrl = (byId("rep-video").value || "").trim();
        const videoUrl = isSafeVideoUrl(rawVideoUrl) ? rawVideoUrl : "";
        const entry = {
          id: code, isSample: false,
          category: byId("rep-category").value,
          county: byId("rep-county").value,
          period,
          unit: byId("rep-unit").value,
          complaint: byId("rep-complaint").value,
          alias: byId("rep-alias").value.trim() || (currentLang === "en" ? "Anonymous Citizen" : "Cetățean Anonim"),
          summary, impact, videoUrl, solidarity: 1,
          createdAt: new Date().toISOString().slice(0, 10)
        };

        const sent = await sendToWeb3Forms({
          subject: `Observator Civic — Mărturie Anonimă ${code} (${entry.county})`,
          from_name: "Observator Civic RO",
          case_code: code,
          abuse_type: getCatLabel(entry.category, "ro"),
          county: entry.county,
          period: entry.period,
          unit: getUnitLabel(entry.unit, "ro"),
          complaint_status: getCompLabel(entry.complaint, "ro"),
          alias: entry.alias,
          summary: entry.summary,
          impact: entry.impact,
          video_evidence: entry.videoUrl || "Nespecificat"
        });

        saveJSON(STORAGE.testimonies, [entry, ...getUserTestimonies()]);
        lastSubmittedReport = entry;
        byId("receipt-code").textContent = code;
        byId("receipt-delivery-badge").textContent = sent
          ? "✓ Mărturie transmisă securizat către inițiator & salvată local"
          : "✓ Mărturie salvată local (verifică conexiunea pentru trimitere online)";
        tForm.hidden = true;
        byId("report-receipt").hidden = false;
        btn.disabled = false;
        btn.textContent = UI_STRINGS[currentLang].btnSubmitReport;

        renderStatsAndArchive();
        renderPetitionDossier();
        showToast(`Mărturia ${code} a fost înregistrată anonim.`);
      });

      byId("copy-receipt-code").addEventListener("click", async () => {
        if (!lastSubmittedReport) return;
        try { await navigator.clipboard.writeText(lastSubmittedReport.id); } catch {}
        showToast("Codul anonim a fost copiat!");
      });
      byId("download-receipt-btn").addEventListener("click", () => {
        if (!lastSubmittedReport) return;
        const r = lastSubmittedReport;
        const txt = `OBSERVATOR CIVIC — DOVADĂ MĂRTURIE ANONIMĂ\nCod: ${r.id}\nData: ${r.createdAt}\nJudeț: ${r.county}\nPerioada: ${r.period}\nTip abuz: ${getCatLabel(r.category, "ro")}\nStructură: ${getUnitLabel(r.unit, "ro")}\n\nDESCRIERE:\n${r.summary}\n\nIMPACT:\n${r.impact}`;
        downloadFile(`marturie-${r.id.replace("#", "")}.txt`, txt, "text/plain;charset=utf-8");
      });
      byId("submit-another-btn").addEventListener("click", () => {
        tForm.reset();
        updateFormProgress();
        byId("report-receipt").hidden = true;
        tForm.hidden = false;
      });

      }
      if (byId("archive-search")) {
      // Archive Filters, Reset & Export
      ["archive-search", "archive-filter-cat", "archive-filter-source"].forEach((id) => {
        byId(id).addEventListener("input", renderStatsAndArchive);
        byId(id).addEventListener("change", renderStatsAndArchive);
      });
      byId("reset-filters-btn").addEventListener("click", () => {
        byId("archive-search").value = "";
        byId("archive-filter-cat").value = "all";
        byId("archive-filter-source").value = "all";
        activeCountyFilter = "all";
        renderStatsAndArchive();
      });
      byId("export-json-btn").addEventListener("click", () => {
        downloadFile("observator-civic-arhiva.json", JSON.stringify({ exportedAt: new Date().toISOString(), signatures: getSignatures().length, note: "Real citizen testimonies only (illustrative demos excluded)", testimonies: getUserTestimonies() }, null, 2), "application/json;charset=utf-8");
        showToast("Arhiva JSON (doar mărturii reale) a fost descărcată.");
      });
      byId("export-csv-btn").addEventListener("click", () => {
        const rows = [["Cod", "Sursa", "Tip Abuz", "Judet", "Perioada", "Structura", "Status", "Pseudonim", "Descriere", "Impact", "Data"]];
        getUserTestimonies().forEach((t) => rows.push([t.id, "Cetatean", getCatLabel(t.category, "ro"), t.county, t.period, getUnitLabel(t.unit, "ro"), getCompLabel(t.complaint, "ro"), t.alias, t.summary, t.impact, t.createdAt]));
        const csv = "\uFEFF" + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
        downloadFile("observator-civic-marturii.csv", csv, "text/csv;charset=utf-8");
        showToast("Tabelul CSV (doar mărturii reale) a fost descărcat.");
      });

      }
      if (byId("petition-sign-form")) {
      // Petition Sign Form (Live Web3Forms Delivery)
      byId("petition-sign-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const rawName = byId("sig-name").value.trim();
        const location = byId("sig-location").value;
        const email = byId("sig-email").value.trim();
        const hideFull = byId("sig-anon-display").checked;
        if (rawName.length < 2) { showToast(currentLang === "en" ? "Please enter your name or initials." : "Te rugăm să introduci numele sau inițialele tale."); return; }

        const btn = byId("btn-sign-petition");
        btn.disabled = true;
        btn.textContent = currentLang === "en" ? "Recording..." : "Se înregistrează...";

        const displayName = hideFull ? toInitials(rawName) : rawName;
        await sendToWeb3Forms({
          subject: `Observator Civic — Semnătură Petiție (${location})`,
          from_name: "Observator Civic Petiție",
          public_display: displayName,
          full_name_private: rawName,
          location,
          email: email || "Nespecificat"
        });

        saveJSON(STORAGE.signatures, [{ displayName, location, date: new Date().toISOString().slice(0, 10) }, ...getSignatures()]);
        byId("petition-sign-form").reset();
        byId("sig-anon-display").checked = true;
        btn.disabled = false;
        btn.textContent = UI_STRINGS[currentLang].btnSignPetition;

        renderStatsAndArchive();
        renderPetitionDossier();
        spawnSparkBurst(byId("btn-sign-petition"));
        showToast(currentLang === "en" ? "Your signature was recorded! Thank you!" : "Semnătura ta a fost transmisă și înregistrată! Mulțumim!");
      });

      document.querySelectorAll(".dossier-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          currentDossierLang = tab.dataset.docLang;
          document.querySelectorAll(".dossier-tab").forEach((t) => t.classList.toggle("active", t === tab));
          renderPetitionDossier();
        });
      });
      byId("copy-petition-btn").addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(buildPetitionPlainText(currentDossierLang)); } catch {}
        showToast(currentLang === "en" ? "Petition text copied!" : "Textul petiției a fost copiat!");
      });
      byId("download-dossier-btn").addEventListener("click", () => {
        downloadFile(currentDossierLang === "en" ? "international-petition-romania.txt" : "petitie-nationala-romania.txt", buildPetitionPlainText(currentDossierLang), "text/plain;charset=utf-8");
        showToast(currentLang === "en" ? "Petition dossier (.txt) downloaded!" : "Dosarul petiției (.txt) a fost descărcat!");
      });
      byId("print-dossier-btn").addEventListener("click", () => window.print());

      }
      applyLanguage("ro");
      if (byId("gen-type")) renderLegalPreview();
    });
  })();
