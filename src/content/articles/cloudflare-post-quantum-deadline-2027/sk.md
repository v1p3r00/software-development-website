---
title: "Cloudflare posúva úplnú post-kvantovú ochranu na rok 2027"
description: "Cloudflare chce dosiahnuť úplné post-kvantové pokrytie o dva roky skôr, než pôvodne plánoval."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-14 06:00
---

Cloudflare do roku 2027 urobí celú svoju sieť plne postkvantovú, o dva roky skôr než podľa pôvodného cieľa na rok 2029. Spoločnosť nový termín oznámila 3. decembra na svojom blogu. Šifrovanie je už z veľkej časti hotové: približne 73 percent ľudských pripojení ku Cloudflare používa postkvantovú výmenu kľúčov. Zostáva autentifikácia.

## Prečo termín posunuli

Cloudflare uvádza tri dôvody. Kvantové počítače sa zlepšujú, umelá inteligencia urýchľuje výskum v tejto oblasti a americké úrady zmenili tón. Firma sa odvoláva na spoločné vyhlásenie NSA, CISA a úradu národného kybernetického riaditeľa Bieleho domu. Podľa neho nedávne objavy ovplyvňujú bezpečnosť niektorých dnes používaných kryptografických metód, ale nepredstavujú okamžitú a rozšírenú hrozbu.

Dostatočne veľký kvantový počítač by mohol prelomiť kryptografiu RSA a eliptických kriviek, ktorá dnes chráni väčšinu internetovej prevádzky. Šifrované údaje sa dajú nahrať už teraz a rozšifrovať neskôr, preto Cloudflare najprv zapol postkvantové šifrovanie. Falšované podpisy sú neskoršou hrozbou, no výmena certifikátov na celom internete trvá roky.

## Harmonogram

Cloudflare zverejnil plán krok za krokom:

- 2026: interná certifikačná autorita prejde na postkvantové algoritmy
- prvý štvrťrok 2027: Merkle Tree Certificates, nový kompaktnejší formát certifikátov, pre zákazníkov zadarmo
- druhý štvrťrok 2027: postkvantová autentifikácia pre JSON Web Tokeny, TLS a SSH
- do konca roka 2027: pokryté všetko, od dodávateľov pripojených ku Cloudflare sa očakáva podpora

## Čo musia urobiť zákazníci

Väčšina zákazníkov nemusí robiť nič. Postkvantové šifrovanie pre návštevníkov je predvolene zapnuté od roku 2022 a podľa firmy prechod nestojí nič navyše. Pri spojení medzi Cloudflare a vlastnými servermi zákazníka je jednou z ciest Cloudflare Tunnel, ktorý prinesie postkvantovú ochranu bez zmeny softvéru na serveri.

## Pozadie

Cloudflare sa postkvantovej kryptografii venuje od roku 2016 a bol medzi prvými veľkými sieťami, ktoré ju nasadili vo veľkom. Prehliadače Chrome a Firefox podporujú hybridnú výmenu kľúčov, vďaka ktorej je možných 73 percent. Autentifikácia je ťažšia, pretože postkvantové podpisy sú oveľa väčšie ako dnešné. Preto Cloudflare presadzuje Merkle Tree Certificates, ktoré udržia nadväzovanie spojenia malé.

Zdroj: [Cloudflare](https://blog.cloudflare.com/project-quantum-leap/), 3. decembra 2026
