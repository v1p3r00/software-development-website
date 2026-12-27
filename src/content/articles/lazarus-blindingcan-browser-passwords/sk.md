---
title: "Lazarus nasadil prepísaný backdoor BLINDINGCAN, zameriava sa aj na heslá v Chrome a Edge"
description: "Gen Digital našiel novú verziu v novembri na počítači v Japonsku. Dokáže získať aj kľúč, ktorý chráni uložené heslá a cookies."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, security, malware, browsers]
date: 2026-12-27 07:18
image: /articles/lazarus-blindingcan-browser-passwords/share-sk.jpg
---

Skupina Lazarus, spájaná so Severnou Kóreou, prepísala svoj backdoor BLINDINGCAN a nasadila ho s nástrojmi, ktoré pomáhajú dešifrovať heslá uložené v prehliadačoch Chrome a Edge. Novú verziu analyzuje Alexandru-Cristian Bardaș z firmy Gen Digital. Použili ju v novembri 2026 proti počítaču v Japonsku. O zisteniach písal 25. decembra The Hacker News.

BLINDINGCAN, známy aj ako AIRDRY alebo ZetaNile, dáva útočníkom vzdialenú kontrolu nad počítačom. Americká agentúra CISA ho prvýkrát opísala v auguste 2020. Spája sa s dlhoročnou kampaňou Operation Dream Job, ktorá láka ľudí na dokumenty vydávané za pracovné ponuky.

## Staré príkazy v novom obale

Nová verzia pozná rovnaké príkazy ako tá z októbra 2025. Takmer všetko okolo nich sa však zmenilo: šifrovanie, prenos dát, ukladanie nastavení aj maskovanie.

Škodlivý program má dve časti. Malý zavádzač beží vnútri bežného procesu Windows, spojí sa so serverom útočníkov a stiahne hlavný program. Komunikáciu v rámci spojenia HTTPS šifruje ešte raz. Ak server neodpovie ani po desiatich pokusoch, skúsi to cez systémové nastavenia proxy.

## Ako s tým súvisia heslá v prehliadači

Chrome a Edge chránia uložené heslá a cookies kľúčom, ktorý je viazaný na prehliadač. Táto ochrana sa volá App-Bound Encryption. Analýza našla dva spôsoby, ako ju obísť:

- v pamäti bol ChromElevator, verejne dostupný nástroj na obídenie tejto ochrany
- ďalší komponent získaval chránený kľúč prehliadača, takže útočníci môžu heslá a cookies dešifrovať neskôr na vlastnom počítači

Ukradnuté cookies sú rovnako vážny problém ako heslá. S platnou reláciou sa dá dostať do účtu bez nového prihlásenia. Útočníci nainštalovali aj komponent, ktorý zaznamenáva stlačené klávesy a obsah schránky.

## Kde sa objavil

Najstaršia stopa po tejto sade nástrojov je z 2. septembra 2026 z počítača na Filipínach. V polovici decembra sa rovnaké zavádzače našli na druhom počítači v Japonsku.

Tri počítače v dvoch krajinách sú málo, čo zodpovedá skôr cielenej operácii než masovému útoku. Článok obete nemenuje.

## Čo sa zistiť nepodarilo

Nie je známe, ako sa útočníci do počítača dostali na začiatku. Niektoré zašifrované súbory sa nenašli a jedna kópia zavádzača bola neúplná. Nejasné je aj to, či sa ChromElevator doručuje vždy.

## Čo to znamená pre vás

Väčšina domácich používateľov cieľom tejto skupiny nie je. Ak však pracujete vo firme, ktorá môže zaujímať hackerov podporovaných štátom, buďte opatrnejší, najmä pri pracovných ponukách.

- Neotvárajte na pracovnom počítači opis pozície ani testovaciu úlohu od neznámeho človeka. Ponuku si najprv overte na webe firmy.
- Dôležité heslá majte v samostatnom správcovi hesiel a účty chráňte prístupovým kľúčom alebo hardvérovým kľúčom.
- Po nákaze nestačí zmeniť heslá. Odhláste aj všetky relácie, aby ukradnuté cookies prestali fungovať, a urobte to z čistého zariadenia.
- Správcovia vo firmách môžu hľadať neznáme služby Windows a knižnice načítané z nezvyčajných priečinkov.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html)
