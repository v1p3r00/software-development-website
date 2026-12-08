---
title: "GitHub Dependabot môže s aktualizáciou balíkov počkať"
description: "Odklad dáva čas odhaliť škodlivé vydania ako pri útoku na npm balíky chalk a debug v roku 2025."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, vývoj, open source]
date: 2026-07-27 07:15
---

Dependabot od GitHubu teraz po vydaní balíka čaká aspoň tri dni, kým otvorí pull request na aktualizáciu verzie. O zmene 27. júla 2026 písal Help Net Security. GitHub predvolenú čakaciu dobu oznámil vo svojom zozname zmien 14. júla 2026 ako obranu proti útokom na dodávateľský reťazec, pri ktorých útočníci zverejňujú infikované verzie populárnych balíkov.

## Čo sa zmenilo

Dependabot je vstavaný nástroj GitHubu, ktorý udržiava závislosti projektu aktuálne tak, že pri vydaní novej verzie otvorí pull request. Doteraz ho mohol otvoriť pár minút po vydaní. Pri novom predvolenom nastavení musí byť vydanie staré aspoň tri dni, kým ho Dependabot navrhne ako bežnú aktualizáciu verzie.

Projekty môžu okno zmeniť voľbou cooldown v súbore dependabot.yml. Môžu ho predĺžiť alebo skrátiť a nastaviť rôzne oneskorenia pre dôveryhodné interné balíky a pre verejné registre.

Bezpečnostných aktualizácií sa to netýka. Keď vyjde bezpečnostné upozornenie, Dependabot opravu stále otvorí okamžite.

## Prečo tri dni

Myšlienka je, že škodlivé vydania sa zvyčajne odhalia rýchlo. V septembri 2025 útočná strana phishingom získala prístup správcu balíkov npm a zverejnila infikované verzie balíkov chalk, debug a asi tuctu ďalších široko používaných balíkov. Tieto verzie boli dostupné približne dve hodiny, kým ich odstránili. Podľa Help Net Security preskúmanie 21 incidentov v dodávateľskom reťazci ukázalo, že škodlivé verzie sa zvyčajne odhalia v priebehu hodín. Krátke oneskorenie tak znamená, že väčšina projektov si ich vôbec nenainštaluje.

Rozsah problému je veľký. Databáza GitHub Advisory Database zaznamenala za rok do mája 2026 viac ako 6 500 upozornení na malvér v npm.

## Obmedzenia

Sám GitHub hovorí jasne, že čakacia doba nie je úplná obrana. Podľa produktového tímu GitHubu (Carlin Cherry) má malý účinok proti útokom, ktoré hrajú dlhšiu hru, vrátane zadných dvierok vložených do vydaní a ponechaných v nečinnosti. Trpezlivá útočná strana, alebo taká, ktorá ovláda projekt dlhší čas, môže akékoľvek oneskorenie prečkať.

Help Net Security uvádza ďalšie opatrenia, ktoré by mali ísť spolu s čakacou dobou:

- Používať lockfiles, aby buildy inštalovali presne skontrolované verzie.
- Vypnúť inštalačné skripty balíkov v CI, ktoré sú bežným spôsobom, ako škodlivé balíky spúšťajú kód.
- Obmedziť oprávnenia tokenov pre buildy na to, čo konkrétna úloha potrebuje.
- Kontrolovať aktualizácie závislostí pred zlúčením namiesto automatického zlučovania.

## Čo to znamená pre vývojárov

Pre väčšinu projektov zmena znamená o niečo pomalšie bežné aktualizácie a o niečo vyššiu bezpečnosť bez práce navyše. Tímy, ktoré potrebujú nové verzie rýchlo, napríklad z vlastných interných balíkov, by si pre ne mali v dependabot.yml nastaviť kratšiu čakaciu dobu.

Písali o tom aj [GitHub Changelog](https://github.blog/changelog/2026-07-14-dependabot-version-updates-introduce-default-package-cooldown/).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/07/27/github-dependabot-cooldown/), 27. júla 2026
