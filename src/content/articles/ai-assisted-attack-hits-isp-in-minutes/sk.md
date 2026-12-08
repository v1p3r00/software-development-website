---
title: "Útok s pomocou AI prenikol k poskytovateľovi internetu za pár minút"
description: "Útočníci spojení s CyberStrikeAI sa dostali k údajom predplatiteľov asi sedem minút po prvom príkaze."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-17 20:00
---

Microsoft Threat Intelligence opísal prienik do siete poskytovateľa internetu, pri ktorom útočníci s rámcom na hackovanie s podporou AI prešli sieťou za niekoľko minút. Záznamy predplatiteľov sa dotazovali asi 7 minút po prvom obnovenom príkaze a do 13 minút boli webshelly na ďalších troch serveroch. Microsoft analýzu zverejnil 1. decembra. Nemenoval poskytovateľa ani krajinu.

## Nástroj

Útočníci použili CyberStrikeAI, platformu AI určenú na povolené penetračné testy. Čínska bezpečnostná firma ThreatBook otvorený projekt koncom septembra 2026 kúpila a po zneužití útočníkmi ho ukončila. Microsoft prienik spojil s konzolou CyberStrikeAI, ktorú ovládali útočníci, na IP adrese 2.26.80.51 a doméne internet-money.xyz. Skupina ju neskôr nahradila upravenou verziou rámca ARTEX s novým názvom „Hounded“.

## Ako útok prebiehal

Vstupným bodom bola vlastná PHP aplikácia na linuxovom serveri. Útočníci z konfiguračných súborov aplikácie získali prístup k databáze a s ním dotazovali údaje predplatiteľov. Ukradli telefónne čísla, identifikátory účtov, mená, adresy, miesta pripojenia a sieťové identifikátory. Keď priame odchádzajúce spojenia nefungovali, nasadili natívne programy a vo vnútri siete postavili prenosové body. Krádež dát, šírenie na ďalšie servery a stavba prenosových bodov prebiehali súčasne.

Podľa analýzy Microsoftu, ktorú citoval The Hacker News, boli techniky väčšinou známe, ale operácia do 13 minút umiestnila PHP shelly na tri susedné servery.

## Koľko z toho robila AI

Podľa Microsoftu AI pomáhala pri konkrétnych častiach operácie a po zlyhaniach upravovala účty, parsery, porty, trasy a nástroje. Microsoft nenašiel dôkaz, že útok bol úplne autonómny, a nevie ukázať, ako sa práca delila medzi ľudského operátora a AI.

## Širší vzorec

Microsoft zaznamenal sedem ďalších prienikov s podobným vzorcom riadeným AI, ktoré nevedel spojiť so známou konzolou AI. Cieľmi boli vládny orgán, maloobchodník, telekomunikačná firma, poskytovateľ platieb, národný železničný dopravca, obchodná škola, univerzita a poskytovateľ zdieľaného hostingu. Microsoft zdôrazňuje, že podobnosti ukazujú spoločný spôsob práce, nie jednu kampaň alebo jedného útočníka.

Americká agentúra pre kybernetickú bezpečnosť CISA varovala, že takéto rámce umožňujú útočníkom pracovať rýchlejšie a vo väčšom rozsahu, a odporúča viacvrstvovú obranu. Celá analýza je na [blogu Microsoft Security](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/).

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html), 2. decembra 2026
