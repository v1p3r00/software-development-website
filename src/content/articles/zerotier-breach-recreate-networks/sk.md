---
title: "Prienik do ZeroTier: zákazníci majú vytvoriť nové siete a obnoviť viacfaktorové overenie"
description: "Útočníci mali prístup do systémov firmy od 18. do 22. decembra. Ohrozené mohli byť aj kľúče na riadenie sietí, ich krádež však potvrdená nie je."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, security]
date: 2027-01-01 07:28
image: /articles/zerotier-breach-recreate-networks/share-sk.jpg
---

ZeroTier vyzval zákazníkov, aby si vytvorili nové siete a presunuli do nich svoje zariadenia. Služba spája počítače do virtuálnych súkromných sietí. Podľa predbežných zistení mali útočníci od 18. do 22. decembra 2026 prístup do interných systémov firmy. Bezpečnostné oznámenie vyšlo 25. decembra.

Najväčšiu obavu vyvolávajú kľúče, ktorými sa riadia siete zákazníkov. ZeroTier nevie potvrdiť, či sa k nim útočníci dostali, a nemá dôkaz, že by sa to stalo.

## Čo sa stalo

ZeroTier zaznamenal neoprávnenú aktivitu 21. decembra. Predpokladá, že útočníci využili chybu nultého dňa, teda chybu neznámu výrobcovi, v platforme Legacy Central. Je to staršie webové rozhranie na správu sietí. Podrobnosti o chybe firma nezverejnila.

Podľa firmy sa útočníci dostali k týmto častiam alebo sa na ne zamerali:

- interná sieť a databázy
- obmedzené množstvo fakturačných údajov
- možno aj úložiská zdrojového kódu

Medzi zasiahnutými službami sú Legacy Central Dashboard, Controller Pool, Identity Management a New Central Dashboard. ZeroTier neuviedol, koľkých zákazníkov sa incident týka ani kto za útokom stojí.

## Prečo záleží na kľúčoch

V sieti ZeroTier rozhoduje riadiaci prvok o tom, ktoré zariadenia sa môžu pripojiť a aké nastavenia dostanú. Mnohí zákazníci používajú ten, ktorý prevádzkuje priamo ZeroTier. Kto má jeho kľúč, mohol by zmeniť nastavenia siete a pridať cudzie zariadenie.

Také zariadenie by už bolo vnútri súkromnej siete a mohlo by sa dostať k súborovým serverom, kamerám alebo vzdialeným plochám. ZeroTier uvádza, že dôkazy o neoprávnených zmenách sietí nenašiel.

Siete vytvorené po zverejnení oznámenia už používajú nové kľúče. Preto firma odporúča presun a nestačí iba zmeniť heslo.

## Čo zasiahnuté nebolo

Incident sa podľa ZeroTier netýka týchto častí:

- koreňových serverov firmy, ktoré pomáhajú zariadeniam nájsť sa navzájom
- riadiacich prvkov, ktoré si zákazníci prevádzkujú sami
- softvéru ZeroTier One a protokolu
- produktu ZeroTier Quantum
- šifrovanej prevádzky v sieťach

Prenos medzi zariadeniami je šifrovaný medzi koncovými bodmi, takže ho podľa firmy nemôže čítať nikto zvonka. Riziko sa preto týka najmä toho, kto sa môže do siete pripojiť.

## Ako firma reagovala

ZeroTier vymenil prístupové údaje a bezpečnostné kľúče, opravil chybu, nasadil nové servery a posilnil monitorovanie. Chce prizvať externých forenzných odborníkov a informovať orgány činné v trestnom konaní. Zákazníkov, ktorých údaje mohli byť zasiahnuté, osloví priamo.

## Čo to znamená pre vašu firmu

Malé firmy používajú nástroje ako ZeroTier na prístup k serveru v kancelárii z domu alebo na prepojenie pobočiek. Ak svoju sieť spravujete cez službu ZeroTier, nečakajte na osobnú správu.

1. **Urobte si zoznam** sietí, členov, trás a prístupových pravidiel. Nastavenia si uložte skôr, než niečo zmeníte.
2. **Vytvorte novú sieť** a zariadenia presúvajte po skupinách. Začnite tým, ku ktorému sa dostanete aj fyzicky, aby ste si nezablokovali vzdialený server.
3. **Skontrolujte každého člena** starej siete. Odstráňte neznáme zariadenia a správcov a hľadajte zmenené nastavenia.
4. **Obnovte viacfaktorové overenie** a zaregistrujte ho nanovo. Ak ste ho nemali, zapnite ho.
5. **Starú sieť vymažte,** keď od nej už nič nezávisí.

Pozrite sa aj na to, čo by mohlo otvoriť novo pripojené zariadenie. Zdieľané súbory, routery a vzdialené plochy potrebujú vlastné heslá aj v súkromnej sieti. Tá má byť iba jednou vrstvou ochrany a dôležité systémy musia samy overovať, kto sa pripája.

Opatrne pristupujte k faktúram a správam, ktoré spomínajú ZeroTier. Zasiahnuté boli aj fakturačné údaje a podvod s nimi môže pôsobiť dôveryhodnejšie. Službu otvárajte zadaním adresy, nie cez odkaz v e-maile.

Firiem s vlastným riadiacim prvkom sa problém s kľúčmi podľa ZeroTier netýka. Kontrola zoznamu členov však trvá pár minút a oplatí sa aj im.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html), [CyberInsider](https://cyberinsider.com/zerotier-data-breach-network-security/)
