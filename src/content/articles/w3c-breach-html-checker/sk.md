---
title: "Útočník prenikol do W3C cez validátor HTML, organizácia zrušila heslá všetkých účtov"
description: "Kritická chyba v Nu HTML Checker otvorila cestu k hašom hesiel, pošte aj zdrojovému kódu. Kto nástroj prevádzkuje, mal by nainštalovať verziu 26.12.22."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, security, web-development]
date: 2026-12-24 07:43
image: /articles/w3c-breach-html-checker/share-sk.jpg
---

Neznámy útočník prenikol 19. decembra cez verejný validátor HTML do systémov organizácie W3C, ktorá vyvíja webové štandardy. Medzi internými servermi sa pohyboval približne 32 hodín. W3C incident zverejnila 21. decembra a resetovala heslá všetkých účtov W3C.

## Ako útok prebiehal

Vstupnou bránou bol Nu HTML Checker, program s otvoreným zdrojovým kódom, na ktorom validátor beží. Útočník cez chybu v ňom spúšťal príkazy na serveroch W3C. Pomocou nájdených kľúčov SSH a hesiel sa dostal do ďalších systémov. Získal aj prístupové údaje, o ktoré sa opierajú konfiguračné a zálohovacie systémy.

Dňa 20. decembra prišlo upozornenie na prístupový token, ktorý W3C nevytvorila. Tím potom odstavil dotknuté služby, zneplatnil ukradnuté kľúče a zablokoval adresy útočníka. Od 20. decembra 17:40 nášho času W3C podľa vlastných slov nezaznamenala žiadnu jeho aktivitu.

## Čo bolo prístupné

Za vyzradené považuje W3C všetko, čo mohol útočník čítať. Patria sem:

- hašované heslá účtov W3C, ktoré boli aj skopírované
- interné databázy so záznamami o členoch a účastníkoch
- pošta zamestnancov a správnej rady, niektoré schránky boli prečítané alebo skopírované
- interné dokumenty, požiadavky na podporu, zdrojový kód a konfigurácia

Heslá neboli uložené v čitateľnej podobe, haše sa však dajú lámať aj mimo systémov W3C. Koľko účtov alebo schránok je zasiahnutých, organizácia neuviedla.

V pošte útočník hľadal výrazy súvisiace s platbami, bankami a kryptomenami, čo naznačuje finančný motív. Dôkazy o zneužití dát zatiaľ W3C nemá. Overila aj špecifikácie a zverejnené dokumenty a zistila, že žiadny z nich nebol zmenený.

## Chyba sa týka aj iných

Nu HTML Checker sa dá prevádzkovať aj na vlastnom serveri, takže problém presahuje W3C. Chyba je označená ako kritická so skóre CVSS 9,8 a na jej zneužitie netreba prihlásenie. Eviduje sa ako GHSA-h42g-x9f9-rgvr a číslo CVE nemá.

Služba prijala kontrolnú schému z ľubovoľnej adresy uvedenej v požiadavke. Špeciálne pripravená schéma potom mohla spustiť systémové príkazy alebo čítať súbory na serveri. Verzia 26.12.22 dieru zatvára. Prijíma iba schémy načítané pri štarte a formát Schematron už nepodporuje.

Webové služby spustené z vnu.jar, vnu.war, balíka npm alebo obrazu Docker podľa The Hacker News umožňovali spúšťanie príkazov. Pri balíku Maven v predvolenom nastavení sa dali čítať súbory, príkazy však systém odmietol. Verzia pre príkazový riadok sama osebe zasiahnutá nie je, pokiaľ jej iný program neposiela adresy schém od nedôveryhodných používateľov.

## Čo bude nasledovať

Validátor HTML zostáva mimo prevádzky, kým nebude opravený a lepšie oddelený od ostatných systémov. W3C preventívne pozastavila aj päť ďalších služieb vrátane validátora CSS a nástroja na kontrolu odkazov. Vymieňa prístupové údaje, začala informovať úrady a po skončení vyšetrovania sľubuje podrobnejšiu správu.

## Čo to znamená pre vás

Ak máte účet W3C, nastavte si nové heslo na oficiálnej stránke na obnovu účtu. Zmeňte ho aj všade inde, kde ste použili to isté. Pozor na e-maily, ktoré vyzerajú ako od W3C a žiadajú súrnu platbu alebo oznamujú nové číslo účtu, hoci by citovali skutočnú komunikáciu. W3C od vás nikdy nebude e-mailom pýtať heslo.

Ak nástroj prevádzkujete ako webovú službu, ešte dnes ho aktualizujte na verziu 26.12.22 a počítajte s tým, že server mohol byť napadnutý. Vymeňte všetky prístupové údaje, ktoré mohol čítať používateľský účet programu. Čistý prístupový záznam nie je dôkazom bezpečia, lebo obsah požiadaviek POST v ňom často chýba.

Ak váš vývojový proces využíva verejný validátor W3C, zatiaľ rátajte s chybami. Nahradiť ho môže lokálna aktualizovaná verzia pre príkazový riadok.

Zdroje: [W3C](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/), [The Hacker News](https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html)
