---
title: "Fleet 5 vytvára konfiguračné profily z bežného jazyka a prináša MCP server"
description: "Open source správca zariadení Fleet 5 generuje profily pre Apple a Windows z opisu v bežnom jazyku, pridáva MCP server a eviduje AI nástroje na počítačoch."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Pracovník pri stole v tichej kancelárii"
coverCredit: "Foto: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-správy, open source, umelá inteligencia, správa zariadení]
date: 2026-12-13 07:06
image: /articles/fleet-5-ai-device-management/share-sk.jpg
---

Fleet, open source platforma na správu zariadení, vydala Fleet 5, hlavnú verziu postavenú na AI asistentoch. Firma ju ohlásila v utorok 8. decembra a podľa nej je už všeobecne dostupná. Správcovia môžu bežnou angličtinou opísať nastavenia, ktoré chcú, a Fleet z nich vytvorí overené konfiguračné profily pre zariadenia Apple a Windows. Portál 9to5Mac o vydaní písal v sobotu a uviedol, že AI prichádza do správy zariadení Apple rovnako, ako prišla všade inde.

## Opíšete nastavenie, dostanete profil

Konfiguračné profily sú spôsob, akým IT tímy posielajú na spravované Macy, iPhony a počítače s Windows nastavenia, ako sú Wi-Fi, pravidlá pre kódy, obmedzenia či bezpečnostné základy. Ručná príprava zvyčajne znamená preklikávanie dlhých stránok nastavení alebo úpravy XML.

Nový nástroj vo Fleet 5 vytvorí profil priamo vo Fleete z opisu v bežnom jazyku. Pre Windows podporuje poskytovateľov konfiguračných služieb (CSP) aj šablóny ADMX. „Vo Fleet 5 napíšete, čo chcete dosiahnuť, a konfiguráciu vám vygeneruje za menej ako 10 sekúnd“ (In Fleet 5, you type in what you want to happen, and it generates configurations for you in less than 10 seconds), uvádza v oznámení firmy Mike McNeil, generálny riaditeľ a spoluzakladateľ Fleetu.

## Spolupráca s Claude, Copilotom a ďalšími asistentmi

Fleet 5 obsahuje vstavaný MCP server. Protokol MCP (Model Context Protocol) umožňuje podporovaným AI asistentom získavať z Fleetu údaje o zariadeniach, takže správca sa môže asistenta jednoducho opýtať namiesto toho, aby zostavoval report.

K dispozícii je aj Fleet AI skill, ktorý funguje s asistentmi ako Claude, Cursor, Codex a ChatGPT či GitHub a Microsoft 365 Copilot a generuje profily, pravidlá a reporty. Skill je súčasťou nových GitOps repozitárov vytvorených príkazom `fleetctl new`. Podľa 9to5Mac môžu správcovia písať aj Fleet botovi v Microsoft Teams alebo v Slacku.

## Prehľad o AI na počítačoch zamestnancov

Vydanie sa pozerá aj opačným smerom. Fleet 5 zobrazuje AI nástroje a skilly v inventári softvéru a ukazuje relácie AI agentov na jednotlivých počítačoch. IT tímy tak vidia, aké AI nástroje zamestnanci naozaj používajú.

Fleet zároveň upratal platformu. Verzia 5 zjednodušuje API a nastavenie GitOps, odstraňuje zastarané funkcie a ponúka zdokumentovaný postup prechodu z verzie 4. Pre Fleet 4.96 bude firma vydávať bezpečnostné opravy do 30. júna 2027. Podľa Fleetu sú nové funkcie dostupné aj v bezplatnej verzii a platformu používa viac ako 1 300 organizácií.

## Varovanie na okraj

Fleet sa odvoláva na vlastný prieskum „Road to AI in IT“, podľa ktorého 86 percent IT organizácií už púšťa výstupy z AI, napríklad konfiguračné profily, skripty a odporúčania na riešenie problémov, do produkcie. 9to5Mac upozorňuje, že kontrolné a obnovovacie mechanizmy s tým nedržia krok, a odporúča, aby každý profil vytvorený pomocou AI pred nasadením skontroloval človek.

## Čo to znamená pre vašu firmu

Malým IT tímom, ktoré spravujú zmes Macov a počítačov s Windows, môže generovanie profilov z opisu ušetriť čas a bezplatná open source verzia znižuje náklady na vyskúšanie. K výstupu pristupujte ako ku kódu od začínajúceho kolegu: každý vygenerovaný profil skontrolujte, otestujte ho na malej pilotnej skupine a uchovávajte profily vo verziovacom systéme cez GitOps, aby ste sa mohli rýchlo vrátiť. Pred pripojením MCP servera k AI asistentovi určte, ktoré údaje o zariadeniach môže čítať, a overte, kam tieto údaje putujú. Nový inventár AI nástrojov sa oplatí zapnúť v každom prípade, pretože ukáže, aké AI nástroje už na firemných počítačoch bežia. Ak používate Fleet 4, naplánujte prechod na verziu 5 skôr, ako sa v polovici roka 2027 skončí podpora verzie 4.96.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/12/ai-is-coming-to-apple-device-management-the-same-way-it-came-to-everything-else/), [Fleet](https://fleetdm.com/announcements/fleet-5-brings-ai-native-device-management-to-the-enterprise)
