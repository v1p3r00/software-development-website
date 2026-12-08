---
title: "DarkMe RAT prešiel od zero-day chýb k obyčajným phishingovým e-mailom"
description: "Trojan na vzdialený prístup bol predtým spájaný so skupinou, ktorá útočila na obchodníkov a používateľov kryptomien."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-09-23 16:45
---

Trójsky kôň DarkMe na vzdialený prístup, ktorý sa predtým šíril cez zero-day zraniteľnosti proti finančným obchodníkom, sa vrátil v oveľa jednoduchšej kampani založenej na obyčajných phishingových e-mailoch. Bezpečnostná firma Huntress našla rovnaký malvér u dvoch svojich zákazníkov. Help Net Security o zisteniach informoval 23. septembra 2026.

## Od zero-day chýb k falošnému obrázku

DarkMe bol predtým spájaný so skupinou známou ako Water Hydra alebo DarkCasino, ktorá v roku 2024 využívala zero-day chyby vo Windows proti obchodníkom na forexe a používateľom kryptomien, ako zdokumentovali Trend Micro a SonicWall. Nová kampaň drahé exploity vynecháva. Obete dostanú e-mail s odkazom, ktorý sa tvári ako obrázok PNG, no v skutočnosti stiahne súbor image.pif.

Podľa analytikov Huntress to funguje preto, lebo moderné Windows spúšťajú súbory .pif ako program bez ohľadu na to, čo naznačuje prípona alebo čo ukazuje ikona. Spustenie súboru odštartuje reťaz sťahovaní, skriptov, volaní DLL a vkladania kódu.

## Hľadanie správnej obete

Zavádzače hľadajú na infikovanom počítači približne 329 aplikácií vrátane komunikačných aplikácií, kryptopeňaženiek, obchodných terminálov a klientov VPN. Huntress to nazýva obrátenou kontrolou sandboxu. Ak nenájde žiadny z týchto programov, malvér sa zastaví, čím sa vyhne testovacím počítačom výskumníkov. Na vhodnom cieli sa zachytí cez hodnoty v registri, zmapuje systém a technikou process hollowing načíta finálny náklad.

Tým je DarkMe, trójsky kôň na vzdialený prístup a krádež údajov napísaný vo Visual Basic 6. Cieli na kryptopeňaženky a vie robiť snímky obrazovky. Finálny príkazový riadok na jeho spustenie bol videný už v kampani z roku 2024, čo obrancom dáva užitočný bod na detekciu.

## Kto za tým stojí

Podľa Andrewa Brandta z Huntress firma nevie potvrdiť prepojenie s Water Hydra. Španielska lokalizácia v skompilovaných DLL naznačuje, že vývoj mohol prebiehať v Španielsku. Motív sa zdá byť finančný a útočníci cielia aj na deti ponukami Roblox Robux alebo kľúčov do Steamu. Obete sa presunuli od úzkej skupiny forexových obchodníkov k bežným firemným používateľom.

Podľa Brandta a Jamesa Northeyho kým staré phishingové triky fungujú, útočníci nemajú dôvod míňať drahé exploity.

## Ako sa brániť

Huntress zverejnila indikátory kompromitácie a návod na detekciu a vyčistenie. Organizácie by mali blokovať alebo označovať prílohy a stiahnuté súbory .pif a iné spustiteľné súbory a učiť zamestnancov, že ikona ani názov súboru neukazujú, čím súbor naozaj je.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/darkme-rat-phishing-email-hits-corporate-targets/), 23. septembra 2026
