---
title: "Anthropic spustil Sign in with Claude na prihlásenie do pluginov, aplikácií a webov"
description: "Používatelia Claude sa teraz môžu do 22 partnerských pluginov registrovať cez účet Claude. Vývojári môžu tlačidlo pridať aj do vlastných aplikácií a webov."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, umelá inteligencia, vývojárske nástroje]
date: 2026-12-17 07:32
image: /articles/sign-in-with-claude-launch/share-sk.jpg
---

Anthropic spustil funkciu Sign in with Claude, vďaka ktorej si používatelia môžu cez svoj účet Claude vytvoriť konto alebo sa prihlásiť do služieb tretích strán. Novinku firma oznámila v stredu 16. decembra a v beta verzii je dostupná v plánoch Free, Pro, Max, Ultra a Team. Na začiatku funguje s 22 pluginmi a vývojári ju môžu pridať aj do vlastných aplikácií a webov.

## Ako to funguje

Pluginy prepájajú Claude s externými aplikáciami a nástrojmi. Doteraz musel nový používateľ, ktorý chcel pridať plugin odporúčaný Claudom v konverzácii, najprv založiť samostatné konto v danej službe. So Sign in with Claude sa môže zaregistrovať alebo prihlásiť existujúcim účtom Claude. Kto už konto v niektorom plugine má, môže ho prepojiť so svojím účtom Claude.

Medzi 22 partnermi pri spustení sú Airtable, Apollo, Clerk, Consensus, Descript, Evernote, Harvest, HyperFrames, Lucid, monday.com, Netlify, Runway, Sentry, Supabase, Supermetrics, Vercel, vidIQ, Webflow, Wix, WordPress.com, Zapier a Zoho. HubSpot a Plaud sú označené ako „čoskoro“.

Stránka pomoci Anthropicu jasne uvádza jedno obmedzenie: prihlásenie slúži len na vytvorenie konta a prihlásenie. Používateľ ním v inej službe nezíska kredity Claude ani využitie zo svojho plánu. Stránka neuvádza, aké profilové údaje plugin pri prihlásení dostane.

## Čo musia urobiť vývojári

Vývojári pridávajú túto možnosť zo servera MCP svojho pluginu: v Claude Console vytvoria aplikáciu a postupujú podľa dokumentácie Anthropicu. To isté tlačidlo môžu umiestniť na prihlasovaciu stránku akejkoľvek aplikácie alebo webu, nielen pluginu. Ak zákazníci vývojára používajú Claude Platform, oprávnené organizácie môžu prepojiť aj fakturáciu.

Funkcia funguje popri automatickom pripájaní, pri ktorom správcovia plánov Team a Enterprise pripájajú pluginy pre celú organizáciu. Plán Enterprise však v zozname pre betu Sign in with Claude nie je.

Spustenie zapadá do série spotrebiteľských noviniek Anthropicu v tomto mesiaci. Podľa 9to5Mac firma 15. decembra predstavila aj Explore na zdieľanie výtvorov z Claude a tiež samostatné aplikácie pre Mac a vlastné widgety pre iPhone vytvorené s Claude.

Prihlasovanie účtom veľkej platformy je na webe bežné a dominujú mu tlačidlá Google, Apple a Microsoft. Sign in with Claude mieri na užší prípad: služby, ku ktorým sa ľudia dostanú priamo z AI asistenta.

## Čo to znamená pre vašu firmu

- Ak ponúkate plugin pre Claude, Sign in with Claude odstráni jeden registračný krok pre nových používateľov, ktorí vás nájdu cez konverzáciu.
- Tlačidlo môžete dať aj na bežnú prihlasovaciu stránku. Najprv si overte, aké údaje o účte dostanete, než na ne postavíte evidenciu zákazníkov.
- Prihlásenie neplatí za využitie. Ak vaša služba volá Claude, stále potrebujete vlastnú fakturáciu API alebo prepojenie cez Claude Platform.
- Funkcia je v bete. Ponechajte si existujúce spôsoby prihlásenia ako zálohu.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/16/sign-in-with-claude-apps-websites-plugins/), [Claude](https://claude.com/resources/articles/connect-plugins-with-claude-account)
