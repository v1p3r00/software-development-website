---
title: "Chyba BunkerBuster v jadre Linuxu prepustí prevádzku IPv6 cez firewall"
description: "Výskumníci sa dostali k zablokovanému portu SSH na serveri s Ubuntu. K 29. decembru nemali veľké distribúcie opravené jadrá pre stabilné vydania."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, security, linux]
date: 2026-12-31 07:41
image: /articles/bunkerbuster-linux-ipv6-firewall/share-sk.jpg
---

Novo zverejnená chyba v jadre Linuxu umožňuje dostať sa z internetu k službám, ktoré má vlastný firewall servera blokovať. Bezpečnostná firma Ikotas Labs ju opísala 28. decembra 2026 pod názvom BunkerBuster. Funguje iba cez IPv6 a má označenie CVE-2026-157642. The Hacker News 29. decembra uviedol, že Ubuntu, Debian, Red Hat Enterprise Linux ani Amazon Linux zatiaľ nevydali opravené jadrá pre svoje stabilné vydania.

Útoky, ktoré by chybu zneužívali, nie sú známe.

## Ako sa dá firewall oklamať

Veľké správy IPv6 môžu putovať po častiach, takzvaných fragmentoch. Jadro ich poskladá skôr, než ich firewall skontroluje. Ak správa obsahuje aj určité voliteľné hlavičky, jadro si zapíše nesprávnu pozíciu čísla portu, teda údaja o tom, ktorej službe je paket určený.

Firewall potom kontroluje jeden port, no jadro doručí paket na iný. Paket pre zablokovanú službu tak môže prejsť na základe pravidla, ktoré povoľuje niečo iné.

## Čo výskumníci predviedli

Cieľom bol server s Ubuntu 24.04 LTS, na ktorom na porte 2222 bežala služba vzdialeného prihlásenia SSH. Bežné spojenie firewall zahodil. Na spojenie cez túto chybu SSH odpovedalo, hoci blokujúce pravidlo stále platilo. Problém sa podarilo zopakovať aj na Arch Linuxe.

Chyba sama nikoho neprihlási. „Vlastné overenie služby stále platí,“ píše firma. Pri ukážke sa výskumníci prihlásili heslom ako bežný používateľ.

Test nezahŕňal pravidlá IPv4, samostatné firewallové zariadenia ani bezpečnostné skupiny cloudových poskytovateľov. Nie je známe, koľko serverov sa takto dá dosiahnuť.

## Stav opráv

Chyba je v jadre od verzie 3.13 z januára 2014. Prvé opravené vydania sú 6.6.166, 6.12.123, 6.18.69 a 7.3.10. Verzia 7.4 a novšie už opravu obsahujú. Pre rady 5.10, 5.15 a 6.1 nie je uvedené žiadne opravené vydanie, čo neznamená, že sú bezpečné.

Stav distribúcií podľa správy z 29. decembra:

- **Ubuntu:** stredná závažnosť. Na opravách pre 24.04 LTS a novšie sa pracuje, staršie LTS sú označené ako zraniteľné.
- **Debian:** jadrá v Debiane 12 a 13 sú zraniteľné.
- **Red Hat:** týka sa RHEL 8, 9 a 10. Chyba má hodnotenie „dôležitá“ a predbežné skóre 7,6.
- **Amazon Linux:** na opravy sa čaká.

Podobná chyba CVE-2026-139281 bola zverejnená 30. novembra. Jej oprava BunkerBuster nerieši, takže zraniteľný môže byť aj server aktualizovaný začiatkom decembra.

## Čo to znamená pre vašu firmu

Ak si prenajímate linuxový server s IPv6 a spoliehate sa len na jeho vlastný firewall, nepovažujte zablokované služby za nedostupné.

- **Pridajte druhú vrstvu.** Použite aj sieťový firewall poskytovateľa hostingu, a to aj pre IPv6.
- **Chráňte samotné služby.** Pri SSH používajte kľúče namiesto hesiel. Databázy a administráciu chráňte silným heslom, aj keď sú „zatvorené“.
- **Interné služby naviažte na lokálnu adresu,** ak ich zvonka nikto nepotrebuje.
- **IPv6 vypnite, len ak ho nepoužívate.** Red Hat to odporúča ako dočasné opatrenie, môže však narušiť aplikácie a siete kontajnerov.
- **Sledujte aktualizáciu jadra** a po inštalácii server reštartujte. Overte si obe čísla CVE.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html), [The Hacker News o predchádzajúcej chybe](https://thehackernews.com/2026/12/critical-21-year-old-linux-kernel-flaw.html)
