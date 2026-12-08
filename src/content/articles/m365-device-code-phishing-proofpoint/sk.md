---
title: "Phishing cez kód zariadenia mieri na účty Microsoft 365"
description: "Podľa Proofpointu útočníci zneužívajú autorizáciu zariadení v OAuth."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, phishing]
date: 2025-12-18 15:45
---

Útočníci čoraz častejšie používajú phishing cez kód zariadenia na prevzatie účtov Microsoft 365, uvádza bezpečnostná firma Proofpoint. Help Net Security o zisteniach informoval 18. decembra 2025. Podľa Proofpointu techniku používajú skupiny napojené na štáty aj finančne motivované skupiny.

## Ako útok funguje

Útok zneužíva prihlasovací postup OAuth 2.0 pre zariadenia bez klávesnice, napríklad smart televízory. Cieľ dostane jednorazový kód alebo si ho má vyžiadať, potom ho zadá na skutočnej stránke Microsoftu microsoft.com/devicelogin a prihlási sa. Pokyny pochádzajú zo stránky útočníkov, ktorá ukazuje značku napadnutej firmy. Po prihlásení útočník získa prístup k účtu. Keďže prihlásenie prebieha na skutočnej stránke Microsoftu, metóda obchádza viacfaktorové overenie.

## Návnady

Kampane sa zvyčajne začínajú e-mailom s odkazom alebo QR kódom. Dve kampane používali oznámenia o mzde, ďalšia sa začala neškodným e-mailom z napadnutej adresy zambijskej vlády poslaným na americkú univerzitu.

## Nástroje

Red team nástroje SquarePhish a SquarePhishV2 pomáhajú obísť krátku platnosť kódov. Sada Graphish, ktorá sa zadarmo šíri na hackerských fórach, využíva registrácie aplikácií v Azure a reverzné proxy a nevyžaduje veľa odbornosti. Podľa výskumného tímu technika nie je nová, no používa ju čoraz viac skupín.

## Obrana

Hlavným odporúčaním Proofpointu je politika podmieneného prístupu, ktorá postup s kódom zariadenia všetkým zablokuje. Ak to nie je možné, treba ho povoliť len schváleným používateľom, systémom alebo IP rozsahom a pomáha aj školenie zamestnancov.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/microsoft-365-device-code-phishing/), 18. decembra 2025
