window.INITIAL_FOLDERS = [
  {
    id: "neuro-fallbuch-set-1",
    code: "NEURO-01",
    title: "Neurologie Fallbuch – Set 1 (6 Kernfälle)",
    subtitle: "Enzephalitis · M1-Mediaverschluss · Radialisparese · HMSN I · Prolaktinom · Status epilepticus",
    accent: "#38bdf8",
    cases: [
      // ============================================================
      // FALL 8: HERPES-SIMPLEX-VIRUS-ENZEPHALITIS (HSV-1)
      // ============================================================
      {
        id: "fall-8",
        caseNumber: "Fall 8",
        title: "70-Jähriger mit Fieber, Psychosyndrom und «fokaler Neurologie»",
        diagnosisRevealed: "Herpes-simplex-Virus-Enzephalitis (HSV-1)",
        bloomRange: "L3–L6",
        estimatedMin: 25,
        sourceRef: "Fall 8 (Fragen 8.1–8.6) · Neuroinfektiologie / Intensivmedizin",
        vignette:
          "In der Notaufnahme stellt ein Mann seinen 70-jährigen, allein lebenden Vater vor, da dieser ihm am Telefon verwirrt und verlangsamt vorgekommen sei und z. T. unsinniges Zeug geantwortet habe. Zuletzt habe er seinen Vater vor 5 Tagen gesehen, da sei dieser etwas nervös und missgelaunt gewesen und habe «eine leichte Grippe» gehabt. Vorerkrankungen: Diabetes mellitus, arterielle Hypertonie, Vorhofflimmern und KHK. Aktuell klagt der Patient nur über mässige Kopfschmerzen und wirkt aggressiv-gespannt. Neurologischer Befund: sensorische Aphasie, leichtgradige Hemiparese rechts mit gleichseitigen positiven Pyramidenbahnzeichen, deutliche psychomotorische Verlangsamung. Körpertemperatur 39,5 °C. Plötzlich kommt es zu einem links-fokal eingeleiteten, sekundär generalisierten Krampfanfall. Ein Notfall-CT des Kopfes ist bis auf eine leichte Hirnatrophie unauffällig. Wegen rasch progredienter Bewusstseinseintrübung erfolgt die Verlegung auf die Intensivstation.",
        progressiveFindings: [
          {
            id: "f8-lab",
            title: "Schritt 1: Pathologische Blutwerte einblenden",
            content:
              "Leukozyten 2800/µl (Lymphozyten 70 %), Hb 10,8 g/dl, Thrombozyten 400 000/µl, Kreatinin 1,8 mg/dl, γ-GT 255 U/l, GOT 95 U/l, GPT 44 U/l, CRP 185 mg/l."
          },
          {
            id: "f8-lp",
            title: "Schritt 2: Lumbalpunktion & CT-Angiografie aufdecken",
            content:
              "Lumbalpunktion: Zellzahl 45/µl, Gesamteiweiss 510 mg/l, Glukose im Verhältnis zur Blutglukose normal, Laktat 2,9 mmol/l. CT-Angiografie mit Darstellung der venösen Phase: unauffällig."
          }
        ],
        primingChecklist: [
          "Welche 3 gefährlichsten Notfall-DDs stecken hinter «Fieber + Wesensänderung + linkshemisphärische Herdsymptomatik + leeres Nativ-CCT»?",
          "Welche 2 Untersuchungen klären Infektion vs. Gefäss-/Sinusvenenthrombose sofort?",
          "Welcher einzelne Laborwert zwingt dich bei deiner wichtigsten Akuttherapie zur Dosisanpassung?"
        ],
        media: null,
        sketchPrompt:
          "Zeichne einen Koronarschnitt des Gehirns und markiere die Prädilektionsstellen der HSV-1-Enzephalitis (medialer Temporallappen, Hippocampus, Inselrinde, Gyrus cinguli) sowie die typische Aussparung der Basalganglien.",
        knowledgeUnits: [
          {
            id: "KU-8.1",
            priority: "P1",
            bloom: "L4",
            title: "Klinische Trias & Differenzialdiagnosen bei Fieber + fokaler Neurologie",
            content:
              "Die Trias aus <strong>Fieber (39,5 °C)</strong>, <strong>Psychosyndrom/Wesensänderung</strong> und <strong>temporaler Herdsymptomatik</strong> (sensorische Aphasie, links-fokaler Krampfanfall) nach grippalem Prodromalstadium ist hochverdächtig auf eine <strong>HSV-1-Enzephalitis</strong>. Zwingende Notfall-DDs: <strong>bakterielle Meningoenzephalitis / Hirnabszess / septisch-embolische Herdenzephalitis</strong>, <strong>Sinus- und Hirnvenenthrombose (SVT)</strong>, <strong>kardioembolischer Hirninfarkt</strong> (Vorhofflimmern!) mit Begleitinfekt und <strong>Autoimmunenzephalitis</strong>.",
            redFlag: "Ein unauffälliges Nativ-CCT schliesst weder HSV-Enzephalitis noch SVT noch frühen Hirninfarkt aus!"
          },
          {
            id: "KU-8.2",
            priority: "P1",
            bloom: "L5",
            title: "Notfalldiagnostik: LP, CTA (venöse Phase) & Liquorkonstellation",
            content:
              "Nächste beiden Schlüsselschritte nach CCT-Ausschluss einer Massenverschiebung: <strong>1. Lumbalpunktion</strong> (Zellzahl, Eiweiss, Glukose-Quotient, Laktat, <strong>HSV-1/2-PCR</strong>, Kultur) und <strong>2. CT-Angiografie inkl. venöser Phase</strong> (Ausschluss SVT & arterieller Verschluss). Befund hier: <strong>leichte Pleozytose (45/µl)</strong>, leicht erhöhtes Eiweiss (510 mg/l), <strong>normale Glukose</strong>, leicht erhöhtes Laktat (2,9 mmol/l) -> klassisch für <strong>virale Enzephalitis</strong>.",
            redFlag: "Bei Leukopenie (2800/µl, 70 % Lymphozyten) und CRP 185 mg/l immer auch Blutkulturen abnehmen und bakterielle Genese parallel mitdenken."
          },
          {
            id: "KU-8.3",
            priority: "P1",
            bloom: "L6",
            title: "Soforttherapie: Aciclovir i.v., Nierenanpassung & kalkulierte Antibiose",
            content:
              "Sofortige empirische i.v.-Gabe von <strong>Aciclovir (Standard 10 mg/kg KG alle 8 h über mind. 14 Tage)</strong> – <strong>niemals auf das PCR-Ergebnis warten!</strong> Wegen <strong>Niereninsuffizienz (Kreatinin 1,8 mg/dl)</strong> zwingend <strong>GFR-adaptierte Dosisanpassung</strong> und gute Hydratation (Prävention einer Kristallnephropathie). Bis zum sicheren Ausschluss einer bakteriellen Genese zusätzlich <strong>kalkulierte Antibiose (Ceftriaxon + Ampicillin</strong> wegen Listerien bei Alter > 50 J. & Diabetes).",
            redFlag: "Unbehandelte Letalität der HSV-Enzephalitis ca. 70 % – jede Stunde Therapieverzögerung verschlechtert das Outcome massiv."
          },
          {
            id: "KU-8.4",
            priority: "P1",
            bloom: "L3",
            title: "Charakteristische Befunde in cMRT und EEG",
            content:
              "<strong>cMRT</strong> (sensitivste Bildgebung): asymmetrische Hyperintensitäten in <strong>T2, FLAIR und DWI</strong> im <strong>medialen Temporallappen, Inselrinde und Gyrus cinguli</strong> (oft hämorrhagisch-nekrotisierend). <strong>EEG</strong>: temporaler Herdbefund und <strong>periodische lateralisierte epileptiforme Entladungen (PLEDs/LPDs)</strong> im Abstand von 1–3 s.",
            redFlag: "Bei rascher Bewusstseinstrübung Intensivüberwachung wegen Gefahr der temporalen Einklemmung."
          },
          {
            id: "KU-8.5",
            priority: "P3",
            bloom: "L4",
            title: "Pathophysiologie der niedrigen Liquorzellzahl",
            content:
              "Bei der Enzephalitis spielt sich die Entzündung primär im <strong>Hirnparenchym</strong> ab und weniger direkt an den <strong>Leptomeningen</strong> im Subarachnoidalraum. Daher gelangen deutlich weniger Entzündungszellen in den Liquor als bei einer harmloseren viralen Meningitis.",
            redFlag: "Eine niedrige Zellzahl darf niemals als «harmloser Befund» fehlinterpretiert werden."
          }
        ],
        gates: [
          {
            id: "G-8.1",
            questionCode: "8.1",
            bloom: "L4",
            question: "An welche Erkrankungen denken Sie differenzialdiagnostisch – und welche Hinweise aus der Anamnese stützen jede einzelne?",
            socraticHints: [
              "Sokratische Frage 1: Der Patient hat Fieber UND eine fokale Störung (sensorische Aphasie, rechtsseitige Hemiparese, links-fokaler Anfall). Welche 3 grossen Kategorien (infektiös, vaskulär-venös, vaskulär-arteriell/septisch) müssen sofort auf den Tisch?",
              "Sokratische Frage 2: Schau auf die Vorerkrankungen (VHF, Diabetes) und das unauffällige Nativ-CCT: Was bleibt trotz leerem CCT hochgefährlich?"
            ],
            kuRefs: ["KU-8.1"],
            rubric: [
              "Virale Enzephalitis (v. a. HSV-1-Enzephalitis) genannt",
              "Bakterielle Meningoenzephalitis / septische Herdenzephalitis / Hirnabszess (Endokarditis!) genannt",
              "Sinus- und Hirnvenenthrombose (SVT) genannt",
              "Ischämischer Schlaganfall (kardioembolisch bei VHF) mit Begleitinfekt/Delir oder Autoimmunenzephalitis erwogen"
            ],
            modelAnswer:
              "1. Virale Enzephalitis (v. a. HSV-Enzephalitis: Fieber + Wesensänderung + temporale Herdsymptomatik/Anfall).\n2. Bakterielle Meningoenzephalitis bzw. Hirnabszess / septisch-embolische Herdenzephalitis (bei Endokarditis/Diabetes).\n3. Sinus- und Hirnvenenthrombose (Kopfschmerz, fokale Defizite, fokal eingeleitete Anfälle, unauffälliges Nativ-CCT möglich).\n4. Kardioembolischer Hirninfarkt links (Vorhofflimmern!) im frühen Zeitfenster (CCT noch unauffällig) mit Begleitinfekt/Delir.\n5. Autoimmunenzephalitis (limbische Enzephalitis; seltener hohes Fieber/CRP 185 mg/l).",
            profDeepDive:
              "Die Kunst in der Notaufnahme ist es, das «leere Nativ-CCT» nicht als Entwarnung zu werten: Weder Frühinfarkt noch SVT noch HSV-Enzephalitis sind im Nativ-CCT sicher ausgeschlossen."
          },
          {
            id: "G-8.2",
            questionCode: "8.2",
            bloom: "L5",
            question: "Was sind nach den Laborwerten Ihre nächsten beiden wichtigsten Untersuchungsschritte?",
            socraticHints: [
              "Sokratische Frage 1: Mit welcher Untersuchung klärst du die infektiöse/entzündliche Achse direkt im ZNS, nachdem das CCT eine Massenverschiebung ausgeschlossen hat?",
              "Sokratische Frage 2: Wie schliesst du rasch sowohl einen Gefässverschluss als auch eine Sinusvenenthrombose aus?"
            ],
            kuRefs: ["KU-8.2"],
            rubric: [
              "Lumbalpunktion (Zellzahl, Zytologie, Eiweiss, Glukose-Quotient, Laktat, HSV-PCR, Mikrobiologie)",
              "Gefässbildgebung: CT-Angiografie inkl. venöser Phase (Ausschluss SVT/Verschluss) bzw. cMRT + EEG"
            ],
            modelAnswer:
              "1. Lumbalpunktion (LP) zur Liquordiagnostik (Zellzahl, Eiweiss, Glukose/Blutglukose-Quotient, Laktat, HSV-1/2-PCR, Gramfärbung/Kultur; vorheriges CCT schliesst Hirndruck/Raumforderung aus).\n2. CT-Angiografie inklusive venöser Phase (Ausschluss einer Sinus-/Hirnvenenthrombose sowie eines arteriellen Gefässverschlusses); im Verlauf zeitnahes cMRT und EEG (plus Blutkulturen vor Antibiose).",
            profDeepDive:
              "Beachte: Im klinischen Alltag darf die erste Aciclovir-Gabe (und bei V. a. bakterielle Meningitis die Antibiose) bei verzögerter LP niemals hinausgeschoben werden."
          },
          {
            id: "G-8.3",
            questionCode: "8.3",
            bloom: "L4",
            question: "Welche Erkrankung ist anhand von Klinik, LP (45 Zellen/µl, Eiweiss 510 mg/l, normale Glukose, Laktat 2,9 mmol/l) und unauffälliger CTA am wahrscheinlichsten?",
            socraticHints: [
              "Sokratische Frage 1: Spricht eine Zellzahl von 45/µl mit normaler Glukose eher für eine eitrige bakterielle Meningitis oder für eine virale ZNS-Infektion?",
              "Sokratische Frage 2: Welcher Erreger befällt bevorzugt den linken Temporallappen und erklärt sensorische Aphasie + fokal eingeleiteten Krampfanfall?"
            ],
            kuRefs: ["KU-8.1", "KU-8.2"],
            rubric: [
              "Herpes-simplex-Virus-Enzephalitis (HSV-1) exakt benannt",
              "Verknüpfung von temporolimbischer Klinik + milder Pleozytose + normaler Glukose"
            ],
            modelAnswer:
              "Am wahrscheinlichsten ist eine Herpes-simplex-Virus-Enzephalitis (meist HSV-1). Die Kombination aus Fieber, prodromaler Wesensänderung, temporaler Herdsymptomatik (sensorische Aphasie, links-fokaler Anfall) und moderater Pleozytose (45/µl) mit normaler Glukose und leicht erhöhtem Eiweiss/Laktat ist hochcharakteristisch.",
            profDeepDive:
              "Das Laktat von 2,9 mmol/l ist leicht erhöht (Parenchymnekrose), liegt aber typischerweise unter dem klassischen bakteriellen Cut-off (> 3,5 mmol/l)."
          },
          {
            id: "G-8.4",
            questionCode: "8.4",
            bloom: "L6",
            question: "Welche Therapie ist jetzt unbedingt indiziert – und welche kritische Labor-Falle müssen Sie dabei beachten?",
            socraticHints: [
              "Sokratische Frage 1: Welches Virostatikum ist die Lebensversicherung bei HSV-Enzephalitis und wann genau startest du es?",
              "Sokratische Frage 2: Wirf einen genauen Blick auf das Kreatinin im Labor (1,8 mg/dl) und das Alter (70 J.) + Diabetes. Was passiert, wenn du stur Standarddosis gibst oder Bakterien vergisst?"
            ],
            kuRefs: ["KU-8.3"],
            rubric: [
              "Sofortige i.v.-Gabe von Aciclovir (10 mg/kg KG alle 8 h) noch vor PCR-Ergebnis",
              "Dosisanpassung an die Niereninsuffizienz (Kreatinin 1,8 mg/dl) + Hydratation bedacht",
              "Kalkulierte Antibiose (Ceftriaxon + Ampicillin wegen Listerien > 50 J.) bis zum Ausschluss bakterieller Genese + antikonvulsive/intensivmedizinische Therapie"
            ],
            modelAnswer:
              "Unverzügliche hochdosierte i.v.-Therapie mit Aciclovir (Standard 10 mg/kg KG alle 8 h über mind. 14 Tage), zwingend angepasst an die eingeschränkte Nierenfunktion (Kreatinin 1,8 mg/dl -> GFR berechnen, gute Hydratation gegen Kristallnephropathie!). Solange eine bakterielle Meningoenzephalitis (inkl. Listerien bei Alter > 50 J. und Diabetes) nicht sicher ausgeschlossen ist, zusätzlich kalkulierte Antibiose (z. B. Ceftriaxon + Ampicillin). Begleitend Intensivüberwachung, Hirndruckprophylaxe und antikonvulsive Therapie.",
            profDeepDive:
              "Unbehandelt beträgt die Letalität der HSV-Enzephalitis ca. 70 %, mit frühzeitigem Aciclovir sinkt sie auf ca. 15–20 %. Jede verlorene Stunde verschlechtert das neurologische Outcome."
          },
          {
            id: "G-8.5",
            questionCode: "8.5",
            bloom: "L3",
            question: "Welche charakteristischen Befunde wären im EEG sowie in einem zerebralen MRT bei dieser Erkrankung zu erwarten?",
            socraticHints: [
              "Sokratische Frage 1: Welche MRT-Sequenzen zeigen früh ein zytotoxisches/vasogenes Ödem, und welche anatomischen Strukturen (3 nennen!) sind typischerweise asymmetrisch betroffen?",
              "Sokratische Frage 2: Welches charakteristische periodische Muster siehst du im EEG temporal?"
            ],
            kuRefs: ["KU-8.4"],
            rubric: [
              "EEG: temporaler Herdbefund (Verlangsamung) und periodische lateralisierte epileptiforme Entladungen (PLEDs/LPDs) alle 1–3 s",
              "cMRT: Hyperintensitäten in T2, FLAIR und DWI im medialen Temporallappen (Hippocampus), Inselrinde und Gyrus cinguli, oft asymmetrisch und teils hämorrhagisch"
            ],
            modelAnswer:
              "EEG: Regionale Verlangsamung temporal/frontotemporal sowie charakteristische periodische lateralisierte epileptiforme Entladungen (PLEDs bzw. LPDs) in Abständen von 1–3 Sekunden.\ncMRT: Sensitivste Bildgebung! Asymmetrische Signalsteigerungen in FLAIR, T2 und DWI (Diffusionsstörung) im medialen Temporallappen (Hippocampus, Amygdala), in der Inselrinde und im Gyrus cinguli (limbisches System), häufig mit petechialen Einblutungen (T2*/SWI) und Kontrastmittelaufnahme im Verlauf.",
            profDeepDive:
              "Die Aussparung der Basalganglien hilft im MRT, eine HSV-Enzephalitis von einem grossen Mediainfarkt abzugrenzen!"
          },
          {
            id: "G-8.6",
            questionCode: "8.6",
            bloom: "L4",
            question: "Warum ist die Liquorzellzahl bei dieser lebensbedrohlichen Erkrankung oft deutlich niedriger als bei einer wesentlich harmloseren viralen Meningitis?",
            socraticHints: [
              "Sokratische Frage 1: Wo genau (in welchem Gewebekompartiment) sitzt der Entzündungsherd bei der Enzephalitis im Vergleich zur Meningitis?",
              "Sokratische Frage 2: Wie nahe liegt dieser Herd am Subarachnoidalraum, aus dem wir den Liquor punktieren?"
            ],
            kuRefs: ["KU-8.5"],
            rubric: [
              "Entzündung bei Enzephalitis primär im Hirnparenchym lokalisiert",
              "Bei Meningitis direkte Entzündung der Leptomeningen mit unmittelbarem Übertritt der Leukozyten in den Subarachnoidalraum/Liquor"
            ],
            modelAnswer:
              "Bei einer Enzephalitis spielt sich der entzündlich-nekrotisierende Prozess vorwiegend tief im Hirnparenchym ab; die Leptomeningen sind oft nur gering mitbeteiligt. Dadurch treten vergleichsweise wenige Entzündungszellen in den Subarachnoidalraum (Liquor) über. Bei einer viralen Meningitis hingegen sind direkt die Hirnhäute in unmittelbarem Liquorkontakt entzündet, was zu einer deutlich höheren Pleozytose (oft mehrere Hundert Zellen/µl) führt.",
            profDeepDive:
              "Merksatz: In der Neurologie korreliert die absolute Liquorzellzahl bei viralen Infektionen NICHT mit der klinischen Gefährlichkeit."
          }
        ]
      },

      // ============================================================
      // FALL 9: AKUTER MEDIAVERSCHLUSS M1 LINKS
      // ============================================================
      {
        id: "fall-9",
        caseNumber: "Fall 9",
        title: "60-Jähriger mit schweren akuten Schlaganfallssymptomen",
        diagnosisRevealed: "Akuter linksseitiger Mediaverschluss (M1-Segment)",
        bloomRange: "L2–L6",
        estimatedMin: 25,
        sourceRef: "Fall 9 (Fragen 9.1–9.5) · Abb. 9.1 Nativ-CCT & Perfusions-CT",
        vignette:
          "«Schlaganfallalarm» in der Notaufnahme: Ein 60-jähriger Mann habe zu Hause am Frühstückstisch plötzlich nicht mehr sprechen können und sei beim Aufstehen mit einer Schwäche der rechten Körperhälfte gestürzt. Befund beim Eintreffen: somnolenter Patient mit einer nicht überwindbaren Blickwendung nach links, versteht nur teilweise und spricht nicht. Auf Aufforderung drückt er die Hand mit seiner linken Hand; die rechte Körperhälfte wird auch auf Schmerzreize hin nicht bewegt. Babinski-Zeichen rechts positiv. Zeit seit Symptombeginn: ca. 70 Minuten. Laut Ehefrau nimmt der Patient Medikamente gegen Bluthochdruck und eine «Blutverdünnung», die Namen der Präparate hat sie in der Aufregung vergessen.",
        progressiveFindings: [
          {
            id: "f9-ct",
            title: "Schritt 1: Nativ-CCT & Perfusions-CT (Abb. 9.1) einblenden",
            content:
              "Siehe Bildviewer in Phase 2 (Abb. 9.1 a–c): Nativ-CCT (a) mit hyperdensem Gefässzeichen links (roter Pfeil), Perfusions-CT MTT (b) und Mismatch-Karte (c: Infarktkern rot, Penumbra grün)."
          }
        ],
        primingChecklist: [
          "Welche Hemisphäre und welches Gefässterritorium erklären Hemiplegie rechts + globale Aphasie + Blickwendung nach links?",
          "Kannst du klinisch sicher zwischen Ischämie und Hirnblutung unterscheiden?",
          "Warum ist die unklare «Blutverdünnung» der entscheidende Wendepunkt für deine Therapieentscheidung?"
        ],
        media: {
          imagePath: "assets/fall9_cct.jpg",
          caption: "Abb. 9.1: Nativ-CCT (a) und Perfusions-CT (b: MTT, c: Core/Penumbra) bei akutem Mediaverschluss links.",
          alt: "Nativ-CCT mit hyperdensem Mediazeichen links und Perfusions-CT mit grossem Mismatch",
          fallbackSvgType: "cct_mca",
          inspectionPrompts: [
            "Identifiziere den roten Pfeil in (a): Was liegt im M1-Segment der linken A. cerebri media?",
            "Vergleiche die blaue Fläche in (b, MTT) mit der roten und grünen Fläche in (c): Wie gross ist die rettbare Penumbra?"
          ]
        },
        sketchPrompt:
          "Zeichne schematisch die horizontale Blickbahn vom linken frontalen Blickzentrum (FEF) zur rechten pontinen PPRF und erkläre den Unterschied zwischen kortikaler («schaut Herd an») und pontiner («schaut Lähmung an») Blickdeviation.",
        knowledgeUnits: [
          {
            id: "KU-9.1",
            priority: "P1",
            bloom: "L2",
            title: "Akutes linkshemisphärisches Mediainfarkt-Syndrom",
            content:
              "Klinische Konstellation: <strong>kontralaterale sensomotorische Hemiplegie</strong> (rechts), <strong>globale Aphasie</strong> (dominante linke Hemisphäre), <strong>konjugierte Blickwendung nach links</strong> und Bewusstseinsstörung. Hauptursachen: <strong>Hirninfarkt (ca. 80–85 %)</strong> vs. <strong>intrazerebrale Blutung (ca. 15–20 %)</strong>.",
            redFlag: "Ischämie und Blutung sind klinisch NICHT unterscheidbar -> sofortige Bildgebung zwingend vor jeder Antikoagulation/Lyse!"
          },
          {
            id: "KU-9.2",
            priority: "P1",
            bloom: "L4",
            title: "Pathophysiologie der Déviation conjuguée (Blickwendung)",
            content:
              "Bei Zerstörung des <strong>linken frontalen Blickzentrums (FEF, Area 8)</strong> überwiegt das intakte rechte FEF -> <strong>Blickwendung zum Herd (links)</strong>. Eine Blickwendung <strong>nach rechts</strong> bei rechtsseitiger Lähmung spricht entweder für eine <strong>pontine Läsion (PPRF)</strong> oder für eine <strong>epileptische Reizung (Adversivanfall)</strong> des linken FEF.",
            redFlag: "Merkregel: Kortikale Destruktion = Patient schaut den Herd an; pontine Destruktion oder epileptische Reizung = Patient schaut die Lähmung an."
          },
          {
            id: "KU-9.3",
            priority: "P1",
            bloom: "L5",
            title: "Akutmanagement & Gerinnungs-Check bei unklarer «Blutverdünnung»",
            content:
              "Prioritäten: ABCDE/Monitoring, <strong>Blutzucker</strong> (Ausschluss Hypoglykämie!), i.v.-Zugang, <strong>Notfalllabor inkl. INR, aPTT, Thrombinzeit/DOAK-Spiegel</strong>, Medikamentenrecherche, sofortige <strong>cCT + CTA + Perfusions-CT</strong>. Blutdruck nicht vorschnell senken (erst > 220/120 mmHg bzw. > 185/110 mmHg vor IVT).",
            redFlag: "Unklare orale Antikoagulation (VKA mit INR > 1,7 oder wirksame DOAK-Konzentration) ist eine Kontraindikation für die systemische i.v.-Lyse!"
          },
          {
            id: "KU-9.4",
            priority: "P1",
            bloom: "L3",
            title: "CT-Befund: Hyperdenses Mediazeichen & Mismatch",
            content:
              "Nativ-CCT: Keine Blutung, <strong>hyperdenses Mediazeichen (Hyperdense MCA Sign)</strong> im linken M1-Segment als Korrelat des frischen Thrombus. Perfusions-CT: stark verlängerte <strong>MTT</strong> im gesamten ACM-Gebiet, kleiner <strong>Infarktkern (rot)</strong> bei grosser rettbarer <strong>Penumbra (grün)</strong> = günstiges Mismatch.",
            redFlag: "Time is Brain: Auch bei grossem Mismatch darf keine Minute bis zur Rekanalisation verloren gehen."
          },
          {
            id: "KU-9.5",
            priority: "P1",
            bloom: "L6",
            title: "Abwägung i.v.-Thrombolyse (IVT) vs. Mechanische Thrombektomie (MT)",
            content:
              "Bei proximalem <strong>M1-Verschluss</strong> ist die <strong>mechanische Thrombektomie (MT)</strong> Goldstandard (hohe Rekanalisationsrate, auch <strong>unter wirksamer Antikoagulation durchführbar</strong>!). Eine zusätzliche <strong>IVT (Bridging)</strong> im 70-Min-Zeitfenster erfolgt nur, wenn eine wirksame Antikoagulation ausgeschlossen (z. B. nur ASS/Clopidogrel, INR ≤ 1,7) bzw. antagonisiert ist.",
            redFlag: "Niemals auf das Ergebnis der IVT warten, bevor das Thrombektomie-Team alarmiert wird!"
          }
        ],
        gates: [
          {
            id: "G-9.1",
            questionCode: "9.1",
            bloom: "L2",
            question: "Welches klinische Syndrom liegt vor und welche beiden Hauptursachen kommen infrage?",
            socraticHints: [
              "Sokratische Frage 1: Ordne globale Aphasie, rechtsseitige Hemiplegie und Blickwendung nach links exakt einer Hemisphäre und einem Gefässterritorium zu.",
              "Sokratische Frage 2: Welche beiden fundamental unterschiedlichen Gefässpathologien erzeugen exakt dasselbe akute Defizit?"
            ],
            kuRefs: ["KU-9.1"],
            rubric: [
              "Akutes linkshemisphärisches Mediainfarkt-Syndrom (komplettes ACM-Syndrom links)",
              "Beide Ursachen genannt: zerebrale Ischämie (Hirninfarkt) vs. intrazerebrale Blutung (ICB)"
            ],
            modelAnswer:
              "Es liegt ein akutes (komplettes) linkshemisphärisches Mediainfarkt-Syndrom vor (rechtsseitige Hemiplegie mit positivem Babinski, globale Aphasie, Blickdeviation nach links, Somnolenz). Ätiologisch kommen ein ischämischer Hirninfarkt (~80–85 %) und eine intrazerebrale Blutung (~15–20 %) infrage – klinisch sind beide nicht sicher zu unterscheiden.",
            profDeepDive:
              "Die Somnolenz ist ein Warnsignal für einen grossen proximalen Verschluss oder eine raumfordernde Blutung."
          },
          {
            id: "G-9.2",
            questionCode: "9.2",
            bloom: "L4",
            question: "Wie ist die Blickwendung nach links neuroanatomisch zu erklären – und woran müssten Sie denken, wenn der Blick nach rechts ginge?",
            socraticHints: [
              "Sokratische Frage 1: Welche Richtung steuert das linke frontale Blickzentrum (FEF) im Normalzustand?",
              "Sokratische Frage 2: Was passiert bei Ausfall des linken FEF – und welche zwei Mechanismen drehen den Blick stattdessen nach rechts?"
            ],
            kuRefs: ["KU-9.2"],
            rubric: [
              "Ausfall des linken frontalen Blickzentrums (FEF, Brodmann-Areal 8) -> Überwiegen des intakten rechten FEF -> Blickwendung zum Herd (links)",
              "Blickwendung nach rechts bei rechtsseitiger Lähmung: (1) Pontine Läsion (PPRF) oder (2) epileptische Reizung des linken FEF (Adversivanfall)"
            ],
            modelAnswer:
              "Das linke frontale Blickzentrum (FEF) steuert konjugierte Blickbewegungen zur Gegenseite (nach rechts). Bei einer Zerstörung links überwiegt der Tonus des gesunden rechten FEF -> der Patient blickt nach links («schaut seinen Herd an»).\nBei Blickwendung nach rechts (weg vom linken kortikalen Herd) kämen zwei Mechanismen infrage: 1) Eine irritative (epileptische) Reizung des linken FEF (Adversivanfall) oder 2) eine Hirnstamm-/Ponsläsion (paramediane pontine Formatio reticularis, PPRF) – bei pontiner Läsion schaut der Patient seine gelähmte Körperseite an.",
            profDeepDive:
              "Achtung auch bei Basalganglien-/Thalamusblutungen: Hier kann paradoxerweise ebenfalls eine «Wrong-Way-Eyes»-Deviation zur gelähmten Seite auftreten."
          },
          {
            id: "G-9.3",
            questionCode: "9.3",
            bloom: "L5",
            question: "Welche Massnahmen sind in dieser Notfallsituation vordringlich zu ergreifen?",
            socraticHints: [
              "Sokratische Frage 1: Was musst du in den ersten 5 Minuten am Bett ausschliessen (Stroke-Mimic) und welche Laborwerte sind wegen der Ehefrau-Aussage absolut entscheidend?",
              "Sokratische Frage 2: Welche Bildgebungsmodule bestellst du direkt am CT?"
            ],
            kuRefs: ["KU-9.3"],
            rubric: [
              "Vitalparameter sichern (ABCDE, SpO2, EKG, RR nicht unkontrolliert senken)",
              "Sofortige Blutzuckermessung (Hypoglykämie ausschliessen!)",
              "Notfalllabor inkl. Gerinnung (INR, aPTT, Thrombozyten, DOAK-Diagnostik) & Recherche der «Blutverdünnung»",
              "Sofortige Notfallbildgebung: Nativ-CCT + CT-Angiografie + Perfusions-CT"
            ],
            modelAnswer:
              "1. Vitale Stabilisierung & Monitoring (ABCDE, SpO2, EKG, RR-Messung – moderat erhöhten RR belassen!).\n2. Sofortige Blutzuckermessung (Ausschluss Hypoglykämie als Stroke-Mimic).\n3. i.v.-Zugang und Notfalllabor inkl. kompletter Gerinnungsdiagnostik (INR, aPTT, Thrombozyten, ggf. Anti-Xa/Thrombinzeit) sowie rasche Klärung der «Blutverdünnung» (Hausarzt/Apotheke/Angehörige: ASS vs. VKA vs. DOAK).\n4. Unverzügliche kraniale Bildgebung: Nativ-CCT (Blutungsausschluss), CT-Angiografie (Gefässverschluss) und Perfusions-CT.",
            profDeepDive:
              "«Blutverdünnung» bedeutet im Laienmund oft bloss ASS – das ist KEINE Kontraindikation für eine Lyse. Genau deshalb muss das Präparat blitzschnell verifiziert werden."
          },
          {
            id: "G-9.4",
            questionCode: "9.4",
            bloom: "L3",
            question: "Beschreiben Sie präzise den Befund in Abb. 9.1 (a, b und c)!",
            socraticHints: [
              "Sokratische Frage 1: Was zeigt der rote Pfeil in Bild (a) im Nativ-CCT, und siehst du eine Blutung?",
              "Sokratische Frage 2: Wie interpretierst du die blaue Region in (b, MTT) im Verhältnis zu Rot und Grün in (c)?"
            ],
            kuRefs: ["KU-9.4"],
            rubric: [
              "(a) Ausschluss intrazerebrale Blutung + hyperdenses Mediazeichen links (Thrombus im M1-Segment)",
              "(b) Stark verlängerte Mean Transit Time (MTT, blau) im gesamten linken ACM-Territorium",
              "(c) Kleiner/begrenzter Infarktkern (rot) mit grosser umgebender Penumbra (grün) = ausgeprägtes Mismatch"
            ],
            modelAnswer:
              "(a) Nativ-CCT: Keine intrazerebrale Blutung, noch keine ausgeprägte Hypodensität, jedoch deutliches hyperdenses Mediazeichen links (roter Pfeil) als direktes Zeichen eines frischen Thrombus im M1-Segment der A. cerebri media.\n(b) Perfusions-CT (MTT): Ausgedehnte Perfusionsverzögerung (blau) im gesamten linken Mediastromgebiet.\n(c) Mismatch-Darstellung: Demarkierter Infarktkern (rot) deutlich kleiner als das minderperfundierte, noch rettbare Risikogewebe (Penumbra, grün) -> grosses, therapeutisch hochgünstiges Penumbra-Kern-Mismatch.",
            profDeepDive:
              "Der Pfeil im Nativ-CCT allein sollte bereits die Interventionsradiologie in Alarmbereitschaft versetzen."
          },
          {
            id: "G-9.5",
            questionCode: "9.5",
            bloom: "L6",
            question: "Welche therapeutischen Optionen kommen infrage? Wägen Sie sie gegeneinander ab und treffen Sie eine konkrete Entscheidung für diesen Patienten!",
            socraticHints: [
              "Sokratische Frage 1: Welche zwei Rekanalisationsverfahren gibt es, und wie schneiden sie bei einem proximalen M1-Verschluss ab?",
              "Sokratische Frage 2: Wie beeinflusst die noch unklare «Blutverdünnung» deine Entscheidung zwischen IVT und Thrombektomie?"
            ],
            kuRefs: ["KU-9.5"],
            rubric: [
              "Systemische i.v.-Thrombolyse (IVT) vs. mechanische Thrombektomie (MT) abgewogen",
              "Geringere Wirksamkeit der alleinigen IVT bei proximalem M1-Verschluss + Blutungsrisiko/Kontraindikation bei wirksamer Antikoagulation benannt",
              "Klare Entscheidung: Sofortige mechanische Thrombektomie einleiten; IVT (Bridging) nur nach sicherem Ausschluss einer wirksamen Antikoagulation (bzw. bei ASS oder INR ≤ 1,7)"
            ],
            modelAnswer:
              "Optionen: 1) Systemische i.v.-Thrombolyse (IVT, z. B. Alteplase/Tenecteplase, Zeitfenster 4,5 h – Patient ist bei 70 Min!). Vorteil: sofort startbar. Nachteil: bei langstreckigem M1-Verschluss niedrige alleinige Rekanalisationsrate (~10–25 %) und KONTRAINDIZIERT bei wirksamer oraler Antikoagulation (VKA mit INR > 1,7 oder DOAK-Einnahme).\n2) Mechanische Thrombektomie (MT): Goldstandard bei proximalem M1-Verschluss und grossem Mismatch, sehr hohe Rekanalisationsrate (> 80 %) und auch unter laufender Antikoagulation möglich.\nKonkrete Entscheidung: Sofortige endovaskuläre mechanische Thrombektomie (MT) einleiten! Eine zusätzliche IVT («Bridging») erfolgt nur, sobald gesichert ist, dass keine wirksame Antikoagulation vorliegt (z. B. nur Thrombozytenaggregationshemmer oder INR ≤ 1,7).",
            profDeepDive:
              "Bei nachgewiesener Dabigatran-Einnahme wäre theoretisch sogar eine sofortige Antagonisierung mit Idarucizumab gefolgt von IVT + MT möglich."
          }
        ]
      },

      // ============================================================
      // FALL 4: RADIALISPARESE (PARKBANKLAEHMUNG)
      // ============================================================
      {
        id: "fall-4",
        caseNumber: "Fall 4",
        title: "48-Jähriger mit Foetor alcoholicus und Lähmung am linken Arm",
        diagnosisRevealed: "N.-radialis-Parese links im Sulcus n. radialis (Parkbanklähmung)",
        bloomRange: "L2–L5",
        estimatedMin: 20,
        sourceRef: "Fall 4 (Fragen 4.1–4.5) · Periphere Nervenläsion",
        vignette:
          "Um 3:00 Uhr nachts bringt Ihnen ein Notarzt einen 48-jährigen Patienten mit der Verdachtsdiagnose eines Schlaganfalls in die Notaufnahme. Der Mann wirkt verwahrlost und stark angetrunken. Er wurde von der Polizei schlafend in gekrümmter Haltung auf einer Bank liegend aufgefunden, wo er bereits mehrere Stunden gelegen habe. Er könne die linke Hand nicht mehr richtig bewegen, ausserdem sei «der Unterarm zur Hälfte taub». Neurologischer Befund: deutliche Ataxie und lallende Sprache, v. a. Schwäche der Finger- und Handgelenkstrecker links. Radiusperiostreflex (RPR) links deutlich abgeschwächt, Bizeps- und Trizepssehnenreflex (BSR, TSR) seitengleich erhalten. Armbeugung links abgeschwächt, Supination links eingeschränkt. Reproduzierbares sensibles Defizit über dem Spatium interosseum dorsale I links.",
        progressiveFindings: [],
        primingChecklist: [
          "Was spricht sofort gegen den vom Notarzt vermuteten Schlaganfall?",
          "Welcher Muskel erklärt die abgeschwächte Armbeugung trotz intaktem BSR?",
          "Welche Rolle spielt der seitengleich erhaltene Trizepssehnenreflex (TSR)?"
        ],
        media: null,
        sketchPrompt:
          "Skizziere den Verlauf des N. radialis von der Axilla über den Sulcus n. radialis bis zur Supinatorloge und trage alle 3 Höhenetagen mit ihren jeweiligen Kennmuskeln, Reflexen (TSR, RPR) und Sensibilitätsarealen ein.",
        knowledgeUnits: [
          {
            id: "KU-4.1",
            priority: "P1",
            bloom: "L4",
            title: "Abgrenzung peripheres vs. zentrales Motoneuron",
            content:
              "Gegen einen Schlaganfall (1. Motoneuron) sprechen der <strong>abgeschwächte Radiusperiostreflex</strong> (Zeichen des <strong>2. Motoneurons</strong>), das scharf begrenzte <strong>periphere Sensibilitätsareal</strong> (Spatium interosseum dorsale I) und die streng auf einen einzelnen Nerv beschränkte Muskelschwäche ohne Pyramidenbahnzeichen. Ataxie und lallende Sprache sind intoxikationsbedingt.",
            redFlag: "Trotzdem bei betrunkenen Patienten stets auf Kopfverletzungen/SHT (Subduralhämatom!) achten."
          },
          {
            id: "KU-4.2",
            priority: "P1",
            bloom: "L2",
            title: "N.-radialis-Parese am Oberarm («Parkbanklähmung»)",
            content:
              "Druckschädigung des <strong>N. radialis</strong> im <strong>Sulcus nervi radialis (mittlerer Oberarm / Humerusschaft)</strong>. Typischer Jargonausdruck: <strong>Parkbanklähmung</strong> (auch «Saturday Night Palsy» oder «Schlaflähmung»). Kardinalsymptom: <strong>Fallhand</strong>.",
            redFlag: "Fingerabduktion und -adduktion prüfen (N. ulnaris): Bei Fallhand scheinen sie oft schwach, funktionieren aber bei passiv gestrecktem Handgelenk normal!"
          },
          {
            id: "KU-4.3",
            priority: "P1",
            bloom: "L4",
            title: "Höhenlokalisation der N.-radialis-Läsion (3 Etagen)",
            content:
              "<strong>1. Axilla (Krückenlähmung):</strong> Trizeps + <strong>TSR ausgefallen</strong> + alle distalen Funktionen.<br><strong>2. Sulcus n. radialis (hier!):</strong> Trizeps & <strong>TSR intakt</strong>; Ausfall von <strong>M. brachioradialis (RPR abgeschwächt, Beugeschwäche)</strong>, <strong>M. supinator</strong>, <strong>Hand-/Fingerstreckern (Fallhand)</strong> + Sensibilität <strong>Spatium interosseum dorsale I</strong>.<br><strong>3. Supinatorloge (R.-profundus-Syndrom):</strong> Trizeps, Brachioradialis (RPR intakt), Sensibilität intakt; isolierte Schwäche der <strong>Fingerstrecker (Fallfinger)</strong>.",
            redFlag: "Der M. brachioradialis beugt den Arm in Mittelstellung und wird vom N. radialis innerviert – klassische Prüfungsfalle!"
          }
        ],
        gates: [
          {
            id: "G-4.1",
            questionCode: "4.1",
            bloom: "L4",
            question: "Aufgrund welcher klinischen Zeichen ist ein Schlaganfall oder eine andere zentralnervöse Läsion nicht wahrscheinlich?",
            socraticHints: [
              "Sokratische Frage 1: Wie verhalten sich Muskeleigenreflexe bei einer Läsion des 1. vs. 2. Motoneurons?",
              "Sokratische Frage 2: Wie passt das streng umschriebene Taubheitsareal zwischen Daumen und Zeigefinger dorsal zu einem Schlaganfall – und wie erklärst du Ataxie & Lallen?"
            ],
            kuRefs: ["KU-4.1"],
            rubric: [
              "Abgeschwächter Muskeleigenreflex (RPR) weist auf periphere Läsion (2. Motoneuron) hin",
              "Scharf umschriebenes peripheres Sensibilitätsdefizit (Spatium interosseum dorsale I)",
              "Mononeurales Paresenmuster ohne Spastik/Pyramidenbahnzeichen; Ataxie und Dysarthrie durch Alkoholintoxikation erklärbar"
            ],
            modelAnswer:
              "1. Der Radiusperiostreflex (RPR) ist links deutlich abgeschwächt -> typisches Zeichen einer peripheren Läsion (2. Motoneuron; zentral wären Reflexe typischerweise gesteigert mit Pyramidenbahnzeichen).\n2. Das sensible Defizit im Spatium interosseum dorsale I entspricht präzise dem autonomen Versorgungsgebiet eines einzelnen peripheren Nervs.\n3. Alle Paresen (Hand-/Fingerstrecker, Supination, Brachioradialis) passen exakt zu einem einzelnen peripheren Nerv. Ataxie und lallende Sprache sind Folge der akuten Alkoholintoxikation.",
            profDeepDive:
              "Einziger Caveat: Eine kleine kortikale «Hand-Knob»-Ischämie kann selten eine isolierte Fallhand imitieren («Pseudoradialisparese») – dort bleibt der RPR jedoch erhalten/gesteigert und das autonome Sensibilitätsareal fehlt!"
          },
          {
            id: "G-4.2",
            questionCode: "4.2",
            bloom: "L2",
            question: "Welche periphere Nervenläsion ist für die genannten Symptome verantwortlich?",
            socraticHints: [
              "Sokratische Frage 1: Welcher Nerv innerviert die Streckermuskulatur des Unterarms/der Hand sowie M. brachioradialis und M. supinator?"
            ],
            kuRefs: ["KU-4.2"],
            rubric: ["N.-radialis-Parese (Läsion des N. radialis links) benannt"],
            modelAnswer:
              "Es liegt eine periphere Läsion des N. radialis links (Radialisparese links) mit klassischer Fallhand vor.",
            profDeepDive:
              "Durch die meist zugrundeliegende Neurapraxie (fokale Demyelinisierung durch Druck) ist die Prognose meist gut (Erholung innert Wochen bis Monaten), solange keine Axonotmesis vorliegt."
          },
          {
            id: "G-4.3",
            questionCode: "4.3",
            bloom: "L4",
            question: "In welcher anatomischen Höhe ist die Läsion zu erwarten – und woran machen Sie das fest?",
            socraticHints: [
              "Sokratische Frage 1: Welcher Muskel des N. radialis funktioniert hier noch tadellos, sodass sein Reflex seitengleich erhalten ist?",
              "Sokratische Frage 2: Und welcher distalere Muskel (mit eigenem Reflex) ist bereits ausgefallen?"
            ],
            kuRefs: ["KU-4.3"],
            rubric: [
              "Mittlerer Oberarm / Sulcus nervi radialis (Spiralrinne am Humerus)",
              "Begründung: distal des Trizeps-Abgangs (TSR erhalten), aber proximal von M. brachioradialis (RPR abgeschwächt), M. supinator, Hand-/Fingerstreckern und R. superficialis"
            ],
            modelAnswer:
              "Die Läsion liegt im Bereich des mittleren Oberarms im Sulcus nervi radialis (Spiralrinne am Humerus). Die Äste für den M. triceps brachii zweigen bereits proximal (axillär/oberer Oberarm) ab, weshalb der TSR erhalten ist. Alle distal des Sulcus abgehenden Äste (M. brachioradialis mit RPR, M. supinator, Hand-/Fingerstrecker sowie der sensible R. superficialis zum Spatium interosseum dorsale I) sind betroffen.",
            profDeepDive:
              "Genau im Sulcus liegt der N. radialis direkt dem Humerusknochen an – ideal für eine Druckkompression gegen eine harte Banklehne oder bei Humerusschaftfrakturen."
          },
          {
            id: "G-4.4",
            questionCode: "4.4",
            bloom: "L1",
            question: "Nennen Sie einen medizinischen Jargonausdruck für diese Läsion!",
            socraticHints: [
              "Sokratische Frage 1: Wo wurde der Patient schlafend aufgefunden?"
            ],
            kuRefs: ["KU-4.2"],
            rubric: ["Parkbanklähmung (alternativ: Saturday Night Palsy / Schlaflähmung / Honeymoon-Palsy)"],
            modelAnswer:
              "Parkbanklähmung (auch «Saturday Night Palsy», «Schlaflähmung» oder «Lover's / Honeymoon Palsy»).",
            profDeepDive:
              "Durch Alkohol oder tiefe Sedierung entfällt der physiologische Schutzreflex, die schmerzhafte Druckposition im Schlaf zu wechseln."
          },
          {
            id: "G-4.5",
            questionCode: "4.5",
            bloom: "L5",
            question: "Die Funktionsprüfung welcher Muskeln und Reflexe ist für die komplette klinische Höhenzuordnung einer N.-radialis-Läsion entscheidend?",
            socraticHints: [
              "Sokratische Frage 1: Gehe den Nerv systematisch von oben nach unten durch: Axilla -> Oberarm (Sulcus) -> Ellenbogen/Unterarm (Supinatorloge).",
              "Sokratische Frage 2: Welche 2 Reflexe und mindestens 4 Muskelgruppen grenzen diese 3 Etagen sauber voneinander ab?"
            ],
            kuRefs: ["KU-4.3"],
            rubric: [
              "Axilla vs. Oberarm: M. triceps brachii + Trizepssehnenreflex (TSR)",
              "Oberarm vs. Unterarm/Supinatorloge: M. brachioradialis (Armbeugung in Mittelstellung) + Radiusperiostreflex (RPR) sowie sensible Prüfung Spatium interosseum dorsale I (R. superficialis)",
              "Unterarm (R. profundus / Supinatorlogensyndrom): M. supinator, Handgelenksstrecker (M. extensor carpi radialis longus oft noch erhalten!) vs. Fingerstrecker (M. extensor digitorum -> Fallfinger)"
            ],
            modelAnswer:
              "Für die klinische Höhenzuordnung prüft man von proximal nach distal:\n1. M. triceps brachii & Trizepssehnenreflex (TSR): Ausfall nur bei ganz proximaler Läsion (Axilla, z. B. Krückenlähmung).\n2. M. brachioradialis (Ellenbogenbeugung in Neutral-/Mittelstellung) & Radiusperiostreflex (RPR) sowie M. extensor carpi radialis longus + Sensibilität im Spatium interosseum dorsale I (R. superficialis): Ausfall ab Läsion im Sulcus n. radialis (Oberarm).\n3. M. supinator, M. extensor digitorum (Fingerstrecker) & M. extensor carpi ulnaris: Isolierter motorischer Ausfall ohne Sensibilitätsstörung und bei erhaltenem RPR/M. brachioradialis spricht für ein R.-profundus-Syndrom (Supinatorlogensyndrom).",
            profDeepDive:
              "Beim Supinatorlogensyndrom bleibt der M. extensor carpi radialis longus oft intakt -> bei Handstreckung weicht die Hand nach radial ab, während die Finger in den Grundgelenken nicht gestreckt werden können."
          }
        ]
      },

      // ============================================================
      // FALL 5: HMSN TYP I (CHARCOT-MARIE-TOOTH 1A)
      // ============================================================
      {
        id: "fall-5",
        caseNumber: "Fall 5",
        title: "22-Jährige mit langsam progredienter Gangstörung",
        diagnosisRevealed: "Hereditäre motorisch-sensible Neuropathie Typ I (HMSN I / CMT1A)",
        bloomRange: "L2–L6",
        estimatedMin: 25,
        sourceRef: "Fall 5 (Fragen 5.1–5.3) · Abb. 5.1 Neurografie N. medianus",
        vignette:
          "Eine 22-Jährige stellt sich vor, weil sie seit mindestens 2 Jahren eine zunehmende Ungeschicklichkeit beim Gehen bemerkt habe. Aufgrund seit der Kindheit bestehender, ausgeprägter Hohlfüsse trage sie Spezialschuhe, fühle sich aber zunehmend unsicher. Nach der Arbeit als Kellnerin habe sie oft Schmerzen im Schultergürtel. Neurologischer Befund: vollständiger Reflexverlust an allen Extremitäten (Areflexie), symmetrische Hohlfüsse («Familienerbstück» mütterlicherseits), symmetrische Atrophie der Beinmuskulatur, fixierte Krallenzehen (nicht aktiv beweglich), leichte Fussheberschwäche (im Befundtext als Paresegrad 5 vermerkt, klinisch leicht paretisch), Zehenspitzen-, Hacken-, Blind- und Strichgang nicht durchführbar. Oberflächensensibilität subjektiv «normal», aber Pallhypästhesie 0/8 an beiden Grosszehengrundgelenken und 4/8 an den Daumengrundgelenken.",
        progressiveFindings: [
          {
            id: "f5-eng",
            title: "Schritt 1: Neurografie-Befund (Abb. 5.1) aufdecken",
            content:
              "N. medianus rechts motorisch: Handgelenk–APB Latenz 9,73 ms (massiv verlängert), Amplitude 11,8 mV; Ellenbogen–APB Latenz 23,8 ms, Amplitude 10,7 mV (Amplitudenabfall -9,3 %, Distanz 260 mm) -> motorische NLG 18,5 m/s! N. medianus sensorisch (Handg.–Dig. II): kein Potenzial ableitbar. Untere Extremitäten: gar keine Nervenaktionspotenziale ableitbar."
          }
        ],
        primingChecklist: [
          "Welches Syndrom verbinden Areflexie, distale Muskelatrophie, Hohlfüsse und Pallhypästhesie?",
          "Welche Bedeutung hat der Hinweis «seit der Kindheit» und «Familienerbstück mütterlicherseits»?",
          "Wie unterscheidest du in der Neurografie eine demyelinisierende von einer axonalen Neuropathie?"
        ],
        media: {
          imagePath: "assets/fall5_eng.jpg",
          caption: "Abb. 5.1: Motorische und sensorische Neurografie des N. medianus rechts (DML 9,73 ms, NLG 18,5 m/s, CMAP 11,8/10,7 mV, SNAP ausgefallen).",
          alt: "Neurografie des N. medianus mit stark verlangsamter NLG von 18,5 m/s",
          fallbackSvgType: "eng_medianus",
          inspectionPrompts: [
            "Vergleiche die motorische NLG (18,5 m/s) mit dem Cut-off für demyelinisierende Neuropathien (< 38 m/s am Arm).",
            "Vergleiche die CMAP-Amplituden distal (11,8 mV) und proximal (10,7 mV): Besteht ein Leitungsblock (typisch für CIDP) oder eine uniforme Verlangsamung (typisch für hereditär)?"
          ]
        },
        sketchPrompt:
          "Zeichne zwei ENG-Kurven nebeneinander: (1) Hereditäre demyelinisierende Neuropathie (HMSN I: uniforme Verlangsamung, hohe Amplitude, kein Leitungsblock) vs. (2) Erworbene CIDP (temporale Dispersion + Leitungsblock > 50 %).",
        knowledgeUnits: [
          {
            id: "KU-5.1",
            priority: "P1",
            bloom: "L2",
            title: "Syndromdiagnose & klinische Hinweise auf hereditäre PNP",
            content:
              "<strong>Chronische, langsam progrediente, symmetrische, sensomotorische Polyneuropathie</strong> (Areflexie, distale Beinatrophie/«Storchenbeine», Pallhypästhesie 0/8 -> sensible Ataxie). Wegweisend für hereditäre Genese: Beginn in der <strong>Kindheit</strong>, <strong>Hohlfüsse (Pes cavus) & Krallenzehen</strong>, <strong>positive Familienanamnese</strong> (Mutter) und fehlende subjektive Parästhesien trotz schwerem objektivem Defizit.",
            redFlag: "Hohlfüsse + Krallenzehen entstehen durch chronische Muskelimbalance im Wachstum – starkes Indiz gegen eine erst kürzlich erworbene PNP!"
          },
          {
            id: "KU-5.2",
            priority: "P1",
            bloom: "L4",
            title: "ENG-Differenzierung: Demyelinisierend hereditär (HMSN I) vs. Axonal vs. CIDP",
            content:
              "Abb. 5.1 zeigt eine <strong>primär demyelinisierende Polyneuropathie</strong>: massiv verlängerte distale motorische Latenz (<strong>9,73 ms</strong>), stark verlangsamte motorische NLG (<strong>18,5 m/s</strong>, Cut-off < 38 m/s), aber <strong>gut erhaltene CMAP-Amplitude</strong> (11,8 -> 10,7 mV, nur -9,3 %, <strong>kein Leitungsblock</strong>!). Dies unterscheidet die <strong>HMSN I (CMT1)</strong> von der erworbenen CIDP (dort Leitungsblöcke & temporale Dispersion) und von der axonalen HMSN II (dort NLG > 38 m/s, aber niedrige Amplitude).",
            redFlag: "Ein ausgefallenes SNAP am N. medianus beweist die sensorische Mitbeteiligung trotz subjektiv «normaler» Oberflächensensibilität."
          },
          {
            id: "KU-5.3",
            priority: "P1",
            bloom: "L3",
            title: "Diagnosesicherung bei HMSN I / CMT1A",
            content:
              "Verdachtsdiagnose: <strong>Hereditäre motorisch-sensible Neuropathie Typ I (HMSN I / Charcot-Marie-Tooth Typ 1)</strong>. Sicherung durch <strong>Molekulargenetik</strong>: Am häufigsten (ca. 70 % aller CMT1) liegt eine <strong>Duplikation des PMP22-Gens auf Chromosom 17p11.2 (CMT1A)</strong> vor. Nervenbiopsie ist heute bei positiver Genetik obsolet.",
            redFlag: "Achtung Verwechslungsgefahr: Deletion desselben PMP22-Gens führt zur HNPP (hereditäre Neuropathie mit Neigung zu Druckparesen)!"
          },
          {
            id: "KU-5.4",
            priority: "P2",
            bloom: "L6",
            title: "Genetische Beratung bei Kinderwunsch",
            content:
              "Empfehlung einer <strong>humangenetischen Beratung</strong>. Bei CMT1A besteht ein <strong>autosomal-dominanter Erbgang</strong> -> <strong>50 % Vererbungsrisiko</strong> pro Schwangerschaft (geschlechtsunabhängig) bei <strong>variabler Expressivität</strong> (Schweregrad beim Kind nicht exakt vorhersagbar). Lebenserwartung in der Regel normal; während der Schwangerschaft vorübergehende Symptomverschlechterung möglich.",
            redFlag: "Beratung stets direktivfrei halten und realistische Prognose sowie orthopädische/physiotherapeutische Optionen aufzeigen."
          }
        ],
        gates: [
          {
            id: "G-5.1",
            questionCode: "5.1",
            bloom: "L3",
            question: "Stellen Sie zunächst eine Syndromdiagnose! Welche anamnestischen Hinweise und Befunde grenzen die Ursache entscheidend ein?",
            socraticHints: [
              "Sokratische Frage 1: Wie nennst du das klinische Gesamtbild aus globaler Areflexie, distaler Beinatrophie, Fussheberschwäche und Pallhypästhesie (0/8)?",
              "Sokratische Frage 2: Welche 3 Indizien lenken deinen Verdacht weg von Diabetes/Alkohol/B12-Mangel hin zu einer genetischen Ursache?"
            ],
            kuRefs: ["KU-5.1"],
            rubric: [
              "Syndromdiagnose: Chronische, langsam progrediente, symmetrische, sensomotorische Polyneuropathie (mit sensibler Gangataxie)",
              "Hinweise auf hereditäre Ursache: Hohlfüsse/Krallenzehen seit Kindheit, positive Familienanamnese (Mutter), langsamer Verlauf, kaum subjektive sensible Reizsymptome trotz 0/8 Pallhypästhesie"
            ],
            modelAnswer:
              "Syndromdiagnose: Chronische, symmetrische, distal betonte, sensomotorische Polyneuropathie mit sensibler Gangataxie.\nEingrenzende Hinweise: 1) Fussdeformitäten (Hohlfüsse, Krallenzehen) seit der Kindheit sprechen für einen sehr frühen, chronischen Beginn während des Wachstums. 2) Positive Familienanamnese mütterlicherseits («Familienerbstück») weist auf einen hereditären (wahrscheinlich autosomal-dominanten) Erbgang hin. 3) Diskrepanz zwischen kaum geklagten subjektiven Sensibilitätsstörungen und schwerer objektiver Pallhypästhesie (0/8) ist typisch für angeborene Neuropathien.",
            profDeepDive:
              "Warum schmerzt der Schultergürtel? Durch das Kompensieren der Gangunsicherheit und die Fehlstatik beim Kellnern entsteht eine sekundäre muskuläre Überlastung."
          },
          {
            id: "G-5.2",
            questionCode: "5.2",
            bloom: "L5",
            question: "Für welche konkrete Erkrankung spricht Abb. 5.1 (NLG 18,5 m/s, DML 9,73 ms, CMAP 11,8/10,7 mV)? Wie sichern Sie die Diagnose ab?",
            socraticHints: [
              "Sokratische Frage 1: Ist eine NLG von 18,5 m/s am N. medianus primär axonal oder primär demyelinisierend – und warum schliesst der fehlende Amplitudenabfall (-9,3 %) eine CIDP eher aus?",
              "Sokratische Frage 2: Welcher konkrete Gendefekt steckt am häufigsten hinter dieser Erkrankung, und brauchst du eine Nervenbiopsie?"
            ],
            kuRefs: ["KU-5.2", "KU-5.3"],
            rubric: [
              "HMSN Typ I (hereditäre motorisch-sensible Neuropathie Typ I / Charcot-Marie-Tooth Typ 1, meist CMT1A)",
              "ENG-Interpretation: primär demyelinisierend (NLG < 38 m/s, DML 9,73 ms), uniform ohne Leitungsblock/Dispersion, SNAP ausgefallen",
              "Diagnosesicherung: Molekulargenetik (PMP22-Genduplikation auf Chromosom 17p11.2), KEINE Nervenbiopsie primär nötig"
            ],
            modelAnswer:
              "Die Befundkonstellation spricht für eine hereditäre motorisch-sensible Neuropathie Typ I (HMSN I / Charcot-Marie-Tooth-Erkrankung Typ 1, meist CMT1A).\nBegründung aus Abb. 5.1: Hochgradige, uniforme Verlangsamung der motorischen NLG (18,5 m/s; Cut-off < 38 m/s) und massiv verlängerte distale motorische Latenz (9,73 ms) bei noch gut erhaltener CMAP-Amplitude (11,8 bzw. 10,7 mV) ohne Leitungsblock (-9,3 %) -> typisch für primär demyelinisierende hereditäre Neuropathie (im Gegensatz zur erworbenen CIDP mit Leitungsblöcken).\nAbsicherung: Molekulargenetische Untersuchung (Nachweis der PMP22-Duplikation auf Chromosom 17p11.2 bei CMT1A) sowie ggf. klinisch-neurologische Untersuchung der Mutter.",
            profDeepDive:
              "Merke den Cut-off für den N. medianus: NLG < 38 m/s = HMSN Typ I (demyelinisierend), NLG > 38 m/s mit niedriger Amplitude = HMSN Typ II (axonal)."
          },
          {
            id: "G-5.3",
            questionCode: "5.3",
            bloom: "L6",
            question: "Die Patientin äussert einen Kinderwunsch. Was raten Sie ihr strukturiert und empathisch?",
            socraticHints: [
              "Sokratische Frage 1: Wie hoch ist das Vererbungsrisiko bei autosomal-dominantem Erbgang (CMT1A), und lässt sich die Schwere beim Kind vorhersagen?",
              "Sokratische Frage 2: Welche Fachdisziplin ziehst du zwingend hinzu, und was sagst du zur Prognose/Schwangerschaft?"
            ],
            kuRefs: ["KU-5.4"],
            rubric: [
              "Zuweisung zur humangenetischen Beratung (nach gesicherter molekulargenetischer Diagnose)",
              "Autosomal-dominanter Erbgang bei CMT1A -> 50 % Wiederholungsrisiko pro Kind",
              "Variable Expressivität (Schweregrad nicht sicher vorhersagbar), normale Lebenserwartung, ggf. temporäre Verschlechterung in der Schwangerschaft"
            ],
            modelAnswer:
              "1. Empfehlung einer professionellen humangenetischen Beratung, idealerweise nach molekulargenetischer Sicherung des genauen Subtyps.\n2. Aufklärung über den Erbgang: Bei der häufigsten Form (CMT1A) liegt ein autosomal-dominanter Erbgang vor -> jedes Kind hat ein 50%iges Risiko, die Mutation zu erben (geschlechtsunabhängig).\n3. Aufklärung über die variable Expressivität: Selbst innerhalb derselben Familie kann die Ausprägung sehr mild bis deutlich stärker sein; die Lebenserwartung ist normal.\n4. Hinweis auf Schwangerschaftsverlauf (vorübergehende Zunahme der Schwäche möglich) sowie wertfreie Information über pränatale Diagnostik/Optionen.",
            profDeepDive:
              "Medikamenten-Warnung für alle CMT-Patienten: Streng neurotoxische Medikamente (insbesondere Vincristin!) meiden, da sie zu fulminanten Lähmungen führen können."
          }
        ]
      },

      // ============================================================
      // FALL 19: HYPOPHYSENADENOM / PROLAKTINOM
      // ============================================================
      {
        id: "fall-19",
        caseNumber: "Fall 19",
        title: "45-Jähriger mit Gesichtsfeldeinengung, Kopfschmerz und Gynäkomastie",
        diagnosisRevealed: "Hypophysenmakroadenom (Prolaktinom) mit Chiasmasyndrom",
        bloomRange: "L2–L5",
        estimatedMin: 20,
        sourceRef: "Fall 19 (Fragen 19.1–19.5) · Abb. 19.1 Kugelperimeter R/L",
        vignette:
          "Ein 45-jähriger Patient stellt sich auf Veranlassung des Augenarztes vor. Bei einer Routinekontrolle sei eine deutliche Gesichtsfeldeinschränkung aufgefallen (Abb. 19.1). Er selbst habe davon nichts bemerkt, nur habe er in letzter Zeit etwas häufiger Kopfschmerzen. Mittels Fingerperimetrie lässt sich das Defizit bestätigen, der übrige Neurostatus ist unauffällig. Bei der körperlichen Untersuchung stellen Sie eine Gynäkomastie fest, die sich in den letzten Jahren entwickelt habe. Auf Nachfrage berichtet der Patient auch über einen Libido- und Potenzverlust.",
        progressiveFindings: [],
        primingChecklist: [
          "Welche Fasern kreuzen im Chiasma opticum – und welchen Teil des Gesichtsfeldes sehen diese Fasern?",
          "Welches Hormon erzeugt beim Mann Gynäkomastie plus Libido- und Potenzverlust?",
          "Warum bemerken Männer ein Prolaktinom oft erst viel später als Frauen?"
        ],
        media: {
          imagePath: "assets/fall19_perimetrie.jpg",
          caption: "Abb. 19.1: Kugelperimetrie des linken (links) und rechten Auges (rechts) – bitemporale Hemianopsie.",
          alt: "Kugelperimeter mit bitemporaler Hemianopsie",
          fallbackSvgType: "perimetry_chiasm",
          inspectionPrompts: [
            "Prüfe im linken Perimeter (L eingekreist) und rechten Perimeter (R eingekreist), welche Gesichtsfeldhälften fehlen.",
            "Beachte die scharfe Respektierung des vertikalen Meridians – typisch für eine retrobulbäre/chiasmale Sehbahnläsion."
          ]
        },
        sketchPrompt:
          "Zeichne die Sehbahn (Retina nasal/temporal -> N. opticus -> Chiasma opticum -> Tractus opticus) und markiere, wo eine Läsion eine (a) monokuläre Amaurose, (b) bitemporale Hemianopsie und (c) homonyme Hemianopsie erzeugt.",
        knowledgeUnits: [
          {
            id: "KU-19.1",
            priority: "P1",
            bloom: "L2",
            title: "Bitemporale Hemianopsie (Chiasmasyndrom)",
            content:
              "Abb. 19.1 zeigt eine <strong>bitemporale (heteronyme) Hemianopsie</strong> («Scheuklappenphänomen»). Ursache ist eine Kompression der sich im <strong>Chiasma opticum</strong> kreuzenden <strong>nasalen Retinafasern</strong> (die das temporale Gesichtsfeld abbilden) – am häufigsten durch ein <strong>Hypophysenmakroadenom</strong> (> 1 cm), DD Kraniopharyngeom, Meningeom, Aneurysma.",
            redFlag: "Da das intakte nasale Gesichtsfeld des jeweiligen Gegenauges den Ausfall binokulär teilweise kompensiert, bleibt die Störung oft lange unbemerkt!"
          },
          {
            id: "KU-19.2",
            priority: "P1",
            bloom: "L3",
            title: "Diagnostik bei Verdacht auf sellären Prozess",
            content:
              "1. <strong>cMRT der Hypophysen-/Sellaregion mit Kontrastmittel</strong> (dünnschichtig, Goldstandard).<br>2. <strong>Komplette endokrinologische Diagnostik</strong>: Prolaktin, IGF-1/STH, ACTH/Kortisol, TSH/fT3/fT4, LH/FSH/Testosteron (Ausschluss von Hormonexzess UND Hypophysenvorderlappeninsuffizienz).",
            redFlag: "Vor einer Hypophysen-OP zwingend Kortisol- und Schilddrüsenachse prüfen (Gefahr einer Addison-Krise!)."
          },
          {
            id: "KU-19.3",
            priority: "P1",
            bloom: "L4",
            title: "Prolaktinom: Klinik Mann vs. Frau & Diagnostik-Fallen",
            content:
              "<strong>Mann:</strong> Libido-/Potenzverlust (sekundärer Hypogonadismus durch GnRH-Hemmung), Gynäkomastie, selten Galaktorrhö -> oft späte Diagnose als Makroadenom.<br><strong>Frau:</strong> <strong>Amenorrhö/Oligomenorrhö</strong>, <strong>Galaktorrhö</strong>, Infertilität -> frühere Diagnose als Mikroadenom.<br><strong>Sicherung:</strong> Deutlich erhöhtes <strong>Serum-Prolaktin</strong> (Makroprolaktinom meist > 200 µg/l).",
            redFlag: "High-Dose-Hook-Effekt (bei extrem hohem Prolaktin falsch-niedrige Messung -> Serumverdünnung anfordern!) & Abgrenzung zur Stielkompression («Entzügelungshyperprolaktinämie», meist < 100–150 µg/l)."
          },
          {
            id: "KU-19.4",
            priority: "P2",
            bloom: "L5",
            title: "Therapie-Besonderheit Prolaktinom",
            content:
              "Im Gegensatz zu fast allen anderen Makroadenomen ist beim Prolaktinom die <strong>medikamentöse Therapie mit Dopaminagonisten (Cabergolin, Bromocriptin) First-Line</strong> – sie senkt Prolaktin UND schrumpft den Tumor zuverlässig (Entlastung des Chiasmas!).",
            redFlag: "Unnötige primäre Operation bei Prolaktinom vermeiden – vorher IMMER Prolaktin messen!"
          },
          {
            id: "KU-19.5",
            priority: "P2",
            bloom: "L3",
            title: "Weitere Hypophysenadenom-Unterformen",
            content:
              "<strong>STH-Adenom:</strong> Akromegalie (Vergröberung Akren/Gesicht, Makroglossie, KTS, Diabetes) / Gigantismus.<br><strong>ACTH-Adenom:</strong> Morbus Cushing (Stammfettsucht, Vollmondgesicht, Striae rubrae, Hypertonie, Diabetes, Osteoporose).<br><strong>TSH-Adenom:</strong> Sekundäre Hyperthyreose.<br><strong>Hormoninaktives Adenom:</strong> Raumforderung + Hypophyseninsuffizienz (Ausfallfolge «G-L-T-A»).",
            redFlag: "Plötzlicher Vernichtungskopfschmerz + Sehverlust + Ophthalmoplegie = Hypophysenapoplex (Einblutung -> Notfall-OP + Hydrokortison!)."
          }
        ],
        gates: [
          {
            id: "G-19.1",
            questionCode: "19.1",
            bloom: "L3",
            question: "Wie nennt man die in Abb. 19.1 dargestellte Form der Gesichtsfeldeinschränkung und wodurch entsteht sie anatomisch?",
            socraticHints: [
              "Sokratische Frage 1: Welche Hälften fallen auf beiden Augen aus (nasal oder temporal)? Ist der Ausfall homonym oder heteronym?",
              "Sokratische Frage 2: Welche retinalen Nervenfasern kreuzen genau in der Mittellinie, und welche Struktur liegt direkt darunter?"
            ],
            kuRefs: ["KU-19.1"],
            rubric: [
              "Bitemporale (heteronyme) Hemianopsie («Scheuklappenphänomen»)",
              "Läsion/Kompression der im Chiasma opticum kreuzenden nasalen Retinafasern",
              "Häufigste Ursache: Hypophysenadenom (DD Kraniopharyngeom, Meningeom, Aneurysma)"
            ],
            modelAnswer:
              "Es handelt sich um eine bitemporale (heteronyme) Hemianopsie («Scheuklappenphänomen»). Sie entsteht durch eine Druckläsion der im Chiasma opticum kreuzenden nasalen Retinafasern beider Augen (welche das jeweilige temporale Gesichtsfeld erfassen). Häufigste Ursache ist ein suprasellär wachsendes Hypophysenadenom (DD Kraniopharyngeom, Tuberculum-sellae-Meningeom, Aneurysma).",
            profDeepDive:
              "Wenn ein Tumor von unten auf das Chiasma drückt (Hypophysenadenom), beginnt der Ausfall klassischerweise in den oberen temporalen Quadranten («bitemporale obere Quadrantenanopsie»)."
          },
          {
            id: "G-19.2",
            questionCode: "19.2",
            bloom: "L3",
            question: "Welche Zusatzuntersuchungen sind zur weiteren diagnostischen Abklärung notwendig?",
            socraticHints: [
              "Sokratische Frage 1: Welche Bildgebung löst die Sellaregion und das Chiasma am besten auf?",
              "Sokratische Frage 2: Welche beiden endokrinologischen Fragestellungen (Über- und Unterfunktion!) musst du im Labor abklären?"
            ],
            kuRefs: ["KU-19.2"],
            rubric: [
              "Dünnschichtiges cMRT der Hypophysen-/Sellaregion mit Kontrastmittel",
              "Vollständige endokrinologische Diagnostik (Prolaktin, IGF-1/STH, ACTH/Kortisol, TSH/fT3/fT4, LH/FSH/Testosteron)"
            ],
            modelAnswer:
              "1. Kraniales MRT mit Kontrastmittel und dünnschichtiger Darstellung der Sellaregion/Hypophyse (Beurteilung von Tumorgrösse, Chiasmakompression, Infiltration des Sinus cavernosus).\n2. Komplette endokrinologische Basisdiagnostik (und ggf. Funktionstests): Prolaktin, IGF-1/STH, ACTH/Kortisol, TSH/fT3/fT4, LH/FSH und Testosteron – sowohl zur Identifikation eines Hormonexzesses als auch zum Ausschluss einer Hypophysenvorderlappeninsuffizienz.",
            profDeepDive:
              "Zusätzlich augenärztliche Verlaufsperimetrie und Visusprüfung zur objektiven Erfolgskontrolle der Therapie."
          },
          {
            id: "G-19.3",
            questionCode: "19.3",
            bloom: "L5",
            question: "Um welche Unterform handelt es sich vermutlich, wie sichern Sie sie ab – und welche therapeutische Konsequenz hätte das?",
            socraticHints: [
              "Sokratische Frage 1: Welcher Hypophysenhormon-Exzess bremst über GnRH das Testosteron (Libido-/Potenzverlust) und fördert Brustdrüsenwachstum?",
              "Sokratische Frage 2: Welche Labor-Falle droht bei extrem hohen Werten, und warum operiert man diesen Tumor meist NICHT primär?"
            ],
            kuRefs: ["KU-19.3", "KU-19.4"],
            rubric: [
              "Prolaktinom (Makroprolaktinom)",
              "Sicherung durch stark erhöhtes Serum-Prolaktin (> 200 µg/l; Ausschluss Medikamente, Entzügelungshyperprolaktinämie und High-Dose-Hook-Effekt)",
              "Therapiekonsequenz: Dopaminagonisten (Cabergolin/Bromocriptin) als First-Line!"
            ],
            modelAnswer:
              "Es handelt sich sehr wahrscheinlich um ein Prolaktinom (Makroprolaktinom). Sicherung durch Bestimmung des Serum-Prolaktins (bei Makroprolaktinomen typischerweise stark erhöht > 200 µg/l; bei diskrepant niedrigem Wert Serumverdünnung wegen High-Dose-Hook-Effekt anfordern; Abgrenzung zur Stielkompression/Entzügelungshyperprolaktinämie und Medikamenten).\nWichtige therapeutische Konsequenz: Dopaminagonisten (z. B. Cabergolin) sind Therapie der ersten Wahl und bewirken neben der Hormonsenkung eine deutliche Tumorschrumpfung.",
            profDeepDive:
              "Physiologie: Dopamin aus dem Hypothalamus ist der tonische Inhibitor (PIF) der Prolaktinsekretion. Deshalb führt auch eine reine Stielkompression durch ein hormoninaktives Adenom zu einer moderaten «Entzügelungshyperprolaktinämie»."
          },
          {
            id: "G-19.4",
            questionCode: "19.4",
            bloom: "L3",
            question: "Welche Symptome würde diese Unterform (Prolaktinom) bei einer Frau verursachen?",
            socraticHints: [
              "Sokratische Frage 1: Was bewirkt die GnRH-Hemmung an den Ovarien, und was bewirkt Prolaktin direkt an der Brustdrüse?"
            ],
            kuRefs: ["KU-19.3"],
            rubric: [
              "Amenorrhö / Oligomenorrhö (Zyklusstörungen, Infertilität)",
              "Galaktorrhö (Milchfluss ausserhalb der Stillzeit)",
              "Ggf. Libidoverlust / Osteoporose durch Östrogenmangel"
            ],
            modelAnswer:
              "Bei Frauen stehen das Amenorrhö-Galaktorrhö-Syndrom im Vordergrund: Zyklusstörungen (Oligo- oder Amenorrhö) mit Infertilität (durch GnRH-Suppression) sowie spontaner oder provozierbarer Milchfluss (Galaktorrhö), daneben Libidoverlust und langfristig Osteoporose durch Östrogenmangel.",
            profDeepDive:
              "Durch die auffällige Amenorrhö/Galaktorrhö werden Prolaktinome bei Frauen im gebärfähigen Alter meistens früh als Mikroadenome (< 1 cm) entdeckt – noch bevor ein Chiasmasyndrom entsteht."
          },
          {
            id: "G-19.5",
            questionCode: "19.5",
            bloom: "L4",
            question: "Nennen Sie weitere Unterformen von Hypophysenadenomen und deren typische Klinik!",
            socraticHints: [
              "Sokratische Frage 1: Gehe alle Achsen des Hypophysenvorderlappens durch: STH, ACTH, TSH – plus die hormoninaktiven Adenome!"
            ],
            kuRefs: ["KU-19.5"],
            rubric: [
              "STH-Adenom: Akromegalie (Erwachsene) / Gigantismus (Kinder)",
              "ACTH-Adenom: Morbus Cushing (Stammfettsucht, Vollmondgesicht, Striae rubrae, Hypertonie, Diabetes)",
              "TSH-Adenom: Sekundäre Hyperthyreose",
              "Hormoninaktives Adenom: Raumforderung (Chiasmasyndrom) + Hypophysenvorderlappeninsuffizienz"
            ],
            modelAnswer:
              "1. STH-/GH-produzierendes Adenom: Akromegalie (Vergröberung von Händen, Füssen, Kinn/Nase, Makroglossie, Karpaltunnelsyndrom, Diabetes, Hypertonie) bzw. Gigantismus vor Epiphysenschluss.\n2. ACTH-produzierendes Adenom: Morbus Cushing (Stammfettsucht, Vollmondgesicht, Stiernacken, Striae rubrae, Hypertonie, Diabetes, Osteoporose, proximale Myopathie).\n3. TSH-produzierendes Adenom (selten): Sekundäre Hyperthyreose.\n4. Hormoninaktives Adenom: Lokale Raumforderung (Chiasmasyndrom, Kopfschmerz, Augenmuskelparesen bei Sinus-cavernosus-Befall) und Hypophysenvorderlappeninsuffizienz.",
            profDeepDive:
              "Bei der Hypophyseninsuffizienz fallen die Achsen meist in der Reihenfolge «G-L-T-A» aus: zuerst GH und LH/FSH (Gonaden), später TSH und ACTH."
          }
        ]
      },

      // ============================================================
      // FALL 20: STATUS EPILEPTICUS
      // ============================================================
      {
        id: "fall-20",
        caseNumber: "Fall 20",
        title: "21-Jähriger mit mehreren Krampfanfällen innerhalb weniger Minuten",
        diagnosisRevealed: "Generalisiert-konvulsiver Status epilepticus bei genetischer (idiopathischer) Epilepsie + Fieber",
        bloomRange: "L2–L6",
        estimatedMin: 25,
        sourceRef: "Fall 20 (Fragen 20.1–20.5) · Neurologischer Notfall",
        vignette:
          "Ein 21-jähriger Patient wird mit dem Notarzt gebracht. Über den Tag sei es zu insgesamt 4 zerebralen Krampfanfällen mit «motorischen Entäusserungen» gekommen. Eine Epilepsie ist seit dem 14. Lebensjahr bekannt; trotz mehrerer cMRTs wurde nie eine Ursache gefunden. In den letzten 2–3 Tagen bereits Anfallshäufung (2/Tag; sonst ca. 1 Anfall alle 3 Monate). Der 24-jährige Bruder und eine Tante leiden ebenfalls an Epilepsie. Befund: lateraler Zungenbiss, Einnässen, kein Meningismus, Pyramidenbahnzeichen negativ, verlangsamt aber kontaktfähig, übriger Neurostatus unauffällig. Körpertemperatur 38,9 °C, RR 135/75 mmHg. Am Ende der Untersuchung schreit der Patient kurz auf -> tonische Verkrampfung der Extremitäten -> klonische Phase, Pupillen bds. weit und lichtstarr. Nach ~2 Min sistiert der Anfall, der Patient kommt jedoch NICHT zu Bewusstsein. Nach 2 weiteren Minuten folgt ein erneuter Anfall gleichen Musters, ein dritter schliesst sich sofort an.",
        progressiveFindings: [],
        primingChecklist: [
          "Was ändert sich begrifflich und prognostisch in dem Moment, in dem der Patient zwischen den Anfällen NICHT mehr zu Bewusstsein kommt?",
          "Darfst du dich bei bekannter Epilepsie und fehlendem Meningismus auf dem Fieber von 38,9 °C ausruhen?",
          "Beherrschst du das 3-Stufen-Schema des konvulsiven Status epilepticus inklusive konkreter Medikamente?"
        ],
        media: null,
        sketchPrompt:
          "Zeichne das 3-Stufen-Zeitstrahl-Schema des generalisiert-konvulsiven Status epilepticus (0–5 Min, 10–30 Min, > 30 Min) mit Medikamenten, Dosierungsprinzipien und paralleler Ursachensuche.",
        knowledgeUnits: [
          {
            id: "KU-20.1",
            priority: "P1",
            bloom: "L2",
            title: "Semiologie des generalisierten tonisch-klonischen Anfalls (GTKA)",
            content:
              "Klassischer Ablauf: <strong>Initialschrei</strong> -> <strong>tonische Phase</strong> (Verkrampfung, weite lichtstarre Pupillen) -> <strong>klonische Phase</strong> -> <strong>postiktale Phase</strong> (Verlangsamung/Terminalschlaf). Typische Begleitzeichen: <strong>lateraler Zungenbiss</strong> und <strong>Einnässen (Enuresis)</strong>.",
            redFlag: "Zungenspitzenbiss spricht eher für Synkope oder dissoziativen Anfall – lateral (Zungenrand) ist charakteristisch für GTKA!"
          },
          {
            id: "KU-20.2",
            priority: "P1",
            bloom: "L3",
            title: "Genetische (idiopathische) Epilepsie vs. symptomatische Trigger",
            content:
              "Beginn in der Adoleszenz (14. LJ), <strong>positive Familienanamnese</strong> (Bruder, Tante) und <strong>unauffällige cMRTs</strong> sprechen für eine <strong>genetische (früher: idiopathische) generalisierte Epilepsie</strong>. DENNOCH kann eine <strong>akut-symptomatische Ursache</strong> NICHT ausgeschlossen werden!",
            redFlag: "Fieber 38,9 °C + akute Durchbruchsserie: Zwingend ZNS-Infektion (Meningitis/Enzephalitis – fehlender Meningismus schliesst sie NICHT aus!), Infektfokus, Medikamenten-Non-Adhärenz (Spiegel!), Elektrolyte/BZ und SHT abklären!"
          },
          {
            id: "KU-20.3",
            priority: "P1",
            bloom: "L4",
            title: "Anfallsserie (Cluster) vs. Status epilepticus",
            content:
              "<strong>Anfallsserie/Cluster:</strong> Gehäufte Anfälle, bei denen der Patient dazwischen das <strong>Bewusstsein wiedererlangt</strong>.<br><strong>Status epilepticus:</strong> Einzeldauer <strong>≥ 5 Min</strong> (bei konvulsivem GTKA) ODER rezidivierende Anfälle <strong>ohne Wiedererlangen des Bewusstseins</strong> dazwischen -> akut lebensbedrohlicher Notfall!",
            redFlag: "Im Status epilepticus ab ca. 30 Min drohen irreversible neuronale Schäden (Exzitotoxizität)."
          },
          {
            id: "KU-20.4",
            priority: "P1",
            bloom: "L6",
            title: "Gefährdung & 3-Stufen-Therapie des konvulsiven Status epilepticus",
            content:
              "<strong>Gefahren:</strong> Hypoxie/Aspiration, neuronale Schädigung, Hirnödem, <strong>Rhabdomyolyse -> akutes Nierenversagen</strong>, Laktatazidose, Hyperthermie, Arrhythmien.<br><strong>Stufe 1 (0–5 Min):</strong> <strong>Benzodiazepine</strong> (Lorazepam 0,1 mg/kg bzw. 4 mg i.v., oder Midazolam 10 mg i.m./i.v., oder Diazepam/Clonazepam).<br><strong>Stufe 2 (~10–30 Min):</strong> i.v.-Antikonvulsiva: <strong>Levetiracetam</strong> (60 mg/kg, max. 4500 mg), <strong>Valproat</strong> (40 mg/kg, max. 3000 mg) oder <strong>Fosphenytoin/Phenytoin</strong>.<br><strong>Stufe 3 (> 30 Min, refraktär):</strong> Intensivstation, Intubation, <strong>Narkose</strong> (Propofol, Midazolam, Thiopental) unter cEEG-Monitoring.",
            redFlag: "Unterdosierung von Benzodiazepinen in Stufe 1 ist der häufigste Behandlungsfehler im Status epilepticus!"
          }
        ],
        gates: [
          {
            id: "G-20.1",
            questionCode: "20.1",
            bloom: "L2",
            question: "Welcher Anfallstyp liegt bei dem jungen Mann vor?",
            socraticHints: [
              "Sokratische Frage 1: Welche konkreten Phasen und vegetativen/körperlichen Begleitzeichen aus der Vignette beweisen diesen Anfallstyp?"
            ],
            kuRefs: ["KU-20.1"],
            rubric: [
              "Generalisierter tonisch-klonischer Anfall (GTKA / Grand-Mal-Anfall)",
              "Belege: Initialschrei, tonisch-klonische Abfolge, weite lichtstarre Pupillen, lateraler Zungenbiss, Einnässen, postiktale Verlangsamung"
            ],
            modelAnswer:
              "Es liegt ein generalisierter tonisch-klonischer Krampfanfall (GTKA / Grand-Mal-Anfall) vor – belegt durch Initialschrei, tonische Verkrampfung gefolgt von klonischer Phase, beidseits weite lichtstarre Pupillen, lateralen Zungenbiss, Einnässen und postiktale Verlangsamung.",
            profDeepDive:
              "Prolaktin und CK steigen postiktal an (CK mit Latenz von Stunden) und helfen bei unklaren Ereignissen in der Abgrenzung zu psychogenen nicht-epileptischen Anfällen."
          },
          {
            id: "G-20.2",
            questionCode: "20.2",
            bloom: "L3",
            question: "Welche Ätiologie der seit dem 14. Lebensjahr bekannten Epilepsie vermuten Sie?",
            socraticHints: [
              "Sokratische Frage 1: Kombiniere das Manifestationsalter (14 J.), die Familienanamnese (Bruder, Tante) und die unauffälligen cMRTs."
            ],
            kuRefs: ["KU-20.2"],
            rubric: [
              "Genetische (früher: idiopathische) generalisierte Epilepsie (GGE/IGE)",
              "Begründung über Alter, positive Familienanamnese und unauffälliges MRT"
            ],
            modelAnswer:
              "Vermutlich liegt eine genetische (früher: idiopathische) generalisierte Epilepsie vor. Dafür sprechen der Beginn im Jugendalter (14. LJ), die stark positive Familienanamnese (Bruder und Tante betroffen), der unauffällige interiktale Neurostatus sowie wiederholt unauffällige cMRTs.",
            profDeepDive:
              "Typische Syndrome dieser Gruppe sind die juvenile myoklonische Epilepsie (Janz-Syndrom) oder die Epilepsie mit alleinigen GTKA (Aufwach-Grand-Mal)."
          },
          {
            id: "G-20.3",
            questionCode: "20.3",
            bloom: "L5",
            question: "Können Sie eine symptomatische (bzw. akut-symptomatische) Genese in diesem Fall sicher ausschliessen? Begründen Sie!",
            socraticHints: [
              "Sokratische Frage 1: Schau auf die Vitalparameter (38,9 °C!) und die plötzliche Zunahme der Anfälle von 1/3 Monate auf eine Serie.",
              "Sokratische Frage 2: Reicht ein fehlender Meningismus aus, um eine ZNS-Infektion auszuschliessen?"
            ],
            kuRefs: ["KU-20.2"],
            rubric: [
              "Klares NEIN – eine symptomatische Ursache darf nicht ausgeschlossen werden",
              "Fieber 38,9 °C als Warnsignal für ZNS-Infektion (Meningitis/Enzephalitis trotz fehlendem Meningismus!) oder systemischen Infekt",
              "Weitere akute Trigger genannt: Medikamenten-Non-Adhärenz (Spiegel!), Schlafentzug, Alkohol/Drogen, Elektrolyte/BZ, SHT nach Sturz"
            ],
            modelAnswer:
              "NEIN! Eine symptomatische bzw. akut-symptomatische Ursache darf keinesfalls ausgeschlossen werden. Das Fieber von 38,9 °C und die drastische Verschlechterung der Anfallsfrequenz sind akute Warnsignale für eine ZNS-Infektion (Meningitis/Enzephalitis – ein fehlender Meningismus schliesst sie nicht aus!), einen systemischen Infekt als Trigger, Medikamenten-Non-Adhärenz (Antikonvulsiva-Spiegel bestimmen!), Schlafentzug, Alkohol-/Drogenkonsum, Stoffwechselentgleisung oder ein unbemerktes SHT nach Sturz.",
            profDeepDive:
              "Merksatz: Bei jedem Status epilepticus – auch bei bekannter Epilepsie – gilt die Pflicht zur akuten Ursachensuche!"
          },
          {
            id: "G-20.4",
            questionCode: "20.4",
            bloom: "L2",
            question: "Wie bezeichnet man eine Anfallshäufung MIT bzw. OHNE Wiedererlangen des Bewusstseins zwischen den Anfällen?",
            socraticHints: [
              "Sokratische Frage 1: Welchen Begriff nutzt du für die 4 Anfälle über den Tag, und welchen für die aktuelle Situation am Ende der Untersuchung?"
            ],
            kuRefs: ["KU-20.3"],
            rubric: [
              "Mit Wiedererlangen des Bewusstseins: Anfallsserie (oder Anfallscluster)",
              "Ohne Wiedererlangen des Bewusstseins: Status epilepticus (hier generalisiert-konvulsiver Status epilepticus)"
            ],
            modelAnswer:
              "Mit Wiedererlangen des Bewusstseins zwischen den Anfällen: Anfallsserie (Anfallscluster).\nOhne Wiedererlangen des Bewusstseins zwischen den Anfällen (oder Anfallsdauer ≥ 5 Min beim GTKA): Status epilepticus (hier: generalisiert-konvulsiver Status epilepticus).",
            profDeepDive:
              "Die operative Grenze von 5 Minuten (t1) markiert den Zeitpunkt, ab dem ein GTKA wahrscheinlich nicht mehr spontan sistiert und aggressiv behandelt werden muss."
          },
          {
            id: "G-20.5",
            questionCode: "20.5",
            bloom: "L6",
            question: "Wodurch ist der Patient akut gefährdet – und wie behandeln Sie ihn leitliniengerecht?",
            socraticHints: [
              "Sokratische Frage 1: Nenne mindestens 4 lebensbedrohliche Komplikationen (pulmonal, zerebral, muskulär-renal, kardial).",
              "Sokratische Frage 2: Strukturiere deine Therapie strikt nach Basis + Stufe 1 (0–5 Min) + Stufe 2 (10–30 Min) + Stufe 3 (> 30 Min) + Kausaltherapie."
            ],
            kuRefs: ["KU-20.4"],
            rubric: [
              "Komplikationen genannt: Hypoxie/Aspiration, irreversible Hirnschädigung/Hirnödem, Rhabdomyolyse/ANV, Laktatazidose, Hyperthermie, Arrhythmien",
              "Basismassnahmen: ABCDE, O2, i.v.-Zugang, BZ-Messung, Labor inkl. Medikamentenspiegel, Fiebersenkung",
              "Stufe 1: Benzodiazepine ausreichend dosiert (Lorazepam 4 mg i.v. / Midazolam 10 mg i.m./i.v.)",
              "Stufe 2: Levetiracetam, Valproat oder (Fos-)Phenytoin i.v.",
              "Stufe 3: Intensivstation, Intubation & Narkose (Propofol/Midazolam/Thiopental) unter EEG + kausale Infektabklärung/-therapie"
            ],
            modelAnswer:
              "Gefährdung: Hypoxie/Aspiration, irreversible neuronale Schädigung & Hirnödem, Rhabdomyolyse mit akutem Nierenversagen, Laktatazidose, Hyperthermie, Herzrhythmusstörungen, Traumata.\nTherapie:\n• Basis: ABCDE, Atemwege sichern, O2, i.v.-Zugang, Blutzucker (bei Hypoglykämie Glukose + Thiamin), Monitoring, Blutentnahme (inkl. Antikonvulsiva-Spiegel, Infektparameter, CK), Fiebersenkung.\n• Stufe 1 (sofort): Benzodiazepin in voller Dosis – z. B. Lorazepam 0,1 mg/kg (ca. 4 mg) i.v. oder Midazolam 10 mg i.m./i.v. (ggf. einmalig nach 5 Min wiederholen).\n• Stufe 2 (bei Persistenz): i.v.-Antikonvulsivum – Levetiracetam (60 mg/kg, max. 4500 mg), Valproat (40 mg/kg, max. 3000 mg) oder (Fos-)Phenytoin.\n• Stufe 3 (refraktärer Status): Intensivstation, Intubation/Beatmung, Narkotika (Propofol, Midazolam-Perfusor oder Thiopental) bis Burst-Suppression im EEG.\n• Parallel zwingend Ursachenklärung (Infekt/Meningitis -> ggf. LP/cCT & empirische Antiinfektiva).",
            profDeepDive:
              "Vermeide es, im Status epilepticus «homöopathische» Benzodiazepin-Dosen (z. B. 1 mg Lorazepam) zu geben – die GABA-Rezeptoren internalisieren bei anhaltender Anfallsaktivität rasch!"
          }
        ]
      }
    ],

    // ============================================================
    // L4-KONTRASTRUNDEN (VERWECHSLUNGSTRAECHTIGE ENTITAETEN)
    // ============================================================
    contrastRounds: [
      {
        id: "CR-1",
        title: "HSV-Enzephalitis vs. Bakterielle Meningitis vs. Virale Meningitis",
        left: "HSV-1-Enzephalitis (Fall 8)",
        right: "Bakterielle Meningitis / Virale Meningitis",
        prompt: "Kontrastiere alle 3 Entitäten hinsichtlich: (1) Hauptkompartiment der Entzündung, (2) Liquorzellzahl & Laktat, (3) fokale Neurologie/Psychosyndrom und (4) sofortiger Erstlinientherapie.",
        solution:
          "• HSV-Enzephalitis: Parenchym (medialer Temporallappen) -> geringe/moderate lymphozytäre Pleozytose (z. B. 45/µl), Glukose normal, Laktat normal bis leicht erhöht (2,9 mmol/l), ausgeprägtes Psychosyndrom + fokale Neurologie/Anfälle -> sofort Aciclovir i.v.!\n• Bakterielle Meningitis: Subarachnoidalraum -> granulozytäre Pleozytose (> 1000/µl), Glukose stark erniedrigt, Laktat > 3,5 mmol/l -> sofort Dexamethason + Ceftriaxon (+ Ampicillin > 50 J.).\n• Virale Meningitis: Leptomeningen -> oft deutlich höhere lymphozytäre Zellzahl als bei HSV-Enzephalitis, aber KEIN schweres Psychosyndrom und KEINE fokalen Ausfälle -> symptomatisch."
      },
      {
        id: "CR-2",
        title: "Kortikale Blickwendung (FEF) vs. Pontine Blickwendung (PPRF) vs. Adversivanfall",
        left: "Zerstörung linkes FEF (Fall 9)",
        right: "Pontine Läsion (PPRF) / Reizung linkes FEF",
        prompt: "Ein Patient hat eine rechtsseitige Hemiplegie. Wohin blickt er bei (a) linkshemisphärischem Mediainfarkt, (b) linksseitiger FEF-Reizung (Anfall) und (c) rechtsseitiger pontiner PPRF-Läsion?",
        solution:
          "• (a) Zerstörung linkes FEF (Mediainfarkt links): Blick nach LINKS («schaut Herd an», weg von der rechten Lähmung).\n• (b) Reizung linkes FEF (epileptischer Adversivanfall): Überaktivität -> Blick nach RECHTS (kontralateral zum Herd).\n• (c) Zerstörung rechte PPRF (Hirnstamm/Pons): Ausfall der Blickwendung nach rechts -> Blick nach links; bei linksseitiger PPRF-Läsion blickt der Patient weg vom Herd, also zur gelähmten Seite («schaut seine Lähmung an»)."
      },
      {
        id: "CR-3",
        title: "Hereditäre HMSN I (CMT1A) vs. Erworbene CIDP vs. HMSN II",
        left: "HMSN I / CMT1A (Fall 5)",
        right: "CIDP / HMSN II",
        prompt: "Woran unterscheidest du in der Elektroneurografie (Abb. 5.1) und Klinik sauber zwischen HMSN I, CIDP und HMSN II?",
        solution:
          "• HMSN I (CMT1A): Uniform stark verlangsamte NLG (< 38 m/s, hier 18,5 m/s), KEIN Leitungsblock, keine temporale Dispersion, Hohlfüsse seit Kindheit, familiär (PMP22-Duplikation).\n• CIDP: Erworben, inhomogene Demyelinisierung MIT Leitungsblöcken und temporaler Dispersion, Eiweisserhöhung im Liquor, spricht auf Immunglobuline/Steroide an.\n• HMSN II: Primär axonal -> NLG weitgehend normal (> 38 m/s), aber deutlich reduzierte CMAP-Amplituden."
      },
      {
        id: "CR-4",
        title: "Radialisparese: Axilla vs. Sulcus n. radialis vs. Supinatorloge",
        left: "Sulcus n. radialis (Fall 4)",
        right: "Axilla / Supinatorloge (R. profundus)",
        prompt: "Welche 3 klinischen Checks trennen die drei Höhen der N.-radialis-Läsion fehlerfrei?",
        solution:
          "• Axilla: Trizeps & TSR AUSGEFALLEN + Brachioradialis/RPR weg + Fallhand + Sensibilitätsausfall Spatium interosseum dorsale I.\n• Sulcus n. radialis (Parkbanklähmung): Trizeps & TSR ERHALTEN; Brachioradialis/RPR weg + Fallhand + Sensibilitätsausfall Spatium interosseum dorsale I.\n• Supinatorloge (R. profundus): Trizeps/TSR, Brachioradialis/RPR und Sensibilität ERHALTEN; isolierte Fingerstreckerparese (Fallfinger), Handstreckung oft teilweise erhalten (Radialdeviation)."
      }
    ],

    // ============================================================
    // L5/L6-FEHLERJAGD (VERSTECKTE RED-FLAG-FEHLER)
    // ============================================================
    errorHunts: [
      {
        id: "EH-1",
        title: "Fehlerjagd 1: Notaufnahme-Entscheidung bei Fieber & Aphasie",
        vignette:
          "Ein 70-jähriger Patient mit 39,5 °C Fieber, Verwirrtheit, sensorischer Aphasie, Kreatinin 1,8 mg/dl und 45 Zellen/µl im Liquor erhält ein unauffälliges Nativ-CCT. Der Dienstarzt notiert: «Geringe Zellzahl spricht für harmlose virale Meningitis. Wir warten erst die HSV-PCR morgen ab und geben dann ggf. Aciclovir 10 mg/kg alle 8 h in Standarddosis.»",
        prompt: "Finde ALLE 3 gravierenden klinischen Fehler in diesem Vorgehen!",
        solution:
          "1. Niedrige Liquorzellzahl (45/µl) ist bei parenchymatöser HSV-Enzephalitis typisch und niemals «harmlos»!\n2. Niemals auf die HSV-PCR warten – Aciclovir muss sofort empirisch i.v. gestartet werden (plus kalkulierte Antibiose inkl. Listerienabdeckung bis Ausschluss bakterieller Genese).\n3. Standarddosis ohne Anpassung bei Kreatinin 1,8 mg/dl droht akutes Nierenversagen durch Aciclovir-Kristallurie -> zwingend GFR-Anpassung und Hydratation!"
      },
      {
        id: "EH-2",
        title: "Fehlerjagd 2: Schlaganfall-Alarm & unklare Medikation",
        vignette:
          "60-Jähriger, 70 Min nach Symptombeginn, M1-Verschluss links mit grossem Mismatch, Ehefrau erwähnt «Blutverdünnung». Der Arzt startet sofort die i.v.-Thrombolyse noch bevor das Labor da ist, senkt den Blutdruck von 195/100 rasch auf 120/70 mmHg und will «erst mal 60 Minuten abwarten, ob die Lyse das Gefäss öffnet», bevor die Neuroradiologie angerufen wird.",
        prompt: "Identifiziere alle 3 gefährlichen Fehler!",
        solution:
          "1. Systemische i.v.-Lyse ohne Klärung der «Blutverdünnung»/Gerinnung (INR/DOAK) birgt massives Risiko einer tödlichen Hirnblutung!\n2. Aggressive Blutdrucksenkung auf 120/70 zerstört die Kollateralperfusion der Penumbra (Ziel vor Lyse < 185/110, ohne Lyse tolerieren bis 220/120).\n3. Niemals auf den Lyse-Effekt warten: Bei proximalem M1-Verschluss sofortige mechanische Thrombektomie einleiten!"
      },
      {
        id: "EH-3",
        title: "Fehlerjagd 3: Hypophysentumor & Status epilepticus",
        vignette:
          "A) Ein 45-Jähriger mit bitemporaler Hemianopsie, Gynäkomastie und Hypophysenmakroadenom im MRT wird ohne Prolaktinbestimmung direkt für morgen zur transsphenoidalen Resektion angemeldet.\nB) Ein 21-Jähriger mit bekannter Epilepsie und 38,9 °C Fieber krampft 3-mal ohne aufzuwachen. Er erhält 1 mg Lorazepam i.v.; wegen fehlendem Meningismus verzichtet man auf Infektdiagnostik.",
        prompt: "Benenne die 3 kritischen Fehler in A und B!",
        solution:
          "1. (A) Ohne vorherige Prolaktinbestimmung (inkl. Hook-Effekt-Ausschluss) droht eine unnötige OP: Bei einem Prolaktinom sind Dopaminagonisten (Cabergolin) Therapie der ersten Wahl! Ausserdem muss präoperativ die Kortisol-/TSH-Achse gesichert sein.\n2. (B) 1 mg Lorazepam ist im konvulsiven Status epilepticus massiv unterdosiert (0,1 mg/kg ≈ 4 mg i.v. initial!).\n3. (B) Fehlender Meningismus schliesst bei 38,9 °C Fieber eine Meningitis/Enzephalitis keinesfalls aus -> zwingend Infektsuche, Medikamentenspiegel und ggf. LP/cCT!"
      }
    ],

    // ============================================================
    // 15-MIN-SPEED-DRILL (ZAHLEN, CUTOFFS, RED FLAGS)
    // ============================================================
    speedDrills: [
      { q: "Cut-off motorische NLG am N. medianus zur Trennung HMSN I (demyelinisierend) vs. HMSN II (axonal)?", a: "< 38 m/s = demyelinisierend (Fall 5: 18,5 m/s!)." },
      { q: "Häufigster Gendefekt bei HMSN I (CMT1A) und Vererbungsrisiko?", a: "Duplikation des PMP22-Gens auf Chromosom 17p11.2 · autosomal-dominant (50 % Risiko)." },
      { q: "Standarddosis Aciclovir i.v. bei HSV-Enzephalitis & wichtigster Laborparameter?", a: "10 mg/kg KG alle 8 h i.v. · Kreatinin/GFR prüfen (Nephrotoxizität -> Dosisanpassung!)." },
      { q: "Charakteristisches EEG-Muster bei HSV-Enzephalitis?", a: "Periodische lateralisierte epileptiforme Entladungen (PLEDs/LPDs) temporal alle 1–3 s." },
      { q: "Ab welcher Dauer gilt ein generalisiert-konvulsiver Anfall operativ als Status epilepticus?", a: "≥ 5 Minuten (oder wiederholte Anfälle ohne Wiedererlangen des Bewusstseins dazwischen)." },
      { q: "Stufe-1- und Stufe-2-Medikamente im konvulsiven Status epilepticus?", a: "Stufe 1: Lorazepam 4 mg i.v. / Midazolam 10 mg i.m./i.v. · Stufe 2: Levetiracetam (60 mg/kg), Valproat (40 mg/kg) oder (Fos-)Phenytoin." },
      { q: "Autonomes sensibles Areal des N. radialis (R. superficialis)?", a: "Spatium interosseum dorsale I (Handrücken zwischen Daumen und Zeigefinger)." },
      { q: "Welcher Reflex fällt bei Parkbanklähmung (Sulcus n. radialis) aus, welcher bleibt intakt?", a: "Radiusperiostreflex (RPR) abgeschwächt/ausgefallen · Trizepssehnenreflex (TSR) intakt!" },
      { q: "Welche Fasern sind bei bitemporaler Hemianopsie im Chiasma opticum komprimiert?", a: "Die kreuzenden nasalen Retinafasern beider Augen." },
      { q: "First-Line-Therapie beim Makroprolaktinom?", a: "Dopaminagonisten (Cabergolin oder Bromocriptin) – medikamentös, nicht primär operativ!" },
      { q: "Woran erkennst du im Nativ-CCT einen frischen proximalen Mediaverschluss (Abb. 9.1a)?", a: "Hyperdenses Mediazeichen (Hyperdense MCA Sign) im M1-Segment." },
      { q: "Typische Laborfalle bei sehr grossem Prolaktinom mit unerwartet niedrigem Prolaktinwert?", a: "High-Dose-Hook-Effekt -> Messung in Serumverdünnung anfordern!" }
    ],

    // ============================================================
    // SPACED-REPETITION-MATRIX
    // ============================================================
    retentionPlan: [
      { id: "SR-0", tag: "T+0 (Heute)", focus: "Erstdurchlauf aller 6 Fälle (Phasen 1–4) + alle 3 Bildbefunde skizzieren", target: "Alle Gates entsperren" },
      { id: "SR-1", tag: "T+1 (Tag 1)", focus: "Quarantäne-Re-Test + Active-Recall-Verdeckung aller P1-Wissenseinheiten", target: "0 rote KUs" },
      { id: "SR-3", tag: "T+3 (Tag 3)", focus: "L4-Kontrastrunden (HSV vs. Meningitis, FEF vs. PPRF, HMSN vs. CIDP, Radialis-Etagen)", target: "Differenzierung L4" },
      { id: "SR-7", tag: "T+7 (Woche 1)", focus: "L5/L6-Fehlerjagd + 15-Min-Speed-Drill unter Zeitdruck", target: "> 90 % Trefferquote" },
      { id: "SR-14", tag: "T-2 (Kurz vor Prüfung)", focus: "100%-Schnell-Audit (Tab 4) mit aktivierter Active-Recall-Maskierung", target: "100 % Grün" }
    ],

    // ============================================================
    // INITIALE QUARANTAENE-FALLEN
    // ============================================================
    initialQuarantine: [
      {
        id: "Q-INIT-1",
        kuId: "KU-8.3",
        misconception: "Standarddosis Aciclovir bei Niereninsuffizienz (Krea 1,8) oder Warten auf HSV-PCR bei niedriger Liquorzellzahl.",
        correctMechanism: "Sofortige empirische Aciclovir-Gabe mit GFR-Dosisanpassung & Hydratation; niedrige Zellzahl (45/µl) ist bei parenchymatöser Enzephalitis typisch.",
        status: "AKTIV",
        nextTest: "T+1"
      },
      {
        id: "Q-INIT-2",
        kuId: "KU-9.5",
        misconception: "i.v.-Thrombolyse bei unklarer «Blutverdünnung» starten oder mit der Thrombektomie auf den Lyse-Effekt warten.",
        correctMechanism: "Bei proximalem M1-Verschluss sofort mechanische Thrombektomie (auch unter Antikoagulation möglich); IVT nur nach Gerinnungsklärung.",
        status: "AKTIV",
        nextTest: "T+1"
      },
      {
        id: "Q-INIT-3",
        kuId: "KU-19.4",
        misconception: "Makroprolaktinom mit Chiasmasyndrom primär neurochirurgisch resezieren lassen.",
        correctMechanism: "Dopaminagonisten (Cabergolin) sind First-Line und schrumpfen auch Makroprolaktinome mit rascher Chiasmaentlastung.",
        status: "AKTIV",
        nextTest: "T+1"
      }
    ]
  }
  // ============================================================
      // FALL 34: CHOREA HUNTINGTON (MORBUS HUNTINGTON)
      // ============================================================
      {
        id: "fall-34",
        caseNumber: "Fall 34",
        title: "44-Jähriger, leicht aggressiver Patient mit Hyperkinesien und Demenz",
        diagnosisRevealed: "Chorea Huntington (Morbus Huntington)",
        bloomRange: "L2–L5",
        estimatedMin: 20,
        sourceRef: "Fall 34 (Fragen 34.1–34.4) · Neurodegeneration / Bewegungsstörungen",
        vignette:
          "Ein 44-jähriger Ingenieur kommt in Begleitung seines jüngeren Bruders zur Abklärung einer seit 3 Jahren zunehmenden Bewegungsstörung in die Klinik. Laut Bruder treten immer wieder unwillkürlich einschiessende Bewegungen an allen 4 Extremitäten (v. a. Hände und Füsse) sowie «Zuckungen» im Gesicht auf. In den letzten Monaten sei der Patient zunehmend depressiv geworden (Arbeitslosigkeit), seine Ehe sei vor 1 Jahr zerbrochen, zudem fielen zunehmender Alkoholkonsum und «merkwürdiges Verhalten» auf. Der Patient selbst gibt 1–2 Flaschen Bier/Tag an, verneint eine depressive Problematik, bemerkt keine «komischen Bewegungen» (Anosognosie) und reagiert gereizt («man solle ihn in Ruhe lassen»). Befund: verwahrlostes Erscheinungsbild, gereizte Grundstimmung; bei zunehmender Erregung verstärkte distal betonte choreatische Hyperkinesien (Arme, Beine, Gesicht), leicht dysarthrische Sprache, choreatisch gestörtes Gangbild sowie Anzeichen einer leichten Demenz (Konzentrationsstörung, herabgesetzte Auffassungsgabe, inadäquater Affekt).",
        progressiveFindings: [],
        primingChecklist: [
          "Welche klassische Symptomtrias (motorisch, psychiatrisch, kognitiv) verbindet sich hier im mittleren Erwachsenenalter?",
          "Welche erworbenen und hereditären Differenzialdiagnosen einer Chorea musst du vor der Genetik ausschliessen?",
          "Welche ethischen und rechtlichen Regeln gelten vor einer prädiktiven bzw. diagnostischen molekulargenetischen Testung?"
        ],
        media: null,
        sketchPrompt:
          "Zeichne das Basalganglien-Schaltbild (indirekter Weg: Striatum D2 -> GPe -> Nucleus subthalamicus -> GPi/SNr -> Thalamus -> Kortex) und markiere, wie der Verlust der striatalen GABA/Enkephalin-Neurone zur Enthemmung des Thalamus und damit zur Chorea führt.",
        knowledgeUnits: [
          {
            id: "KU-34.1",
            priority: "P1",
            bloom: "L2",
            title: "Klinische Trias der Chorea Huntington (Morbus Huntington)",
            content:
              "Manifestation typischerweise im mittleren Erwachsenenalter (<strong>35.–45. Lebensjahr</strong>) mit der klassischen Trias: <strong>1. Motorisch:</strong> distal betonte, unwillkürliche, blitzartig einschiessende <strong>choreatische Hyperkinesien</strong> (zunehmend unter emotionaler Anspannung), Dysarthrie, Gangstörung (im Spätstadium akinetisch-rigide). <strong>2. Psychiatrisch:</strong> Wesensänderung, Reizbarkeit/Aggressivität, Enthemmung, Depression. <strong>3. Kognitiv:</strong> progrediente <strong>subkortikale Demenz</strong> sowie ausgeprägte <strong>Anosognosie</strong> (fehlende Krankheitseinsicht).",
            redFlag: "Hohes Suizidrisiko bei Chorea Huntington – insbesondere rund um die Diagnosestellung und bei begleitender Depression!"
          },
          {
            id: "KU-34.2",
            priority: "P1",
            bloom: "L3",
            title: "Zusatzdiagnostik & strukturelle Bildgebung",
            content:
              "1. <strong>Ausführliche Familienanamnese</strong> (autosomal-dominanter Erbgang; Cave: scheinbar «leere» FA durch frühes Versterben, Suizid, Fehldiagnosen oder Non-Paternität).<br>2. <strong>cMRT:</strong> charakteristische symmetrische <strong>Atrophie des Nucleus caudatus</strong> (verstrichene Taillierung der Vorderhörner der Seitenventrikel = «Balkon-» bzw. Schmetterlingsventrikel) und des Putamens sowie globale Hirnrindenatrophie.<br>3. <strong>Labor & Ausschlussdiagnostik:</strong> Kupfer/Coeruloplasmin (M. Wilson), Akanthozyten/CK (Neuroakanthozytose), TSH, Antiphospholipid-AK, Medikamentenanamnese (Neuroleptika -> tardive Dyskinesie, L-Dopa), Alkohol/Toxine.<br>4. <strong>Neuropsychologische Testung</strong>.",
            redFlag: "Vor einem Gentest immer behandelbare Differenzialdiagnosen (insb. Morbus Wilson bei jüngerem Alter!) ausschliessen."
          },
          {
            id: "KU-34.3",
            priority: "P1",
            bloom: "L4",
            title: "Molekulargenetische Sicherung & Antizipation",
            content:
              "Eindeutiger Nachweis mittels <strong>Molekulargenetik (PCR)</strong>: Nachweis einer pathologischen <strong>CAG-Trinukleotid-Repeat-Expansion</strong> im <strong>Huntingtin-Gen (HTT) auf Chromosom 4p16.3</strong> (<strong>≥ 40 CAG-Repeats</strong> = volle Penetranz; 36–39 Repeats = reduzierte Penetranz; ≤ 26 Repeats = normal). Vererbung <strong>autosomal-dominant (50 % Risiko)</strong> mit Phänomen der <strong>Antizipation</strong> (früherer Erkrankungsbeginn in Folgegenerationen, v. a. bei paterneller Vererbung durch meiotische Repeat-Instabilität).",
            redFlag: "Zwingende humangenetische Aufklärung und Beratung vor der Blutentnahme (Recht auf Nichtwissen der Angehörigen, inkl. des begleitenden Bruders!)."
          },
          {
            id: "KU-34.4",
            priority: "P1",
            bloom: "L5",
            title: "Therapie: Symptomatisches & multidisziplinäres Konzept",
            content:
              "Eine <strong>kausale, krankheitsmodifizierende Therapie existiert bislang nicht</strong> (Prognose infaust, mittlere Krankheitsdauer ca. 15–20 Jahre). Therapie rein <strong>symptomatisch und multidisziplinär</strong>: gegen schwere Chorea <strong>Tiaprid</strong> (atypisches Benzamid/D2-Antagonist, Mittel der 1. Wahl im deutschsprachigen Raum) oder <strong>Tetrabenazin / Deutetrabenazin</strong> (VMAT2-Hemmer; Cave: Depression/Suizidalität!); gegen Depression/Aggressivität <strong>SSRI</strong> oder atypische Neuroleptika; dazu Physiotherapie, Logopädie (Dysphagie!), Ergotherapie und psychosoziale Unterstützung.",
            redFlag: "Tetrabenazin kann schwere Depressionen und Suizidalität auslösen oder verstärken -> bei depressiven Patienten kontraindiziert bzw. Tiaprid bevorzugen!"
          }
        ],
        gates: [
          {
            id: "G-34.1",
            questionCode: "34.1",
            bloom: "L2",
            question: "Nennen Sie die Kernsymptome, die bei diesem Patienten vorliegen, und äussern Sie Ihre Verdachtsdiagnose!",
            socraticHints: [
              "Sokratische Frage 1: Ordne die Befunde des 44-Jährigen drei klinischen Domänen zu: (a) Motorik, (b) Psyche/Verhalten und (c) Kognition/Krankheitseinsicht.",
              "Sokratische Frage 2: Welche erbliche neurodegenerative Erkrankung manifestiert sich klassischerweise um das 40. Lebensjahr genau mit dieser Trias?"
            ],
            kuRefs: ["KU-34.1"],
            rubric: [
              "Motorische Kernsymptome: choreatische Hyperkinesien (unwillkürlich einschiessend, distal betont, unter Erregung zunehmend), Dysarthrie, choreatische Gangstörung",
              "Psychiatrische Symptome: Wesensänderung, Reizbarkeit/Aggressivität, Depression, sozialer Rückzug/Alkoholabusus",
              "Kognitive Symptome: beginnende Demenz (Konzentrations-/Auffassungsstörung) und Anosognosie (fehlende Krankheitseinsicht)",
              "Verdachtsdiagnose: Chorea Huntington (Morbus Huntington)"
            ],
            modelAnswer:
              "Kernsymptome:\n1. Motorisch: Distal betonte choreatische Hyperkinesien an allen 4 Extremitäten und im Gesicht (zunehmend bei emotionaler Anspannung), Dysarthrie und hyperkinetisch gestörtes Gangbild.\n2. Psychiatrisch: Wesensänderung mit Reizbarkeit/Aggressivität, Depression und sozialem Abbau.\n3. Kognitiv: Beginnende (subkortikale) Demenz mit Konzentrations- und Auffassungsstörungen sowie ausgeprägte Anosognosie (fehlende Krankheitseinsicht).\nVerdachtsdiagnose: Chorea Huntington (Morbus Huntington).",
            profDeepDive:
              "Typisch im Gespräch: Patienten versuchen unwillkürliche Bewegungen anfangs unbewusst in sinnvolle Gesten einzubauen («Parakinesien», z. B. durch die Haare streichen)."
          },
          {
            id: "G-34.2",
            questionCode: "34.2",
            bloom: "L3",
            question: "Welche Zusatzdiagnostik erscheint Ihnen sinnvoll – und welche typischen Befunde erwarten Sie?",
            socraticHints: [
              "Sokratische Frage 1: Welche bildgebende Veränderung im Bereich der Basalganglien ist im cMRT wegweisend?",
              "Sokratische Frage 2: Welche Familien- und Labordiagnostik brauchst du zur Absicherung und zum Ausschluss behandelbarer Chorea-Ursachen?"
            ],
            kuRefs: ["KU-34.2"],
            rubric: [
              "Detaillierte Familienanamnese (autosomal-dominanter Erbgang)",
              "cMRT: symmetrische Atrophie des Nucleus caudatus (verstrichene Taillierung der Seitenventrikel-Vorderhörner) und kortikale Atrophie",
              "Labor-Ausschlussdiagnostik (M. Wilson, Schilddrüse, Akanthozyten/CK, Medikamente/Toxine) und Neuropsychologie"
            ],
            modelAnswer:
              "1. Strukturierte Familienanamnese (Bewegungsstörungen, Demenz, psychiatrische Erkrankungen oder frühe Suizide in der Familie).\n2. Kraniales MRT: Nachweis einer charakteristischen symmetrischen Atrophie des Nucleus caudatus (mit konsekutiver Erweiterung/Entrundung der Seitenventrikel-Vorderhörner) sowie einer Striatum- und Hirnrindenatrophie.\n3. Labordiagnostik zum Ausschluss sekundärer/hereditärer DDs: Kupfer/Coeruloplasmin (M. Wilson), TSH, Blutausstrich auf Akanthozyten & CK (Chorea-Akanthozytose), Antiphospholipid-AK, Medikamenten-/Drogenscreening.\n4. Standardisierte neuropsychologische Testung zur Objektivierung der Demenz.",
            profDeepDive:
              "Der alkoholbedingte Kleinhirnschaden erklärt keine choreatischen Hyperkinesien – der Alkoholkonsum ist hier eher Folge als Ursache der Wesensänderung."
          },
          {
            id: "G-34.3",
            questionCode: "34.3",
            bloom: "L4",
            question: "Gibt es die Möglichkeit eines eindeutigen Tests zum Nachweis dieser Erkrankung – und was müssen Sie dabei zwingend beachten?",
            socraticHints: [
              "Sokratische Frage 1: Welches Gen auf welchem Chromosom ist betroffen, und welcher molekulare Mechanismus (Repeat-Zahl!) beweist die Diagnose?",
              "Sokratische Frage 2: Warum betrifft dieses Testergebnis unmittelbar auch den begleitenden jüngeren Bruder?"
            ],
            kuRefs: ["KU-34.3"],
            rubric: [
              "Ja: Molekulargenetischer Nachweis (PCR) einer CAG-Trinukleotid-Repeat-Expansion im Huntingtin-Gen (HTT) auf Chromosom 4p16.3",
              "Cut-off genannt: ≥ 40 CAG-Repeats beweisend (36–39 reduzierte Penetranz)",
              "Humangenetische Aufklärung/Beratung vorab + 50 % Vererbungsrisiko (autosomal-dominant) und Antizipation erwähnt"
            ],
            modelAnswer:
              "Ja. Ein eindeutiger Nachweis gelingt durch eine molekulargenetische Untersuchung (PCR) aus EDTA-Blut mit Bestimmung der CAG-Trinukleotid-Repeats im Huntingtin-Gen (HTT) auf Chromosom 4p16.3. Eine Expansion auf ≥ 40 CAG-Repeats beweist die Erkrankung (36–39 Repeats: reduzierte Penetranz; ≤ 26: Normalbefund).\nZwingend zu beachten: Vorherige umfassende humangenetische Aufklärung und Beratung! Da ein autosomal-dominanter Erbgang (50 % Risiko für Geschwister und Kinder) mit Antizipation vorliegt, berührt der Befund unmittelbar auch das «Recht auf Nichtwissen» des begleitenden Bruders.",
            profDeepDive:
              "Je länger die CAG-Repeat-Kette, desto früher beginnt in der Regel die Erkrankung (inverse Korrelation zwischen Repeat-Länge und Erkrankungsalter)."
          },
          {
            id: "G-34.4",
            questionCode: "34.4",
            bloom: "L5",
            question: "Gibt es eine kausale Therapie – und wie behandeln Sie den Patienten stattdessen konkret?",
            socraticHints: [
              "Sokratische Frage 1: Kannst du die Neurodegeneration im Striatum aktuell aufhalten?",
              "Sokratische Frage 2: Welche Wirkstoffklasse dämpft die Hyperkinesien (und warum ist Tetrabenazin bei diesem Patienten heikel?), und welche begleitenden Massnahmen sind entscheidend?"
            ],
            kuRefs: ["KU-34.4"],
            rubric: [
              "Nein, keine kausale/kurative Therapie verfügbar – rein symptomatische und multidisziplinäre Behandlung",
              "Antihyperkinetische Medikation: Tiaprid (D2-Antagonist, 1. Wahl) oder VMAT2-Hemmer (Tetrabenazin – Cave Depression/Suizidalität!)",
              "Behandlung der psychiatrischen Begleitsymptome (z. B. SSRI) + Logopädie (Dysphagie!), Physiotherapie, Ergotherapie, psychosoziale Betreuung"
            ],
            modelAnswer:
              "Nein, eine kausale oder krankheitsmodifizierende Therapie gibt es derzeit nicht; die Behandlung erfolgt rein symptomatisch und multidisziplinär:\n1. Medikamentös gegen die Chorea: Dopamin-D2-Rezeptorantagonisten wie Tiaprid (Mittel der 1. Wahl, wirkt zusätzlich günstig auf Unruhe/Aggressivität) oder VMAT2-Hemmer (Tetrabenazin/Deutetrabenazin – hier jedoch Vorsicht wegen vorbestehender Depression und Suizidrisiko!).\n2. Medikamentös gegen Depression/Reizbarkeit: SSRI (z. B. Sertralin, Citalopram).\n3. Nicht-medikamentös: Regelmässige Physiotherapie, Ergotherapie, Logopädie (frühzeitiges Dysphagie-Management gegen Aspirationspneumonie!) sowie sozialmedizinische/psychosoziale Unterstützung.",
            profDeepDive:
              "Die häufigste Todesursache bei Chorea Huntington ist die Aspirationspneumonie infolge der choreatischen Schluckstörung, gefolgt von Suizid."
          }
        ]
      },

      // ============================================================
      // FALL 35: SINUS- UND HIRNVENENTHROMBOSE IN DER SCHWANGERSCHAFT
      // ============================================================
      {
        id: "fall-35",
        caseNumber: "Fall 35",
        title: "29-Jährige in der 37. SSW mit Kopfschmerzen, Krampfanfall und Somnolenz",
        diagnosisRevealed: "Sinus- und Hirnvenenthrombose (SVT) mit links-parietaler Stauungsblutung",
        bloomRange: "L2–L6",
        estimatedMin: 25,
        sourceRef: "Fall 35 (Fragen 35.1–35.5) · Abb. 35.1 Nativ-CCT",
        vignette:
          "Eine bislang gesunde 29-jährige Schwangere (37. SSW, Gravida I, Para 0) klagt seit 4 Tagen über zunehmende, drückende Kopfschmerzen. In der gynäkologischen Praxis kommt es zu einem fokalen Krampfanfall mit plötzlichen Zuckungen in der rechten Gesichtshälfte und am rechten Arm über ca. 30 Sekunden. Einweisung in die Notaufnahme mit Verdacht auf Eklampsie. Aufnahmebefund: Somnolenz, übrige körperliche Untersuchung unauffällig, keine Vorerkrankungen, keine familiäre Epilepsie.",
        progressiveFindings: [
          {
            id: "f35-eklampsie",
            title: "Schritt 1: Ergebnisse der Eklampsie-Abklärung einblenden",
            content:
              "Alle Untersuchungen zur Bestätigung einer Eklampsie sind negativ: Blutdruck wiederholt normoton, keine Proteinurie im Urinstatus/24-h-Sammelurin, Transaminasen (GOT/GPT), Thrombozyten, LDH, Haptoglobin und Nierenretentionswerte unauffällig."
          }
        ],
        primingChecklist: [
          "Mit welchen 3 Kernparametern bestätigst oder widerlegst du eine Präeklampsie/Eklampsie innerhalb von 10 Minuten?",
          "Welche gefährliche zerebrale Gefässerkrankung wird durch Schwangerschaft/Wochenbett massiv begünstigt und ahmt eine Eklampsie nach?",
          "Warum darf eine intrazerebrale Stauungsblutung (Abb. 35.1) dich hier NICHT von einer therapeutischen Antikoagulation abhalten?"
        ],
        media: {
          imagePath: "assets/fall35_cct.jpg",
          caption: "Abb. 35.1: Nativ-CCT der Patientin – kortikale/subkortikale Stauungsblutung links hochparietal sowie hyperdenser Sinus sagittalis superior («Cord Sign»).",
          alt: "Nativ-CCT mit links-parietaler Stauungsblutung und hyperdensem Sinus sagittalis superior",
          fallbackSvgType: "cct_svt",
          inspectionPrompts: [
            "Identifiziere die hyperdense Parenchymläsion links hochparietal: Warum liegt sie parasagittal/kortikal-subkortikal (atypisch für hypertensive Massenblutung) und erklärt die fokalen Zuckungen rechts?",
            "Achte ganz dorsal am Ende der Falx cerebri auf die dreieckige Hyperdensität im Sinus sagittalis superior («Dense Triangle / Cord Sign»)."
          ]
        },
        sketchPrompt:
          "Zeichne einen Koronarschnitt durch den Sinus sagittalis superior mit einmündenden Brückenvenen und zeige den Pathomechanismus: Thrombus -> venöser Rückstau -> Blut-Hirn-Schranken-Störung -> vasogenes/zytotoxisches Ödem -> hämorrhagischer Stauungsinfarkt.",
        knowledgeUnits: [
          {
            id: "KU-35.1",
            priority: "P1",
            bloom: "L3",
            title: "Abklärung der Verdachtsdiagnose Eklampsie",
            content:
              "Die Eklampsie ist definiert durch neu aufgetretene tonisch-klonische oder fokale Krampfanfälle im Rahmen einer <strong>Präeklampsie</strong> (ab 20. SSW bis Wochenbett). Bestätigung/Ausschluss durch: <strong>1. Wiederholte Blutdruckmessung</strong> (Hypertonie ≥ 140/90 mmHg), <strong>2. Urindiagnostik</strong> (Proteinurie ≥ 300 mg/24 h bzw. Protein/Kreatinin-Ratio), <strong>3. Präeklampsie-/HELLP-Labor</strong> (Thrombozyten, GOT/GPT, LDH, Haptoglobin, Kreatinin, Harnsäure, sFlt-1/PlGF-Quotient) sowie fetales Monitoring (CTG/Sonografie).",
            redFlag: "Bis zum Beweis des Gegenteils gilt jeder neu aufgetretene Krampfanfall in der Spätschwangerschaft als Eklampsie -> parallel Magnesiumsulfat i.v. bereithalten!"
          },
          {
            id: "KU-35.2",
            priority: "P1",
            bloom: "L4",
            title: "Sinus- und Hirnvenenthrombose (SVT) als Eklampsie-Mimic",
            content:
              "Bei negativer Eklampsie-Diagnostik ist die <strong>Sinus- und Hirnvenenthrombose (SVT)</strong> die wichtigste Differenzialdiagnose! Schwangerschaft und Wochenbett sind wegen physiologischer Hyperkoagulabilität klassische Risikofaktoren. Leitsymptome: <strong>subakut zunehmende Kopfschmerzen</strong> (oft über Tage), <strong>fokale oder generalisierte Krampfanfälle</strong> (ca. 40 %!), <strong>fokale neurologische Defizite</strong> und <strong>Bewusstseinsstörung / Stauungspapille</strong>.",
            redFlag: "D-Dimere schliessen bei isolierten Kopfschmerzen oder in der Schwangerschaft (physiologisch erhöht!) eine SVT NICHT sicher aus!"
          },
          {
            id: "KU-35.3",
            priority: "P1",
            bloom: "L3",
            title: "Nativ-CCT & venöse Gefässbildgebung bei SVT (Abb. 35.1)",
            content:
              "Abb. 35.1 (Nativ-CCT): <strong>hyperdense intraparenchymatöse Stauungsblutung links hochparietal</strong> (erklärt die fokalen Krampfanfälle der rechten Körperhälfte!) sowie hyperdenser Thrombus im dorsalen <strong>Sinus sagittalis superior («Dense Triangle» / «Cord Sign»)</strong>. Bestätigung durch <strong>venöse CT-Angiografie (CTV)</strong> («Empty Triangle Sign» / Füllungsdefekt) oder <strong>cMRT mit venöser MR-Angiografie (MRV) + T2*/SWI</strong>.",
            redFlag: "Eine atypisch gelegene kortikal-subkortikale Blutung bei jungen Patienten oder Schwangeren ist bis zum Beweis des Gegenteils eine venöse Stauungsblutung bei SVT!"
          },
          {
            id: "KU-35.4",
            priority: "P1",
            bloom: "L6",
            title: "Akuttherapie der SVT trotz Stauungsblutung",
            content:
              "Therapie der Wahl ist die <strong>sofortige therapeutische Antikoagulation</strong> – in der Schwangerschaft bevorzugt mit <strong>niedermolekularem Heparin (NMH, z. B. Enoxaparin)</strong> oder unfraktioniertem Heparin (UFH, besonders bei unmittelbar bevorstehender Sectio wegen kurzer HWZ und Antagonisierbarkeit mit Protamin). <strong>Eine venöse Stauungsblutung (Abb. 35.1) ist KEINE Kontraindikation</strong>, sondern wird durch den Abfluss des venösen Rückstaus erst gestoppt! Dazu <strong>antikonvulsive Therapie</strong> (z. B. Levetiracetam – sicher in Schwangerschaft/Stillzeit) und interdisziplinäre Entbindungsplanung.",
            redFlag: "Paradoxon für das Staatsexamen: Bei SVT MIT Stauungsblutung NICHT auf Antikoagulation verzichten – ohne Rekanalisation droht ein fataler hämorrhagischer Infarkt!"
          },
          {
            id: "KU-35.5",
            priority: "P2",
            bloom: "L5",
            title: "Postpartale Weiterbehandlung & Stillzeit",
            content:
              "Nach Entbindung Fortführung der therapeutischen Antikoagulation für <strong>mindestens 3–6 Monate</strong> (bei schwerer Thrombophilie länger). In der <strong>Stillzeit erlaubt:</strong> <strong>NMH (niedermolekulares Heparin)</strong> oder <strong>Warfarin / Phenprocoumon</strong> (VKA gehen kaum in die Muttermilch über; Vitamin-K-Prophylaxe beim Säugling sicherstellen). <strong>DOAKs (Rivaroxaban, Apixaban, Edoxaban, Dabigatran) sind in Schwangerschaft und Stillzeit KONTRAINDIZIERT!</strong>",
            redFlag: "Nach Abschluss der Antikoagulation Thrombophilie-Screening (Faktor-V-Leiden, Prothrombin-Mutation, Antiphospholipid-Syndrom) erwägen und östrogenhaltige Kontrazeptiva lebenslang meiden!"
          }
        ],
        gates: [
          {
            id: "G-35.1",
            questionCode: "35.1",
            bloom: "L3",
            question: "Wie gehen Sie weiter vor, um die Verdachtsdiagnose Eklampsie zu bestätigen oder auszuschliessen?",
            socraticHints: [
              "Sokratische Frage 1: Welche zwei klinischen Kriterien definieren die zugrundeliegende Präeklampsie am Krankenbett?",
              "Sokratische Frage 2: Welche Laborwerte brauchst du sofort, um ein HELLP-Syndrom bzw. eine Organbeteiligung zu erfassen?"
            ],
            kuRefs: ["KU-35.1"],
            rubric: [
              "Wiederholte Blutdruckmessung (Nachweis einer arteriellen Hypertonie ≥ 140/90 mmHg)",
              "Urindiagnostik auf Proteinurie (Urinstix / Protein-Kreatinin-Ratio / Sammelurin)",
              "Präeklampsie-/HELLP-Labor: Thrombozyten, Transaminasen (GOT/GPT), LDH, Haptoglobin, Kreatinin, Harnsäure (ggf. sFlt-1/PlGF) + fetales Monitoring (CTG)"
            ],
            modelAnswer:
              "Zur Bestätigung einer Eklampsie müssen die Kriterien einer Präeklampsie geprüft werden:\n1. Wiederholte Blutdruckmessung (Hypertonie ≥ 140/90 mmHg).\n2. Urinuntersuchung auf relevante Proteinurie (Urinstatus, Protein-Kreatinin-Quotient oder 24-h-Sammelurin).\n3. Notfalllabor inkl. HELLP-Konstellation: Blutbild (Thrombozyten!), Transaminasen (GOT, GPT), Hämolyseparameter (LDH, Haptoglobin, Bilirubin), Kreatinin, Harnsäure und Gerinnung (sowie ggf. sFlt-1/PlGF-Quotient).\n4. Gynäkologisches Konsil mit CTG/Ultraschall zur Beurteilung des Feten.",
            profDeepDive:
              "Eine Eklampsie kann in bis zu 15–20 % der Fälle auch bei zunächst nur grenzwertigem Blutdruck auftreten – trotzdem sind unauffällige Präeklampsie-Parameter ein klares Signal, sofort nach Alternativen zu suchen."
          },
          {
            id: "G-35.2",
            questionCode: "35.2",
            bloom: "L4",
            question: "Alle Untersuchungen zur Eklampsie sind negativ. An welche wichtige Differenzialdiagnose müssen Sie jetzt unbedingt denken?",
            socraticHints: [
              "Sokratische Frage 1: Warum ist eine 29-Jährige in der 37. SSW besonders gefährdet für Thrombosen – auch im Gehirn?",
              "Sokratische Frage 2: Wie passen die 4-tägigen drückenden Kopfschmerzen vor dem fokalen Krampfanfall in dieses Bild?"
            ],
            kuRefs: ["KU-35.2"],
            rubric: [
              "Sinus- und Hirnvenenthrombose (SVT) benannt",
              "Begründung: Schwangerschaft als prothrombotischer Risikofaktor + subakuter Kopfschmerz + fokaler Krampfanfall/Somnolenz"
            ],
            modelAnswer:
              "Man muss unbedingt an eine Sinus- und Hirnvenenthrombose (SVT) denken! Die Spätschwangerschaft (und das Wochenbett) stellt aufgrund der physiologischen Hyperkoagulabilität einen ausgeprägten Risikofaktor dar. Die Trias aus subakut über Tage zunehmenden Kopfschmerzen, fokalem Krampfanfall und Somnolenz bei unauffälligem Blutdruck ist hochtypisch.",
            profDeepDive:
              "Weitere wichtige DDs in der Spätschwangerschaft/Wochenbett: PRES (Posteriores reversibles Enzephalopathiesyndrom, meist aber hypertensiv), RCVS (reversibles zerebrales Vasokonstriktionssyndrom) und Hypophysenapoplex."
          },
          {
            id: "G-35.3",
            questionCode: "35.3",
            bloom: "L3",
            question: "Beschreiben Sie den Befund in Abb. 35.1, stellen Sie Ihre Verdachtsdiagnose und nennen Sie die Zusatzuntersuchung zur Sicherung!",
            socraticHints: [
              "Sokratische Frage 1: Was siehst du links hochparietal im Hirnparenchym (Dichte und Lokalisation) und was ganz hinten im Sinus sagittalis superior?",
              "Sokratische Frage 2: Mit welcher Gefässdarstellung (CT oder MRT) beweist du den Füllungsdefekt im Sinus?"
            ],
            kuRefs: ["KU-35.3"],
            rubric: [
              "Nativ-CCT-Befund: hyperdense intraparenchymatöse Stauungsblutung links hochparietal (korreliert mit fokalen Zuckungen rechts) + hyperdenser Sinus sagittalis superior («Cord Sign» / «Dense Triangle Sign»)",
              "Verdachtsdiagnose: Sinus- und Hirnvenenthrombose (SVT) mit hämorrhagischer Stauungsblutung",
              "Bestätigung: CT-Angiografie mit venöser Phase (CTV, «Empty Triangle Sign») oder cMRT mit venöser MR-Angiografie (MRV)"
            ],
            modelAnswer:
              "Befund Abb. 35.1 (Nativ-CCT): Man erkennt eine umschriebene, hyperdense intraparenchymatöse Blutung (hämorrhagische Stauungsblutung) links hochparietal (erklärt die kontralateralen fokalen Krampfanfälle der rechten Gesichtshälfte und des rechten Arms) sowie eine streifig-dreieckige Hyperdensität dorsal im Sinus sagittalis superior («Cord Sign» bzw. «Dense Triangle Sign» als direktes Thrombuszeichen).\nVerdachtsdiagnose: Sinus- und Hirnvenenthrombose (SVT) des Sinus sagittalis superior mit links-parietaler Stauungsblutung.\nBestätigung: Venöse CT-Angiografie (CTV – Nachweis des «Empty Triangle Sign») oder kraniales MRT mit venöser MR-Angiografie (MRV) und blutungssensitiven Sequenzen (T2*/SWI).",
            profDeepDive:
              "Strahlenbelastung eines Kopf-CTs für den Feten: Bei abgedecktem Abdomen extrem gering (< 0,01 mGy) und im vitalen Notfall absolut vertretbar."
          },
          {
            id: "G-35.4",
            questionCode: "35.4",
            bloom: "L6",
            question: "Die Zusatzuntersuchung bestätigt die SVT mit Stauungsblutung. Wie gehen Sie therapeutisch vor?",
            socraticHints: [
              "Sokratische Frage 1: Darfst du trotz der sichtbaren Blutung im CCT antikoagulieren – und warum?",
              "Sokratische Frage 2: Welches Antikoagulans wählst du in der 37. SSW kurz vor der Geburt, und wie schützt du die Patientin vor weiteren Anfällen?"
            ],
            kuRefs: ["KU-35.4"],
            rubric: [
              "Sofortige therapeutische Antikoagulation trotz intraparenchymatöser Stauungsblutung!",
              "Wahl in der Schwangerschaft / präpartal: niedermolekulares Heparin (NMH) oder unfraktioniertes Heparin (UFH i.v., gut steuerbar/antagonisierbar vor Sectio)",
              "Antikonvulsive Therapie (z. B. Levetiracetam) wegen symptomatischem Krampfanfall + interdisziplinäre Geburtsplanung (Sectio)"
            ],
            modelAnswer:
              "1. Sofortige therapeutische Antikoagulation! Entscheidend: Die intraparenchymatöse Stauungsblutung ist KEINE Kontraindikation, da sie durch den venösen Abflussstau entsteht und nur durch Rekanalisation gestoppt wird. In der Schwangerschaft erfolgt die Gabe mit niedermolekularem Heparin (NMH) oder – bei unmittelbar geplanter Sectio caesarea – mit unfraktioniertem Heparin (UFH i.v., kurze Halbwertszeit, mit Protamin antagonisierbar).\n2. Antikonvulsive Therapie bei symptomatischem Krampfanfall (z. B. Levetiracetam i.v./p.o., gute Verträglichkeit in Schwangerschaft und Stillzeit).\n3. Engmaschige neurologisch-intensivmedizinische Überwachung und interdisziplinäre Entbindung (Sectio caesarea).",
            profDeepDive:
              "Plazentagängigkeit: Weder UFH noch NMH passieren die Plazenta – für das ungeborene Kind besteht daher kein direktes Blutungsrisiko durch das Heparin."
          },
          {
            id: "G-35.5",
            questionCode: "35.5",
            bloom: "L5",
            question: "Nach Sectio caesarea möchte die Patientin gern stillen. Was empfehlen Sie zur Weiterbehandlung?",
            socraticHints: [
              "Sokratische Frage 1: Wie lange muss die Antikoagulation nach einer schwangerschaftsassoziierten SVT fortgeführt werden?",
              "Sokratische Frage 2: Welche Antikoagulanzien sind in der Stillzeit sicher erlaubt – und welche moderne Substanzklasse ist streng kontraindiziert?"
            ],
            kuRefs: ["KU-35.5"],
            rubric: [
              "Fortführung der therapeutischen Antikoagulation für mindestens 3–6 Monate postpartal",
              "Stillkompatible Optionen benannt: niedermolekulares Heparin (NMH) oder Vitamin-K-Antagonisten (Warfarin/Phenprocoumon)",
              "DOAKs (Rivaroxaban, Apixaban, Edoxaban, Dabigatran) als streng kontraindiziert in der Stillzeit benannt",
              "Antikonvulsivum (z. B. Levetiracetam) stillkompatibel fortführen + später Thrombophilie-Abklärung & Verzicht auf Östrogene"
            ],
            modelAnswer:
              "1. Stillen ist ausdrücklich möglich und empfehlenswert!\n2. Antikoagulation für mindestens 3–6 Monate fortführen: In der Stillzeit sind niedermolekulare Heparine (NMH, z. B. Enoxaparin) oder alternativ Vitamin-K-Antagonisten (Warfarin/Phenprocoumon, gehen kaum in die Muttermilch über; Vitamin-K-Prophylaxe des Neugeborenen beachten) sicher zugelassen. DOAKs sind in der Stillzeit kontraindiziert!\n3. Antikonvulsive Therapie (z. B. Levetiracetam) bei symptomatischem Anfall zunächst fortführen (stillverträglich; Kind auf Müdigkeit beobachten).\n4. Im Verlauf (nach Absetzen der Antikoagulation) Thrombophilie-Screening erwägen und dauerhaft auf östrogenhaltige Kontrazeptiva verzichten.",
            profDeepDive:
              "Bei einer künftigen weiteren Schwangerschaft besteht ein erhöhtes Rezidivrisiko -> hier ist eine prophylaktische NMH-Gabe während Schwangerschaft und Wochenbett indiziert."
          }
        ]
      }
];
