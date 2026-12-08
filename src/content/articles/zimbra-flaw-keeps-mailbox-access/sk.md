---
title: "Neopravená chyba v Zimbre nechá útočníkov v schránke aj po zmene hesla, varuje Rapid7"
description: "Rapid7 zverejnil deväť chýb v Zimbre, päť bez opravy. Jedna umožňuje skryté oprávnenie loginAs, ktoré prežije zmenu hesla."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, bezpečnosť, e-mail]
date: 2026-12-08 07:17
---

Bezpečnostná firma Rapid7 zverejnila deväť zraniteľností v e-mailovej platforme Zimbra Collaboration Suite, pričom päť z nich nemá verejnú opravu. Najvážnejšia umožňuje útočníkovi, ktorý už do schránky prenikol, udržať si k nej prístup aj po tom, čo obeť zmení heslo a zrušia sa všetky relácie. Rapid7 zistenia zverejnil 2. decembra, web The Hacker News o nich informoval 4. decembra 2026.

Zimbra 10.1.22, ktorá vyšla v deň zverejnenia správy, podľa oboch zdrojov opravuje len päť chýb v proxy komponente NGINX a na deväť nových zistení nereaguje.

## Chyba, ktorá udrží prístup

Chyba s označením CVE-2026-137843 má skóre CVSS 8.1. Týka sa funkcie delegovania v Zimbre, ktorá umožňuje jednému účtu konať v mene iného cez oprávnenie s názvom loginAs.

Zimbra už vo verzii 10.1.20 z 20. júla zablokovala hlavnú cestu na udelenie tohto oprávnenia ako opravu staršej chyby CVE-2026-50054. Podľa zhrnutia Hive Security však Rapid7 zistil, že starší obslužný program požiadaviek GrantPermissionRequest stále prijíma oprávnenie loginAs bez rovnakej kontroly.

V praxi môže útočník, ktorý už schránku ovláda, napríklad cez chybu typu cross-site scripting, spustiť v relácii obete skript, ktorý udelí loginAs účtu pod jeho kontrolou na tom istom serveri. Tento účet sa potom prihlasuje vlastnými údajmi. Keďže oprávnenie je uložené v adresári a nezávisí od hesla obete, zmena hesla ani zrušenie relácií ho neodstráni. V testoch Rapid7 sa oprávnenie neukázalo ani v zobrazení Delegates v klasickom webovom klientovi.

„Samotná zmena hesla a zrušenie relácií tento prístup neukončia,“ uvádza správa v časti o náprave, ako ju citoval The Hacker News.

## Ďalších osem chýb

Súčasťou zistení Rapid7 sú aj štyri chyby typu stored cross-site scripting v klasickom a modernom webovom klientovi, každá so skóre 9.3. Tri z nich opravila Zimbra 10.1.21 z 24. septembra. Štvrtá, CVE-2026-93648 v klasickom plánovači (Classic Scheduler), zostáva neopravená. Spustí sa, keď príjemca so zapnutou funkciou Group Calendar zvolí návrh nového času (Propose New Time), a týka sa verzií 10.1.0 až 10.1.22.

Tri chyby umožňujúce falšovanie kalendára, CVE-2026-93627, CVE-2026-93628 a CVE-2026-93629, každá so skóre 5.3, dovoľujú cudziemu odosielateľovi posielať falošné správy iCalendar, ktoré rušia či menia stretnutia, falšujú odpovede na pozvánky alebo vkladajú neexistujúce stretnutia. Nepotrebujú účet ani interakciu používateľa a žiadna nemá opravu.

## Časová os a súvislosti

Rapid7 tvrdí, že od apríla nahlásil Zimbre viac ako 80 zraniteľností. Prvú časť zverejnil 14. októbra, ďalšie dve sú naplánované na 9. a 16. decembra. Ukážkový kód pre všetkých deväť zistení je verejne na GitHube výskumníkov. Zneužitie týchto konkrétnych chýb zatiaľ nebolo hlásené a ani hodnotenie agentúry CISA z 28. októbra pri hlavnej chybe kalendára nezaznamenalo známe útoky.

## Čo to znamená pre vašu firmu

Bežným postupom pri napadnutej schránke je zmena hesla a ukončenie relácií. V Zimbre to už nestačí.

- Aktualizujte na najnovšiu verziu Zimbry, aj keď tieto chyby nerieši, aby ste uzavreli už opravené problémy.
- Vyhľadajte oprávnenia loginAs vo všetkých účtoch. Hive Security uvádza dopyt `zmprov -l sa '(zimbraACE=*loginAs)'` spustený pod používateľom zimbra a odporúča prejsť každý výsledok a odstrániť oprávnenia, ktoré nikto neudelil zámerne.
- Skontrolujte záznamy schránok, či v nich nie sú operácie GrantRightsRequest a GrantPermissionRequest.
- Schovajte webmail za VPN alebo zoznam povolených adries, vynúťte MFA a zvážte vypnutie automatického vkladania pozvánok do kalendára.
- Ak bola schránka napadnutá, považujte za podozrivé nielen jej heslo, ale aj oprávnenia.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html), [Hive Security](https://hivesecurity.gitlab.io/blog/zimbra-loginas-persistence-password-reset-2026/)
