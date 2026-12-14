/* =====================================================================
   Lernumgebung Elektrochemie · Chemie GK Q1 · Claßen
   UV II „Mobile Energieträger im Vergleich“

   So änderst du Texte: nur den Text zwischen den Anführungszeichen
   ändern. Kommas und Klammern stehen lassen.
   Formatierung im Text:  **fett**   Zn^{2+} (hoch)   H_{2}O (tief)
   ===================================================================== */

window.KURS = {
  titel: "Elektrochemie",
  untertitel: "UV II · Mobile Energieträger im Vergleich",
  kurs: "Chemie GK Q1",
  lehrkraft: "Herr Claßen",
  kurscode: "ELCH-Q1",          // Zugangscode für den Kurs
  leitfrage: "Woher kommt der Strom aus der Batterie – und wie speichert man ihn wieder?"
};

window.STATIONEN = [

/* ---------------------------------------------------------------- 1 */
{
  id: "redox", nr: 1, pflicht: true,
  titel: "Redox als Elektronenübertragung",
  kurz: "Was passiert, wenn Zink in Kupfersulfatlösung taucht?",
  ziele: [
    "Oxidation und Reduktion als Abgabe und Aufnahme von Elektronen beschreiben.",
    "Teilgleichungen und Gesamtgleichung einer Redoxreaktion aufstellen.",
    "Redoxreaktionen mit dem Donator-Akzeptor-Prinzip erklären."
  ],
  einstieg: "In jeder Batterie und jedem Akku läuft eine chemische Reaktion ab, bei der Elektronen von einem Stoff auf einen anderen übergehen. Wenn man diese Elektronen über einen Draht leitet, fließt Strom. Um Batterien zu verstehen, schauen wir uns deshalb zuerst die Elektronenübertragung selbst an.",
  versuch: {
    titel: "V1: Zink in Kupfersulfatlösung",
    material: "Reagenzglas, Zinkblech, Kupfersulfatlösung (c = 0,1 mol/L)",
    schritte: [
      "Fülle das Reagenzglas etwa 3 cm hoch mit Kupfersulfatlösung.",
      "Stelle das Zinkblech hinein und beobachte 5 Minuten lang Blech und Lösung."
    ],
    sicherheit: "Schutzbrille! Kupfersulfat ist gesundheitsschädlich und umweltgefährlich: Reste in den Schwermetallabfall."
  },
  info: [
    "## Oxidation und Reduktion",
    "Das Zinkblech überzieht sich mit einem rotbraunen Belag aus Kupfer, die blaue Farbe der Lösung wird schwächer. Zinkatome geben Elektronen ab, Kupfer-Ionen nehmen sie auf:",
    "Formel: Oxidation: Zn → Zn^{2+} + 2 e^{−}",
    "Formel: Reduktion: Cu^{2+} + 2 e^{−} → Cu",
    "Formel: Redoxreaktion: Zn + Cu^{2+} → Zn^{2+} + Cu",
    "- **Oxidation** = Elektronenabgabe, **Reduktion** = Elektronenaufnahme.",
    "- Der Stoff, der Elektronen abgibt, ist das **Reduktionsmittel** (Elektronendonator), hier Zink.",
    "- Der Stoff, der Elektronen aufnimmt, ist das **Oxidationsmittel** (Elektronenakzeptor), hier Cu^{2+}.",
    "- Zn/Zn^{2+} und Cu/Cu^{2+} sind **korrespondierende Redoxpaare**.",
    "Merke: Redoxreaktionen folgen dem gleichen **Donator-Akzeptor-Prinzip** wie Säure-Base-Reaktionen nach Brønsted. Dort werden Protonen übertragen, hier Elektronen."
  ],
  aufgaben: [
    { typ: "mc", afb: "I",
      frage: "Welcher Teilchenart ist im Versuch V1 das Reduktionsmittel?",
      opts: ["Zinkatome", "Kupfer-Ionen", "Sulfat-Ionen", "Kupferatome"], ok: [0],
      erkl: "Zinkatome geben Elektronen ab (Elektronendonator) und reduzieren dadurch die Kupfer-Ionen." },
    { typ: "zuordnen", afb: "I",
      frage: "Ordne jedem Begriff die passende Beschreibung zu.",
      paare: [
        ["Oxidation", "Abgabe von Elektronen"],
        ["Reduktion", "Aufnahme von Elektronen"],
        ["Reduktionsmittel", "Elektronendonator"],
        ["Oxidationsmittel", "Elektronenakzeptor"]
      ] },
    { typ: "luecke", afb: "II",
      frage: "Ein Eisennagel wird in Kupfersulfatlösung gestellt. Ergänze die Gleichungen (Eisen bildet Fe^{2+}-Ionen).",
      text: "Oxidation: Fe → Fe^{2+} + [[2]] e^{−}\nReduktion: [[Cu2+|Cu^2+|Cu²⁺]] + 2 e^{−} → Cu\nGesamt: Fe + Cu^{2+} → [[Fe2+|Fe^2+|Fe²⁺]] + Cu",
      hinweis: "Ionen schreibst du so: Cu2+ (die Seite erkennt auch Cu^2+)." },
    { typ: "offen", afb: "II",
      frage: "Erkläre am Beispiel von Zink und Kupfer-Ionen, warum man bei Redoxreaktionen von einem Donator-Akzeptor-Prinzip spricht. Vergleiche mit Säure-Base-Reaktionen nach Brønsted.",
      muster: "Zinkatome geben Elektronen ab, sie sind Elektronendonatoren. Kupfer-Ionen nehmen diese Elektronen auf, sie sind Elektronenakzeptoren. Oxidation und Reduktion laufen immer gekoppelt ab, weil ein Teilchen nur Elektronen abgeben kann, wenn ein anderes sie aufnimmt. Bei Säure-Base-Reaktionen nach Brønsted gilt dasselbe Prinzip für Protonen: Die Säure ist Protonendonator, die Base Protonenakzeptor. In beiden Fällen entstehen korrespondierende Paare (Zn/Zn^{2+} bzw. HA/A^{−})." }
  ],
  merke: "Bei einer Redoxreaktion gibt das Reduktionsmittel Elektronen ab (Oxidation) und das Oxidationsmittel nimmt sie auf (Reduktion)."
},

/* ---------------------------------------------------------------- 2 */
{
  id: "redoxreihe", nr: 2, pflicht: true,
  titel: "Die Redoxreihe der Metalle",
  kurz: "Welches Metall gibt seine Elektronen am leichtesten ab?",
  ziele: [
    "Hypothesen zu Redoxreaktionen zwischen Metallatomen und Metall-Ionen aufstellen und experimentell prüfen.",
    "Aus Versuchsergebnissen eine Redoxreihe der Metalle ableiten."
  ],
  einstieg: "Zink reagiert mit Kupfer-Ionen. Reagiert aber auch Kupfer mit Zink-Ionen? Und wie sieht es mit Magnesium und Eisen aus? Stelle zuerst eine Hypothese auf und prüfe sie dann im Versuch.",
  vorher: {
    frage: "Hypothese: Welche Metalle reagieren deiner Meinung nach mit welchen Salzlösungen? Begründe kurz.",
  },
  versuch: {
    titel: "V2: Metalle in Salzlösungen (Tüpfelplatte)",
    material: "Tüpfelplatte, Pinzette, Metallstücke (Magnesium, Zink, Eisen, Kupfer), Salzlösungen je c = 0,1 mol/L (Magnesiumsulfat, Zinksulfat, Eisen(II)-sulfat, Kupfersulfat)",
    schritte: [
      "Gib in jede Vertiefung einer Zeile einige Tropfen derselben Salzlösung.",
      "Lege in jede Spalte ein anderes Metallstück.",
      "Beobachte nach 5 Minuten, wo sich ein Belag bildet oder das Metall sich verändert. Trage + (Reaktion) oder − (keine Reaktion) in das Raster ein."
    ],
    sicherheit: "Schutzbrille! Kupfer- und Zinksulfat sind gesundheitsschädlich und umweltgefährlich: Reste in den Schwermetallabfall."
  },
  info: [
    "## Edle und unedle Metalle",
    "Ein Metall reagiert nur dann mit den Ionen eines anderen Metalls, wenn es seine Elektronen leichter abgibt als dieses. Es ist das **stärkere Reduktionsmittel**, also das **unedlere** Metall.",
    "Formel: Mg > Zn > Fe > Cu > Ag",
    "- links: unedel, starkes Reduktionsmittel, gibt leicht Elektronen ab",
    "- rechts: edel, die Ionen sind starke Oxidationsmittel",
    "Merke: Das unedlere Metall gibt Elektronen an die Ionen des edleren Metalls ab, nie umgekehrt."
  ],
  aufgaben: [
    { typ: "raster", afb: "II",
      frage: "Trage deine Beobachtungen aus V2 ein: + = Reaktion, − = keine Reaktion, / = gleiches Metall.",
      zeilen: ["MgSO_{4}", "ZnSO_{4}", "FeSO_{4}", "CuSO_{4}"],
      spalten: ["Mg", "Zn", "Fe", "Cu"],
      loesung: [["/", "−", "−", "−"], ["+", "/", "−", "−"], ["+", "+", "/", "−"], ["+", "+", "+", "/"]],
      erkl: "Jedes Metall reagiert mit den Ionen aller edleren Metalle, also mit den Lösungen weiter unten in der Tabelle." },
    { typ: "reihenfolge", afb: "II",
      frage: "Ordne die Metalle vom unedelsten (stärkstes Reduktionsmittel) zum edelsten.",
      items: ["Magnesium", "Zink", "Eisen", "Kupfer", "Silber"] },
    { typ: "mc", afb: "II",
      frage: "Ein Kupferblech wird in Zinksulfatlösung gestellt. Was beobachtest du?",
      opts: ["Keine Reaktion, weil Kupfer edler ist als Zink.", "Zink scheidet sich auf dem Kupfer ab.", "Kupfer löst sich langsam auf.", "Es entsteht Wasserstoff."], ok: [0],
      erkl: "Kupfer kann Zink-Ionen keine Elektronen abgeben, weil Zink das stärkere Reduktionsmittel ist." },
    { typ: "offen", afb: "III",
      frage: "Beurteile deine Hypothese aus dem Einstieg mithilfe der Versuchsergebnisse.",
      muster: "Kriterien: Die Hypothese wird mit den Beobachtungen im Raster verglichen. Bestätigt sind alle Vorhersagen, bei denen ein unedleres Metall mit den Ionen eines edleren reagiert. Widerlegte Vorhersagen werden benannt und mit der Redoxreihe Mg > Zn > Fe > Cu erklärt." }
  ],
  merke: "Je unedler ein Metall, desto leichter gibt es Elektronen ab. Die Redoxreihe ordnet Metalle nach ihrer Fähigkeit, Elektronen abzugeben."
},

/* ---------------------------------------------------------------- 3 */
{
  id: "bindung", nr: 3, pflicht: true,
  titel: "Metallbindung und Ionenbindung",
  kurz: "Warum leitet ein Draht – und warum braucht eine Batterie trotzdem eine Lösung?",
  ziele: [
    "Die Metallbindung und die Ionenbindung im Teilchenmodell beschreiben.",
    "Bewegliche Elektronen und bewegliche hydratisierte Ionen als Voraussetzung für einen geschlossenen Stromkreis nennen."
  ],
  einstieg: "Eine Batterie liefert nur Strom, wenn der Stromkreis geschlossen ist. Außen fließt der Strom durch Metalldrähte, innen durch eine Lösung oder Paste. Worin unterscheiden sich diese beiden Leiter?",
  versuch: {
    titel: "V3: Was leitet den Strom? (Demo oder Schülerversuch)",
    material: "Leitfähigkeitsprüfer, Kupferdraht, festes Natriumchlorid, Natriumchloridlösung, destilliertes Wasser, Zuckerlösung",
    schritte: [
      "Prüfe nacheinander die Leitfähigkeit der Proben.",
      "Spüle die Elektroden zwischen den Messungen mit destilliertem Wasser ab."
    ],
    sicherheit: "Schutzbrille! Nur mit Kleinspannung (max. 12 V) arbeiten."
  },
  info: [
    "## Zwei Arten von Leitern",
    "Bild: bindung",
    "- **Metallbindung:** Positiv geladene Atomrümpfe bilden ein Gitter, die Valenzelektronen sind frei beweglich (**Elektronengas**). Deshalb leiten Metalle schon als Feststoff.",
    "- **Ionenbindung:** Positive und negative Ionen werden im **Ionengitter** durch elektrostatische Anziehung zusammengehalten. Im Feststoff sind die Ionen nicht beweglich, festes Salz leitet nicht.",
    "- In **Salzlösungen** sind die Ionen von Wassermolekülen umhüllt (**hydratisiert**) und frei beweglich. Die Lösung leitet.",
    "Merke: In einer Batterie fließen außen Elektronen durch den Draht und innen Ionen durch den Elektrolyten. Nur beides zusammen ergibt einen geschlossenen Stromkreis."
  ],
  aufgaben: [
    { typ: "zuordnen", afb: "I",
      frage: "Ordne jeder Probe aus V3 die passende Erklärung zu.",
      paare: [
        ["Kupferdraht", "leitet: frei bewegliche Elektronen"],
        ["festes Natriumchlorid", "leitet nicht: Ionen fest im Gitter"],
        ["Natriumchloridlösung", "leitet: bewegliche hydratisierte Ionen"],
        ["Zuckerlösung", "leitet nicht: keine geladenen Teilchen"]
      ] },
    { typ: "mc", afb: "II", multi: true,
      frage: "Welche Aussagen zur Metallbindung sind richtig? (Mehrere richtig.)",
      opts: ["Die Valenzelektronen sind über das ganze Gitter beweglich.", "Im Gitter liegen positiv geladene Atomrümpfe vor.", "Metallatome geben Elektronen an Nichtmetallatome ab.", "Metalle leiten im festen Zustand."], ok: [0, 1, 3],
      erkl: "Die Elektronenabgabe an Nichtmetallatome beschreibt die Ionenbindung, nicht die Metallbindung." },
    { typ: "offen", afb: "II",
      frage: "Begründe, warum eine Batterie keinen Strom liefert, wenn ihr Elektrolyt völlig ausgetrocknet ist.",
      muster: "Im Inneren der Batterie wird der Stromkreis durch wandernde Ionen geschlossen. Ist der Elektrolyt ausgetrocknet, sind die Ionen nicht mehr beweglich, ähnlich wie im festen Salz. Dann können keine Ladungen zwischen den Elektroden ausgeglichen werden, der Stromkreis ist unterbrochen und es fließen auch keine Elektronen durch den äußeren Draht." }
  ],
  merke: "Metalle leiten durch frei bewegliche Elektronen, Elektrolyte durch bewegliche hydratisierte Ionen."
},

/* ---------------------------------------------------------------- 4 */
{
  id: "daniell", nr: 4, pflicht: true,
  titel: "Das Daniell-Element",
  kurz: "Wie trennt man Oxidation und Reduktion, damit Strom fließt?",
  ziele: [
    "Aufbau und Funktion einer galvanischen Zelle am Daniell-Element erläutern.",
    "Anode, Kathode, Plus- und Minuspol zuordnen.",
    "Die Entstehung der Spannung mit der elektrochemischen Doppelschicht erklären."
  ],
  einstieg: "In V1 gingen die Elektronen direkt vom Zink auf die Kupfer-Ionen über, es wurde nur warm. Trennt man Oxidation und Reduktion räumlich, müssen die Elektronen durch einen Draht fließen. So entsteht eine Batterie.",
  versuch: {
    titel: "V4: Bau eines Daniell-Elements",
    material: "2 Bechergläser, Zinkblech, Kupferblech, Zinksulfatlösung und Kupfersulfatlösung (je c = 0,1 mol/L), Salzbrücke (Filterpapier mit Kaliumnitratlösung), Kabel, Voltmeter",
    schritte: [
      "Stelle das Zinkblech in die Zinksulfatlösung und das Kupferblech in die Kupfersulfatlösung.",
      "Verbinde die beiden Lösungen mit der Salzbrücke.",
      "Verbinde die Bleche über das Voltmeter und miss die Spannung. Notiere auch, welcher Pol Plus und welcher Minus ist."
    ],
    sicherheit: "Schutzbrille! Schwermetallsalze in den Schwermetallabfall."
  },
  info: [
    "## Aufbau einer galvanischen Zelle",
    "Bild: daniell",
    "- **Anode** = Elektrode, an der die **Oxidation** abläuft: Zn → Zn^{2+} + 2 e^{−}. Beim galvanischen Element ist sie der **Minuspol**.",
    "- **Kathode** = Elektrode, an der die **Reduktion** abläuft: Cu^{2+} + 2 e^{−} → Cu. Beim galvanischen Element ist sie der **Pluspol**.",
    "- Die Elektronen fließen im Draht von der Zink- zur Kupferelektrode.",
    "- Die **Salzbrücke** schließt den Stromkreis: Ionen wandern und gleichen die Ladungen in den Halbzellen aus.",
    "Formel: Zellschreibweise: Zn | Zn^{2+} || Cu^{2+} | Cu   (U ≈ 1,1 V)",
    "## Die elektrochemische Doppelschicht",
    "Bild: doppelschicht",
    "An jeder Metalloberfläche stellt sich ein **Gleichgewicht** ein: Zn ⇌ Zn^{2+} + 2 e^{−}. Einige Metallatome gehen als Ionen in Lösung, die Elektronen bleiben im Metall zurück. Es entsteht eine Doppelschicht aus negativ geladenem Metall und positiv geladenen Ionen davor.",
    "Zink gibt leichter Elektronen ab als Kupfer, deshalb ist das Zinkblech stärker negativ geladen. Diesen Unterschied misst das Voltmeter als **Spannung**.",
    "Merke: Anode = Oxidation, Kathode = Reduktion. Beim galvanischen Element ist die Anode der Minuspol."
  ],
  aufgaben: [
    { typ: "zuordnen", afb: "I",
      frage: "Ordne beim Daniell-Element richtig zu.",
      paare: [
        ["Zinkelektrode", "Anode, Minuspol"],
        ["Kupferelektrode", "Kathode, Pluspol"],
        ["Salzbrücke", "Ionenwanderung, Ladungsausgleich"],
        ["Draht", "Elektronenfluss von Zn zu Cu"]
      ] },
    { typ: "luecke", afb: "I",
      frage: "Ergänze die Zellschreibweise des Daniell-Elements.",
      text: "[[Zn]] | Zn^{2+} || [[Cu2+|Cu^2+|Cu²⁺]] | Cu" },
    { typ: "mc", afb: "II",
      frage: "Was passiert, wenn man die Salzbrücke herausnimmt?",
      opts: ["Die Spannung bricht zusammen, weil der Stromkreis unterbrochen ist.", "Die Spannung verdoppelt sich.", "Die Elektronen fließen nun durch die Lösung.", "Nichts, die Salzbrücke dient nur der Stabilität."], ok: [0],
      erkl: "Ohne Ionenwanderung laden sich die Halbzellen sofort auf, der Stromfluss kommt zum Erliegen." },
    { typ: "offen", afb: "II",
      frage: "Erkläre mithilfe der elektrochemischen Doppelschicht, warum zwischen Zink- und Kupferelektrode eine Spannung entsteht.",
      muster: "An beiden Metalloberflächen stellt sich ein Gleichgewicht zwischen Metallatomen und Metall-Ionen ein (z. B. Zn ⇌ Zn^{2+} + 2 e^{−}). Dabei bleiben Elektronen im Metall zurück, und vor der Oberfläche sammeln sich positive Ionen: eine Doppelschicht entsteht. Zink ist unedler und gibt leichter Elektronen ab, deshalb liegt das Gleichgewicht beim Zink stärker rechts und das Zinkblech ist stärker negativ geladen als das Kupferblech. Diese unterschiedliche Aufladung ist eine Potentialdifferenz, die als Spannung gemessen wird." }
  ],
  merke: "Eine galvanische Zelle trennt Oxidation und Reduktion räumlich. Die Elektronen fließen durch den äußeren Draht, die Ionen durch die Salzbrücke."
},

/* ---------------------------------------------------------------- 5 */
{
  id: "spannungsreihe", nr: 5, pflicht: true,
  titel: "Spannungsreihe und Wasserstoffelektrode",
  kurz: "Wie vergleicht man Halbzellen miteinander?",
  ziele: [
    "Messdaten galvanischer Zellen auswerten und Halbzellen in die Spannungsreihe einordnen.",
    "Den Aufbau der Standard-Wasserstoffelektrode beschreiben."
  ],
  einstieg: "Das Potential einer einzelnen Halbzelle kann man nicht messen, nur die Spannung zwischen zwei Halbzellen. Man braucht also eine gemeinsame Bezugs-Halbzelle.",
  info: [
    "## Die Standard-Wasserstoffelektrode",
    "Bild: she",
    "Als Bezug dient die **Standard-Wasserstoffelektrode**: Ein platiniertes Platinblech wird von Wasserstoff (p = 1013 hPa) umspült und taucht in eine saure Lösung mit c(H_{3}O^{+}) = 1 mol/L bei 25 °C. Ihr Potential ist per Definition **E° = 0 V**.",
    "Die Spannung einer Halbzelle gegen die Wasserstoffelektrode unter Standardbedingungen ist ihr **Standardpotential E°**.",
    "Tabelle: spannungsreihe",
    "Merke: Je negativer E°, desto stärker ist das Metall als Reduktionsmittel. Je positiver E°, desto stärker sind die Ionen als Oxidationsmittel."
  ],
  aufgaben: [
    { typ: "rechnen", afb: "II",
      frage: "Eine Eisen-Halbzelle wird gegen eine Kupfer-Halbzelle (E° = +0,34 V) geschaltet. Gemessen werden 0,78 V, Eisen ist der Minuspol. Berechne das Standardpotential der Eisen-Halbzelle.",
      loesung: -0.44, einheit: "V", tol: 2,
      hinweis: "Eisen liegt 0,78 V unter Kupfer: E°(Fe) = 0,34 V − 0,78 V.",
      erkl: "E°(Fe/Fe^{2+}) = 0,34 V − 0,78 V = −0,44 V." },
    { typ: "rechnen", afb: "II",
      frage: "Eine Silber-Halbzelle gegen die Kupfer-Halbzelle ergibt 0,46 V, Silber ist der Pluspol. Berechne E°(Ag/Ag^{+}).",
      loesung: 0.80, einheit: "V", tol: 2,
      erkl: "Silber liegt 0,46 V über Kupfer: E° = 0,34 V + 0,46 V = +0,80 V." },
    { typ: "mc", afb: "I",
      frage: "Welches Metall aus der Tabelle ist das stärkste Reduktionsmittel?",
      opts: ["Lithium", "Gold", "Kupfer", "Zink"], ok: [0],
      erkl: "Lithium hat das negativste Standardpotential (−3,04 V) und gibt Elektronen am leichtesten ab." },
    { typ: "luecke", afb: "I",
      frage: "Ergänze die Bedingungen der Standard-Wasserstoffelektrode.",
      text: "Elektrode aus [[Platin|platiniertem Platin]], Wasserstoffdruck 1013 hPa, c(H3O^+) = [[1]] mol/L, Temperatur [[25]] °C, Potential E° = [[0]] V." }
  ],
  merke: "Die elektrochemische Spannungsreihe ordnet Halbzellen nach ihrem Standardpotential, gemessen gegen die Standard-Wasserstoffelektrode (E° = 0 V)."
},

/* ---------------------------------------------------------------- 6 */
{
  id: "zellspannung", nr: 6, pflicht: true,
  titel: "Zellspannungen berechnen",
  kurz: "Welche Spannung liefert eine Zelle aus zwei beliebigen Halbzellen?",
  ziele: [
    "Zellspannungen aus Standardpotentialen berechnen.",
    "Für eine galvanische Zelle Anode, Kathode und die Gesamtgleichung angeben, auch mit einem digitalen Werkzeug."
  ],
  einstieg: "Mit der Spannungsreihe kannst du vorhersagen, welche Spannung eine Zelle liefert, ohne sie zu bauen. Probiere es im Zellbaukasten aus.",
  info: [
    "## Zellspannung",
    "Formel: ΔE = E°(Kathode) − E°(Anode)",
    "- Die Halbzelle mit dem **höheren** Potential ist die Kathode (Reduktion, Pluspol).",
    "- Die Halbzelle mit dem **niedrigeren** Potential ist die Anode (Oxidation, Minuspol).",
    "- Daniell-Element: ΔE = 0,34 V − (−0,76 V) = 1,10 V.",
    "Werkzeug: zellbaukasten",
    "Achtung: Die berechnete Spannung gilt nur unter Standardbedingungen. Andere Konzentrationen, Temperaturen und der Innenwiderstand führen in realen Batterien zu Abweichungen."
  ],
  aufgaben: [
    { typ: "rechnen", afb: "I",
      frage: "Berechne die Zellspannung einer Zink-Silber-Zelle (E°(Zn) = −0,76 V, E°(Ag) = +0,80 V).",
      loesung: 1.56, einheit: "V", tol: 1,
      erkl: "ΔE = 0,80 V − (−0,76 V) = 1,56 V." },
    { typ: "rechnen", afb: "II",
      frage: "Berechne die Zellspannung einer Magnesium-Kupfer-Zelle (E°(Mg) = −2,37 V, E°(Cu) = +0,34 V).",
      loesung: 2.71, einheit: "V", tol: 1,
      erkl: "ΔE = 0,34 V − (−2,37 V) = 2,71 V." },
    { typ: "luecke", afb: "II",
      frage: "Ergänze die Gesamtgleichung der Zink-Silber-Zelle.",
      text: "Zn + [[2]] Ag^{+} → Zn^{2+} + [[2]] Ag",
      hinweis: "Zink gibt 2 Elektronen ab, ein Silber-Ion nimmt nur 1 Elektron auf." },
    { typ: "mc", afb: "II",
      frage: "Mit welchen beiden Halbzellen aus der Tabelle erhältst du die größte Zellspannung?",
      opts: ["Li/Li^{+} und Au/Au^{3+}", "Zn/Zn^{2+} und Cu/Cu^{2+}", "Fe/Fe^{2+} und Pb/Pb^{2+}", "Mg/Mg^{2+} und Zn/Zn^{2+}"], ok: [0],
      erkl: "Die Potentiale liegen am weitesten auseinander: 1,50 V − (−3,04 V) = 4,54 V." },
    { typ: "offen", afb: "III",
      frage: "Eine Mitschülerin misst am selbstgebauten Daniell-Element 1,02 V statt 1,10 V. Beurteile, ob der Versuch misslungen ist.",
      muster: "Der Versuch ist nicht misslungen. 1,10 V gilt nur unter Standardbedingungen (c = 1 mol/L, 25 °C). Im Versuch werden meist verdünntere Lösungen verwendet, die Temperatur weicht ab und Salzbrücke sowie Kabel haben einen Widerstand. Eine Abweichung von etwa 7 % liegt im erwartbaren Bereich. Die Reihenfolge der Pole und die Größenordnung stimmen." }
  ],
  merke: "ΔE = E°(Kathode) − E°(Anode). Je weiter zwei Halbzellen in der Spannungsreihe auseinanderliegen, desto größer ist die Zellspannung."
},

/* ---------------------------------------------------------------- 7 */
{
  id: "elektrolyse", nr: 7, pflicht: true,
  titel: "Elektrolyse – den Akku laden",
  kurz: "Lässt sich die Reaktion in einer Batterie umkehren?",
  ziele: [
    "Die Elektrolyse als Umkehr des galvanischen Elements beschreiben.",
    "Elektrodenvorgänge beim Laden und Entladen eines Akkus angeben."
  ],
  einstieg: "Eine Batterie ist irgendwann leer. Ein Akku dagegen lässt sich wieder laden. Was passiert dabei chemisch?",
  versuch: {
    titel: "V5: Zinkiodid-Elektrolyse und Entladen",
    material: "Petrischale oder U-Rohr, 2 Graphitelektroden, Zinkiodidlösung (c = 0,5 mol/L), Netzgerät (Gleichspannung 4–6 V), Voltmeter, Kabel",
    schritte: [
      "Elektrolysiere die Zinkiodidlösung 3 Minuten bei 4–6 V. Beobachte beide Elektroden.",
      "Trenne das Netzgerät ab und schließe stattdessen das Voltmeter an. Notiere die Spannung."
    ],
    sicherheit: "Schutzbrille! Nur Kleinspannung. Zinkiodid und Iod: Hautkontakt vermeiden, Reste in den Schwermetallabfall."
  },
  info: [
    "## Elektrolyse",
    "Bei der **Elektrolyse** erzwingt eine äußere Spannungsquelle eine Redoxreaktion, die freiwillig nicht abläuft. Sie ist die **Umkehr** eines galvanischen Elements.",
    "Formel: Minuspol (Kathode): Zn^{2+} + 2 e^{−} → Zn",
    "Formel: Pluspol (Anode): 2 I^{−} → I_{2} + 2 e^{−}",
    "- Auch hier gilt: **Anode = Oxidation, Kathode = Reduktion**. Bei der Elektrolyse ist die Anode aber der **Pluspol**.",
    "- Nach der Elektrolyse liegen Zink und Iod vor: Die Zelle liefert jetzt selbst eine Spannung (Zn | Zn^{2+} || I_{2} | I^{−}). Sie wurde **geladen**.",
    "- Die angelegte Spannung muss mindestens so groß sein wie die Zellspannung des entstehenden galvanischen Elements (**Zersetzungsspannung**), in der Praxis etwas größer.",
    "## Akku = umkehrbares galvanisches Element",
    "Beim **Zink-Luft-Akku** wird beim Entladen Zink oxidiert und Sauerstoff aus der Luft reduziert (U ≈ 1,4 V):",
    "Formel: Anode: Zn + 2 OH^{−} → ZnO + H_{2}O + 2 e^{−}",
    "Formel: Kathode: O_{2} + 2 H_{2}O + 4 e^{−} → 4 OH^{−}",
    "Beim Laden laufen die Reaktionen als Elektrolyse in umgekehrter Richtung ab.",
    "Merke: Entladen = galvanisches Element (freiwillig). Laden = Elektrolyse (erzwungen)."
  ],
  aufgaben: [
    { typ: "zuordnen", afb: "I",
      frage: "Ordne zu: Welcher Pol ist die Anode?",
      paare: [
        ["galvanisches Element (Entladen)", "Anode = Minuspol"],
        ["Elektrolyse (Laden)", "Anode = Pluspol"],
        ["in beiden Fällen", "an der Anode findet die Oxidation statt"]
      ] },
    { typ: "mc", afb: "II",
      frage: "Woran erkennst du in V5, dass die Elektrolyse eine Art „Laden“ ist?",
      opts: ["Nach dem Abschalten des Netzgeräts zeigt das Voltmeter eine Spannung an.", "Die Lösung wird wärmer.", "Die Graphitelektroden lösen sich auf.", "Es bildet sich Wasserstoff."], ok: [0],
      erkl: "Die Produkte Zink und Iod bilden ein galvanisches Element, das nun selbst Spannung liefert." },
    { typ: "luecke", afb: "II",
      frage: "Ergänze die Gleichungen für das LADEN des Zink-Luft-Akkus.",
      text: "Minuspol: ZnO + H_{2}O + 2 e^{−} → [[Zn]] + 2 OH^{−}\nPluspol: 4 OH^{−} → [[O2|O_2|O₂]] + 2 H_{2}O + [[4]] e^{−}" },
    { typ: "offen", afb: "II",
      frage: "Vergleiche das galvanische Element und die Elektrolyse am Beispiel der Zinkiodid-Zelle.",
      muster: "Gemeinsam: Es laufen dieselben Redoxpaare ab (Zn/Zn^{2+} und I^{−}/I_{2}), an der Anode findet immer die Oxidation, an der Kathode die Reduktion statt. Unterschiede: Beim galvanischen Element läuft die Reaktion freiwillig ab und liefert elektrische Energie (Zn wird oxidiert, I_{2} reduziert, Anode = Minuspol). Bei der Elektrolyse wird elektrische Energie zugeführt und die Reaktion in umgekehrter Richtung erzwungen (Zn^{2+} wird reduziert, I^{−} oxidiert, Anode = Pluspol)." }
  ],
  merke: "Die Elektrolyse ist die erzwungene Umkehr eines galvanischen Elements. Ein Akku wird beim Laden durch Elektrolyse in den Ausgangszustand zurückversetzt."
},

/* ---------------------------------------------------------------- 8 (Wahl) */
{
  id: "akkutypen", nr: 8, pflicht: false,
  titel: "Batterie- und Akkutypen",
  kurz: "Wahlstation: Bearbeite 2 der 4 Energiespeicher.",
  wahlAnzahl: 2,
  ziele: [
    "Batterien und Akkumulatoren mit Teilreaktionen und Zellspannungen erklären.",
    "Unterschiedliche Energiespeicher vergleichen."
  ],
  einstieg: "Handy, Auto, Fernbedienung und E-Bike nutzen ganz unterschiedliche Energiespeicher. Wähle zwei aus und finde heraus, wie sie funktionieren.",
  teile: [
    { id: "alkali", titel: "Alkali-Mangan-Batterie",
      info: [
        "Die Alkali-Mangan-Batterie (AA-Batterie) ist eine **Primärzelle**: Sie lässt sich nicht sinnvoll wieder aufladen. Elektrolyt: Kalilauge in Pastenform.",
        "Formel: Anode (−): Zn + 2 OH^{−} → ZnO + H_{2}O + 2 e^{−}",
        "Formel: Kathode (+): 2 MnO_{2} + H_{2}O + 2 e^{−} → Mn_{2}O_{3} + 2 OH^{−}",
        "- Spannung: 1,5 V",
        "- Vorteile: billig, lange lagerfähig. Nachteile: Einwegprodukt, Rohstoffverbrauch."
      ],
      aufgaben: [
        { typ: "mc", afb: "I", frage: "Welcher Stoff wird in der Alkali-Mangan-Batterie oxidiert?", opts: ["Zink", "Mangandioxid", "Hydroxid-Ionen", "Kalium"], ok: [0] },
        { typ: "luecke", afb: "I", frage: "Ergänze.", text: "Die Alkali-Mangan-Batterie liefert [[1,5|1.5]] V. Sie ist eine [[Primärzelle|Batterie]] und nicht wiederaufladbar." }
      ] },
    { id: "blei", titel: "Bleiakku",
      info: [
        "Der Bleiakku ist die klassische Starterbatterie im Auto. Elektrolyt: Schwefelsäure.",
        "Formel: Anode (−): Pb + SO_{4}^{2−} → PbSO_{4} + 2 e^{−}",
        "Formel: Kathode (+): PbO_{2} + SO_{4}^{2−} + 4 H_{3}O^{+} + 2 e^{−} → PbSO_{4} + 6 H_{2}O",
        "- Spannung: 2,0 V pro Zelle; eine 12-V-Autobatterie besteht aus 6 Zellen.",
        "- Vorteile: liefert kurzzeitig hohe Ströme, gut recycelbar. Nachteile: sehr schwer, Blei ist giftig."
      ],
      aufgaben: [
        { typ: "rechnen", afb: "I", frage: "Wie viele Bleiakku-Zellen braucht man für 12 V?", loesung: 6, einheit: "Zellen", tol: 0 },
        { typ: "mc", afb: "II", frage: "Was entsteht beim Entladen an beiden Elektroden?", opts: ["Bleisulfat", "Blei", "Bleidioxid", "Wasserstoff"], ok: [0] }
      ] },
    { id: "liion", titel: "Lithium-Ionen-Akku",
      info: [
        "Lithium-Ionen-Akkus stecken in Handys, Laptops und E-Autos. Beim Entladen wandern Lithium-Ionen von der Graphit-Elektrode durch den Elektrolyten zur Metalloxid-Elektrode.",
        "Formel: Anode (−): LiC_{6} → C_{6} + Li^{+} + e^{−}",
        "Formel: Kathode (+): CoO_{2} + Li^{+} + e^{−} → LiCoO_{2}",
        "- Spannung: etwa 3,7 V",
        "- Vorteile: hohe Energiedichte, viele Ladezyklen. Nachteile: Rohstoffe (Lithium, Cobalt), Brandgefahr bei Beschädigung."
      ],
      aufgaben: [
        { typ: "mc", afb: "II", frage: "Warum eignet sich Lithium besonders für Akkus mit hoher Spannung?", opts: ["Lithium hat das negativste Standardpotential.", "Lithium ist ein Edelmetall.", "Lithium leitet keinen Strom.", "Lithium ist schwer."], ok: [0] },
        { typ: "luecke", afb: "I", frage: "Ergänze.", text: "Beim Entladen wandern [[Lithium-Ionen|Li+|Lithiumionen]] von der Graphit-Elektrode zur Metalloxid-Elektrode." }
      ] },
    { id: "nimh", titel: "Nickel-Metallhydrid-Akku",
      info: [
        "NiMH-Akkus ersetzen AA-Batterien in vielen Geräten. Elektrolyt: Kalilauge. M steht für eine Metalllegierung, die Wasserstoff speichert.",
        "Formel: Anode (−): MH + OH^{−} → M + H_{2}O + e^{−}",
        "Formel: Kathode (+): NiO(OH) + H_{2}O + e^{−} → Ni(OH)_{2} + OH^{−}",
        "- Spannung: 1,2 V",
        "- Vorteile: wiederaufladbar, kein giftiges Cadmium. Nachteile: geringere Spannung als Alkali-Batterien, entlädt sich bei Lagerung."
      ],
      aufgaben: [
        { typ: "mc", afb: "II", frage: "Ein Gerät braucht 4 AA-Batterien (je 1,5 V). Welche Gesamtspannung liefern 4 NiMH-Akkus?", opts: ["4,8 V", "6,0 V", "1,2 V", "3,6 V"], ok: [0] },
        { typ: "luecke", afb: "I", frage: "Ergänze.", text: "Ein NiMH-Akku liefert [[1,2|1.2]] V pro Zelle." }
      ] }
  ],
  aufgaben: [
    { typ: "offen", afb: "III",
      frage: "Vergleiche die beiden Energiespeicher, die du gewählt hast, und beurteile, für welches Gerät sich welcher eignet.",
      muster: "Kriterien für den Vergleich: Spannung pro Zelle, Wiederaufladbarkeit, Energiedichte bzw. Gewicht, Kosten, Rohstoffe und Umweltfolgen, Sicherheit. Beispiel: Für ein Smartphone eignet sich der Lithium-Ionen-Akku wegen hoher Spannung und Energiedichte trotz Rohstoff- und Sicherheitsproblemen. Für ein Auto-Startsystem eignet sich der Bleiakku, weil er kurzzeitig hohe Ströme liefert und gut recycelt wird; sein Gewicht stört dort wenig." }
  ],
  merke: "Alle Batterien und Akkus sind galvanische Elemente. Sie unterscheiden sich in Redoxpaaren, Spannung, Wiederaufladbarkeit und Einsatzbereich."
},

/* ---------------------------------------------------------------- 9 */
{
  id: "speicher", nr: 9, pflicht: true,
  titel: "Speicher für Wind- und Solarstrom",
  kurz: "Wie speichert man Strom, wenn die Sonne nicht scheint?",
  ziele: [
    "Möglichkeiten und Grenzen bei der Speicherung elektrischer Energie diskutieren.",
    "Energiespeicher nach Kriterien beurteilen."
  ],
  einstieg: "Solaranlagen liefern mittags viel Strom, abends keinen. Windräder stehen bei Flaute still. Damit das Stromnetz stabil bleibt, muss Energie zwischengespeichert werden.",
  info: [
    "## Speichermöglichkeiten im Vergleich",
    "Tabelle: speicher",
    "Die Werte sind gerundete Richtwerte und schwanken je nach Anlage und Quelle.",
    "- **Wirkungsgrad:** Anteil der eingespeicherten Energie, der wieder herauskommt.",
    "- **Speicherdauer:** Für wie lange sich die Speicherung lohnt (Stunden, Tage, Monate).",
    "- Weitere Kriterien: Kosten, Rohstoffe, Platzbedarf, Sicherheit, Lebensdauer.",
    "Achtung: Wasserstoff als Speicher (Elektrolyse und Brennstoffzelle) ist Thema des nächsten Unterrichtsvorhabens."
  ],
  aufgaben: [
    { typ: "mc", afb: "I",
      frage: "Was gibt der Wirkungsgrad eines Speichers an?",
      opts: ["Den Anteil der gespeicherten Energie, der wieder genutzt werden kann.", "Wie viel Energie pro Kilogramm gespeichert wird.", "Wie lange der Speicher hält.", "Wie schnell er geladen wird."], ok: [0] },
    { typ: "zuordnen", afb: "II",
      frage: "Ordne jedem Speicher die passende Eigenschaft zu.",
      paare: [
        ["Lithium-Ionen-Großspeicher", "hoher Wirkungsgrad, für Stunden"],
        ["Redox-Flow-Batterie", "Energie in großen Tanks mit Elektrolytlösung"],
        ["Wasserstoff", "speichert über Monate, aber geringer Wirkungsgrad"]
      ] },
    { typ: "offen", afb: "III",
      frage: "Eine Gemeinde hat einen großen Solarpark und möchte den Strom vom Mittag für den Abend speichern. Beurteile, ob sie einen Lithium-Ionen-Großspeicher oder einen Wasserstoffspeicher bauen sollte.",
      muster: "Für die Verschiebung vom Mittag in den Abend (wenige Stunden) eignet sich der Lithium-Ionen-Großspeicher besser: Sein Wirkungsgrad ist mit etwa 90 % sehr hoch, er reagiert schnell und ist technisch erprobt. Nachteile sind Rohstoffbedarf (Lithium, ggf. Cobalt), begrenzte Lebensdauer und Brandschutz. Wasserstoff verliert über Elektrolyse und Rückverstromung einen Großteil der Energie (Wirkungsgrad etwa 30–40 %) und lohnt sich eher für die Speicherung über Wochen oder Monate, z. B. vom Sommer in den Winter. Urteil: Für den Tagesausgleich Lithium-Ionen, für saisonale Speicherung Wasserstoff." }
  ],
  merke: "Es gibt keinen perfekten Speicher. Welcher passt, hängt von Speicherdauer, Wirkungsgrad, Kosten und Rohstoffen ab."
}
];

