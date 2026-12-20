---
title: "Project Zero: kritickú chybu v linuxovom TCP možno spustiť aj bez Multipath TCP"
description: "Jann Horn vyvolal CVE-2026-98432 cez bežné TCP spojenie pomocou IP fragmentov. Opravené jadrá sú dostupné od októbra."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, linux]
date: 2026-12-20 07:42
image: /articles/linux-tcp-flaw-without-mptcp/share-sk.jpg
---

Kritickú chybu typu use-after-free v TCP kóde linuxového jadra možno spustiť cez bežné TCP spojenie, nielen na systémoch s Multipath TCP (MPTCP). Tím Google Project Zero zverejnil 18. decembra 2026 laboratórnu ukážku, v ktorej Jann Horn opisuje novú cestu k chybe CVE-2026-98432, ktorú vývojári jadra hodnotia skóre 9,8 z 10. Oprava existuje od októbra, takže pre správcov platí jednoduché odporúčanie: overiť, či je opravené jadro naozaj nainštalované a spustené.

## Chyba

Problém je v kóde, ktorý zakladá nové IPv4 TCP spojenia. Ako vysvetľuje The Hacker News, jadro odovzdáva IP voľby žiadosti o spojenie novému socketu bez ich skopírovania. Ak v nevhodnej chvíli dorazí opakovane odoslaný paket, jedno jadro procesora môže tieto voľby čítať vo chvíli, keď ich iné jadro už uvoľnilo. Chyba existuje od jadra 4.4.

Predchádzajúce verejné práce vrátane októbrovej ukážky spoločnosti Anthropic, v ktorej exploit vytvorený jedným z jej modelov spúšťal príkazy ako root na serveri s MPTCP, sa spoliehali na Multipath TCP, aby jedno spojenie spracúvali dve jadrá naraz. Preto niektorí považovali systémy bez MPTCP za bezpečné. Bezpečnostný tím jazyka Go už v októbri upozorňoval, že podstata chyby nie je viazaná na MPTCP.

## Ako sa k chybe dostať bez MPTCP

Hornov text na blogu Project Zero využíva receive-side scaling (RSS), funkciu, ktorou sieťové karty rozdeľujú prichádzajúcu prevádzku medzi jadrá procesora. RSS bežne počíta hash z adries a portov spojenia, takže všetky pakety jedného spojenia skončia na rovnakom jadre. IP fragmenty však nenesú čísla TCP portov, a preto sa dajú zaradiť len podľa IP adries.

Na testovacom stroji bola karta Broadcom BCM5762 s dvoma prijímacími frontami. Hornov program otvoril spojenie so službou SSH a potom poslal duplicitnú žiadosť o spojenie rozdelenú na IP fragmenty. Fragmenty tak mohli skončiť v inej fronte a na inom jadre než zvyšok spojenia. Keď sa to stalo, nástroj KASAN v jadre zaznamenal čítanie uvoľnenej pamäte v kóde pre IPv4 voľby.

Test bol upravený tak, aby sa súbeh dal ľahšie vyvolať. Horn používa jadro 7.2.9 so zapnutým KASAN a do zraniteľnej funkcie pridáva oneskorenie 200 milisekúnd. Podľa správy nejde o žiadne útoky ani spustenie kódu a cieľom podľa textu nebolo skúmať, nakoľko je chyba v praxi zneužiteľná. Hlavným odkazom je, že interakciu RSS a fragmentácie treba brať do úvahy pri hodnotení závažnosti súbehových chýb v sieťovom zásobníku.

## Opravy a dočasné riešenia

Oprava je v hlavnej vetve jadra 7.3. Podľa záznamu CVE, ktorý cituje The Hacker News, sú prvými opravenými stabilnými vydaniami 5.10.272, 5.15.223, 6.1.190, 6.6.159, 6.12.113, 6.18.56 a 7.2.10.

- Ubuntu ponúka opravy v balíkoch 5.15.0-203.213 (22.04 LTS), 6.8.0-149.149 (24.04 LTS) a 7.0.0-43.43 (26.04 LTS). Staršie LTS vydania ich dostanú cez Ubuntu Pro.
- Debian má verziu 6.1.190-1 pre Debian 12 a 6.12.113-1 pre Debian 13.
- Red Hat Enterprise Linux má MPTCP predvolene vypnuté, no aj tak je zraniteľný. Bulletin Red Hatu aktualizovaný 5. decembra opisuje pravidlo nftables, ktoré zahadzuje prichádzajúce IPv4 TCP pakety s IP voľbami. Riziko znižuje, môže však narušiť legitímnu prevádzku a nepokrýva prevádzku medzi podmi v OpenShifte.

## Čo to znamená pre vašu firmu

Zatiaľ nie je jasné, ako často k súbehu dochádza na neupravenom jadre pri reálnej prevádzke, a touto cestou nikto neukázal spustenie kódu. Argument, že firma MPTCP nepoužíva, však už nie je dôvodom odkladať aktualizácie. Do úvahy prichádza každý linuxový server dostupný z internetu s počúvajúcou TCP službou, teda aj SSH, webové a poštové servery. Oplatí sa overiť, či sa stroje reštartovali do opraveného jadra, vrátane zariadení typu appliance a hostiteľov kontajnerov, ktoré často zaostávajú.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/google-finds-new-way-to-trigger.html), [Google Project Zero](https://projectzero.google/2026/12/linux-ip-concurrency.html)
