/* Baristiq – lokale Wissensbasis Kaffeewissen & Lexikon. Redaktionelle Erstfassung, Stand 08.12.2026. */
const BA_LEXICON_ENTRIES = [
  {
    "id": "arabica",
    "cat": "Kaffeeart",
    "title": "Arabica",
    "short": "Eine Kaffeeart mit vielen unterschiedlichen Sorten und Geschmacksprofilen.",
    "meaning": "Arabica ist eine der wichtigsten kultivierten Kaffeearten. Sie umfasst viele Varietäten und kann sehr unterschiedliche Aromen entwickeln.",
    "how": "Arabica wächst meist in tropischen Hochlandregionen. Klima, Varietät, Reife, Aufbereitung und Röstung prägen den späteren Geschmack gemeinsam.",
    "effects": "Häufig vielfältige Aromen und eine ausgeprägte Aromatik. Säure, Körper und Süße unterscheiden sich stark von Kaffee zu Kaffee. Arabica enthält im Allgemeinen weniger Koffein als Robusta.",
    "forWho": "Für alle, die unterschiedliche und fein abgestufte Aromaprofile entdecken möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR",
      "ITC"
    ]
  },
  {
    "id": "robusta",
    "cat": "Kaffeeart",
    "title": "Robusta (Coffea canephora)",
    "short": "Eine Kaffeeart mit meist höherem Koffeingehalt und häufig kräftigem Körper.",
    "meaning": "Robusta ist neben Arabica die zweite große kommerziell angebaute Kaffeeart. Der Name wird im Handel häufig für Coffea canephora verwendet.",
    "how": "Die Pflanzen sind in vielen Anbaugebieten widerstandsfähiger gegenüber Hitze und bestimmten Krankheiten. Die Bohnen unterscheiden sich genetisch und chemisch von Arabica.",
    "effects": "Im Durchschnitt höherer Koffeingehalt. Häufig kräftiger, erdiger, würziger oder bitterer wahrgenommene Noten; hochwertige Canephora-Kaffees können aber differenziert und angenehm süß sein.",
    "forWho": "Interessant für Menschen, die kräftigen Körper, markante Würze oder mehr Koffein schätzen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "blend",
    "cat": "Kaffeeart",
    "title": "Arabica-Robusta-Mischung",
    "short": "Eine Mischung verschiedener Kaffeearten, deren Wirkung vom konkreten Anteil und den Bohnen abhängt.",
    "meaning": "Eine Mischung kombiniert Arabica und Robusta in einem festgelegten Verhältnis. Die Prozentangabe beschreibt den Anteil am Bohnengewicht.",
    "how": "Röstereien wählen Bohnen und Mischungsverhältnisse, um ein gewünschtes Geschmacksbild, eine bestimmte Crema oder einen gleichbleibenden Charakter zu erreichen.",
    "effects": "Mehr Robusta kann Koffeingehalt und Körper erhöhen und kräftigere Noten beitragen. Das ist keine feste Regel für jeden Blend; Qualität, Herkunft und Röstung zählen ebenfalls.",
    "forWho": "Für alle, die gezielt zwischen aromatischer Vielfalt und kräftigem Charakter abstimmen möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "ratio",
    "cat": "Kaffeeart",
    "title": "Mischungsverhältnis",
    "short": "Das Verhältnis gibt an, wie viel Prozent jeder Kaffeeart oder Bohne enthalten sind.",
    "meaning": "Angaben wie 80/20 oder 70/30 beschreiben die Gewichtsanteile der Bestandteile einer Mischung.",
    "how": "Die Rösterei kombiniert einzelne Rohkaffees vor oder nach dem Rösten. Die genaue Wirkung hängt von den verwendeten Bohnen ab.",
    "effects": "Ein höherer Robusteranteil kann Koffein und Körper erhöhen. Das Verhältnis allein sagt aber wenig über Qualität oder Geschmack aus.",
    "forWho": "Hilfreich, wenn du Mischungen gezielt vergleichen möchtest.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "brazil",
    "cat": "Herkunft",
    "title": "Brasilien",
    "short": "Großes Anbauland mit sehr unterschiedlichen Regionen und Aufbereitungen.",
    "meaning": "Brasilien ist einer der bedeutendsten Kaffeeproduzenten. Kaffee wird in mehreren Bundesstaaten und Höhenlagen angebaut.",
    "how": "Klima, Boden, Varietät, Ernteverfahren und Aufbereitung unterscheiden sich regional. Häufig werden Natural- und Pulped-Natural-Verfahren eingesetzt.",
    "effects": "In Beschreibungen finden sich oft Nuss-, Schokoladen-, Karamell- und Süßeeindrücke. Das sind typische Markt-Tendenzen, keine Garantie.",
    "forWho": "Kann interessant sein, wenn du eher nussige, schokoladige und ausgewogene Profile suchst.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Schokolade"
      },
      {
        "field": "wanted",
        "value": "Nuss"
      },
      {
        "field": "wanted",
        "value": "Karamell"
      }
    ],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "colombia",
    "cat": "Herkunft",
    "title": "Kolumbien",
    "short": "Viele Anbaugebiete mit unterschiedlichen Höhenlagen und Aromaprofilen.",
    "meaning": "Kolumbianischer Kaffee stammt aus zahlreichen Gebirgsregionen. Es gibt keine einzige typische kolumbianische Geschmacksrichtung.",
    "how": "Höhenlage, Mikroklima, Varietät und Aufbereitung prägen die jeweilige Ernte. Viele Kaffees werden gewaschen aufbereitet.",
    "effects": "Häufig beschrieben werden ausgewogene Süße, Karamell, Nuss und je nach Region auch fruchtige oder lebendige Säure.",
    "forWho": "Für alle, die ausgewogene und vielfältige Profile suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "ethiopia",
    "cat": "Herkunft",
    "title": "Äthiopien",
    "short": "Ursprungsland des Arabica-Kaffees mit großer genetischer Vielfalt.",
    "meaning": "Äthiopien besitzt eine besonders große Vielfalt an lokalen Arabica-Populationen und traditionellen Anbauformen.",
    "how": "Kaffee wird in verschiedenen Regionen, Höhenlagen und Anbausystemen produziert. Natural- und Washed-Aufbereitung sind verbreitet.",
    "effects": "Je nach Region und Verfahren können blumige, zitrusartige, teeartige, beerige oder süße Eindrücke auftreten.",
    "forWho": "Besonders interessant für Menschen, die komplexe, florale oder fruchtige Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR",
      "ITC"
    ]
  },
  {
    "id": "kenya",
    "cat": "Herkunft",
    "title": "Kenia",
    "short": "Bekannt für klar beschriebene, häufig lebendige und fruchtbetonte Kaffees.",
    "meaning": "Kenia ist ein wichtiges ostafrikanisches Anbauland mit vielen kleinen Produzenten und Kooperativen.",
    "how": "Anbauhöhe, Varietäten, Ernteauswahl und gewaschene Aufbereitung prägen die Kaffees.",
    "effects": "Häufig werden Johannisbeere, Beeren, Zitrus und eine lebendige Säure beschrieben. Nicht jeder kenianische Kaffee zeigt diese Merkmale.",
    "forWho": "Für Menschen, die fruchtige und deutlich frische Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "india",
    "cat": "Herkunft",
    "title": "Indien",
    "short": "Vielfältige Kaffeeproduktion mit Arabica und Canephora.",
    "meaning": "Kaffee wird in Indien vor allem in südlichen Anbaugebieten produziert. Es gibt Arabica- und Canephora-Kaffees sowie besondere Aufbereitungen.",
    "how": "Monsunbedingungen, Schattenanbau, Region und Aufbereitung beeinflussen die Bohnen. Monsooned Coffee ist ein besonderes Verfahren nach der Ernte.",
    "effects": "Mögliche Eindrücke reichen von würzig, nussig und schokoladig bis zu kräftig und körperreich.",
    "forWho": "Interessant für Menschen, die würzige, kräftige oder wenig fruchtbetonte Profile suchen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "altitude",
    "cat": "Anbauhöhe",
    "title": "Anbauhöhe",
    "short": "Die Höhe beeinflusst Temperatur und Reifebedingungen, ist aber kein Qualitätsurteil.",
    "meaning": "Die Anbauhöhe bezeichnet die Höhe einer Kaffeeplantage über dem Meeresspiegel, meist in Metern angegeben.",
    "how": "Mit zunehmender Höhe sind die Temperaturen häufig niedriger. Kaffeekirschen können dadurch langsamer reifen; der Effekt hängt jedoch vom lokalen Klima ab.",
    "effects": "Höhere Lagen können mit dichterem Bohnengewebe und ausgeprägterer Säure verbunden sein. Niedrigere Lagen können schneller reifen. Ausnahmen sind häufig.",
    "forWho": "Hilfreich als zusätzliche Information beim Vergleich, aber nicht als Kaufregel.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC",
      "WCR"
    ]
  },
  {
    "id": "low-altitude",
    "cat": "Anbauhöhe",
    "title": "Niedrigere Anbaulagen",
    "short": "In wärmeren Lagen reifen Kaffeekirschen häufig schneller.",
    "meaning": "Niedrigere Anbaulagen liegen je nach Land und Klima grob unter etwa 1.000 Metern. Die Grenzen sind nicht weltweit einheitlich.",
    "how": "Höhere Temperaturen können die Entwicklung der Kirschen beschleunigen. Niederschlag, Schatten und Sorte wirken ebenfalls mit.",
    "effects": "Die Bohnen können im Durchschnitt weniger dicht sein. Daraus lässt sich aber keine sichere Aussage über Geschmack oder Qualität ableiten.",
    "forWho": "Als Kontextinformation nützlich, nicht als Qualitätsmaßstab.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "high-altitude",
    "cat": "Anbauhöhe",
    "title": "Höhere Anbaulagen",
    "short": "Kühlere Bedingungen können die Reifung verlangsamen.",
    "meaning": "Höhere Anbaulagen liegen häufig oberhalb von etwa 1.400 bis 1.600 Metern; regionale Definitionen unterscheiden sich.",
    "how": "Kühlere Temperaturen können die Reifung verlängern. Das kann die Bohnenentwicklung beeinflussen, ist aber nur ein Faktor unter vielen.",
    "effects": "Häufig werden höhere Dichte und lebendige Säure beobachtet. Weder Dichte noch Säure sind allein durch die Höhenangabe garantiert.",
    "forWho": "Interessant für Menschen, die gern Herkunfts- und Anbaudetails vergleichen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC",
      "WCR"
    ]
  },
  {
    "id": "typica",
    "cat": "Varietät",
    "title": "Typica",
    "short": "Eine traditionsreiche Arabica-Varietät mit großer historischer Bedeutung.",
    "meaning": "Typica gehört zu den wichtigen historischen Arabica-Linien und ist an der Entstehung vieler Anbaupopulationen beteiligt.",
    "how": "Die Pflanzen sind in vielen Regionen anfällig für bestimmte Krankheiten und liefern häufig geringere Erträge als moderne resistente Linien.",
    "effects": "Geschmackliche Aussagen sind stark von Standort, Ernte und Verarbeitung abhängig. Häufig wird ein ausgewogenes, klares Profil beschrieben.",
    "forWho": "Interessant für Menschen, die traditionelle Arabica-Varietäten kennenlernen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "bourbon",
    "cat": "Varietät",
    "title": "Bourbon",
    "short": "Eine bedeutende Arabica-Varietät, aus der mehrere weitere Sorten hervorgegangen sind.",
    "meaning": "Bourbon ist eine historische Arabica-Varietät, die sich aus einer frühen Einführung von Arabica-Pflanzen auf der Insel Réunion entwickelte.",
    "how": "Bourbon wurde in vielen Kaffeeanbauländern verbreitet und ist genetischer Ausgangspunkt verschiedener Selektionen.",
    "effects": "Oft werden Süße und ausgewogene Aromen beschrieben. Die Varietät allein erlaubt keine zuverlässige Geschmacksprognose.",
    "forWho": "Für alle, die Varietäten und ihre Herkunftsgeschichte entdecken möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "caturra",
    "cat": "Varietät",
    "title": "Caturra",
    "short": "Eine kompakt wachsende Arabica-Mutation der Bourbon-Linie.",
    "meaning": "Caturra entstand als natürliche Mutation von Bourbon und wurde wegen ihres kompakten Wuchses verbreitet angebaut.",
    "how": "Die Pflanzen lassen sich dichter setzen und können gute Erträge liefern, benötigen aber geeignete Pflege und Nährstoffversorgung.",
    "effects": "Kein einheitlicher Geschmack. Herkunft, Reife, Verarbeitung und Röstung sind entscheidender als der Sortenname allein.",
    "forWho": "Hilfreich als Information zur Pflanze und zum Anbau.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "catuai",
    "cat": "Varietät",
    "title": "Catuaí",
    "short": "Eine Kreuzung aus Mundo Novo und Caturra.",
    "meaning": "Catuaí ist eine in Brasilien entwickelte Arabica-Kreuzung aus Mundo Novo und Caturra.",
    "how": "Die Varietät wurde wegen ihrer kompakten Pflanzenform und agronomischen Eigenschaften verbreitet.",
    "effects": "Geschmackliche Unterschiede entstehen vor allem durch Anbaustandort, Ernte und Verarbeitung; der Name ist kein Aromaversprechen.",
    "forWho": "Für Menschen, die Angaben zur Herkunft und Pflanzenvarietät einordnen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "mundo-novo",
    "cat": "Varietät",
    "title": "Mundo Novo",
    "short": "Eine natürliche Arabica-Kreuzung mit Bedeutung für den brasilianischen Kaffeeanbau.",
    "meaning": "Mundo Novo entstand aus einer natürlichen Kreuzung von Typica- und Bourbon-Linien.",
    "how": "Die Varietät wurde wegen ihrer Wuchskraft und Ertragsfähigkeit in Brasilien selektiert und verbreitet.",
    "effects": "Keine verlässliche feste Geschmackszuordnung. Anbaubedingungen und Verarbeitung prägen das Ergebnis.",
    "forWho": "Als Hintergrundinformation zu brasilianischen Kaffees interessant.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "pacamara",
    "cat": "Varietät",
    "title": "Pacamara",
    "short": "Eine Kreuzung aus Pacas und Maragogipe mit auffällig großen Bohnen.",
    "meaning": "Pacamara ist eine Arabica-Kreuzung aus Pacas und Maragogipe, die in El Salvador entwickelt wurde.",
    "how": "Sie verbindet Eigenschaften beider Elternlinien. Die Pflanzen und Bohnen können groß ausfallen; Anbau und Verarbeitung stellen besondere Anforderungen.",
    "effects": "Häufig werden komplexe, teils intensive Aromen beschrieben. Das Profil schwankt stark nach Herkunft und Verarbeitung.",
    "forWho": "Für neugierige Kaffeetrinker, die besondere Varietäten probieren möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "sl28",
    "cat": "Varietät",
    "title": "SL28",
    "short": "Eine in Kenia selektierte Arabica-Varietät.",
    "meaning": "SL28 wurde in Kenia im Rahmen historischer Selektion ausgewählt und ist für ihre agronomischen Eigenschaften bekannt.",
    "how": "Die Varietät wird in Ostafrika angebaut und ist nicht gegen alle wichtigen Kaffeekrankheiten resistent.",
    "effects": "Häufig mit lebendiger Säure und fruchtigen Eindrücken beschrieben. Das ist eine Tendenz, keine Garantie.",
    "forWho": "Für Menschen, die kenianische Kaffees und fruchtige Profile erkunden möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "sl34",
    "cat": "Varietät",
    "title": "SL34",
    "short": "Eine weitere bekannte, in Kenia selektierte Arabica-Varietät.",
    "meaning": "SL34 ist eine historische Selektion, die in Kenia verbreitet wurde.",
    "how": "Sie wird vor allem in ostafrikanischen Anbaugebieten kultiviert. Pflanzenmerkmale und Krankheitsanfälligkeit unterscheiden sich von anderen Varietäten.",
    "effects": "Geschmackliche Beschreibungen sind nicht einheitlich und hängen stark vom konkreten Kaffee ab.",
    "forWho": "Für Nutzer, die Sortenangaben auf Spezialitätenkaffee besser verstehen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "geisha",
    "cat": "Varietät",
    "title": "Geisha / Gesha",
    "short": "Eine bekannte Arabica-Varietät, die für außergewöhnliche Aromaprofile berühmt wurde.",
    "meaning": "Gesha stammt ursprünglich aus Äthiopien; die heute besonders bekannte Geisha-Selektion wurde in Panama berühmt.",
    "how": "Die Pflanzen können anspruchsvoll im Anbau sein. Standort, sorgfältige Ernte und Verarbeitung beeinflussen die Qualität stark.",
    "effects": "Bei entsprechend angebauten und verarbeiteten Kaffees werden oft florale, teeartige und zitrusartige Aromen beschrieben. Nicht jeder Gesha schmeckt gleich.",
    "forWho": "Für Menschen, die feine, florale und komplexe Kaffees entdecken möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "washed",
    "cat": "Aufbereitung",
    "title": "Washed – gewaschene Aufbereitung",
    "short": "Fruchtfleisch wird entfernt; die Bohnen werden vor dem Trocknen gewaschen und meist fermentiert.",
    "meaning": "Bei der gewaschenen Aufbereitung wird die äußere Fruchthaut entfernt und das Fruchtfleisch weitgehend von der Bohne getrennt, bevor sie getrocknet wird.",
    "how": "Nach dem Entpulpen lösen Fermentation und Waschen verbliebene Schleimschichten. Anschließend trocknen die Bohnen, häufig noch in der Pergamenthaut.",
    "effects": "Wird oft mit klaren, transparenten Aromen verbunden. Säure kann deutlich wirken, muss es aber nicht.",
    "forWho": "Für Menschen, die klare und gut unterscheidbare Aromen mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "natural",
    "cat": "Aufbereitung",
    "title": "Natural – trockene Aufbereitung",
    "short": "Die ganzen Kaffeekirschen trocknen vor dem Entfernen der Fruchtschichten.",
    "meaning": "Bei Natural werden die Kirschen als ganze Früchte getrocknet. Fruchthaut und Fruchtfleisch bleiben während eines großen Teils der Trocknung an der Bohne.",
    "how": "Die Kirschen werden auf Trockenbetten oder geeigneten Flächen ausgebreitet, regelmäßig gewendet und kontrolliert getrocknet. Danach werden die trockenen Fruchtschichten entfernt.",
    "effects": "Häufig fruchtige, süße oder intensive Eindrücke; teils voller Körper. Unsorgfältige Trocknung kann Fehlnoten begünstigen.",
    "forWho": "Für Menschen, die fruchtige und süß wirkende Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Frucht"
      }
    ],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "honey",
    "cat": "Aufbereitung",
    "title": "Honey / Pulped Natural",
    "short": "Ein Teil der klebrigen Fruchtschicht bleibt beim Trocknen an der Bohne.",
    "meaning": "Bei Honey-Verfahren wird die Fruchthaut entfernt, während ein Teil des zuckerhaltigen Fruchtfleisches (Mucilage) an der Pergamentbohne bleibt.",
    "how": "Die entpulpten Bohnen trocknen mit unterschiedlicher Menge an Mucilage. Der Name bedeutet nicht, dass Honig zugesetzt wird.",
    "effects": "Kann Süße, Körper und fruchtige Eindrücke unterstützen. Ergebnis und Intensität hängen von Prozessführung und Trocknung ab.",
    "forWho": "Für Menschen, die ausgewogene Süße und einen mittleren bis vollen Körper schätzen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Süße"
      }
    ],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "yellow-honey",
    "cat": "Aufbereitung",
    "title": "Yellow Honey",
    "short": "Eine Honey-Variante mit vergleichsweise heller Trocknungsfarbe.",
    "meaning": "Yellow Honey bezeichnet eine Verfahrensvariante, bei der die Bohnen mit einem Teil der Mucilage trocknen und das Endprodukt häufig gelblich wirkt.",
    "how": "Menge der Mucilage, Trocknungsgeschwindigkeit, Sonneneinstrahlung und Prozessführung unterscheiden sich je nach Produzent.",
    "effects": "Es gibt keine weltweit verbindliche Geschmacksdefinition. Häufig wird ein eher klares, süßes Profil angestrebt.",
    "forWho": "Für alle, die Honey-Verfahren vergleichen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "red-honey",
    "cat": "Aufbereitung",
    "title": "Red Honey",
    "short": "Eine Honey-Variante, bei der mehr Mucilage oder eine andere Trocknungsführung eingesetzt wird.",
    "meaning": "Red Honey ist eine Handels- und Prozessbezeichnung für eine Honey-Variante. Eine einheitliche internationale Definition besteht nicht.",
    "how": "Die Produzenten steuern Mucilage-Restmenge und Trocknung so, dass die Bohnen während des Prozesses stärker gefärbt erscheinen können.",
    "effects": "Kann süße und fruchtige Eindrücke begünstigen. Der Name allein erlaubt keine sichere Geschmacksprognose.",
    "forWho": "Für neugierige Käufer, die unterschiedliche Honey-Stile kennenlernen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "black-honey",
    "cat": "Aufbereitung",
    "title": "Black Honey",
    "short": "Eine Honey-Variante mit meist hohem Mucilage-Anteil und langsamer, kontrollierter Trocknung.",
    "meaning": "Black Honey bezeichnet häufig einen Prozess mit viel anhaftender Mucilage. Die genaue Verwendung des Begriffs variiert zwischen Produzenten.",
    "how": "Die Bohnen werden langsam und sorgfältig getrocknet. Feuchte, Temperatur und Luftbewegung müssen kontrolliert werden.",
    "effects": "Oft werden intensive Süße und Fruchtigkeit angestrebt. Das Ergebnis ist stark vom konkreten Prozess abhängig.",
    "forWho": "Für Menschen, die experimentelle und ausgeprägte Profile mögen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "anaerobic",
    "cat": "Aufbereitung",
    "title": "Anaerobic Fermentation",
    "short": "Fermentation unter weitgehend sauerstoffarmen Bedingungen.",
    "meaning": "Anaerobe Fermentation bedeutet, dass Kaffeekirschen oder entpulpte Bohnen in einem geschlossenen Behälter mit wenig Sauerstoff fermentieren.",
    "how": "Produzenten kontrollieren je nach Verfahren Zeit, Temperatur, Druck und das Ausgangsmaterial. Danach werden die Bohnen getrocknet.",
    "effects": "Kann intensive fruchtige, würzige oder ungewöhnliche Aromen hervorbringen. Ohne Prozessdetails ist das Ergebnis schwer vorherzusagen.",
    "forWho": "Für Menschen, die experimentelle und aromatisch intensive Kaffees mögen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "carbonic",
    "cat": "Aufbereitung",
    "title": "Carbonic Maceration",
    "short": "Ein Fermentationsverfahren mit gezielter Kohlendioxid-Atmosphäre.",
    "meaning": "Bei Carbonic Maceration werden ganze Kaffeekirschen in einem Behälter einer kohlendioxidreichen Umgebung ausgesetzt.",
    "how": "Das Verfahren stammt als Konzept aus der Weinbereitung. Temperatur, Dauer und Zustand der Kirschen werden gezielt gesteuert.",
    "effects": "Kann ungewöhnliche, intensive und fruchtige Aromen fördern. Es gibt keine einheitliche Geschmackswirkung.",
    "forWho": "Für experimentierfreudige Kaffeetrinker.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "fermentation",
    "cat": "Aufbereitung",
    "title": "Fermentation",
    "short": "Mikroorganismen und Enzyme verändern Bestandteile der Kaffeekirsche während der Verarbeitung.",
    "meaning": "Fermentation ist ein natürlicher oder gesteuerter biologischer Prozess, der bei vielen Aufbereitungsverfahren eine Rolle spielt.",
    "how": "Hefen und Bakterien bauen Zucker und andere Stoffe ab. Zeit, Temperatur, Sauerstoff und Sauberkeit beeinflussen den Verlauf.",
    "effects": "Kann die Aromabildung beeinflussen. Zu lange oder schlecht kontrollierte Fermentation kann unerwünschte Fehlnoten verursachen.",
    "forWho": "Hilfreich, um moderne Aufbereitungsangaben besser einzuordnen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "roast-level",
    "cat": "Röstung",
    "title": "Röstgrad",
    "short": "Beschreibt, wie weit die Bohne während der Röstung entwickelt wurde.",
    "meaning": "Der Röstgrad ist eine vereinfachte Einordnung von hell bis dunkel. Er kann über Farbe, Röstprofil und Geschmack beschrieben werden.",
    "how": "Temperatur, Zeit, Luftstrom, Bohnenmenge und Röstmaschine bestimmen gemeinsam die Entwicklung. Farbmessung ist genauer als reine Namensangaben.",
    "effects": "Mit dunklerer Röstung nehmen Röstaromen meist zu. Säure wird häufig weniger deutlich wahrgenommen; Bitterkeit kann zunehmen. Das ist keine starre Regel.",
    "forWho": "Hilfreich, um den grundsätzlichen Röststil einzuordnen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "light-roast",
    "cat": "Röstung",
    "title": "Helle Röstung",
    "short": "Eine eher kurze Röstentwicklung mit häufig stärker erhaltenen ursprünglichen Aromaeindrücken.",
    "meaning": "Helle Röstungen werden vergleichsweise früh beendet. Die Bohne zeigt meist eine hellere Farbe und weniger ausgeprägte Röstaromen.",
    "how": "Der Röster steuert die Entwicklung so, dass die Bohne ausreichend entwickelt ist, ohne stark dunkel zu rösten.",
    "effects": "Herkunfts- und Fruchtaromen können deutlicher wahrnehmbar sein. Säure kann lebendiger wirken; bei unzureichender Entwicklung kann der Kaffee grasig oder dünn schmecken.",
    "forWho": "Für Menschen, die klare, fruchtige oder florale Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "medium-roast",
    "cat": "Röstung",
    "title": "Mittlere Röstung",
    "short": "Ein mittlerer Röststil zwischen ursprünglichen Bohnenaromen und Röstaromen.",
    "meaning": "Mittlere Röstung bezeichnet eine Röstentwicklung zwischen hell und dunkel. Eine weltweit einheitliche Farbgrenze gibt es nicht.",
    "how": "Röstzeit und Temperatur werden so abgestimmt, dass Süße, Säure und Röstaromen in Balance stehen können.",
    "effects": "Häufig ausgewogene Süße, Körper und Säure. Das Ergebnis hängt stark von Bohne und Röstprofil ab.",
    "forWho": "Für Menschen, die einen ausgewogenen Kompromiss suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "dark-roast",
    "cat": "Röstung",
    "title": "Dunkle Röstung",
    "short": "Stärker entwickelte Bohne mit deutlicheren Röstaromen.",
    "meaning": "Dunkle Röstungen werden weiter entwickelt und erhalten eine dunklere Bohnenfarbe. Die Oberfläche kann bei sehr dunkler Röstung ölig erscheinen.",
    "how": "Die Bohne wird länger oder intensiver geröstet. Röstführung und Ausgangskaffee bestimmen, ob die Aromen sauber oder verbrannt wirken.",
    "effects": "Schokolade, Kakao, Röstaromen und Bitterkeit können stärker hervortreten. Fruchtige und florale Eindrücke können in den Hintergrund treten.",
    "forWho": "Für Menschen, die kräftige, schokoladige und röstbetonte Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Zartbitterschokolade"
      },
      {
        "field": "avoided",
        "value": "Verbrannte Noten"
      }
    ],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "maillard",
    "cat": "Röstung",
    "title": "Maillard-Reaktion",
    "short": "Eine Gruppe chemischer Reaktionen, die beim Erhitzen zahlreiche Röst- und Aromastoffe entstehen lässt.",
    "meaning": "Bei der Maillard-Reaktion reagieren reduzierende Zucker mit Aminoverbindungen. Sie ist ein wichtiger Teil der Aroma- und Farbentwicklung beim Rösten.",
    "how": "Die Reaktionen laufen abhängig von Temperatur, Zeit und Feuchtigkeit in verschiedenen Röstphasen ab.",
    "effects": "Trägt zu Brot-, Nuss-, Karamell- und Röstaromen bei. Das ist nicht dasselbe wie reine Karamellisierung.",
    "forWho": "Hilft zu verstehen, wo viele typische Röstaromen entstehen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "caramelization",
    "cat": "Röstung",
    "title": "Karamellisierung",
    "short": "Zucker verändern sich durch Hitze und bilden neue Farb- und Aromastoffe.",
    "meaning": "Karamellisierung ist die thermische Umwandlung von Zucker. Sie ist chemisch von der Maillard-Reaktion zu unterscheiden.",
    "how": "Bei ausreichend hoher Temperatur zerfallen und verändern sich Zucker; dabei entstehen unter anderem karamellartige Aromen.",
    "effects": "Kann zu karamelligen, süßlich wirkenden und später auch bitteren Rösteindrücken beitragen.",
    "forWho": "Hilfreich, um Karamell- und Röstaromen besser zu verstehen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "wanted",
        "value": "Karamell"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "development-time",
    "cat": "Röstung",
    "title": "Röstentwicklung und Entwicklungszeit",
    "short": "Die Zeit nach dem sogenannten First Crack ist ein wichtiger, aber nicht allein entscheidender Teil der Röstung.",
    "meaning": "Die Entwicklungszeit beschreibt in vielen Röstprotokollen die Phase vom First Crack bis zum Ende der Röstung.",
    "how": "Röster betrachten diese Phase zusammen mit Temperaturverlauf, Gesamtzeit, Energiezufuhr und Bohnenentwicklung.",
    "effects": "Zu kurze oder zu lange Entwicklung kann die Balance beeinträchtigen. Eine bestimmte Prozentzahl ist kein universell gültiges Qualitätsziel.",
    "forWho": "Für alle, die Röstprofile und Röstereibeschreibungen besser verstehen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "aroma",
    "cat": "Aromaprofil",
    "title": "Aromaprofil",
    "short": "Die Gesamtheit der wahrgenommenen Geruchs- und Geschmackseindrücke eines Kaffees.",
    "meaning": "Ein Aromaprofil beschreibt, welche Eindrücke beim Riechen und Schmecken wahrgenommen werden.",
    "how": "Aromastoffe entstehen unter anderem in der Pflanze, bei Reife und Aufbereitung sowie während der Röstung. Zubereitung beeinflusst die Wahrnehmung.",
    "effects": "Beschreibungen wie Schokolade, Nuss oder Frucht sind Vergleiche mit bekannten Eindrücken, keine zugesetzten Zutaten.",
    "forWho": "Für alle, die ihren persönlichen Geschmack genauer beschreiben möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "chocolate",
    "cat": "Aromaprofil",
    "title": "Schokolade und Kakao",
    "short": "Ein häufiges Aromafeld von Kakao bis Milchschokolade.",
    "meaning": "Schokoladige Eindrücke erinnern an Kakao, Schokolade oder deren Süße und Bitterkeit.",
    "how": "Solche Aromen können aus verschiedenen Vorstufen und Reaktionen während der Röstung entstehen und hängen vom Rohkaffee ab.",
    "effects": "Zartbitterschokolade wirkt meist kräftiger und bitterer; Milchschokolade erinnert eher an mildere, süßere Eindrücke. Die Begriffe sind sensorische Vergleiche.",
    "forWho": "Für Menschen, die schokoladige statt stark fruchtige Eindrücke bevorzugen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Schokolade"
      },
      {
        "field": "wanted",
        "value": "Zartbitterschokolade"
      },
      {
        "field": "wanted",
        "value": "Milchschokolade"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "nut",
    "cat": "Aromaprofil",
    "title": "Nuss und Mandel",
    "short": "Aromaeindrücke, die an Haselnuss, Walnuss oder Mandel erinnern.",
    "meaning": "Nussige Noten beschreiben einen Eindruck, der an geröstete oder rohe Nüsse erinnert.",
    "how": "Sie entstehen aus dem Zusammenspiel vieler Aromastoffe und können durch Röstung deutlicher hervortreten.",
    "effects": "Haselnuss und Mandel wirken oft mild und rund; Walnuss kann herber erscheinen. Die Begriffe sind sensorische Beschreibungen.",
    "forWho": "Für Menschen, die milde, warme und wenig fruchtige Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Nuss"
      },
      {
        "field": "wanted",
        "value": "Mandel"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "fruit",
    "cat": "Aromaprofil",
    "title": "Fruchtige Aromen",
    "short": "Von Beeren und Steinobst bis zu Zitrusfrüchten.",
    "meaning": "Fruchtige Aromen erinnern an Früchte. Sie können süß, frisch, säuerlich oder reif wirken.",
    "how": "Pflanzenstoffe, Reife, Fermentation, Aufbereitung und Röstung beeinflussen, welche fruchtigen Eindrücke entstehen.",
    "effects": "Beeren, Zitrus und Steinobst sind unterschiedliche Aromagruppen. Fruchtaroma bedeutet nicht automatisch hohe oder unangenehme Säure.",
    "forWho": "Für Menschen, die lebendige und fruchtige Kaffees schätzen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Frucht"
      },
      {
        "field": "wanted",
        "value": "Beeren"
      },
      {
        "field": "wanted",
        "value": "Zitrusfrüchte"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "caramel",
    "cat": "Aromaprofil",
    "title": "Karamell, Honig und Nougat",
    "short": "Süß wirkende Aromaeindrücke, ohne dass Zucker oder Honig zugesetzt sein müssen.",
    "meaning": "Diese Begriffe beschreiben sensorische Ähnlichkeiten mit Karamell, Honig oder Nougat.",
    "how": "Sie können durch die Zusammensetzung des Rohkaffees und die chemischen Reaktionen während der Röstung entstehen.",
    "effects": "Karamell wirkt oft warm und süßlich; Nougat verbindet nussige und schokoladige Eindrücke. Die Wahrnehmung ist individuell.",
    "forWho": "Für Menschen, die süß, nussig und schokoladig wirkende Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Karamell"
      },
      {
        "field": "wanted",
        "value": "Honig"
      },
      {
        "field": "wanted",
        "value": "Nougat"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "acidity",
    "cat": "Säure",
    "title": "Säure im Kaffee",
    "short": "Säure trägt zur Frische und Lebendigkeit bei; sie ist nicht automatisch unangenehm.",
    "meaning": "Säure ist ein natürlicher Bestandteil des Kaffees. Sensorisch kann sie frisch, fruchtig, weich oder spitz wirken.",
    "how": "Art und Menge organischer Säuren hängen von Rohkaffee, Reife, Aufbereitung, Röstung und Zubereitung ab.",
    "effects": "Gut eingebundene Säure kann den Kaffee lebendig machen. Eine als unangenehm empfundene Säure kann viele Ursachen haben und ist nicht allein ein Qualitätsurteil.",
    "forWho": "Hilfreich, um zwischen frischer Säure und störender Säure zu unterscheiden.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "acidity",
        "value": "Ausgewogen"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "body",
    "cat": "Körper",
    "title": "Körper und Mundgefühl",
    "short": "Beschreibt, wie voll, leicht oder cremig sich Kaffee im Mund anfühlt.",
    "meaning": "Der Körper beschreibt das Mundgefühl und die wahrgenommene Fülle eines Kaffees, nicht seine Stärke oder Koffeinmenge.",
    "how": "Gelöste Stoffe, Öle, Schwebstoffe, Extraktion und Zubereitungsart beeinflussen den Körper.",
    "effects": "Ein Kaffee kann leicht, mittel, voll, cremig oder sirupartig wirken. Filterung und Getränkekonzentration verändern das Mundgefühl.",
    "forWho": "Für Menschen, die gezielt einen leichten oder kräftigen Eindruck bevorzugen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "body",
        "value": "Mittel"
      },
      {
        "field": "body",
        "value": "Kräftig"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "sweetness",
    "cat": "Süße",
    "title": "Süßewahrnehmung",
    "short": "Kaffee kann süß wirken, obwohl nur wenig Zucker enthalten ist.",
    "meaning": "Die wahrgenommene Süße ist ein sensorischer Eindruck. Sie bedeutet nicht, dass der Kaffee wie ein gesüßtes Getränk viel Zucker enthält.",
    "how": "Aromaeindrücke, Säure, Bitterkeit und Mundgefühl beeinflussen gemeinsam, wie süß ein Kaffee wahrgenommen wird.",
    "effects": "Karamell-, Honig-, Schokoladen- oder Fruchteindrücke können süß wirken. Die tatsächliche Zuckermenge in geröstetem Kaffee ist gering.",
    "forWho": "Für Menschen, die einen runden, milden und süß wirkenden Kaffee bevorzugen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "sweetness",
        "value": "Ausgeprägt"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "bitterness",
    "cat": "Bitterkeit",
    "title": "Bitterkeit",
    "short": "Bitterkeit kann angenehm ausbalanciert oder unangenehm hart wirken.",
    "meaning": "Bitterkeit ist eine grundlegende Geschmacksempfindung. In Kaffee kann sie von mild und angenehm bis stark und störend reichen.",
    "how": "Bitterstoffe stammen aus dem Rohkaffee und entstehen beziehungsweise verändern sich auch während der Röstung. Die Extraktion beeinflusst ihre Wahrnehmung.",
    "effects": "Eine moderate Bitterkeit kann Schokolade und Röstaromen unterstützen. Harsche oder verbrannte Eindrücke können mit Röstung oder Zubereitung zusammenhängen.",
    "forWho": "Hilfreich, um gewünschte kräftige Röstaromen von störender Bitterkeit zu unterscheiden.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "bitterness",
        "value": "Ausgewogen"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "harvest",
    "cat": "Ernte & Frische",
    "title": "Erntezeitpunkt und Erntejahr",
    "short": "Die Erntezeit gibt an, wann die Kaffeekirschen geerntet wurden.",
    "meaning": "Das Erntejahr oder die Erntesaison beschreibt, wann der Rohkaffee geerntet wurde. In vielen Ländern gibt es je nach Region unterschiedliche Erntezeiten.",
    "how": "Kirschen reifen über Wochen. Der Erntezeitpunkt und die Auswahl reifer Früchte beeinflussen die Qualität des Rohkaffees.",
    "effects": "Frisch und gut gelagerter Rohkaffee kann seine Eigenschaften länger bewahren. Das Erntejahr allein sagt nicht, wie frisch eine geröstete Packung ist.",
    "forWho": "Nützlich, um die Herkunft und das Alter des Rohkaffees einzuordnen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "selective-harvest",
    "cat": "Ernte & Frische",
    "title": "Selektive Ernte",
    "short": "Reife Kaffeekirschen werden gezielt und häufig von Hand gepflückt.",
    "meaning": "Bei selektiver Ernte werden möglichst nur reife Kirschen geerntet. Unreife Früchte bleiben zunächst an der Pflanze.",
    "how": "Pflücker gehen oft mehrfach durch die Plantage, weil die Kirschen nicht gleichzeitig reifen.",
    "effects": "Eine gleichmäßigere Reife kann die Qualität der Rohware verbessern. Sorgfalt bei Sortierung und Verarbeitung bleibt entscheidend.",
    "forWho": "Interessant, wenn die Verpackung Angaben zur Erntequalität macht.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "density",
    "cat": "Ernte & Frische",
    "title": "Bohnendichte",
    "short": "Die Dichte beschreibt, wie viel Masse in einem bestimmten Bohnenvolumen steckt.",
    "meaning": "Dichte ist eine physikalische Eigenschaft der grünen Kaffeebohne und wird häufig als Qualitäts- oder Rösthinweis betrachtet.",
    "how": "Genetik, Reifung, Anbauhöhe, Klima und Bohnenentwicklung können die Dichte beeinflussen.",
    "effects": "Dichte Bohnen verhalten sich beim Rösten oft anders als weniger dichte. Hohe Dichte allein bedeutet aber nicht automatisch besseren Geschmack.",
    "forWho": "Vor allem für Röster und fortgeschrittene Interessierte nützlich.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "moisture",
    "cat": "Ernte & Frische",
    "title": "Feuchtigkeit und Wassergehalt",
    "short": "Der Wassergehalt beeinflusst Lagerung und Röstverhalten des Rohkaffees.",
    "meaning": "Der Wassergehalt gibt an, wie viel Wasser die Bohne enthält. Für Rohkaffee gelten definierte Qualitätsbereiche.",
    "how": "Nach der Aufbereitung wird Kaffee kontrolliert getrocknet und anschließend vor Feuchtigkeit geschützt gelagert.",
    "effects": "Zu hohe Feuchtigkeit kann Lagerprobleme und Schimmelrisiken begünstigen. Zu starke Austrocknung kann die Bohnenqualität beeinträchtigen.",
    "forWho": "Eine wichtige Information für Verarbeitung und Lagerung, aber selten eine direkte Kaufentscheidung für Endverbraucher.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "roast-date",
    "cat": "Ernte & Frische",
    "title": "Röstdatum",
    "short": "Das Röstdatum zeigt, wann der Rohkaffee geröstet wurde.",
    "meaning": "Das Röstdatum ist das Datum, an dem die Bohnen geröstet wurden. Es ist nicht mit dem Erntejahr gleichzusetzen.",
    "how": "Nach dem Rösten geben Bohnen Kohlendioxid ab. Dieser Prozess wird Entgasung genannt und verläuft je nach Bohne und Röstung unterschiedlich.",
    "effects": "Sehr frisch gerösteter Kaffee kann noch viel Gas enthalten. Nach einer Ruhezeit lässt er sich häufig gleichmäßiger zubereiten. Zu lange Lagerung führt nach und nach zu Aromaverlust.",
    "forWho": "Für alle, die Frische und geeignete Ruhezeit beim Kauf berücksichtigen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "degassing",
    "cat": "Ernte & Frische",
    "title": "Entgasung",
    "short": "Nach der Röstung geben Kaffeebohnen nach und nach Kohlendioxid ab.",
    "meaning": "Beim Rösten entsteht Kohlendioxid, das in der Bohne gespeichert bleibt und anschließend langsam entweicht.",
    "how": "Die Entgasung beginnt unmittelbar nach der Röstung und läuft über Tage und Wochen weiter. Röstgrad, Bohne und Verpackung beeinflussen die Geschwindigkeit.",
    "effects": "Zu viel Restgas kann die Extraktion und Crema beeinflussen. Mit der Zeit nimmt das Gas ab; gleichzeitig verlieren Bohnen bei schlechter Lagerung Aroma.",
    "forWho": "Besonders wichtig für Espresso und für die Wahl des passenden Zeitpunkts nach dem Rösten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "storage",
    "cat": "Ernte & Frische",
    "title": "Lagerung",
    "short": "Licht, Sauerstoff, Wärme und Feuchtigkeit beschleunigen den Aromaverlust.",
    "meaning": "Lagerung beschreibt, wie gerösteter Kaffee zwischen Rösterei und Zubereitung aufbewahrt wird.",
    "how": "Kaffee sollte möglichst luftdicht, trocken, kühl und vor Licht geschützt aufbewahrt werden. Häufiges Öffnen bringt Sauerstoff und Feuchtigkeit an die Bohnen.",
    "effects": "Ungünstige Lagerung lässt Aromen schneller verblassen und kann Fremdgerüche begünstigen.",
    "forWho": "Für jeden Kaffeekäufer wichtig.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  }
];
BA_LEXICON_ENTRIES.push(...[
  {
    "id": "guatemala",
    "cat": "Herkunft",
    "title": "Guatemala",
    "short": "Anbaugebiete mit sehr unterschiedlichen Höhenlagen und Mikroklimata.",
    "meaning": "Guatemala produziert Arabica in mehreren Regionen, die sich durch Klima, Böden und Höhenlage unterscheiden.",
    "how": "Vulkanische Böden, Niederschläge, Schatten und regionale Höhenlagen prägen die Anbaubedingungen. Viele Kaffees werden gewaschen aufbereitet.",
    "effects": "Häufig werden Schokolade, Nuss, Karamell und je nach Region fruchtige oder würzige Noten beschrieben.",
    "forWho": "Für Menschen, die ausgewogene, süße und gelegentlich würzige Profile suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "indonesia",
    "cat": "Herkunft",
    "title": "Indonesien",
    "short": "Viele Inseln, Anbausysteme und besondere Aufbereitungsverfahren.",
    "meaning": "Indonesischer Kaffee stammt unter anderem von Sumatra, Java, Sulawesi und weiteren Inseln.",
    "how": "Klima, Inselregion, Varietät und traditionelle Verarbeitung unterscheiden sich stark. Auf Sumatra ist die halbtrockene Aufbereitung Giling Basah bekannt.",
    "effects": "Mögliche Eindrücke reichen von würzig, erdig und kräuterig bis zu Schokolade und reifen Früchten.",
    "forWho": "Für Menschen, die kräftige, würzige und weniger klassische Profile kennenlernen möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "pacas",
    "cat": "Varietät",
    "title": "Pacas",
    "short": "Eine kompakt wachsende natürliche Bourbon-Mutation aus El Salvador.",
    "meaning": "Pacas ist eine Arabica-Mutation der Bourbon-Linie, die in El Salvador entdeckt wurde.",
    "how": "Die kompakte Pflanzenform ermöglicht dichtere Pflanzungen. Pacas wird vor allem in Mittelamerika angebaut.",
    "effects": "Der Sortenname allein sagt wenig über den Geschmack aus. Region und Verarbeitung sind entscheidend.",
    "forWho": "Als Sortenangabe auf mittelamerikanischen Kaffees interessant.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "maragogipe",
    "cat": "Varietät",
    "title": "Maragogipe",
    "short": "Eine Arabica-Mutation mit besonders großen Bohnen und Blättern.",
    "meaning": "Maragogipe ist eine großbohnige Mutation aus der Typica-Linie, die in Brasilien entdeckt wurde.",
    "how": "Die Pflanzen und Bohnen sind auffällig groß. Ertrag und Anbaueigenschaften unterscheiden sich von vielen anderen Arabica-Varietäten.",
    "effects": "Es gibt keine verlässliche feste Geschmacksrichtung. Der konkrete Anbau und die Verarbeitung bestimmen das Profil.",
    "forWho": "Für Kaffeetrinker, die ungewöhnliche Varietäten entdecken möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "castillo",
    "cat": "Varietät",
    "title": "Castillo",
    "short": "Eine in Kolumbien entwickelte Arabica-Varietät mit verbesserter Krankheitsresistenz.",
    "meaning": "Castillo ist eine kolumbianische Züchtung, die aus der Caturra-Linie hervorging und auf Resistenz gegen wichtige Pflanzenkrankheiten selektiert wurde.",
    "how": "Sie wird in Kolumbien verbreitet angebaut und ist Teil der Bemühungen um stabile Ernten.",
    "effects": "Der Geschmack ist nicht pauschal minderwertig oder überlegen. Standort, Reife, Verarbeitung und Röstung entscheiden.",
    "forWho": "Hilfreich, um Sortennamen auf kolumbianischen Verpackungen einzuordnen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "catimor",
    "cat": "Varietät",
    "title": "Catimor",
    "short": "Eine Gruppe von Arabica-Linien aus der Kreuzung Caturra × Timor Hybrid.",
    "meaning": "Catimor bezeichnet eine Gruppe von Züchtungslinien, die Caturra mit dem Timor Hybrid kombinieren.",
    "how": "Ziel war unter anderem eine bessere Resistenz gegen Kaffeerost. Die Gruppe umfasst unterschiedliche Selektionen.",
    "effects": "Die Geschmacksqualität ist je nach Linie und Anbau sehr unterschiedlich; eine pauschale Bewertung ist nicht sinnvoll.",
    "forWho": "Für alle, die Züchtung und Pflanzengesundheit besser verstehen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "very-light-roast",
    "cat": "Röstung",
    "title": "Sehr helle Röstung",
    "short": "Eine sehr zurückhaltende Röstentwicklung mit wenig ausgeprägten Röstaromen.",
    "meaning": "Sehr helle Röstungen werden früh beendet und zeigen eine sehr helle Bohnenfarbe.",
    "how": "Der Röster muss die Bohne dennoch ausreichend entwickeln, damit sie nicht grasig, roh oder unangenehm sauer schmeckt.",
    "effects": "Ursprüngliche, florale und fruchtige Eindrücke können deutlich bleiben. Die Zubereitung verlangt häufig eine passende Extraktion.",
    "forWho": "Für Menschen, die feine und herkunftsbetonte Aromen suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "SCA",
      "ITC"
    ]
  },
  {
    "id": "medium-dark-roast",
    "cat": "Röstung",
    "title": "Mitteldunkle Röstung",
    "short": "Mehr Röstaromen als bei mittlerer Röstung, ohne zwingend sehr dunkel zu sein.",
    "meaning": "Mitteldunkel beschreibt einen Bereich zwischen mittlerer und dunkler Röstung. Es gibt keine weltweit einheitliche Grenze.",
    "how": "Die Röstung wird weiter entwickelt, sodass karamellige und röstige Eindrücke stärker hervortreten können.",
    "effects": "Häufig mehr Schokolade und Röstaromen sowie weniger deutlich wahrgenommene Säure. Das Ergebnis hängt vom Röstprofil ab.",
    "forWho": "Für Menschen, die einen kräftigeren, aber nicht extrem dunklen Stil bevorzugen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "SCA",
      "ITC"
    ]
  },
  {
    "id": "very-dark-roast",
    "cat": "Röstung",
    "title": "Sehr dunkle Röstung",
    "short": "Stark entwickelte Bohne mit sehr ausgeprägten Röstaromen.",
    "meaning": "Sehr dunkle Röstungen zeigen eine sehr dunkle Farbe und häufig eine ölige Oberfläche.",
    "how": "Die Bohnen werden weit entwickelt. Die Röstführung muss sorgfältig sein, damit keine dominanten verbrannten Noten entstehen.",
    "effects": "Röstaromen und Bitterkeit können deutlich dominieren; feine Herkunftsaromen treten oft zurück.",
    "forWho": "Für Menschen, die sehr kräftige, röstbetonte Kaffees mögen – sofern die Bitterkeit ausgewogen bleibt.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "SCA",
      "ITC"
    ]
  },
  {
    "id": "first-crack",
    "cat": "Röstung",
    "title": "First Crack – erster Knack",
    "short": "Ein hörbares Ereignis während der Röstung, wenn sich die Bohnenstruktur verändert.",
    "meaning": "Der First Crack ist eine Phase, in der Bohnen hörbar aufknacken. Dabei entweicht Wasserdampf und Gas; die Zellstruktur verändert sich.",
    "how": "Der Zeitpunkt hängt unter anderem von Bohnenfeuchte, Temperaturverlauf und Röstmaschine ab.",
    "effects": "Er markiert einen wichtigen Orientierungspunkt im Röstprozess, ist aber allein kein Qualitätsmerkmal.",
    "forWho": "Für alle, die Röstbeschreibungen und Röstprofile besser verstehen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "floral",
    "cat": "Aromaprofil",
    "title": "Florale Aromen",
    "short": "Eindrücke, die an Blüten wie Jasmin oder Orangenblüte erinnern.",
    "meaning": "Florale Aromen beschreiben Duft- und Geschmackseindrücke, die an Blüten erinnern.",
    "how": "Sie entstehen aus flüchtigen Aromastoffen und können durch Varietät, Anbau, Aufbereitung und Röstung beeinflusst werden.",
    "effects": "Wirken häufig fein, duftig und leicht. Sie sind nicht automatisch ein Zeichen für hohe Qualität.",
    "forWho": "Für Menschen, die elegante, feine und duftige Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Blüten"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "spice",
    "cat": "Aromaprofil",
    "title": "Gewürze",
    "short": "Aromen, die an Zimt, Nelke, Pfeffer oder andere Gewürze erinnern.",
    "meaning": "Würzige Noten sind sensorische Eindrücke, die an getrocknete oder frisch gemahlene Gewürze erinnern.",
    "how": "Sie können aus der Zusammensetzung des Rohkaffees und aus Röstreaktionen entstehen.",
    "effects": "Je nach Kaffee wirken sie warm, süßlich, herb oder pfeffrig. Die Beschreibung ist nicht mit zugesetzten Gewürzen gleichzusetzen.",
    "forWho": "Für Menschen, die warme, würzige und komplexe Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Gewürze"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "grain-malt",
    "cat": "Aromaprofil",
    "title": "Getreide und Malz",
    "short": "Eindrücke, die an Getreide, Brotkruste oder Malz erinnern.",
    "meaning": "Getreidige und malzige Noten beschreiben Aromen, die an Getreideprodukte oder Malz erinnern.",
    "how": "Sie können aus Rohkaffeeeigenschaften und Röstentwicklung entstehen. Sehr rohe oder unterentwickelte Noten können ähnlich wirken, sind aber anders zu bewerten.",
    "effects": "Malz kann angenehm süßlich und brotig sein. Deutlich rohe, grasige oder strohige Noten können auf eine unausgewogene Entwicklung hinweisen.",
    "forWho": "Für Menschen, die solche warmen, brotigen Eindrücke mögen; wer Getreidenoten nicht mag, kann sie gezielt meiden.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "avoided",
        "value": "Getreide"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "wood-tobacco",
    "cat": "Aromaprofil",
    "title": "Holz und Tabak",
    "short": "Herbe, trockene oder holzige Aromaeindrücke.",
    "meaning": "Diese Begriffe beschreiben Eindrücke, die an Holz, getrocknete Blätter oder Tabak erinnern.",
    "how": "Sie können aus Herkunft, Lagerung, Aufbereitung und Röstung hervorgehen. Eine holzige Note kann je nach Intensität angenehm oder störend sein.",
    "effects": "Leichte würzige Eindrücke können Komplexität geben; dominante trockene oder muffige Noten können auf Qualitäts- oder Lagerprobleme hinweisen.",
    "forWho": "Für Menschen, die herbe und würzige Profile mögen oder solche Noten vermeiden möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [
      {
        "field": "avoided",
        "value": "Holz"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "citrus-acidity",
    "cat": "Säure",
    "title": "Zitrusartige Säure",
    "short": "Frische, die an Zitrone, Limette oder Orange erinnert.",
    "meaning": "Zitrusartige Säure ist ein sensorischer Eindruck, der an Zitrusfrüchte erinnert.",
    "how": "Die Wahrnehmung entsteht aus dem Zusammenspiel von organischen Säuren und Aromastoffen.",
    "effects": "Kann frisch und lebendig oder bei starker Ausprägung spitz wirken. Der Eindruck hängt auch von Süße und Körper ab.",
    "forWho": "Für Menschen, die frische und zitrusartige Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "winey-acidity",
    "cat": "Säure",
    "title": "Weinartige Säure",
    "short": "Ein Säureeindruck, der an Wein oder vergorene Früchte erinnern kann.",
    "meaning": "Weinartige Säure beschreibt einen sensorischen Eindruck, der an Wein, Trauben oder fermentierte Früchte erinnert.",
    "how": "Fermentation, Fruchtzusammensetzung und Röstung können diesen Eindruck beeinflussen.",
    "effects": "Kann komplex und angenehm wirken, aber auch ungewohnt intensiv sein. Nicht jeder fermentierte Kaffee ist weinartig.",
    "forWho": "Für Menschen, die komplexe, lebendige und fermentierte Eindrücke mögen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "SCA",
      "ITC"
    ]
  },
  {
    "id": "mild-acidity",
    "cat": "Säure",
    "title": "Milde und zurückhaltende Säure",
    "short": "Ein weicher Säureeindruck, der nicht im Vordergrund steht.",
    "meaning": "Milde Säure bedeutet, dass die Frische im Gesamtgeschmack eher zurückhaltend wahrgenommen wird.",
    "how": "Rohkaffee, Röstgrad, Extraktion und die Balance mit Süße und Körper beeinflussen die Wahrnehmung.",
    "effects": "Kann rund und weich wirken. Eine geringe Säure bedeutet nicht automatisch bessere Verträglichkeit oder höhere Qualität.",
    "forWho": "Für Menschen, die wenig ausgeprägte Säure bevorzugen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "acidity",
        "value": "Gering"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "light-body",
    "cat": "Körper",
    "title": "Leichter Körper",
    "short": "Der Kaffee wirkt im Mund eher dünn oder leicht.",
    "meaning": "Ein leichter Körper beschreibt ein wenig vollmundiges, eher schlankes Mundgefühl.",
    "how": "Filterung, Getränkekonzentration, gelöste Stoffe und Bohnenmerkmale beeinflussen den Körper.",
    "effects": "Kann elegant und klar wirken, aber auch wässrig, wenn die Zubereitung nicht ausgewogen ist.",
    "forWho": "Für Menschen, die leichte und klare Kaffees mögen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "body",
        "value": "Leicht"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "full-body",
    "cat": "Körper",
    "title": "Voller Körper",
    "short": "Der Kaffee fühlt sich dicht und präsent im Mund an.",
    "meaning": "Voller Körper beschreibt ein kräftiges, gehaltvolles Mundgefühl.",
    "how": "Öle, gelöste Stoffe, Schwebstoffe und Getränkekonzentration tragen dazu bei.",
    "effects": "Kann cremig oder schwer wirken. Ein voller Körper ist nicht dasselbe wie hoher Koffeingehalt.",
    "forWho": "Für Menschen, die kräftige und gehaltvolle Kaffees bevorzugen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "body",
        "value": "Kräftig"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "creamy-body",
    "cat": "Körper",
    "title": "Cremiger Körper",
    "short": "Ein weiches, dichtes Mundgefühl, das an Sahne erinnert.",
    "meaning": "Cremig beschreibt die Textur des Kaffees, nicht den Zusatz von Milch oder Sahne.",
    "how": "Getränkekonzentration, Öle, feine Partikel und Zubereitung beeinflussen die wahrgenommene Cremigkeit.",
    "effects": "Kann weich und rund wirken. Espresso und ungefilterte Zubereitungen zeigen häufig mehr Textur.",
    "forWho": "Für Menschen, die ein weiches und vollmundiges Mundgefühl mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "syrupy-body",
    "cat": "Körper",
    "title": "Sirupartiger Körper",
    "short": "Ein besonders dichter, langsam wirkender Eindruck im Mund.",
    "meaning": "Sirupartig beschreibt ein sehr dichtes und viskoses Mundgefühl.",
    "how": "Hohe Getränkekonzentration und bestimmte gelöste Bestandteile können zu diesem Eindruck beitragen.",
    "effects": "Kann sehr voll und anhaltend wirken. Das ist nicht automatisch ein Qualitätsmerkmal und hängt stark von der Zubereitung ab.",
    "forWho": "Für Menschen, die sehr konzentrierte und körperreiche Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "sweetness-not-sugar",
    "cat": "Süße",
    "title": "Wahrgenommene Süße ist nicht zugesetzter Zucker",
    "short": "Süß wirkende Aromen entstehen nicht durch zugesetzten Haushaltszucker.",
    "meaning": "Wenn ein Kaffee nach Honig, Karamell oder Milchschokolade schmeckt, bedeutet das nicht, dass diese Zutaten enthalten sind.",
    "how": "Das Gehirn verbindet Aromastoffe und Geschmacksempfindungen mit bekannten Lebensmitteln. Säure und Bitterkeit beeinflussen die Wahrnehmung zusätzlich.",
    "effects": "Ein Kaffee kann süß wirken, obwohl sein tatsächlicher Zuckergehalt sehr gering ist.",
    "forWho": "Für alle, die Aromabeschreibungen auf Verpackungen richtig verstehen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "balanced-bitterness",
    "cat": "Bitterkeit",
    "title": "Ausgewogene Bitterkeit",
    "short": "Eine moderate Bitterkeit kann Schokolade und Röstaromen abrunden.",
    "meaning": "Ausgewogene Bitterkeit ist wahrnehmbar, dominiert den Kaffee aber nicht unangenehm.",
    "how": "Bitterkeit hängt von Rohkaffee, Röstung und Extraktion ab. Auch persönliche Gewöhnung beeinflusst die Bewertung.",
    "effects": "Kann Struktur und Tiefe geben. Ob sie angenehm ist, entscheidet der persönliche Geschmack.",
    "forWho": "Für Menschen, die kräftige, aber nicht harsche Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "bitterness",
        "value": "Ausgewogen"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "harsh-bitterness",
    "cat": "Bitterkeit",
    "title": "Harsche oder verbrannte Bitterkeit",
    "short": "Eine scharfe, trockene oder aschige Bitterkeit, die den Geschmack überlagert.",
    "meaning": "Harsche Bitterkeit wirkt unangenehm und bleibt häufig trocken oder aschig im Mund zurück.",
    "how": "Mögliche Ursachen sind sehr dunkle oder ungleichmäßige Röstung, schlechte Rohware oder eine unausgewogene Extraktion.",
    "effects": "Sie sollte nicht mit angenehmen Kakao- oder Röstaromen verwechselt werden. Die Ursache lässt sich nur im Zusammenhang beurteilen.",
    "forWho": "Für Menschen, die verbrannte oder aggressive Bitterkeit vermeiden möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [
      {
        "field": "avoided",
        "value": "Verbrannte Noten"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "mechanical-harvest",
    "cat": "Ernte & Frische",
    "title": "Maschinelle Ernte",
    "short": "Kaffeekirschen werden mit Maschinen oder mechanischen Hilfsmitteln geerntet.",
    "meaning": "Bei maschineller Ernte werden Früchte mechanisch von den Pflanzen gelöst. Je nach Technik können reife und unreife Kirschen gemeinsam geerntet werden.",
    "how": "Die Ernte wird anschließend sortiert und aufbereitet. Moderne Verfahren können die Auswahl reifer Früchte verbessern.",
    "effects": "Die Ernteart allein sagt nichts Sicheres über Qualität aus. Sortierung und Verarbeitung sind entscheidend.",
    "forWho": "Als Hintergrundinformation zu Produktionsweise und Kosten hilfreich.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "cherry-ripeness",
    "cat": "Ernte & Frische",
    "title": "Reifegrad der Kaffeekirschen",
    "short": "Reife Kirschen sind wichtig für eine gleichmäßige und hochwertige Rohware.",
    "meaning": "Der Reifegrad beschreibt, wie weit sich die Kaffeefrucht zum Erntezeitpunkt entwickelt hat.",
    "how": "Kirschen ändern während der Reifung ihre Farbe und chemische Zusammensetzung. Produzenten sortieren je nach Verfahren nach Reifegrad.",
    "effects": "Unreife oder überreife Früchte können unerwünschte Geschmacksnoten begünstigen. Sorgfältige Auswahl verbessert die Ausgangsqualität.",
    "forWho": "Hilfreich, wenn Produzenten Angaben zur selektiven Ernte machen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "green-coffee-storage",
    "cat": "Ernte & Frische",
    "title": "Lagerung von Rohkaffee",
    "short": "Auch ungeröstete Bohnen verändern sich während der Lagerung.",
    "meaning": "Rohkaffee wird nach der Aufbereitung gelagert und transportiert, bevor er geröstet wird.",
    "how": "Feuchtigkeit, Temperatur, Sauerstoff, Verpackung und Lagerdauer beeinflussen die Stabilität des Rohkaffees.",
    "effects": "Ungünstige Bedingungen können zu muffigen oder papierartigen Noten und zum Verlust frischer Eigenschaften führen.",
    "forWho": "Für alle, die Erntejahr und Rohkaffee-Frische besser einordnen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  }
]);
BA_LEXICON_ENTRIES.push(...[
  {
    "id": "costa-rica",
    "cat": "Herkunft",
    "title": "Costa Rica",
    "short": "Kaffee aus unterschiedlichen Höhenlagen und sorgfältig kontrollierten Aufbereitungen.",
    "meaning": "Costa Rica produziert vor allem Arabica in mehreren Regionen und Höhenlagen.",
    "how": "Kleine und mittlere Betriebe nutzen unterschiedliche Varietäten und Aufbereitungen. Honey-Verfahren sind im Land besonders bekannt geworden.",
    "effects": "Häufig werden klare Süße, Karamell, Frucht und ausgewogene Säure beschrieben; die Region und Verarbeitung entscheiden.",
    "forWho": "Für Menschen, die ausgewogene, süße und klare Profile suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "honduras",
    "cat": "Herkunft",
    "title": "Honduras",
    "short": "Ein bedeutendes mittelamerikanisches Anbauland mit vielfältigen Regionen.",
    "meaning": "Honduras produziert Kaffee in mehreren Gebirgsregionen mit unterschiedlichen Mikroklimata.",
    "how": "Höhenlage, Varietäten, Ernteauswahl und Aufbereitung prägen die einzelnen Lots.",
    "effects": "Häufig werden Schokolade, Nuss, Karamell und Frucht beschrieben. Das Spektrum ist breit.",
    "forWho": "Für Menschen, die ausgewogene und süß wirkende Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "peru",
    "cat": "Herkunft",
    "title": "Peru",
    "short": "Arabica aus vielen kleinbäuerlichen Anbaugebieten der Anden und des Amazonasgebiets.",
    "meaning": "Peru produziert überwiegend Arabica in unterschiedlichen Höhenlagen und Regionen.",
    "how": "Viele Betriebe arbeiten kleinbäuerlich; Klima, Schattenanbau, Varietäten und Aufbereitung variieren.",
    "effects": "Häufig werden milde, ausgewogene, nussige oder schokoladige Profile beschrieben; auch fruchtige Kaffees kommen vor.",
    "forWho": "Für Menschen, die eher ausgewogene und zugängliche Profile suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "vietnam",
    "cat": "Herkunft",
    "title": "Vietnam",
    "short": "Weltweit bedeutender Produzent von Canephora/Robusta, daneben auch Arabica.",
    "meaning": "Vietnam ist besonders für die Produktion von Canephora bekannt. Arabica wird ebenfalls in geeigneten Hochlandregionen angebaut.",
    "how": "Anbauformen, Ernte und Aufbereitung unterscheiden sich nach Region und Betrieb. Der Markt umfasst sowohl große Mengenware als auch sorgfältig verarbeitete Kaffees.",
    "effects": "Robusta aus Vietnam kann kräftig, würzig und körperreich wirken. Das ist keine pauschale Aussage über jede Bohne.",
    "forWho": "Für Menschen, die Robusta und kräftige Mischungen besser kennenlernen möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "conilon",
    "cat": "Varietät",
    "title": "Conilon",
    "short": "Eine wichtige brasilianische Canephora-Gruppe, die häufig als Robusta-Typ bezeichnet wird.",
    "meaning": "Conilon ist in Brasilien eine verbreitete regionale Bezeichnung für Canephora-Kaffee. Sie bezeichnet nicht zwingend eine einzelne genetisch klar abgegrenzte Sorte.",
    "how": "Die Pflanzen werden vor allem in warmen Anbaugebieten Brasiliens kultiviert. Züchtung und Klonselektion spielen eine wichtige Rolle.",
    "effects": "Kann kräftige, würzige und körperreiche Kaffees ergeben. Die Qualität variiert stark nach Genetik, Anbau und Verarbeitung.",
    "forWho": "Für Menschen, die Robusta- und Canephora-Kaffees besser verstehen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR",
      "ITC"
    ]
  },
  {
    "id": "kouillou",
    "cat": "Varietät",
    "title": "Kouillou",
    "short": "Eine historische Canephora-Gruppe, die in Teilen West- und Zentralafrikas verbreitet ist.",
    "meaning": "Kouillou (auch Kouilou oder Quillou) ist eine regionale Bezeichnung innerhalb von Coffea canephora. Der Name muss nicht für eine genetisch einheitliche Sorte stehen.",
    "how": "Die Gruppe ist Teil der genetischen Vielfalt von Canephora. Handelsbezeichnungen sind nicht immer genetisch präzise.",
    "effects": "Aus dem Namen allein lässt sich kein verlässliches Geschmacksprofil ableiten.",
    "forWho": "Als Hintergrundwissen zur Vielfalt von Robusta/Canephora interessant.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "nganda",
    "cat": "Varietät",
    "title": "Nganda",
    "short": "Eine traditionelle Canephora-Gruppe aus Zentralafrika.",
    "meaning": "Nganda ist eine traditionelle regionale Bezeichnung für Canephora-Pflanzen. Wie bei Conilon und Kouillou ist der Handelsname nicht automatisch eine präzise genetische Sortenbezeichnung.",
    "how": "Die Einordnung beschreibt genetische und botanische Vielfalt innerhalb von Coffea canephora.",
    "effects": "Ein bestimmtes Aroma kann daraus nicht zuverlässig vorhergesagt werden.",
    "forWho": "Für Nutzer, die die Vielfalt der Robusta-Kaffees kennenlernen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "apoata",
    "cat": "Varietät",
    "title": "Apoatã",
    "short": "Eine brasilianische Canephora-Selektion, die auch als Unterlage im Kaffeeanbau genutzt wird.",
    "meaning": "Apoatã ist eine brasilianische Canephora-Selektion, die als Unterlage im Kaffeeanbau genutzt werden kann. Sie ist nicht automatisch eine Bezeichnung für eine im Handel angebotene geröstete Bohnencharge.",
    "how": "Sie wird in Züchtung und Anbau eingesetzt; nicht jede Nennung bezeichnet eine kommerzielle Bohnenvarietät im engeren Sinn.",
    "effects": "Keine belastbare direkte Geschmacksprognose aus dem Namen allein.",
    "forWho": "Für fortgeschrittene Interessierte, die Robusta-Züchtungen und Anbau verstehen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  }
]);
BA_LEXICON_ENTRIES.push(...[
  {
    "id": "origin-overview",
    "cat": "Herkunft",
    "title": "Herkunft und Anbauregion",
    "short": "Land und Region liefern Hinweise, aber keine sichere Geschmacksbeschreibung.",
    "meaning": "Die Herkunft nennt das Land oder die konkrete Region, in der der Kaffee angebaut wurde.",
    "how": "Klima, Boden, Höhenlage, Varietät, Ernte, Aufbereitung und lokale Anbaupraxis unterscheiden sich selbst innerhalb eines Landes.",
    "effects": "Regionale Beschreibungen können typische Tendenzen zeigen. Sie dürfen nicht als Garantie für Schokolade, Frucht, Säure oder Körper verstanden werden.",
    "forWho": "Für alle, die Länder- und Regionsangaben auf Kaffeepackungen besser einordnen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "variety-overview",
    "cat": "Varietät",
    "title": "Varietät – was bedeutet das?",
    "short": "Eine Varietät beschreibt eine bestimmte genetische Linie oder kultivierte Form einer Kaffeeart.",
    "meaning": "Arabica und Canephora sind Kaffeearten. Innerhalb dieser Arten gibt es zahlreiche Varietäten und Züchtungslinien.",
    "how": "Varietäten entstehen durch natürliche Mutation, Selektion und gezielte Züchtung. Sie unterscheiden sich unter anderem in Wuchs, Ertrag, Reifezeit und Krankheitsresistenz.",
    "effects": "Genetik kann Eigenschaften der Pflanze und das Potenzial in der Tasse beeinflussen. Der konkrete Geschmack hängt aber stark von Standort, Ernte, Aufbereitung und Röstung ab.",
    "forWho": "Für alle, die Sortennamen wie Bourbon, Caturra oder SL28 verstehen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "processing-overview",
    "cat": "Aufbereitung",
    "title": "Aufbereitung – was geschieht nach der Ernte?",
    "short": "Die Aufbereitung trennt die Kaffeebohne von den Fruchtschichten und bereitet sie für die Lagerung vor.",
    "meaning": "Aufbereitung bezeichnet die Verarbeitung der geernteten Kaffeekirschen bis zum getrockneten Rohkaffee.",
    "how": "Je nach Verfahren werden Fruchthaut, Fruchtfleisch und Schleimschicht zu unterschiedlichen Zeitpunkten entfernt. Fermentation und Trocknung werden gesteuert.",
    "effects": "Die Verfahren können Aroma, Süße, Fruchtigkeit und Körper beeinflussen. Sie bestimmen den Geschmack aber nicht allein.",
    "forWho": "Besonders hilfreich, um Begriffe wie Washed, Natural, Honey oder Anaerobic zu verstehen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  }
]);
BA_LEXICON_ENTRIES.push({"id":"coffee-type-overview","cat":"Kaffeeart","title":"Kaffeearten und Mischungen","short":"Arabica und Canephora (Robusta) sind unterschiedliche Kaffeearten; Mischungen verbinden ihre Eigenschaften.","meaning":"Die beiden wichtigsten Kaffeearten im Handel sind Coffea arabica und Coffea canephora, die häufig Robusta genannt wird. Eine Mischung kombiniert Bohnen beider Arten oder unterschiedlicher Herkünfte.","how":"Röstereien wählen Arten und Anteile passend zum gewünschten Produkt. Mischungen können vor oder nach dem Rösten zusammengestellt werden.","effects":"Arabica enthält im Allgemeinen weniger Koffein als Canephora. Canephora kann kräftigen Körper und Würze beitragen. Das Verhältnis allein garantiert keinen bestimmten Geschmack.","forWho":"Für alle, die Prozentangaben wie 80 % Arabica und 20 % Robusta verstehen möchten.","confidence":"Gut belegt","mappings":[],"sources":["WCR","ITC"]});
BA_LEXICON_ENTRIES.push(...[
  {
    "id": "milk-chocolate",
    "cat": "Aromaprofil",
    "title": "Milchschokolade",
    "short": "Ein milder, runder Schokoladeneindruck mit süßlich-cremiger Anmutung.",
    "meaning": "Milchschokolade ist eine Aromabeschreibung. Sie bedeutet nicht, dass Milch oder Schokolade zugesetzt wurden.",
    "how": "Der Eindruck entsteht aus dem Zusammenspiel von Aromastoffen, Süßewahrnehmung, Körper und Röstentwicklung.",
    "effects": "Wirkt meist milder und süßer als Zartbitterschokolade. Die Wahrnehmung hängt von der Balance des Kaffees ab.",
    "forWho": "Für Menschen, die milde, runde und schokoladig-süße Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Milchschokolade"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "dark-chocolate",
    "cat": "Aromaprofil",
    "title": "Zartbitterschokolade",
    "short": "Ein kräftiger, kakaohaltiger Eindruck mit herber oder leicht bitterer Note.",
    "meaning": "Zartbitterschokolade beschreibt einen dunklen, herben Schokoladeneindruck ohne zugesetzte Schokolade.",
    "how": "Der Eindruck kann aus dem Rohkaffee und aus Röstreaktionen entstehen.",
    "effects": "Kann mit Kakao, Röstaromen und moderater Bitterkeit verbunden sein. Harsche oder verbrannte Bitterkeit ist davon zu unterscheiden.",
    "forWho": "Für Menschen, die kräftige, dunkle und wenig fruchtige Aromen bevorzugen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Zartbitterschokolade"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "nougat",
    "cat": "Aromaprofil",
    "title": "Nougat",
    "short": "Eine Kombination aus nussigen und schokoladig-süßen Eindrücken.",
    "meaning": "Nougat ist eine sensorische Beschreibung, die an eine Mischung aus gerösteten Nüssen und Schokolade erinnert.",
    "how": "Der Eindruck entsteht aus mehreren Aromastoffen und wird durch Süße, Körper und Röstung mitgeprägt.",
    "effects": "Wirkt häufig rund, warm und süßlich. Der Kaffee enthält dadurch nicht automatisch Nougat oder Zucker.",
    "forWho": "Für Menschen, die nussige und schokoladig-süße Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Nougat"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "almond",
    "cat": "Aromaprofil",
    "title": "Mandel",
    "short": "Ein milder, leicht süßlicher Nusseindruck.",
    "meaning": "Mandel beschreibt ein Aroma, das an rohe oder geröstete Mandeln erinnert.",
    "how": "Wie andere Nussaromen entsteht der Eindruck aus dem Zusammenspiel vieler Aromastoffe.",
    "effects": "Kann mild, marzipanartig oder leicht röstig wirken. Die Beschreibung sagt nichts über zugesetzte Zutaten aus.",
    "forWho": "Für Menschen, die milde, nussige Aromen bevorzugen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Mandel"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "vanilla",
    "cat": "Aromaprofil",
    "title": "Vanille",
    "short": "Ein weicher, süßlich-duftiger Eindruck, der an Vanille erinnert.",
    "meaning": "Vanille ist eine Aromabeschreibung und bedeutet nicht, dass Vanille zugesetzt wurde.",
    "how": "Vanilleartige Eindrücke können aus der Aromazusammensetzung des Kaffees und aus der Röstentwicklung hervorgehen.",
    "effects": "Wirkt häufig weich, süßlich und rund. Die Intensität kann sehr unterschiedlich sein.",
    "forWho": "Für Menschen, die weiche, süßlich wirkende Aromen mögen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [
      {
        "field": "wanted",
        "value": "Vanille"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "berries",
    "cat": "Aromaprofil",
    "title": "Beeren",
    "short": "Aromen, die an Erdbeeren, Himbeeren, Blaubeeren oder Johannisbeeren erinnern.",
    "meaning": "Beerenaromen umfassen unterschiedliche süße, säuerliche und manchmal intensive Fruchteindrücke.",
    "how": "Rohkaffee, Reife, Varietät, Aufbereitung und Röstung beeinflussen die Wahrnehmung.",
    "effects": "Kann von süß und reif bis frisch und säuerlich reichen. Beerenaroma ist nicht automatisch ein Zeichen für hohe Säure.",
    "forWho": "Für Menschen, die fruchtige und lebendige Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Beeren"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "stone-fruit",
    "cat": "Aromaprofil",
    "title": "Steinobst",
    "short": "Eindrücke, die an Pfirsich, Aprikose oder Pflaume erinnern.",
    "meaning": "Steinobst beschreibt fruchtige Aromen, die an Früchte mit einem harten Kern erinnern.",
    "how": "Die Aromawahrnehmung wird von Rohkaffee, Reife, Aufbereitung und Röstung beeinflusst.",
    "effects": "Kann saftig, süß, reif oder leicht säuerlich wirken. Die Beschreibung ist kein Versprechen für eine bestimmte Frucht.",
    "forWho": "Für Menschen, die reife, fruchtige und süße Eindrücke schätzen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Steinobst"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "citrus-aromas",
    "cat": "Aromaprofil",
    "title": "Zitrusfrüchte",
    "short": "Aromen, die an Zitrone, Limette, Orange oder Grapefruit erinnern.",
    "meaning": "Zitrusaromen sind Duft- und Geschmackseindrücke, die an Zitrusfrüchte erinnern.",
    "how": "Sie entstehen aus flüchtigen Aromastoffen und können zusammen mit einer frischen Säure wahrgenommen werden.",
    "effects": "Kann spritzig, frisch, süßlich oder herb wirken. Zitrusaroma und Säureintensität sind nicht dasselbe.",
    "forWho": "Für Menschen, die frische und zitrusartige Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Zitrusfrüchte"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "honey-aroma",
    "cat": "Aromaprofil",
    "title": "Honig",
    "short": "Ein süßlich-blumiger oder karamellartiger Eindruck, der an Honig erinnert.",
    "meaning": "Honig ist eine sensorische Beschreibung. Sie bedeutet nicht, dass Honig zugesetzt wurde.",
    "how": "Der Eindruck kann aus Aromastoffen und dem Zusammenspiel von Süße, Säure und Körper entstehen.",
    "effects": "Kann blumig, mild, karamellig oder fruchtig wirken. Der Eindruck ist von Kaffee zu Kaffee verschieden.",
    "forWho": "Für Menschen, die süßlich und weich wirkende Profile bevorzugen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Honig"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "tobacco",
    "cat": "Aromaprofil",
    "title": "Tabak",
    "short": "Ein trockener, würziger und manchmal leicht süßlicher Aromaeindruck.",
    "meaning": "Tabak beschreibt einen Geruchseindruck, der an getrocknete Tabakblätter erinnert. Er bedeutet nicht, dass Tabak enthalten ist.",
    "how": "Der Eindruck kann durch Rohkaffeeeigenschaften, Lagerung und Röstentwicklung beeinflusst werden.",
    "effects": "Kann dezent würzig und komplex wirken oder bei starker Ausprägung trocken und herb erscheinen.",
    "forWho": "Für Menschen, die herbe und würzige Aromen mögen; andere bevorzugen möglicherweise weniger davon.",
    "confidence": "Möglicher Einfluss",
    "mappings": [
      {
        "field": "avoided",
        "value": "Tabak"
      }
    ],
    "sources": [
      "SCA"
    ]
  }
]);
const BA_LEXICON_CATEGORIES=[...new Set(BA_LEXICON_ENTRIES.map(x=>x.cat))];
const BA_LEXICON_GROUPS=[
 {id:'coffee',title:'Kaffee verstehen',description:'Kaffeearten, Herkunft, Anbaugebiete und Varietäten.',categories:['Kaffeeart','Herkunft','Anbauhöhe','Varietät']},
 {id:'bean',title:'Vom Rohkaffee zur Bohne',description:'Ernte und Frische, Aufbereitung und Röstung.',categories:['Ernte & Frische','Aufbereitung','Röstung']},
 {id:'sensory',title:'Geschmack & Sensorik',description:'Aromen, Säure, Körper, Süße und Bitterkeit.',categories:['Aromaprofil','Säure','Körper','Süße','Bitterkeit']}
];
const BA_LEXICON_META={version:'1.0',updatedAt:'08.12.2026',editorialStatus:'Redaktionelle Fassung; fachliche Quellen je Eintrag dokumentiert.'};
const BA_LEXICON_SOURCES={WCR:{name:'World Coffee Research – Coffee Varieties Catalog',url:'https://worldcoffeeresearch.org/resources/coffee-varieties-catalog'},ITC:{name:'International Trade Centre – The Coffee Guide',url:'https://www.intracen.org/resources/publications/the-coffee-guide'},SCA:{name:'Specialty Coffee Association – Fachwissen und Sensorik',url:'https://sca.coffee/'}};
let baLexiconReturn={view:'beanHub',topic:'',field:'',scrollY:0};
let baLexiconPending=null;
let baLexiconFilter={q:'',cat:'',group:''};
function baLexEsc(v){return esc(String(v??''));}
function baLexiconGroupForCategory(cat){return BA_LEXICON_GROUPS.find(g=>g.categories.includes(cat))||null;}
function baLexiconGroupCard(g){
 const count=BA_LEXICON_ENTRIES.filter(x=>g.categories.includes(x.cat)).length;
 return '<button type="button" class="c" style="display:block;width:100%;text-align:left;margin:8px 0" data-a="ba-lexicon-open-group" data-group="'+g.id+'"><b>'+baLexEsc(g.title)+'</b><div class="m">'+baLexEsc(g.description)+'</div><div class="m">'+count+' Wissenseinträge in '+g.categories.length+' Themenbereichen</div></button>';
}
function baLexiconCategoryCard(cat){
 const count=BA_LEXICON_ENTRIES.filter(x=>x.cat===cat).length;
 return '<button type="button" class="c" style="display:block;width:100%;text-align:left;margin:8px 0" data-a="ba-lexicon-open-category" data-category="'+baLexEsc(cat)+'"><b>'+baLexEsc(cat)+'</b><div class="m">'+count+' Einträge</div></button>';
}
function baLexiconProfileOptions(x){
 const field=baLexiconReturn.field||'';
 // Säure, Körper, Süße und Bitterkeit werden im Kaffeewissen ausschließlich erklärt.
 // Die eigentliche Präferenz-Auswahl bleibt im persönlichen Einkaufsberater.
 if(['acidity','body','sweetness','bitterness'].includes(field)||['Säure','Körper','Süße','Bitterkeit'].includes(x.cat))return '';
 const isAroma=x.cat==='Aromaprofil'&&['mustHave','wanted','avoided'].includes(field);
 if(!field)return '';
 const options=[];
 BA_LEXICON_ENTRIES.filter(e=>e.cat===x.cat).forEach(e=>{
  (e.mappings||[]).forEach(m=>{
   const relevant=isAroma?['wanted','avoided'].includes(m.field):m.field===field;
   if(relevant&&!options.some(o=>o.value===m.value))options.push({value:m.value,source:e});
  });
 });
 if(!options.length)return '';
 const heading=isAroma?'Aromaprofile zur Auswahl':'Passende Profilwerte';
 const introText=isAroma?'Wähle ein oder mehrere Aromaprofile der Liste aus.':'Wähle einen passenden Profilwert aus, um ihn in das aufgerufene Geschmacksprofil zu übernehmen.';
 return '<section class="c" id="baLexProfileOptions"><h3>'+heading+'</h3><p class="m">'+introText+'</p>'+options.map(o=>'<div class="row" style="align-items:center;justify-content:space-between"><div style="min-width:0"><b>'+baLexEsc(o.value)+'</b><div class="m">'+baLexEsc(o.source.title)+'</div></div><button type="button" data-a="ba-lexicon-apply-option" data-value="'+baLexEsc(o.value)+'">Übernehmen</button></div>').join('')+'</section>';
}
function baLexiconHasProfileOrigin(){
 return ['mustHave','wanted','avoided','acidity','body','sweetness','bitterness'].includes(baLexiconReturn.field);
}
function baLexiconProfileReturnButton(){
 if(baLexiconReturn.view!=='beanAdviser'&&!baLexiconHasProfileOrigin())return '';
 return '<div class="row"><button type="button" class="p" data-a="ba-lexicon-return-profile">Zurück zur Auswahl im Geschmacksprofil</button></div>';
}
function baLexiconEntryBackButton(){
 if(baLexiconReturn.view==='beanAdviser'||baLexiconHasProfileOrigin())return '';
 const entry=BA_LEXICON_ENTRIES.find(x=>x.id===baLexiconReturn.topic);
 return entry?'<div class="row"><button type="button" class="p" data-a="ba-lexicon-back">Zurück zu '+baLexEsc(entry.cat)+'</button></div>':'';
}
function baLexiconContent(){
 const selected=BA_LEXICON_ENTRIES.find(x=>x.id===baLexiconReturn.topic)||null;
 if(selected)return baLexiconOverview(selected)+baLexiconDetail(selected)+(baLexiconPending?baLexiconConflictDialog():'')+baLexiconProfileOptions(selected)+baLexiconEntryBackButton()+baLexiconProfileReturnButton();
 let list=BA_LEXICON_ENTRIES.filter(x=>(!baLexiconFilter.group||baLexiconGroupForCategory(x.cat)?.id===baLexiconFilter.group)&&(!baLexiconFilter.cat||x.cat===baLexiconFilter.cat));
 if(baLexiconFilter.cat){
  const group=baLexiconGroupForCategory(baLexiconFilter.cat);
  const target=group?.title||'Wissensbereiche';
  return '<div class="m">Themenbereich: <b>'+baLexEsc(baLexiconFilter.cat)+'</b></div>'+baLexiconList(list)+'<div class="row"><button type="button" data-a="ba-lexicon-back">Zurück zu '+baLexEsc(target)+'</button></div>'+baLexiconProfileReturnButton();
 }
 if(baLexiconFilter.group){
  const group=BA_LEXICON_GROUPS.find(g=>g.id===baLexiconFilter.group);
  if(!group)return '';
  return '<h2><span>'+baLexEsc(group.title)+'</span></h2><p class="m">'+baLexEsc(group.description)+'</p>'+group.categories.filter(cat=>BA_LEXICON_ENTRIES.some(x=>x.cat===cat)).map(baLexiconCategoryCard).join('')+'<div class="row"><button type="button" data-a="ba-lexicon-back">Zurück zu den Wissensbereichen</button></div>'+baLexiconProfileReturnButton();
 }
 return '<h2><span>Wissensbereiche</span></h2>'+BA_LEXICON_GROUPS.map(baLexiconGroupCard).join('')+baLexiconProfileReturnButton();
}
function baLexiconView(){
 const intro='<h1>Kaffeewissen & Lexikon</h1><p class="m">Verständliches, fachlich eingeordnetes Kaffeewissen. Die Einträge erklären mögliche Zusammenhänge – sie versprechen keinen bestimmten Geschmack.</p>';
 const isSelected=!!BA_LEXICON_ENTRIES.find(x=>x.id===baLexiconReturn.topic);
 const profileReturn=(baLexiconReturn.view==='beanAdviser'||baLexiconHasProfileOrigin())?'<div class="row"><button type="button" class="p" data-a="ba-lexicon-return-profile">Zurück zur Auswahl im Geschmacksprofil</button></div>':'';
 const selectionHint=baLexiconReturn.view==='beanAdviser'&&['mustHave','wanted','avoided'].includes(baLexiconReturn.field)?'<p class="m">Wähle ein oder mehrere Aromaprofile der Liste aus.</p>':'';
 const note='<div class="c m"><b>Redaktioneller Hinweis</b><br>Die Wissensbasis ist lokal in Baristiq gespeichert und offline nutzbar. Redaktionelle Fassung '+baLexEsc(BA_LEXICON_META.version)+' · Stand '+baLexEsc(BA_LEXICON_META.updatedAt)+'. Die Aussagekraft ist bei jedem Eintrag gekennzeichnet. Quellen dienen als fachliche Grundlage; die Formulierungen sind bewusst vereinfacht.</div>';
 const content=baLexiconContent();
 return intro+(isSelected?content:profileReturn+selectionHint+content)+note;
}

function baLexiconList(list){
 if(!list.length)return '<div class="c m">Keine passenden Einträge gefunden.</div>';
 return list.map(x=>'<button type="button" class="c" style="display:block;width:100%;text-align:left;margin:8px 0" data-a="ba-lexicon-open-entry" data-id="'+x.id+'"><b>'+baLexEsc(x.title)+'</b><div class="m">'+baLexEsc(x.cat)+' · '+baLexEsc(x.short)+'</div></button>').join('');
}
function baLexiconOverview(x){const compact=x.cat==='Aromaprofil'?' style="padding:6px 12px;margin:6px 0"':'';return '<section class="c" id="baLexOverview"'+compact+'><h2'+(compact?' style="margin:4px 0"':'')+'><span>'+baLexEsc(x.title)+'</span></h2><div class="m">'+baLexEsc(x.cat)+' · Aussagekraft: <b>'+baLexEsc(x.confidence)+'</b></div><p'+(compact?' style="margin:6px 0 2px"':'')+'>'+baLexEsc(x.short)+'</p></section>';}
function baLexiconDetail(x){
 const informationOnly=['Säure','Körper','Süße','Bitterkeit'].includes(x.cat)||['acidity','body','sweetness','bitterness'].includes(baLexiconReturn.field);
 return '<details class="c" id="baLexDetail"><summary><b>'+(x.cat==='Aromaprofil'?'Weitere Informationen zum Aromaprofil':'Weitere Informationen')+'</b></summary><div style="padding-top:10px"><p><b>Was bedeutet das?</b><br>'+baLexEsc(x.meaning)+'</p><p><b>Wie entsteht das?</b><br>'+baLexEsc(x.how)+'</p><p><b>Welche Auswirkungen sind möglich?</b><br>'+baLexEsc(x.effects)+'</p><p><b>Für wen könnte das interessant sein?</b><br>'+baLexEsc(x.forWho)+'</p>'+
 (informationOnly?'<div class="m">Dieser Wissensbereich dient der Information. Deine persönliche Präferenz legst du im persönlichen Einkaufsberater fest.</div>':x.mappings?.length?'<div><b>Passende Auswahlmöglichkeiten</b><div class="m">Du kannst einzelne Vorschläge in dein Geschmacksprofil übernehmen. Bestehende Angaben werden nicht still überschrieben.</div>'+x.mappings.map((m,i)=>'<div class="row" style="align-items:center;justify-content:space-between"><span>'+baLexEsc(({mustHave:'Muss-Aromen',wanted:'Wunsch-Aromen',avoided:'Zu vermeidende Aromen',acidity:'Bevorzugte Säure',body:'Bevorzugter Körper',sweetness:'Bevorzugte Süße',bitterness:'Bevorzugte Bitterkeit'})[m.field]||m.field)+': '+baLexEsc(m.value)+'</span><button type="button" data-a="ba-lexicon-apply" data-entry="'+x.id+'" data-index="'+i+'">Übernehmen</button></div>').join('')+'</div>':'<div class="m">Dieser Eintrag dient zur fachlichen Orientierung und verändert dein Geschmacksprofil nicht automatisch.</div>')+
 '<div class="m"><b>Fachliche Grundlagen</b><br>'+x.sources.map(k=>'<a href="'+baLexEsc(BA_LEXICON_SOURCES[k].url)+'" target="_blank" rel="noopener">'+baLexEsc(BA_LEXICON_SOURCES[k].name)+'</a>').join('<br>')+'</div></div></details>';
}
function baLexiconOpen(topic,field){
 const returnView=v==='beanLexicon'?baLexiconReturn.view:v;
 baLexiconReturn={view:returnView||'beanHub',topic:topic||'',field:field||'',scrollY:window.scrollY};
 baLexiconFilter={q:'',cat:'',group:''};
 const entry=BA_LEXICON_ENTRIES.find(x=>x.id===topic);
 if(entry){baLexiconFilter.cat=entry.cat;baLexiconFilter.group=baLexiconGroupForCategory(entry.cat)?.id||'';}
 v='beanLexicon';render();setTimeout(()=>window.scrollTo(0,0),0);
}
function baLexiconConflictDialog(){return '<div class="c" role="dialog" aria-modal="true"><b>Angabe im Geschmacksprofil ändern?</b><p class="m">Für dieses Auswahlfeld ist bereits ein anderer Wert gespeichert. Möchtest du ihn durch den Lexikonvorschlag ersetzen?</p><div class="row"><button type="button" data-a="ba-lexicon-confirm">Ersetzen</button><button type="button" data-a="ba-lexicon-cancel">Nicht ändern</button></div></div>';}
function baLexiconApply(mapping){
 const d=ensureBeanAdviserData();if(!d.profile)d.profile={};const old=String(d.profile[mapping.field]||'');
 if(['mustHave','wanted','avoided'].includes(mapping.field)){
  const vals=old.split(/[;,\n]+/).map(x=>x.trim()).filter(Boolean);
  if(vals.some(x=>x.toLocaleLowerCase('de-DE')===mapping.value.toLocaleLowerCase('de-DE')))return;
  d.profile[mapping.field]=old?old+', '+mapping.value:mapping.value;save();return;
 }
 if(old&&old!==mapping.value){baLexiconPending=mapping;render();return;}
 d.profile[mapping.field]=mapping.value;save();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a^="ba-lexicon-"]');if(!b)return;const a=b.dataset.a;
 if(a==='ba-lexicon-hub-open'){baLexiconReturn={view:'beanHub',topic:'',field:'',scrollY:window.scrollY};baLexiconFilter={q:'',cat:'',group:''};baLexiconPending=null;v='beanLexicon';render();window.scrollTo(0,0);return;}
 if(a==='ba-lexicon-open-group'){baLexiconFilter.group=b.dataset.group||'';baLexiconFilter.cat='';baLexiconFilter.q='';baLexiconReturn.topic='';render();return;}
 if(a==='ba-lexicon-open-category'){baLexiconFilter.cat=b.dataset.category||'';baLexiconFilter.q='';baLexiconReturn.topic='';render();return;}
 if(a==='ba-lexicon-open-entry'){baLexiconReturn.topic=b.dataset.id||'';render();window.scrollTo(0,0);return;}
 if(a==='ba-lexicon-return-profile'&&(baLexiconReturn.view==='beanAdviser'||baLexiconHasProfileOrigin())){
  const back=baLexiconReturn;baLexiconPending=null;v='beanAdviser';render();
  setTimeout(()=>{window.scrollTo(0,back.scrollY||0);if(back.field)document.querySelector('[name="'+CSS.escape(back.field)+'"]')?.focus({preventScroll:true});},0);
  return;
 }
 if(a==='ba-lexicon-back'){
  if(baLexiconReturn.topic){baLexiconReturn.topic='';baLexiconPending=null;render();return;}
  if(baLexiconFilter.cat){baLexiconFilter.cat='';render();return;}
  if(baLexiconFilter.group){baLexiconFilter.group='';render();return;}
  const back=baLexiconReturn;baLexiconPending=null;v=back.view||'beanHub';render();
  setTimeout(()=>{window.scrollTo(0,back.scrollY||0);if(back.field&&v==='beanAdviser')document.querySelector('[name="'+CSS.escape(back.field)+'"]')?.focus({preventScroll:true});},0);return;
 }
 if(a==='ba-lexicon-apply'){const x=BA_LEXICON_ENTRIES.find(x=>x.id===b.dataset.entry);const m=x?.mappings?.[Number(b.dataset.index)];if(m)baLexiconApply(m);render();return;}
 if(a==='ba-lexicon-apply-option'){const value=b.dataset.value||'';if(value&&baLexiconReturn.field)baLexiconApply({field:baLexiconReturn.field,value});render();return;}
 if(a==='ba-lexicon-confirm'){if(baLexiconPending){const d=ensureBeanAdviserData();d.profile[baLexiconPending.field]=baLexiconPending.value;save();}baLexiconPending=null;render();return;}
 if(a==='ba-lexicon-cancel'){baLexiconPending=null;render();return;}
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="ba-lexicon-help"]');if(!b)return;baLexiconOpen(b.dataset.topic,b.dataset.field);});
