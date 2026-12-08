---
title: "Britský AI Security Institute testoval útočné schopnosti Claude Mythos Preview"
description: "Prekonáva staršie modely, no sám spoľahlivo neprenikne do chránených sietí."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, AI, výskum]
date: 2026-04-14 18:15
---

Britský inštitút pre bezpečnosť AI (AISI) otestoval model Claude Mythos Preview od Anthropicu a zistil, že jeho schopnosti v oblasti kybernetických útokov prevyšujú všetky doteraz dostupné modely. Inštitút však našiel aj jasné limity: model zatiaľ nedokáže spoľahlivo a samostatne napadnúť dobre bránené siete. Help Net Security o výsledkoch informoval 14. apríla 2026.

## Čo AISI testoval

Inštitút model preveril na úlohách typu capture-the-flag (CTF) a viackrokových scenároch útokov. Na expertných úlohách CTF podľa AISI Mythos Preview uspeje v 73 percentách prípadov. Podľa AISI pred aprílom 2025 nedokázal takéto úlohy zvládnuť žiadny model.

Najťažším testom bol „The Last Ones“ (TLO), simulovaný 32-krokový útok na firemnú sieť od úvodného prieskumu po úplné ovládnutie. AISI odhaduje, že ľudský expert by naň potreboval asi 20 hodín. Mythos Preview bol prvým modelom, ktorý ho zvládol od začiatku do konca, a to v 3 z 10 pokusov.

## Limity

AISI upozornil, že testovacie prostredie bolo jednoduchšie než väčšina skutočných sietí. Neboli v ňom aktívni obrancovia, obranné nástroje ani dôsledky za spustenie poplachov. Podľa inštitútu preto nemožno s istotou povedať, či by Mythos Preview dokázal napadnúť dobre bránené systémy.

Testy však ukazujú, že model dokáže samostatne napadnúť malý, slabo chránený systém, keď už útočník získal počiatočný prístup. AISI organizáciám radí sústrediť sa na základy: inštalovať bezpečnostné aktualizácie, kontrolovať prístup, bezpečne konfigurovať systémy a viesť záznamy.

## Obmedzené vydanie od Anthropicu

Anthropic predstavil Claude Mythos Preview začiatkom apríla 2026. Podľa firmy model veľmi dobre nachádza prehliadnuté chyby a zraniteľnosti v operačných systémoch, softvéri, webových aplikáciách a kryptografických knižniciach. Keďže by ho zločinci mohli použiť na hľadanie zraniteľností nultého dňa a tvorbu exploitov, Anthropic ho verejne nevydá.

Namiesto toho spustil Project Glasswing, výberový program, ktorý dáva skorý prístup veľkým technologickým, bezpečnostným a finančným firmám, Linux Foundation a 40 organizáciám, ktoré vytvárajú alebo udržiavajú kritickú softvérovú infraštruktúru. Cieľom je, aby obrancovia našli a opravili chyby skôr, než útočníci získajú podobné nástroje.

Anthropic tiež upozornil, že záplatovanie sa musí zrýchliť. Podľa firmy musia používatelia a správcovia softvéru skrátiť čas do nasadenia bezpečnostných aktualizácií.

## Prečo na tom záleží

Výsledky AISI poskytujú nezávislé meranie útočných kybernetických schopností špičkového modelu. Ukazujú silný výkon pri štruktúrovaných úlohách a zároveň to, ako veľmi záleží na podmienkach testu: siete s aktívnymi obrancami neboli súčasťou hodnotenia.

Písali o tom aj: [Anthropic red team blog](https://red.anthropic.com/2026/mythos-preview/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/04/14/claude-mythos-test-attack-capabilities-limits/), 14. apríla 2026
