---
title: "Útočník získal za osem sekúnd prístup k 94 neaktualizovaným bránam Citrix"
description: "Spoločnosť SOCRadar našla súbory útočníka vo voľne prístupnom priečinku. Zneužitá chyba CVE-2026-19490 má opravu od augusta."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router s externými anténami"
coverCredit: "Foto: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-správy, security, vulnerabilities]
date: 2026-12-31 07:40
image: /articles/citrix-netscaler-94-sessions/share-sk.jpg
---

Neznámy útočník získal 24. decembra 2026 v priebehu ôsmich sekúnd platné relácie na 94 zariadeniach Citrix NetScaler. Uvádza to bezpečnostná firma SOCRadar. Využil kritickú chybu CVE-2026-19490, ktorá dovoľuje obísť prihlásenie. Citrix [vydal opravu už v auguste](/sk/articles/citrix-netscaler-cve-2026-19490/), takže tieto zariadenia zostali asi štyri mesiace bez aktualizácie.

NetScaler stojí na okraji firemnej siete a zamestnancom zabezpečuje vzdialený prístup. Kto má platnú reláciu, toho zariadenie považuje za prihláseného používateľa.

## Osemnásť minút na Štedrý deň

SOCRadar mohol operáciu sledovať vďaka tomu, že útočník nechal výsledky skenovania, skripty, záznamy a správu v priečinku otvorenom pre každého.

Prvé skenovanie sa začalo o 06:45 UTC. V zozname bolo 9337 adries NetScaler v 69 krajinách a 98 z nich sa ukázalo ako zraniteľných. Platný súbor cookie relácie vrátilo 94 zariadení. Do 07:03 útočník preveril všetky ciele na viacero chýb, získal relácie, začal skúšať umiestniť program s plnými právami a uložil správu v ruštine.

Zraniteľné zariadenia boli najmä v Nemecku, na Taiwane, v Hongkongu, Rakúsku, Francúzsku, Španielsku, Švajčiarsku, Južnej Kórei a v Spojených arabských emirátoch.

## Čo sa útočníkovi nepodarilo

Pri šiestich bránach zašiel ďalej a pokúsil sa získať úplnú kontrolu cez novšie chyby, okrem iného CVE-2026-88771. Podľa SOCRadar neuspel. O [septembrových útokoch na tieto chyby](/sk/articles/netscaler-zero-day-cve-2026-88772/) sme už písali.

V menej než tucte prípadov skúšal, či brána prepošle požiadavky na cudzie weby, a dve ich zrejme preposlali. Súbory neukazujú, že by sa dostal k interným firemným systémom.

## Rýchlosť vďaka automatizácii

Totožnosť útočníka nie je známa. Tempo, štylizácia správy a stopy v kóde podľa SOCRadar naznačujú, že mohol pomáhať agent AI. Ide o odhad, nie o dokázaný fakt.

Firma zdôrazňuje, že na operácii nebolo nič nové. Kódy na zneužitie už boli verejné. Automatizácia však umožňuje vyskúšať každú adresu v zozname. Keďže priečinok bol otvorený, k výsledkom sa mohli dostať aj ďalší.

V ten istý deň niekto [prenikol aj do cloudovej služby Citrix Endpoint Management](/sk/articles/citrix-endpoint-management-breach/). Správy tieto dve udalosti nespájajú.

## Čo to znamená pre vašu firmu

Ak vaša firma používa NetScaler na vzdialený prístup, opýtajte sa správcu IT na presnú verziu a dátum poslednej aktualizácie.

- **Aktualizujte hneď.** Augustové opravy sú vo verziách 14.1-73.32 a 13.1-63.21. Neskoršie chyby vyžadujú novšie zostavenia, preto nainštalujte najnovšie dostupné.
- **Po aktualizácii ukončite všetky aktívne relácie.** Ukradnutá relácia by inak mohla zostať platná.
- **Skontrolujte záznamy** a hľadajte prihlásenia od 24. decembra, ktorým nezodpovedá činnosť skutočného používateľa.
- **Ak zariadenie doteraz nebolo aktualizované,** považujte ho za možno napadnuté a dajte ho preveriť.
- **Nespoliehajte sa na to, že ste malá firma.** Tento útočník prechádzal zoznam a na veľkosti nezáležalo.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html), [Rapid7](https://rapid7.com/blog/post/etr-cve-2026-19490-critical-vulnerability-affecting-citrix-netscaler-adc-and-netscaler-gateway)
