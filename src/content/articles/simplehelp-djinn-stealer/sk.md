---
title: "Chyba v SimpleHelp slúži na šírenie Djinn Stealer"
description: "Útočníci zneužívajú opravenú CVE-2026-48558 na inštaláciu malvéru pre Windows, macOS a Linux."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti, malvér]
date: 2026-06-30 13:45
---

Útočníci zneužívajú kritickú chybu v nástroji na vzdialenú podporu SimpleHelp na inštaláciu nového škodlivého programu na krádež údajov s názvom Djinn, informoval 30. júna 2026 Help Net Security. Zraniteľnosť CVE-2026-48558 umožňuje obísť overenie na serveri SimpleHelp dostupnom z internetu a prevziať reláciu technika. Odtiaľ sa dá škodlivý kód rozposlať na všetky počítače, ktoré server spravuje.

## Chyba

SimpleHelp je nástroj na vzdialené monitorovanie a správu (RMM), ktorý používajú poskytovatelia spravovaných služieb (MSP) a interné IT podpory na podporu a ovládanie mnohých počítačov naraz. CVE-2026-48558 je obídenie overenia v prihlasovaní cez OIDC, teda v mechanizme jednotného prihlásenia. Tím Horizon3.ai chybu zverejnil 12. júna 2026 spolu s technickým popisom a indikátormi kompromitácie. Krátko predtým bola opravená.

Skupina Adversary Pursuit Group firmy Blackpoint Cyber 29. júna oznámila, že chybu zneužívajú skutočné útoky.

## Ako útok prebiehal

Podľa analýzy Blackpointu útočná strana cez reláciu technika prenášala súbory a spúšťala programy na spravovaných systémoch. Keďže nástroje RMM slúžia presne na to, aktivita vyzerala ako bežná relácia podpory.

Prvou fázou bol zamaskovaný súbor Node.js s veľkosťou asi 1,08 MB, nazvaný nevinne jquery.js. Stiahol sa z dočasnej adresy hostovanej na Cloudflare a spustil cez node.exe. Tento zavádzač, ktorý výskumný tím pomenoval TaskWeaver, zistí profil napadnutého počítača a pošle ho späť, aby útočná strana mohla rozhodnúť, čo nainštalovať ďalej. Konečným nákladom bol Djinn Stealer, ktorý využíva rovnaké maskovanie ako TaskWeaver a obsahuje ten istý verejný kľúč RSA.

## Čo Djinn kradne

Djinn beží vo Windows, macOS aj Linuxe a zameriava sa na tajomstvá, ktoré vývojári a pracovníci IT majú vo svojich počítačoch:

- Prihlasovacie údaje ku cloudu pre AWS, Azure, Google Cloud, Okta, Vercel a mnohé ďalšie služby.
- Prístupy k správe zdrojového kódu a kľúče SSH.
- Tokeny repozitárov balíkov ako npm, PyPI a Maven.
- Konfiguračné súbory AI asistentov na programovanie vrátane Claude, Gemini a Codex.
- Kryptopeňaženky a údaje z prehliadača a príkazového riadka.

Výskumný tím varoval, že škody môžu trvať dlhšie než samotná infekcia: najhorší následok môže prísť až po izolovaní pôvodného zariadenia. Ukradnuté cloudové kľúče a tokeny fungujú, kým sa nezrušia.

## Reakcia

CISA pridala CVE-2026-48558 do katalógu aktívne zneužívaných zraniteľností. Podľa záväznej prevádzkovej smernice 26-04 musia americké federálne civilné úrady do 7. júla zaviesť ochranné opatrenia a vykonať forenznú kontrolu dotknutých systémov.

MSP a IT tímy, ktoré používajú SimpleHelp, by mali nainštalovať opravu, obmedziť prístup k serveru z internetu a hľadať známky skoršieho prieniku. Kto mohol byť zasiahnutý, mal by vymeniť cloudové prístupy, kľúče SSH a tokeny balíkov.

## Prečo je to dôležité

Nástroje RMM sú obľúbeným cieľom, pretože jeden napadnutý server dáva prístup k mnohým zákazníkom naraz. Samotný SimpleHelp bol v roku 2025 zneužitý aj pri útokoch ransomvéru. Program na krádež údajov, ktorý cielene zbiera nastavenia AI asistentov a tokeny repozitárov balíkov, ukazuje aj to, ako sa útočníci prispôsobujú vývojárskym postupom, kde jediný ukradnutý token môže viesť k útoku na dodávateľský reťazec.

Písali o tom aj [BleepingComputer](https://bleepingcomputer.com/news/security/hackers-exploit-critical-simplehelp-flaw-deploy-new-djinn-infostealer-taskweaver-malware).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/simplehelp-vulnerability-exploited-cve-2026-48558/), 30. júna 2026
