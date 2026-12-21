---
title: "Apache Traffic Server 9.2.17 a 10.2.2 opravuje 39 chýb, dve majú skóre CVSS 10,0"
description: "Aktualizácia opravuje chyby typu request smuggling a obchádzanie riadenia prístupu v cache proxy. Útoky hlásené nie sú, správcovia by však mali aktualizovať."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, bezpečnosť, web]
date: 2026-12-21 07:30
image: /articles/apache-traffic-server-39-flaws/share-sk.jpg
---

Apache Software Foundation vydala Apache Traffic Server (ATS) vo verziách 9.2.17 a 10.2.2, ktoré opravujú 39 bezpečnostných zraniteľností v tejto open source cache proxy. Riadiaci výbor projektu vydania oznámil v utorok 16. decembra a 39 záznamov CVE pribudlo do americkej databázy zraniteľností NVD o deň neskôr. Dve chyby majú maximálne skóre CVSS 3.1, teda 10,0. Zneužitie žiadnej z nich zatiaľ hlásené nebolo.

## Najzávažnejšie chyby

ATS pracuje pred webovými servermi ako proxy a cache a spracúva veľké objemy HTTP prevádzky. Samotný projekt Apache hodnotí 5 nových chýb ako dôležité, 33 ako stredné a 1 ako nízku. Podľa The Hacker News osem z nich dosahuje aspoň podľa jednej verzie CVSS skóre 9,0 alebo viac, bezpečnostná firma Corgea však poznamenáva, že Apache žiadnu neoznačil za kritickú.

Najvážnejšia je CVE-2026-150577 (skóre 10,0 podľa CVSS 3.1). Požiadavku s dvoma riadkami hlavičky „Transfer-Encoding: chunked“ ATS považuje za požiadavku bez tela, takže útočník môže cez proxy prepašovať druhú, skrytú požiadavku. Chyba je regresiou po aprílovej úprave na sprísnenie bezpečnosti, ktorá sa prvýkrát objavila v júlovom bezpečnostnom vydaní s opravou 34 chýb. Týka sa verzií 9.2.15 až 9.2.16, 10.1.4 až 10.1.5 a 10.2.0 až 10.2.1. Nahlásil ju Masaori Koshiba.

CVE-2026-150543, tiež so skóre 10,0 podľa CVSS 3.1, sa týka len vetvy 10.2. Ak má nastavenie proxy.config.acl.subjects hodnotu PLUGIN a chýba overená adresa klienta, pravidlá prístupu podľa IP v konfigurácii remap sa preskočia. Nahlásili ju Omkhar Arasaratnam a Abraxas Labs.

CVE-2026-150536 (9,3) je ďalšia chyba typu request smuggling. Názvy hlavičiek, ktorých hash a dĺžka sa zhodujú so známou hlavičkou, ATS považuje za túto hlavičku. Chyba sa týka všetkých verzií od 9.0.0.

## Ďalšie dôležité opravy

CVE-2026-150582 s hodnotením dôležitá umožňuje klientom obísť obmedzenia metód v ip_allow, napríklad poslaním zakázanej metódy malými písmenami. Corgea uvádza aj chybu, pri ktorej sa odpoveď OCSP zapíše do pevného 10 240 bajtového zásobníka ešte pred kontrolou veľkosti, a problém s TLS, keď ATS prejde na Common Name certifikátu, ak je v ňom nezhodný názov DNS.

Žiadna z troch najvyššie hodnotených chýb nebola na konci týždňa v katalógu aktívne zneužívaných zraniteľností KEV agentúry CISA a Corgea nenašla verejný exploit. Kanadské centrum pre kybernetickú bezpečnosť (Centre for Cyber Security) vyzvalo správcov, aby aktualizácie nasadili.

## Ako aktualizovať

Používatelia vetvy 9.x by mali prejsť na 9.2.17. Používatelia 10.1.x a 10.2.x by mali prejsť na 10.2.2, keďže nová verzia 10.1 nevyšla. Corgea upozorňuje, že proces traffic_server treba reštartovať, pretože opätovné načítanie konfigurácie nový binárny súbor nenačíta. Balíky v distribúciách môžu meškať, balík 9.2.5 v Debiane bookworm bol 17. decembra ešte neopravený.

Aktualizácia mení aj niektoré správanie. Porovnávanie metód v povoľovacích zoznamoch ip_allow je teraz presné, certifikáty serverov s názvom DNS sa už neoverujú podľa Common Name a zmena prefixu cachekey spôsobí výpadky z cache, kým sa cache znovu nenaplní.

Pre systémy, ktoré nie je možné hneď aktualizovať, Corgea odporúča odstrániť nepotrebné pluginy, najmä experimentálne, ktoré spracúvajú vstup od klientov. Na prednej proxy alebo webovom aplikačnom firewalle je vhodné odmietať požiadavky s viacerými riadkami Transfer-Encoding alebo opakovanou hodnotou chunked. Toto pravidlo však blokuje len CVE-2026-150577, chybu s kolíziou hlavičiek podobné pravidlo spoľahlivo nezastaví.

## Čo to znamená pre vašu firmu

Chyby typu request smuggling v proxy môžu podľa toho, čo za ňou beží, umožniť obísť bezpečnostné pravidlá, otráviť cache alebo sa dostať k reláciám iných používateľov. Aj keď o útokoch zatiaľ nie je známe, oprava 39 chýb dáva útočníkom podrobnú mapu. Firmy, ktoré ATS prevádzkujú priamo alebo používajú CDN či hosting, ktorý na ňom stojí, by si mali overiť nasadenú verziu, naplánovať okno na reštart a preveriť, či zmeny správania neovplyvnia ich konfiguráciu.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/apache-traffic-server-patches-39.html), [Corgea](https://corgea.com/research/apache-traffic-server-december-2026-request-smuggling-39-cves)
