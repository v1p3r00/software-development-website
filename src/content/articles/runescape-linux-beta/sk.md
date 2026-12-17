---
title: "RuneScape dostal oficiálny launcher pre Linux, zatiaľ ako betu"
description: "Jagex vydal betaverziu linuxového launchera pre RuneScape. Medzi známymi chybami sú problémy grafík NVIDIA pod Waylandom."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Dva monitory, klávesnica a myš na stole v hernej izbe"
coverCredit: "Foto: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-správy, hry, linux]
date: 2026-12-17 07:09
image: /articles/runescape-linux-beta/share-sk.jpg
---

Štúdio Jagex vydalo oficiálny launcher pre Linux k svojej dlhoročnej online hre na hrdinov RuneScape. Britské štúdio oznámilo Linux Launcher Beta v utorok 15. decembra, po tichom spustení o deň skôr. Hráči na Linuxe si tak môžu stiahnuť natívny launcher, prihlásiť sa účtom Jagex a spustiť hru bez Wine alebo Protonu.

Krok nadväzuje na linuxovú betu launchera pre Old School RuneScape, ktorá vyšla v júli 2026. Hráči hlavnej hry RuneScape boli doteraz odkázaní na komunitné nástroje alebo spúšťali verziu pre Windows cez kompatibilné vrstvy.

## Čo Jagex vydal

Podľa [oficiálneho oznámenia](https://rs.runescape.com/news/19772-the-runescape-linux-launcher-beta-is-here) je postup jednoduchý: stiahnuť launcher, prihlásiť sa účtom Jagex, vybrať RuneScape a kliknúť na Play. Súbor je na webe RuneScape pod samostatným tlačidlom Linux. Podľa GamingOnLinux ide o AppImage, teda samostatný balík, ktorý by mal fungovať na väčšine distribúcií.

Jagex pritom krotí očakávania. Firma uvádza, že launcher testuje najmä na aktuálnych inštaláciách Ubuntu. Iné distribúcie budú podľa nej pravdepodobne fungovať tiež, rovnaký zážitok však sľúbiť nemôže. Článok podpory vysvetľuje, ako na niektorých systémoch doinštalovať chýbajúce knižnice.

Štúdio označuje vydanie za míľnik na dlhej ceste k lepšej podpore platforiem ako Linux a pristupuje k nemu ako k bete.

## Známe problémy

Oznámenie vymenúva najčastejšie hlásené chyby:

- Na systémoch s grafikou NVIDIA a Waylandom klient nerozpozná GPU a prepne sa na softvérové vykresľovanie. Výsledkom je veľmi nízka snímková frekvencia. Jagex ponúka obchádzku: skopírovať súbor .desktop launchera, premenovať ho a do riadku Exec doplniť premenné prostredia, ktoré vynútia ovládač Zink. Najprv treba launcher úplne ukončiť a pôvodného odkazu sa nedotýkať, pretože ho launcher prepisuje.
- Ručne zmenené grafické nastavenia sa môžu po zatvorení a opätovnom otvorení klienta stratiť.
- Klient môže zamrznúť pri zatvorení tlačidlom okna.

GamingOnLinux launcher vyskúšal na Fedora KDE. Hra sa prihlásila a načítala, zvuk však bol citeľne skreslený a sekal sa.

Podpora Vulkanu nie je súčasťou tohto vydania. Jagex spustil betu Vulkanu na Windows začiatkom roka 2026 a chce ju tam najprv vyladiť, až potom ju prinesie na Linux.

## Ďalšie kroky

Tím má cez sviatky voľno a vráti sa začiatkom januára. Jagex uvádza, že opravy vydá až v novom roku, keď to bude môcť urobiť bezpečne. Práca v roku 2027 sa sústredí na triedenie a opravu chýb, ktoré hlásia hráči na Linuxe, najmä problému s NVIDIA a Waylandom.

Chyby je možné hlásiť cez formulár odkazovaný z Discordu RuneScape, v samostatnom linuxovom kanáli na Discorde alebo vo vlákne s oznámením na Reddite. Jagex žiada uviesť distribúciu, jej verziu a prípadné chybové hlásenie.

RuneScape je aj na Steame, kde je zadarmo a má hodnotenie „Very Positive“. Na Steam Decku je označený ako Playable a beží tam verzia pre Windows cez Proton. Nový launcher je samostatná cesta pre používateľov desktopového Linuxu, ktorí chcú natívneho klienta.

## Čo to znamená pre vás

Ak hráte RuneScape na linuxovom desktope, môžete teraz používať oficiálny launcher namiesto komunitných obchádzok. Rátajte však s chybami typickými pre betu: majitelia grafík NVIDIA s Waylandom by mali použiť obchádzku so Zinkom a pri problémoch so zvukom alebo zamŕzaní je dobré chybu nahlásiť aj s presnými údajmi o systéme. Na Ubuntu je najväčšia šanca na bezproblémový štart.

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/runescape-for-linux-gets-an-official-beta/), [Jagex](https://rs.runescape.com/news/19772-the-runescape-linux-launcher-beta-is-here)
