---
title: "Egy tucat kínai nyelvű adathalász szolgáltatást vizsgált a Google"
description: "A lemásolt szervezetek szinte mind Kínán kívüliek."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-05-26 17:45
---

A Google fenyegetésfelderítő csapata egy tucat aktív, kínai nyelvű adathalász szolgáltatást (phishing-as-a-service, PhaaS) elemzett, és azt találta, hogy ezek szinte soha nem Kínát célozzák. A Help Net Security 2026. május 26-án számolt be a Google Threat Intelligence Group (GTIG) vizsgálatáról. A szolgáltatások által utánzott szervezetek szinte mind Kínán kívüliek.

## Szolgáltatóipar a csaláshoz

A phishing-as-a-service azt jelenti, hogy a bűnözők kész csomagokat bérelnek ahelyett, hogy maguk építenék meg őket. Az üzemeltető bankokat, futárcégeket vagy állami hivatalokat másoló hamis weboldalakat ad, valamint eszközöket az üzenetküldéshez és a lopott adatok gyűjtéséhez. Az ügyfelek fizetnek a hozzáférésért, és maguk futtatják a kampányaikat. A Google szerint a Telegram az ilyen szolgáltatások gyakori hirdetési csatornája.

## A jelszólopástól az élő elfogásig

A GTIG egyértelmű változást látott a csomagok működésében. A régebbi adathalászat egyszerűen összegyűjtötte a jelszavakat későbbi felhasználásra. Az újabb szolgáltatások valós időben fogják el az adatokat. Élő adminfelületek mutatják az üzemeltetőknek, mit gépel az áldozat, így az egyszer használatos kódok azonnal elfoghatók és felhasználhatók, ami kijátssza a többfaktoros hitelesítést.

Az üzemeltetők a digitális tárcák kártyaregisztrációjával is visszaélnek: az áldozat bankkártyáját egy általuk birtokolt eszköz tárcájához adják hozzá. Az áldozatok eléréséhez egyre gyakrabban használnak RCS-t és iMessage-et, amelyek megkerülik a mobilszolgáltatók SMS-szűrőit. A Google szerint a cél az áldozatok pénzügyi fiókjai feletti közvetlen, jogosulatlan irányítás.

## Darcula és YY Lai Yu

A jelentés több szolgáltatást is kiemel. A Darcula, amelyet a Google az UNC5814 néven követett csoporthoz köt, a rögzített sablonokat MI-alapú oldalgenerátorokra és böngészőautomatizáló eszközökre, például a Puppeteerre cserélte. Így minden adathalász oldal kicsit más, és egyszerű mintázatokkal nehezebb blokkolni őket.

A 2024-ben megjelent YY Lai Yu 119 országban támogat adathalász kampányokat, és erősen Japánra összpontosít. 2025 vége óta több mint 400 sablont kínál. Csalijai között vannak hűségpontok és jutalmak, villamosenergia-támogatás, tömegközlekedés, fizetési appok, webáruházak és játékok. Oldalai emberi ellenőrzést kérő képernyőt mutatnak, hogy kizárják a biztonsági kutatók automatikus szkennereit.

A GTIG automatizált adathalász infrastruktúrát is megfigyelt, amely Amerikát, Európát, Ausztráliát és a Közel-Keletet célozza.

## Mit tehetnek a felhasználók

A csalik egybevágnak azokkal a kifizetetlen útdíjakról, elmaradt csomagokról vagy lejáró hűségpontokról szóló üzenetekkel, amelyeket sokan kapnak. Mivel ezek a csomagok megkerülhetik az egyszer használatos kódokat, a legbiztonságosabb az, ha az ilyen üzenetekben egyáltalán nem kattintanak a linkre, hanem közvetlenül a bank, a szolgáltató vagy a bolt alkalmazását nyitják meg. A jelkulcsok (passkey) és a hardveres biztonsági kulcsok, amelyek nem weboldalba gépelt kódokra épülnek, ellenállnak az ilyen valós idejű elfogásnak.

Erről írt még: [Google Threat Intelligence](https://cloud.google.com/blog/topics/threat-intelligence/chinese-language-phishing-services)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/05/26/chinese-language-phishing-services/), 2026. május 26.
