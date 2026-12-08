---
title: "CISA vydala ScubaGear 2.0 a ScubaGoggles 1.1"
description: "Open-source nástroje porovnávajú nastavenia Microsoft 365 a Google Workspace s bezpečnostnými odporúčaniami CISA."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, open source, verejný sektor]
date: 2026-10-28 11:45
---

Americká Agentúra pre kybernetickú bezpečnosť a bezpečnosť infraštruktúry (CISA) vydala ScubaGear 2.0 a ScubaGoggles 1.1.0, dva bezplatné nástroje, ktoré kontrolujú, či sú prostredia Microsoft 365 a Google Workspace bezpečne nastavené. Help Net Security o vydaní informoval 28. októbra 2026. CISA označuje ScubaGear 2.0 za najrozsiahlejšiu aktualizáciu od prvého vydania nástroja v októbri 2022.

## Čo nástroje robia

Oba nástroje pochádzajú z projektu CISA s názvom SCuBA (Secure Cloud Business Applications). Projekt píše bezpečnostné základné konfigurácie, teda zoznamy odporúčaných nastavení, pre cloudové kancelárske balíky, ktoré používajú americké federálne civilné úrady. Nástroje porovnávajú skutočné nastavenia prostredia s týmito odporúčaniami a vytvárajú správu. Majú otvorený zdrojový kód a môže ich spustiť ktokoľvek, nielen štátne úrady.

## ScubaGear 2.0 pre Microsoft 365

ScubaGear pracuje v troch krokoch. Načíta konfiguráciu prostredia Microsoft 365, porovná nastavenia s pravidlami napísanými v jazyku Rego nástroja Open Policy Agent a výsledky zapíše vo formátoch HTML, JSON a CSV. Základné konfigurácie pokrývajú Entra ID, Defender for Office 365, Exchange Online, OneDrive for Business, Power BI, Power Platform, SharePoint Online a Teams.

Hlavnou zmenou vo verzii 2.0 je, že nástroj teraz komunikuje so všetkými podporovanými produktmi Microsoft 365 cez priame volania REST API. Podľa CISA sú tak kontroly rýchlejšie a presnejšie. Prechod prebiehal postupne: verzia 1.6.0 presunula Entra ID na priame volania Microsoft Graph a verzia 1.8.0 to isté urobila pre SharePoint a Power Platform. CISA v roku 2024 zaznamenala viac ako 30 000 stiahnutí nástroja ScubaGear.

## ScubaGoggles 1.1.0 pre Google Workspace

ScubaGoggles, spustený v roku 2023, exportuje nastavenia cez Google Admin SDK a ďalšie rozhrania Google a porovnáva ich so základnými konfiguráciami pre Gmail, Calendar, Chat, Classroom, Drive a Docs, Meet, Sites a Groups for Business. Verzia 1.1.0 pridáva základnú konfiguráciu pre assured controls, súbor nástrojov Google na suverenitu dát a riadenie prístupu, a viac kontrol pre AI asistenta Gemini. Podľa CISA môžu tímy s obmedzenými zdrojmi nasadiť nový spoľahlivý súbor kontrol šitý na mieru prostrediam Google Workspace.

## Prečo je to dôležité

Zle nastavené cloudové prostredia sú častou cestou do organizácií. Nastavenia ako staré spôsoby overovania, externé zdieľanie alebo chýbajúce záznamy auditu sa vo veľkých administrátorských konzolách ľahko prehliadnu. Opakovateľná kontrola s jasnou správou pomáha malým IT tímom tieto medzery nájsť. Oba nástroje sú dostupné na GitHube ako [ScubaGear](https://github.com/cisagov/ScubaGear) a [ScubaGoggles](https://github.com/cisagov/Scubagoggles).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/cisa-scubagear-scubagoggles-update/), 28. októbra 2026
