---
title: "Grafana opravila kritickú chybu, na útok stačí účet iba na čítanie"
description: "CVE-2026-142621 so skóre 9,2 môže zhodiť server Grafana a možno aj spustiť kód. Od verzie 13.1.0 je dotknutá funkcia zapnutá automaticky."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, open-source, vulnerabilities]
date: 2026-12-25 07:13
image: /articles/grafana-sql-expressions-flaw/share-sk.jpg
---

Grafana Labs opravila kritickú chybu vo svojom obľúbenom otvorenom softvéri na monitorovanie a tvorbu prehľadov. Zraniteľnosť CVE-2026-142621, zverejnená 22. decembra 2026 so skóre CVSS 9,2, dovoľuje aj používateľovi s rolou Viewer, teda iba na čítanie, zhodiť server a možno na ňom spustiť kód. Tam, kde rolu Viewer dostávajú aj anonymní návštevníci, netreba ani účet.

## V čom je chyba

Problém je vo funkcii SQL Expressions, ktorá na serveri Grafana spúšťa dopyty SQL nad výsledkami z dátových zdrojov. Dve operácie si tam môžu navzájom prekážať, odborne ide o súbeh, a špeciálne napísaný dopyt môže poškodiť pamäť servera.

Podľa upozornenia Grafany by sa chyba dala využiť na spustenie ľubovoľného kódu s právami procesu Grafana. Zatiaľ ide o varovanie. The Hacker News píše, že spustenie kódu nikto verejne nepredviedol, a americká agentúra CISA k 22. decembru o útokoch nevedela. Chybu podľa Grafany nahlásila spoločnosť OpenAI.

## Koho sa týka

- Od verzie Grafana 13.1.0 je SQL Expressions predvolene zapnutá, takéto inštalácie sú preto zraniteľné až do aktualizácie.
- Staršie verzie sú zraniteľné, iba ak v nich niekto zapol prepínač `sqlExpressions`.

Zoznam verzií v zázname CVE berte s rezervou. Uvádza len 12.1.10, 12.2.8, 12.3.6, 12.4.2 a 13.0.0 a chýbajú v ňom vetvy, v ktorých je funkcia zapnutá automaticky. The Hacker News radí nepovažovať chýbajúcu verziu za bezpečnú.

Záznam menuje Grafana OSS a Grafana Enterprise. O hostovaných službách nehovorí, preto sa zákazníci spravovanej Grafany majú obrátiť na poskytovateľa.

Prehľad zdieľaný cez externý odkaz túto cestu sám osebe neotvára. Podľa dokumentácie Grafany sa cez takéto odkazy nedajú spúšťať ľubovoľné dopyty.

## Aktualizácie a dočasné riešenie

Grafana vydala opravené zostavy pre šesť vetiev a v poznámkach ku každej z nich uvádza CVE-2026-142621. Vetvy 12.1, 12.2 a 12.3 už aktualizácie nedostávajú a opravu nemajú, treba z nich prejsť na podporovanú vetvu. Podpora verzie 13.0 sa končí 9. januára 2027.

Ak nemôžete aktualizovať hneď, podľa Grafany problému zabráni vypnutie funkcie. V konfiguračnom súbore to znamená riadok `sqlExpressions = false` v sekcii `[feature_toggles]`. Najprv si overte, či funkciu nepoužívajú vaše panely, upozornenia alebo pravidlá záznamu, lebo by mohli prestať fungovať.

Nové zostavy opravujú spolu deväť zraniteľností. Pozornosť si zaslúžia ešte dve. CVE-2026-130389 so skóre 7,6 umožňuje v rozhraní Explore spustiť cudzí skript a CVE-2026-130388 so skóre 7,1 dovoľuje používateľovi s rolou Editor získať správcovské práva k prehľadu.

## Čo to znamená pre vašu firmu

Grafana má často prístup k databázam, záznamom a metrikám serverov, a preto je pre útočníkov cenným cieľom. Skontrolujte svoju verziu a v poznámkach k nej hľadajte číslo CVE. Potom sa pozrite, kto sa môže prihlásiť. Zrušte staré účty Viewer, vypnite anonymný prístup, ak ho nepotrebujete, a rozhranie nechajte za VPN alebo jednotným prihlásením. Účet iba na čítanie pôsobí neškodne, no s touto chybou stačí na vyradenie monitorovania.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/grafana-patches-critical-sql.html), [Grafana Labs](https://grafana.com/security/security-advisories/cve-2026-142621)
