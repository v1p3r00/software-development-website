---
title: "Ivanti, SAP a WatchGuard opravili tri chyby s maximálnou závažnosťou, ktoré nevyžadujú prihlásenie"
description: "Ivanti ITSM, SAP Commerce Cloud a SAP Kyma API Gateway mali chybu s CVSS 10,0. WatchGuard opravil 46 CVE vo firewalloch a softvéri na správu."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť]
date: 2026-12-10 07:30
---

Traja rozšírení dodávatelia podnikového softvéru vydali 8. decembra 2026 bezpečnostné opravy, medzi ktorými sú tri zraniteľnosti s maximálnym skóre CVSS 10,0, všetky zneužiteľné bez prihlásenia. Ivanti opravila produkt IT Service Management (ITSM), SAP chyby v Commerce Cloud a v API Gateway runtime Kyma a WatchGuard riešil 46 CVE vo firewalloch Firebox a v softvéri na ich správu, informoval The Hacker News.

Ivanti a WatchGuard uviedli, že nezaznamenali útoky využívajúce tieto chyby. Správa neuvádza, či boli zneužité chyby SAP.

## Ivanti: vzdialené spustenie kódu v ITSM

Najzávažnejšia chyba Ivanti, CVE-2026-126124, umožňuje útočníkovi bez účtu v systéme vzdialene spustiť kód. Vychádza z deserializácie nedôveryhodných dát. Rovnaké opravy riešia aj tri chyby typu SQL injection s hodnotením 8,8, ktoré vyžadujú overený účet.

Ivanti opravila cloudové inštancie 8. novembra verziou 2026.3.1.3. Zákazníci s lokálnymi inštaláciami verzií 2025.3, 2025.4, 2026.1 alebo 2026.2 musia nainštalovať balík "Nov 2026 Security Patch", ktorý vyšiel 8. decembra.

Ivanti opravila aj dve chyby vo Virtual Traffic Manager (vTM). CVE-2026-141275 s hodnotením 9,8 umožňuje vzdialenému útočníkovi obísť overenie administrátora a získať plnú administrátorskú kontrolu. Druhá chyba, CVE-2026-142393, dovoľuje tomu, kto už má administrátorský prístup, spúšťať príkazy operačného systému. Postihnuté sú verzie 22.9R6 a staršie, verzia 22.9R7 opravuje obe. Do aktualizácie treba obmedziť prístup na dôveryhodné IP adresy a administrátorský panel držať na vyhradenom internom rozhraní. Podobné obídenie overenia vo vTM útočníci zneužili v roku 2024.

Ivanti uviedla, že niektoré chyby pomohli nájsť AI nástroje používané pri jej bezpečnostnom testovaní, neupresnila však ktoré. Podľa bezpečnostných upozornení všetkých šesť chýb nahlásili Mohamed Elawadly a Paweł Bednarz. Nejde o prvú kritickú sériu pre ITSM v tomto roku. Podľa SecurityWeek Ivanti v septembri opravila osem chýb v Neurons for ITSM, z toho šesť kritických.

## SAP: dve chyby s CVSS 10,0

Decembrový balík SAP obsahuje 32 nových bezpečnostných poznámok, dve upozornenia na GitHube a štyri aktualizácie starších poznámok, spolu s ôsmimi kritickými položkami.

- **CVE-2026-120171** postihuje nasadenia SAP Commerce Cloud na COM_CLOUD 2211-JDK21, kde sú zapnuté moduly yForms a konfiguračný problém sprístupňuje komponent zvonku. Neoverený útočník môže vykonávať neoprávnené operácie vrátane zmeny obsahu. Opravou je balík 2211-jdk21.21 a aplikácie je potrebné znova zostaviť a nasadiť.
- **CVE-2026-120164** sa týka SAP BTP Kyma Runtime API Gateway. Keď sa prekrývajú benevolentné a reštriktívne pravidlá APIRule v2, brána nesprávne vynucuje autorizáciu, takže neoverení používatelia môžu čítať alebo meniť dáta backendu. Postihnuté sú verzie 3.12.1 a staršie, opravu prináša verzia 3.12.2.

Bezpečnostná firma Onapsis uviedla, že tri ňou prispené poznámky vznikli zo spolupráce s XBOW, nepovedala však, či chyby našla umelá inteligencia.

## WatchGuard: firewally a riadiaci server

46 CVE od WatchGuardu sa týka Fireware OS vo firewalloch Firebox a WatchGuard System Manager (WSM). Aktualizácia firewallov WSM neopraví, ten potrebuje vlastnú aktualizáciu na verziu 2026.5.

Vo WSM chyba CVE-2026-142511 (CVSS 9,9) umožňuje neoverenému vzdialenému útočníkovi cez vystavené rozhranie na správu čítať citlivé konfiguračné údaje a meniť nastavenia servera alebo položky v úložisku prihlasovacích údajov. CVE-2026-129093 (CVSS 9,3) poskytuje neoverený prístup k uloženým šifrovacím kľúčom Log Servera a k certifikátom podpísaným CA aj s ich súkromnými kľúčmi.

Vo firewalloch je CVE-2026-93887 (CVSS 9,3) poškodenie pamäte vo VPN kóde pred overením, ktoré môže viesť k spusteniu kódu na zariadeniach s Mobile VPN cez IKEv2 s EAP-MSCHAPv2. CVE-2026-133164 (CVSS 9,3) je chyba haldy v procese iked pre VPN, ktorá nevyžaduje žiadnu špeciálnu konfiguráciu. Staršia chyba v tom istom procese bola zneužitá v roku 2025. CVE-2026-129183 (CVSS 9,5) umožňuje útočníkovi na sieťovej trase medzi centrálne spravovaným Fireboxom a jeho Management Serverom zhodiť proces pripojenia a prípadne spustiť kód ako root. Opravy sú vo Fireware 2026.5 alebo 12.12.5, pre modely T15 a T35 s verziou 12.0 a novšou však pre CVE-2026-129183 nie je uvedené opravené vydanie. Žiadne z upozornení WatchGuardu neuvádza dočasné riešenie.

## Čo to znamená pre vašu firmu

Každý z týchto produktov má citlivé miesto v infraštruktúre: systémy service desku uchovávajú údaje o používateľoch a majetku, Commerce Cloud prevádzkuje e-shopy, API brány chránia backendové systémy a firewally okraj siete. Chyby bez potreby prihlásenia v takýchto produktoch zvyčajne rýchlo pritiahnu útočníkov, keď sa rozšíria podrobnosti, ako ukázali staršie prípady Ivanti a WatchGuard.

Priority pre IT tímy: nainštalovať lokálnu opravu ITSM od Ivanti a overiť, že cloudové inštancie bežia na verzii 2026.3.1.3 alebo novšej, aktualizovať vTM na 22.9R7, skontrolovať, či je SAP yForms dostupné zvonku, a nasadiť opravu, aktualizovať Kyma API Gateway a preveriť prekrývajúce sa pravidlá APIRule v2 a aktualizovať firewally WatchGuard aj WSM. Majitelia Fireboxov T15 alebo T35 by mali sledovať, kedy príde oprava CVE-2026-129183.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/ivanti-sap-and-watchguard-patch.html), [SecurityWeek](https://www.securityweek.com/ivanti-patches-critical-flaws-across-enterprise-security-products/)
