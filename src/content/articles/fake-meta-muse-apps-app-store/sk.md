---
title: "Päť falošných aplikácií Meta Muse v App Store kradlo účty na Facebooku napriek dvojfaktorovému overeniu"
description: "Výskumník našiel päť iOS aplikácií, ktoré sa vydávali za AI agenta Meta Muse a po schválení Apple kradli relácie na Facebooku. Všetky sú už stiahnuté."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Päť smartfónov vedľa seba"
coverCredit: "Foto: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-správy, bezpečnosť, meta]
date: 2026-12-20 07:39
image: /articles/fake-meta-muse-apps-app-store/share-sk.jpg
---

Päť aplikácií pre iPhone, ktoré sa vydávali za AI agenta Muse od spoločnosti Meta, prešlo kontrolou v Apple App Store a následne slúžilo na prevzatie účtov na Facebooku, a to aj pri zapnutom dvojfaktorovom overení (2FA). Aplikácie zdokumentoval bezpečnostný výskumník Hussein Saleh v správe zverejnenej 17. decembra, o zisteniach 19. decembra informoval portál The Hacker News. V čase vydania článku boli všetky aplikácie z App Store odstránené.

## O ktoré aplikácie ide

Podľa Salehovho výskumu išlo o týchto päť aplikácií s identifikátormi:

- Muse Agent - Advertisers (com.elinorfairmont.museagentchatads)
- Agen AI - Profit Tracker (com.dragon.agenprofit)
- Business Manager Pilot AI (com.businesspopup.pilot)
- Muse: AI Agent - AI Assistant (com.muse.companion)
- Muse Ai Prompt Helper: Agent (com.nine.mice.assistant)

Všetkých päť beží na rovnakom serverovom zázemí. Saleh upozorňuje, že platený výsledok vyhľadávania pre výrazy ako „Muse“, „Facebook“ alebo „ads manager“ mohol byť práve jednou z týchto aplikácií, s logom Meta Muse, no od iného vydavateľa než Meta.

## Ako útok funguje

Počas kontroly vyzerala každá aplikácia ako neškodný AI nástroj. Po schválení ju vzdialený server prepol na prihlasovaciu obrazovku Meta. Prevádzkovatelia tak mohli meniť správanie aplikácie v reálnom čase bez ďalšej kontroly v App Store. Aplikácia si z externého servera stiahla prihlasovací balík Facebooku a otvorila skutočnú prihlasovaciu stránku Facebooku v okne vstavaného prehliadača.

Keď sa obeť prihlásila, relácia bola zachytená a odoslaná na server prevádzkovateľa. Útočník tak získal aktívnu reláciu bez hesla aj bez novej výzvy 2FA. „Dvojfaktorové overenie to nezastaví, pretože je spotrebované skôr, než je relácia ukradnutá,“ píše Saleh. Cez prevzatý účet mohli útočníci získať prístup k stránkam na Facebooku, reklamným účtom a rozpočtom aj k prepojeným účtom na Instagrame a WhatsAppe cez Centrum účtov.

Podľa Saleha sa za aktivitou zrejme skrýva priemyselná phishingová služba. Prevádzkovatelia sa zaregistrujú, pridajú aplikáciu podľa identifikátora, nahrajú hostovanú obrazovku a zapnú ju z centrálneho panela. Administrátorské rozhranie je vo vietnamčine a aplikácie majú vietnamské mená predajcov, čo naznačuje možné prepojenie s Vietnamom. Potvrdené to nie je.

## Druhá vlna za mesiac

Prípad nadväzuje na predchádzajúcu kampaň, ktorú odhalil ten istý výskumník. Podľa 9to5Mac Saleh v správe z 1. decembra opísal 19 aplikácií, ktoré sa vydávali za Meta Ads Manager a boli v App Store od 18. do 30. novembra. Dve z nich sa vo výsledkoch vyhľadávania zobrazovali ako platená reklama nad oficiálnymi aplikáciami Meta. Aj tie načítavali skutočnú prihlasovaciu stránku Facebooku vo vstavanom prehliadači a zachytávali autentifikačné cookies napriek 2FA. Apple všetkých 19 aplikácií odstránil 2. decembra, deň po zverejnení správy.

9to5Mac tiež pripomína, že Apple v októbri 2026 upravil pravidlá App Review proti aplikáciám typu „bait-and-switch“, ktoré po schválení menia funkciu, a že bezpečnostný tím Apple v auguste 2025 uzavrel staršie Salehovo hlásenie s tým, že škodlivé aplikácie nespadajú do jeho pôsobnosti. Článok The Hacker News neobsahuje vyjadrenie Apple ani Meta k aplikáciám Muse.

## Čo majú robiť používatelia

Kto si niektorú z uvedených aplikácií nainštaloval, mal by ju okamžite odstrániť, z dôveryhodného zariadenia sa odhlásiť zo všetkých ostatných relácií a zmeniť heslo. Saleh upozorňuje, že samotná zmena hesla nemusí stačiť, preto je dôležité ukončiť aktívne relácie.

## Čo to znamená pre vašu firmu

Hlavným cieľom útoku sú firemné účty: stránky na Facebooku, reklamné účty s rozpočtom a prepojené profily na Instagrame a WhatsAppe. Cez prevzatý marketingový účet je možné minúť reklamný rozpočet, zverejňovať podvody v mene značky alebo firmu odstrihnúť od vlastných zákazníckych kanálov. Prípad zároveň ukazuje, že 2FA nechráni pred krádežou relácie, ak sa používateľ prihlási cez škodlivú aplikáciu.

Firmy by mali upozorniť pracovníkov, ktorí spravujú sociálne siete a reklamu, aby používali len oficiálne aplikácie Meta alebo webové rozhranie a pred inštaláciou kontrolovali meno vydavateľa. Pravidelná kontrola aktívnych relácií a administrátorských rolí v nastaveniach Meta Business a obmedzenie plných práv k reklamným účtom znižujú škody, ak dôjde ku kompromitácii jedného prihlásenia.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/five-fake-meta-muse-apps-on-apples-app.html), [9to5Mac](https://9to5mac.com/2026/12/02/apple-pulls-19-fake-meta-ads-manager-apps-from-the-app-store-following-security-investigation/)
