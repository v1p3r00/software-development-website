---
title: "Útočníci zneužívajú ďalšiu zero-day chybu v zálohovacom plugine Acronis"
description: "Závažná chyba v autorizácii môže odhaliť citlivé údaje."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti]
date: 2026-12-04 11:15
---

Acronis opravil druhú zero-day zraniteľnosť vo svojom zásuvnom module Backup pre ovládacie panely webhostingu a podľa firmy ju útočníci zneužili v obmedzených, cielených útokoch. Chyba CVE-2026-87887 sa týka modulu Backup pre cPanel a WHM a rozšírenia Backup pre Plesk na Linuxe. O chybe informoval 4. decembra 2026 SecurityWeek v článku s podpisom Ionut Arghire.

## Zraniteľnosť

Acronis chybu opisuje ako nesprávnu autorizáciu, ktorá môže viesť k úniku citlivých informácií. Má skóre CVSS 7,5, čo je vysoká závažnosť. Podľa bezpečnostného oznámenia ju môže zneužiť vzdialený útočník bez oprávnení s nízkou zložitosťou a bez akejkoľvek interakcie používateľa. Integritu ani dostupnosť systému neovplyvňuje. Ďalšie technické podrobnosti Acronis nezverejnil.

Moduly spájajú hostingové servery so zálohovaním v cloude Acronis, takže bežia na serveroch, ktoré hostia weby mnohých zákazníkov. Informácie uniknuté z takého modulu môžu útočníkovi pomôcť pokračovať ďalej.

## Opravené verzie

Opravy prináša modul Backup vo verzii 1.9.3.1031 a rozšírenie Backup pre Plesk vo verzii 1.8.12.659 pre Linux. Používatelia Plesku majú rozšírenie nainštalovať ručne, ak sa aktualizácia ešte neobjavila v Plesk Extension Catalog.

Dotknuté sú aj verzie modulu Backup 1.9.4 až po build 1.9.4.1022, pre ktoré oprava zatiaľ nie je. Acronis odporúča ich používateľom vrátiť sa na 1.9.3, kým oprava nevyjde. Správcovia by mali skontrolovať aj nečakané zmeny plánov ochrany a neznáme príkazy nastavené v Backup Options.

## Druhá za tri mesiace

Ide o druhú zneužitú chybu v module za tri mesiace. V septembri Acronis opravil CVE-2026-87886, chybu nezabezpečených oprávnení súborov, ktorá umožňovala lokálne zvýšenie oprávnení, a aj vtedy upozornil, že bola zneužitá.

Americká agentúra pre kybernetickú bezpečnosť a bezpečnosť infraštruktúry (CISA) pridala novú chybu do katalógu známych zneužívaných zraniteľností v deň vydania opravy. Federálne civilné úrady ju musia podľa záväznej smernice BOD 26-04 opraviť do 17. decembra. Katalóg často využívajú aj súkromné firmy pri rozhodovaní, ktoré opravy nasadiť ako prvé.

Písali o tom aj [Acronis](https://security-advisory.acronis.com/advisories/SEC-12645).

Zdroj: [SecurityWeek](https://www.securityweek.com/another-acronis-backup-plugin-zero-day-exploited-in-attacks/), 4. decembra 2026