/* Tabellen, auf die oben mit „Tabelle: name“ verwiesen wird */
window.TABELLEN = {
  spannungsreihe: {
    kopf: ["Redoxpaar", "Halbgleichung", "E° in V"],
    zeilen: [
      ["Li/Li^{+}", "Li ⇌ Li^{+} + e^{−}", "−3,04"],
      ["Mg/Mg^{2+}", "Mg ⇌ Mg^{2+} + 2 e^{−}", "−2,37"],
      ["Al/Al^{3+}", "Al ⇌ Al^{3+} + 3 e^{−}", "−1,66"],
      ["Zn/Zn^{2+}", "Zn ⇌ Zn^{2+} + 2 e^{−}", "−0,76"],
      ["Fe/Fe^{2+}", "Fe ⇌ Fe^{2+} + 2 e^{−}", "−0,44"],
      ["Pb/Pb^{2+}", "Pb ⇌ Pb^{2+} + 2 e^{−}", "−0,13"],
      ["H_{2}/H_{3}O^{+}", "H_{2} + 2 H_{2}O ⇌ 2 H_{3}O^{+} + 2 e^{−}", "0,00"],
      ["Cu/Cu^{2+}", "Cu ⇌ Cu^{2+} + 2 e^{−}", "+0,34"],
      ["Ag/Ag^{+}", "Ag ⇌ Ag^{+} + e^{−}", "+0,80"],
      ["Au/Au^{3+}", "Au ⇌ Au^{3+} + 3 e^{−}", "+1,50"]
    ]
  },
  speicher: {
    kopf: ["Speicher", "Wirkungsgrad", "sinnvolle Speicherdauer"],
    zeilen: [
      ["Lithium-Ionen-Großspeicher", "ca. 85–95 %", "Stunden"],
      ["Redox-Flow-Batterie", "ca. 65–80 %", "Stunden bis Tage"],
      ["Pumpspeicherkraftwerk (nicht chemisch)", "ca. 70–80 %", "Stunden bis Tage"],
      ["Wasserstoff (Elektrolyse + Brennstoffzelle)", "ca. 30–40 %", "Wochen bis Monate"]
    ]
  }
};

/* Halbzellen für den Zellbaukasten (Station 6) */
window.HALBZELLEN = [
  { name: "Li/Li^{+}", met: "Li", ion: "Li^{+}", z: 1, e: -3.04 },
  { name: "Mg/Mg^{2+}", met: "Mg", ion: "Mg^{2+}", z: 2, e: -2.37 },
  { name: "Al/Al^{3+}", met: "Al", ion: "Al^{3+}", z: 3, e: -1.66 },
  { name: "Zn/Zn^{2+}", met: "Zn", ion: "Zn^{2+}", z: 2, e: -0.76 },
  { name: "Fe/Fe^{2+}", met: "Fe", ion: "Fe^{2+}", z: 2, e: -0.44 },
  { name: "Pb/Pb^{2+}", met: "Pb", ion: "Pb^{2+}", z: 2, e: -0.13 },
  { name: "Cu/Cu^{2+}", met: "Cu", ion: "Cu^{2+}", z: 2, e: 0.34 },
  { name: "Ag/Ag^{+}", met: "Ag", ion: "Ag^{+}", z: 1, e: 0.80 },
  { name: "Au/Au^{3+}", met: "Au", ion: "Au^{3+}", z: 3, e: 1.50 }
];
