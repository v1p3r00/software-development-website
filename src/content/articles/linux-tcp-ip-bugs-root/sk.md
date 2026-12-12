---
title: "Dve chyby use-after-free v TCP/IP stacku Linuxu dávajú bežnému používateľovi root bez user namespaces"
description: "CVE-2026-143204 a CVE-2026-143466 v socketovom kóde jadra umožňujú lokálnu eskaláciu oprávnení. Opravy sú v upstreame, Debian aktualizoval, Red Hat spochybňuje závažnosť."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, linux-kernel, bezpečnosť]
date: 2026-12-12 07:20
image: /articles/linux-tcp-ip-bugs-root/share-sk.jpg
---

Dve zraniteľnosti v socketovom kóde TCP/IP jadra Linuxu umožňujú bežnému lokálnemu používateľovi získať oprávnenia root a na rozdiel od mnohých nedávnych exploitov jadra sa pritom nespoliehajú na user namespaces. Chyby nahlásil výskumník Hyunwoo Kim, majú označenie CVE-2026-143204 a CVE-2026-143466 a skóre CVSS 7,8. Opravy sa dostali do hlavných vetiev jadra a podrobnosti sa objavili v mailing liste oss-security v stredu 9. decembra. Portál The Hacker News o zisteniach informoval 10. decembra.

Obe chyby sú typu use-after-free. Socket si uchováva stav z predchádzajúcej roly alebo rodiny adries a neskoršia aktivita potom môže siahnuť na pamäť, ktorá už bola uvoľnená. Ak útočník ovplyvní, čo sa do tejto uvoľnenej pamäte dostane, môže sa z bežného účtu dostať až k oprávneniam root.

## „Use-After-Rebirth“

Kim výskum nazýva „Use-After-Rebirth“ a opisuje celkovo sedem zistení, každé s vlastným exploitom. Identifikátor CVE majú zatiaľ len dve. „Tieto dve záplaty riešia väčšinu zraniteľností v tejto triede chýb, niektoré však zostávajú“ (These two patches address most of the vulnerabilities in this bug class, though some remain), uvádza Kim. Zvyšné problémy zatiaľ verejne opísané neboli.

Dotknutý sieťový kód siaha až k jadru 2.6.12 z roku 2005, hoci jednotlivé chyby vznikli v rôznych obdobiach.

Pre obrancov je pozoruhodné, že nie sú potrebné namespaces. Mnohé distribúcie a zabezpečené systémy obmedzujú neprivilegované user namespaces práve preto, že na nich stojí veľa exploitov jadra. Toto opatrenie tu nepomôže.

## Tvrdenia o exploitoch

Verejný exploit cieli na Ubuntu 26.04 s jadrom 7.0.0-30-generic a podľa správ dáva z bežného účtu root shell. Kim tvrdí aj únik z kontajnera, neuvádza však, aký runtime, hostiteľ či nastavenia sú na to potrebné. Tieto výsledky zatiaľ nikto nezávisle nezopakoval.

Podľa The Hacker News CVE-2026-143204 poskytla bežnej aplikácii prístup root aj na zariadení Samsung Galaxy S26 Ultra s beta firmvérom One UI 9.5. Exploit pre Android Kim zadržiava, kým zariadenia Galaxy nedostanú opravu, a zverejňuje len jeho hash.

V čase zverejnenia neexistovali verejné dôkazy o zneužívaní chýb v praxi.

## Opravy a spor o závažnosť

Debian už vydal opravené balíky, verziu 6.1.194-1 pre Debian 12 a 6.12.121-1 pre Debian 13. Tracker Ubuntu v čase vydania článku The Hacker News stále uvádzal obe chyby ako nevyriešené. Používatelia dlhodobo podporovaných vetiev jadra 5.10 a 5.15, ktorých podpora minulý týždeň skončila, musia prejsť na podporovanú vetvu alebo na jadro od dodávateľa so spätne portovanou opravou.

Druhá oprava zároveň odstraňuje starú voľbu socketu IPV6_ADDRFORM. Vývojári jadra uvádzajú, že ju súčasný dual-stack softvér nepotrebuje. Záznamy jadra tiež spomínajú nedávny nárast automatizovaných hlásení chýb a hlásení s pomocou AI v tejto časti kódu, čo čiastočne vysvetľuje, prečo správcovia staré správanie radšej odstránili alebo zablokovali, než aby ho obchádzali.

Red Hat vidí závažnosť inak. Obe chyby hodnotí ako stredné (Moderate), dopad opisuje ako odopretie služby a podľa neho ani jedna nedáva vyššie oprávnenia. Jeho vlastné stránky však uvádzajú predbežný vektor CVSS 7,8 s vysokým dopadom na dôvernosť a integritu, čo s týmto hodnotením nesedí.

## Čo to znamená pre vašu firmu

Chyby lokálnej eskalácie oprávnení sú najdôležitejšie tam, kde jedno jadro zdieľa nedôveryhodný kód alebo veľa používateľov. Prioritou sú viacpoužívateľské servery, hostitelia kontajnerov, uzly Kubernetes a CI runnery, ktoré zostavujú kód z pull requestov. Na takých systémoch môže jeden kompromitovaný účet alebo škodlivá úloha zostavenia viesť k úplnej kontrole nad strojom.

Skontrolujte obe CVE v bezpečnostnom trackeri svojej distribúcie a naplánujte aktualizáciu jadra a reštart. Nespoliehajte sa na obmedzenie namespaces ako na obchádzku, pretože exploity ich nepotrebujú. Ak ešte prevádzkujete jadrá 5.10 alebo 5.15, naplánujte prechod na podporovanú vetvu už teraz.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html), [popis Use-After-Rebirth](https://github.com/V4bel/UAR), [Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2026-143466)
