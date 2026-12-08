---
title: "Útočníci šíria cez chybu vo FortiClient EMS zlodeja údajov"
description: "CVE-2026-35616 je chyba riadenia prístupu v serveri na správu koncových bodov."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti, malvér]
date: 2026-05-29 15:15
---

Útočníci zneužívajú známu chybu vo FortiClient Enterprise Management Server (EMS) od Fortinetu na šírenie nového programu na krádež prihlasovacích údajov do firemných počítačov. Help Net Security 29. mája 2026 informoval o kampani, ktorú Arctic Wolf Labs pozorovalo v máji a opísalo v blogovom príspevku 27. mája.

## Zraniteľnosť

Chyba CVE-2026-35616 je nesprávne riadenie prístupu vo FortiClient EMS, teda v serveri, ktorým firmy spravujú FortiClient na koncových zariadeniach a posielajú im pravidlá VPN a zabezpečenia. Umožňuje obísť autentifikáciu a autorizáciu API. Podľa Arctic Wolf systém spracuje špeciálne upravené HTTP požiadavky na niektoré koncové body EMS bez platných prihlasovacích údajov ako administrátorské akcie.

Chyba nie je nová. Fortinet dostal hlásenie 31. marca 2026, keď už bolo zachytené jej zneužívanie, a zverejnil ju začiatkom apríla po tom, čo Defused Cyber zachytil zero-day útoky. Servery, ktoré nikto neaktualizoval, ostávajú zraniteľné.

## Ako útok funguje

Po získaní administrátorského prístupu k serveru EMS útočníci zmenili nastavenie remind_upgrade_after a vložili škodlivý skript do Remote Access Profile a politiky koncových zariadení. Trik obracia správcovský server proti jeho vlastným klientom. Keď spravovaný počítač potom otvoril tunel IPsec VPN, FortiClient spustil skript, ktorý cez PowerShell stiahol a spustil súbor FortiEndpoint_Patch.exe.

Názov mal pôsobiť ako bežná aktualizácia Fortinetu. V skutočnosti ide o program na krádež údajov pre Windows skompilovaný v MinGW, ktorý Arctic Wolf pomenoval EKZ Infostealer.

## Čo kradne

EKZ sa zameriava na prehliadače postavené na Chromiu a Gecku, jadre Firefoxu, a tiež na e-mailových klientov. Zbiera cookies relácií, uložené heslá a údaje automatického dopĺňania vrátane údajov kariet, adries a telefónnych čísel a obchádza šifrované úložisko Chrome. Všetko zapisuje do logu. Samostatný skript v PowerShelli potom log odošle cez nešifrované HTTP na server s adresou 83.138.53[.]110.

Ukradnuté cookies relácií sú obzvlášť cenné, lebo môžu útočníkov pustiť do účtov bez hesla aj bez druhého faktora.

## Čo robiť

Arctic Wolf odporúča čo najskôr aktualizovať FortiClient EMS na opravenú verziu a obmedziť prístup k správcovskému portu EMS 8013 na dôveryhodné rozsahy IP. Správcovia by mali v logoch EMS hľadať záznam „Certificate not found in request header“, po ktorom nasleduje úspešná aktualizácia od „fortinet-ca2“, a sledovať nečakané zmeny Remote Access Profile, prihlásenia z Toru alebo prenajatých serverov a PowerShell spustený procesmi fortitray.exe alebo ipsec.exe. Na koncových zariadeniach signalizuje nákazu súbor C:\ProgramData\log.txt a prevádzka POST na adresu útočníkov.

Organizácie, ktoré nájdu stopy, by mali relácie prehliadačov a uložené heslá na zasiahnutých počítačoch považovať za kompromitované a zmeniť ich.

Písali o tom aj: [Arctic Wolf](https://arcticwolf.com/resources/blog-uk/forticlient-ems-exploited-cve-2026-35616-to-deliver-ekz-infostealer-disguised-as-a-fortinet-patch/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/forticlient-ems-vulnerability-infostealer/), 29. mája 2026
