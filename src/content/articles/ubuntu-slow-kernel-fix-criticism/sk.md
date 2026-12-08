---
title: "Používatelia kritizujú Canonical za pomalú bezpečnostnú opravu jadra"
description: "K 3. novembru boli opravené jadrá pre CVE-2026-98432 v LTS vydaniach stále v testovaní."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, bezpečnosť, jadro]
date: 2026-11-05 02:15
---

Canonical čelí kritike používateľov Ubuntu, pretože vydanie opravy vážnej chyby v jadre Linuxu trvá dlho. K 3. novembru 2026 boli opravené jadrá pre Ubuntu 22.04, 24.04 a 26.04 LTS stále v testovaní, týždne po tom, čo Debian vydal vlastnú opravu. O kritike informoval web OMG! Ubuntu 4. novembra v článku s podpisom Joey Sneddon.

## Chyba

Chyba s označením CVE-2026-98432 je typu use-after-free v kóde jadra, ktorý spracúva prichádzajúce spojenia TCP cez IPv4 počas nadväzovania spojenia. Predpokladá sa, že existuje od roku 2016. Podľa bezpečnostného bulletinu Red Hat RHSB-2026-016 môže útočník pomocou špeciálne upravených dát zhodiť počítač, použiť chybu na útok odopretím služby alebo spustiť kód s právami roota.

Tím CVE jadra ju hodnotí na 9,8 bodu na stupnici CVSS 3.1. Oracle a SUSE jej dávajú 8,1, pretože ju považujú za ťažšie zneužiteľnú v praxi. Web OMG! Ubuntu uvádza, že podľa výskumu spoločnosti Anthropic nevydaný model Claude vytvoril funkčný exploit, ktorý cez Multipath TCP (MPTCP) dáva vzdialenému útočníkovi prístup roota. Samotná oprava je podľa správ zmena v dvoch riadkoch.

## Kritika

Debian vydal opravené jadro týždne pred Ubuntu. Keď Canonical na sieti X oznámil, že opravené jadrá sú v testovaní, prišla odpoveď z účtu Anthony Ronning, podľa ktorej neexistuje žiadne vysvetlenie, prečo Ubuntu týždne spalo za volantom. Rovnaký výraz použil aj ďalší účet na X, ackshaey.

Rýchlo sa šíril blogový príspevok WTF Ubuntu na webe chalmovsky.com. Podľa príspevku jeho autor presúva servery preč z Ubuntu, pretože úplne stratil dôveru v systém ako bezpečnú a spoľahlivú platformu.

## Odpoveď Canonicalu

Podľa Canonicalu sa jadrá pred vydaním testujú na tisícoch certifikovaných serverov a zariadení. Kto chce opravu skôr, môže zapnúť časť repozitára `-proposed` a nainštalovať jadro odtiaľ. Canonical odmietol vypnutie MPTCP ako náhradné riešenie a za jedinú vhodnú ochranu označil bezpečnostné aktualizácie, pretože chyba sa netýka len tejto funkcie. Dátum vydania neuviedol.

Web OMG! Ubuntu dáva oneskorenie do súvislosti s novým harmonogramom bezpečnostných aktualizácií jadra, ktorý Canonical zaviedol v septembri, aby opravy vychádzali rýchlejšie. Podľa neho jadrá prechádzajú pevným obdobím testovania, kým sa dostanú medzi stabilné aktualizácie.

## Čo to znamená

Prípad ukazuje základnú dilemu distribúcií s dlhodobou podporou: široké testovanie na hardvéri znižuje riziko chybnej aktualizácie, ale znamená aj to, že známa a verejná chyba zostáva otvorená dlhšie. Pri serveroch dostupných z internetu je praktickou radou sledovať stav opraveného jadra a zvážiť časť `-proposed` namiesto čakania na bežnú aktualizáciu.

Písali o tom aj [Red Hat](https://access.redhat.com/security/vulnerabilities/RHSB-2026-016).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ubuntu-fix-tcp-bug-criticism), 5. novembra 2026
