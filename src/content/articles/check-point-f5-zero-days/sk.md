---
title: "Útočníci mieria na manažment servery Check Point a F5 BIG-IP APM"
description: "Check Point vydal núdzové opravy chyby CVE-2026-93616, zneužívanej od 23. júla."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti]
date: 2026-09-23 13:45
---

Útočníci zneužívajú zero-day zraniteľnosti v serveroch na správu a firewalloch Spark od Check Point, v F5 BIG-IP Access Policy Manager a v Arista VeloCloud Orchestrator. CISA všetky štyri chyby 22. septembra 2026 zaradila do katalógu aktívne zneužívaných zraniteľností. Help Net Security o útokoch informoval 23. septembra 2026.

## Servery na správu Check Point

CVE-2026-93616 je chyba typu path traversal pred overením vo webovej službe produktov Check Point na správu. Týka sa produktov Security Management Server, Multi-Domain Security Management Server, Log Server, Multi-Domain Log Server a SmartEvent. Útočníci cez ňu môžu nahrať a spustiť ľubovoľné skripty. Zneužívanie začalo už 23. júla 2026. Podľa Check Point bolo napadnutých niekoľko zákazníkov. K dispozícii sú opravy aj indikátory kompromitácie a zákazníci, ktorí nemôžu hneď aktualizovať, by mali obmedziť prístup k serverom na správu na dôveryhodné interné IP adresy.

## Firewally Check Point Spark

CVE-2026-85102 je obídenie overenia, ktoré umožňuje vzdialené spustenie kódu bez prihlásenia na firewalloch Spark spravovaných lokálne aj centrálne. Záplaty vyšli 9. septembra. Podľa Check Point od 12. septembra firma pozoruje vlnu pokusov o zneužitie proti zákazníkom so Spark. Pokusy prichádzali cez VPN služby a proxy. Podľa Lotema Finkelsteina z vedenia výskumu Check Point sú pokusy o zneužitie viditeľné po celom svete. Zmierňujúce opatrenia existujú len pre centrálne spravované zariadenia Spark. Správcovia by mali hľadať nezvyčajné prihlásenia do Mobile Access pomocou certifikátov a interné skenovanie.

## F5 a Arista

Chyba CVE-2026-94127 v F5 BIG-IP APM umožňuje neovereným útočníkom vzdialené spustenie kódu, ak je zariadenie nastavené ako autorizačný server OAuth. F5 vydala opravu a watchTowr 24. septembra zverejnil technickú analýzu. CVE-2026-93952 je nesprávna kontrola vstupu v Arista VeloCloud Orchestrator, centrálnej platforme na správu jej produktov SD-WAN. Obaja výrobcovia zdieľali indikátory kompromitácie.

## Termíny a odporúčania

Federálne civilné úrady v USA museli všetky štyri chyby riešiť do 25. septembra a skontrolovať systémy. Súkromné organizácie by k nim mali pristupovať rovnako naliehavo. Zariadenia na správu a prístup na okraji siete sú cennými cieľmi, pretože prienik dáva útočníkom kontrolu nad bezpečnostnými pravidlami a cestu do interných sietí. Ak sa útočníci dostali dnu skôr, samotná aktualizácia nestačí, preto je dôležitá kontrola záznamov a hľadanie aktivít druhej fázy.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/check-point-f5-big-ip-apm-zero-days-targeted/), 23. septembra 2026
