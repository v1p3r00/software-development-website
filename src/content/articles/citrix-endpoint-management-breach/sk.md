---
title: "Citrix po prieniku do cloudu žiada zákazníkov Endpoint Management o výmenu všetkých hesiel"
description: "Útočník 24. decembra skopíroval údaje zákazníkov z cloudovej služby. Heslá, tokeny a certifikáty má podľa Citrixu vymeniť každý, kto ju používa."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, security, cloud]
date: 2026-12-30 07:47
image: /articles/citrix-endpoint-management-breach/share-sk.jpg
---

Útočník prenikol 24. decembra 2026 do cloudovej služby Citrix Endpoint Management a skopíroval údaje zákazníkov. Citrix to oznámil 28. decembra. Firmy cez túto službu spravujú telefóny a notebooky zamestnancov. Zasiahnutá je len časť zákazníkov, výmenu všetkých prihlasovacích údajov nastavených v službe však Citrix odporúča každému, aj organizáciám, ktoré sám neoslovil.

## Čo mohlo uniknúť

Podľa The Hacker News útočník ovládol jeden cloudový server a z neho sa dostal k prihlasovacím údajom služby, databázam zákazníkov a zálohám. Rozsah sa u jednotlivých zákazníkov líši a môže zahŕňať:

- mená používateľov, e-mailové adresy a čísla mobilov
- údaje o zariadeniach vrátane histórie polohy
- nastavenia adresára a brány
- heslá, prístupové tokeny, certifikáty a kľúče

Pri zasiahnutých zákazníkoch Citrix považuje za prezradený každý uložený kľúč a údaj, aj zašifrovaný. Neuviedol, koľkých organizácií sa to týka, kto útočil, ani či niekto ukradnuté údaje dešifroval alebo použil.

## Dvere otvorila zastaraná súčasť

Prienik sa začal známou chybou CVE-2026-90436 v knižnici Apache Axis 1.4. Axis je starý softvér na komunikáciu medzi programami. Jeho vývojári 6. novembra oznámili, že vyradenú vetvu 1.x opravovať nebudú. Americká bezpečnostná agentúra CISA dala chybe 9,8 bodu z 10 a 18. novembra ju zaradila medzi aktívne zneužívané zraniteľnosti. K prieniku došlo o 36 dní neskôr.

Kedy zistil, že je zraniteľná aj jeho vlastná služba, a ako ju dovtedy chránil, Citrix nevysvetlil.

Útočníkovi medzitým zablokoval prístup, službu postavil na nových serveroch, chybnú súčasť opravil a vymenil kľúče, ktoré spravuje sám. Dôkazy o prístupe k iným produktom či službám Citrix nenašiel.

## Vlastné servery potrebujú záplatu

Útoky sa objavili aj proti XenMobile Serveru, teda verzii, ktorú si zákazníci prevádzkujú sami. Krádež údajov z cloudu sa týchto serverov podľa Citrixu netýkala, potrebujú však vlastnú aktualizáciu:

- vetva 10.15: Rolling Patch 15 Hotfix alebo novší
- vetva 10.16: Rolling Patch 10 Hotfix alebo novší

Ak už máte Rolling Patch 15 alebo 10, overte si, či obsahuje aj hotfix. Poznámky k základným vydaniam totiž žiadne bezpečnostné opravy neuvádzajú.

## Čo to znamená pre vašu firmu

Ak cloudovú službu používate, urobte tieto kroky, aj keď vám Citrix nenapísal:

- Vymeňte kľúče API a prístupové tokeny vrátane tokenov Apple VPP a DEP, ktoré slúžia na nákup aplikácií a registráciu zariadení.
- Zmeňte heslá účtov Active Directory a Entra ID pripojených k službe, aj heslo servisného účtu LDAP.
- Zmeňte heslá k wifi a VPN, ktoré sa do zariadení posielajú cez pravidlá.
- Obnovte certifikát Apple pre push správy (APNs) s rovnakým názvom organizácie a rovnakým Apple ID. Pri inom Apple ID musíte všetky zariadenia zaregistrovať znova.
- Hľadajte neznáme zariadenia a účty od 24. decembra.
- Upozornite kolegov na phishing, ktorý môže obsahovať ich meno, e-mail alebo telefónne číslo.

S právnikom alebo zodpovednou osobou preverte, či uložené údaje patria medzi osobné a či incident musíte nahlásiť aj vy. Podľa GDPR sa úradu spravidla oznamuje do 72 hodín od chvíle, keď sa o porušení dozviete.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html)
