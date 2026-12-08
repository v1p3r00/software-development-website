---
title: "Ubuntu vylepšil žiadosti o povolenia pre snapy počas behu"
description: "Používatelia môžu povoliť prístup k systému a hardvéru vo chvíli, keď o to aplikácia požiada."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie, súkromie]
date: 2026-05-07 15:15
---

Výzvy na povolenia pre aplikácie snap v Ubuntu sa objavujú menej často, sú flexibilnejšie a už pokrývajú aj mikrofón. Zmeny opísal Oliver Calder z Canonicalu v príspevku na Ubuntu Discourse 6. mája 2026 a OMG! Ubuntu o nich informoval 7. mája. Funkcia, ktorá umožňuje udeliť aplikáciám prístup k súborom a hardvéru počas behu, sa s Ubuntu 26.04 prvýkrát dostáva do vydania LTS, stále je však experimentálna.

## Ako výzvy fungujú

Aplikácie snap sa k niektorým rozhraniam bežne pripájajú automaticky. Rozhranie `home` dáva prístup k súborom a priečinkom v domovskom adresári a `camera` k webkamere. So zapnutými výzvami musí používateľ takýto prístup výslovne schváliť.

Technicky AppArmor zachytí každú operáciu, pre ktorú neexistuje povoľujúce pravidlo, a odovzdá ju démonovi snapd. Snapd overí, či už existuje zodpovedajúce pravidlo. Ak nie, požiada klienta výziev o zobrazenie dialógu a z odpovede používateľa vytvorí nové pravidlo.

## Čo je nové v Ubuntu 26.04

Výzvy sa zobrazujú zriedkavejšie a dávajú viac kontroly. Žiadosť sa dá povoliť alebo zamietnuť a dá sa zvoliť, ako dlho povolenie platí. V niektorých prípadoch sa prístup dá obmedziť na konkrétne priečinky, napríklad grafický editor smie čítať len súbory PNG v jednom podpriečinku adresára Obrázky. Dialógy dostali nový dizajn a nové funkcie AppArmor umožňujú lepšie odpovede typu „Povoliť raz“ a „Zamietnuť raz“.

Aplikácie teraz môžu cez rozhranie `audio-record` žiadať aj o prístup k mikrofónu. Vyžadovalo si to zmeny vo WirePlumberi, správcovi zvukových relácií, ktorý sa pri pokuse aplikácie nahrávať zvuk priamo pýta snapd.

Funkcia sa vyvíjala postupne. Výzvy pre rozhranie `home` prišli v Ubuntu 24.10. Ubuntu 25.04 prinieslo menej opakovaných výziev a pravidlá, ktoré prežijú reštart snapd, a Ubuntu 25.10 pridalo výzvy pre kameru a dočasné pravidlá, ktoré vypršia pri odhlásení.

## Ako to vyskúšať

Funkcia je predvolene vypnutá. V Ubuntu 26.04 LTS sa zapína v aplikácii Security Center voľbou, ktorá vyžaduje, aby aplikácie žiadali o systémové povolenia. V Ubuntu 24.04 LTS treba najprv nainštalovať snap Security Center. Keďže samotný klient výziev je snap, vylepšenia sa dostanú aj do Ubuntu 24.04 a 25.10. Udelené povolenia sa dajú neskôr spravovať v Security Center.

## Obmedzenia

Výzvy sa týkajú len aplikácií snap. Balíky deb obmedzuje AppArmor bez výziev a aplikácie Flatpak používajú portály XDG. Výzvy len filtrujú prístup, ktorý by rozhranie aplikácie inak povolilo automaticky, nové práva neudeľujú. Canonical plánuje v ďalších cykloch vydaní pridávať funkcie a časti jadra poslať do hlavnej vetvy jadra Linuxu.

Písali o tom aj: [Ubuntu Discourse](https://discourse.ubuntu.com/t/permissions-prompting-a-deep-dive/81785)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-snap-prompting-client-improved), 7. mája 2026
