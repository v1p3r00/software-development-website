---
title: "systemd 263-rc3 bráni lokálnym názvom kontajnerov zatieniť globálne DNS názvy"
description: "Tretí kandidát na vydanie systemd 263 obmedzuje preklad názvov cez machined na jednoslovné názvy, takže kontajner už nemôže uniesť napríklad foo.example.com."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, linux, systemd, dns]
date: 2026-12-13 07:11
image: /articles/systemd-263-rc3-dns/share-sk.jpg
---

Projekt systemd v piatok 11. decembra vydal tretieho kandidáta na vydanie systemd 263. Okrem opráv na poslednú chvíľu prináša systemd 263-rc3 jednu podstatnú zmenu v preklade názvov: lokálne stroje a kontajnery registrované v systemd-machined sa už nedajú preložiť pod názvom, ktorý obsahuje bodky. Cieľom je zabrániť tomu, aby lokálne registrované stroje unášali alebo zatieňovali názvy v globálnom priestore DNS.

## Čo sa zmenilo

Služba systemd-machined eviduje lokálne virtuálne stroje a kontajnery, napríklad tie spustené cez systemd-nspawn. Ich názvy sa dajú preložiť dvoma spôsobmi: cez modul `nss-mymachines` pre menný systém glibc a cez prepojenie v systemd-resolved.

Ako vysvetľuje Phoronix, doteraz bolo možné zaregistrovať stroj napríklad pod názvom `foo.example.com` a ten sa potom dal preložiť pod týmto úplným názvom. Takýto lokálny záznam zatienil skutočný DNS názov rovnakej domény. Akýkoľvek klient s oprávnením registrovať stroje tak mohol na danom systéme presmerovať prevádzku verejného názvu hostiteľa.

Od rc3 modul `nss-mymachines` aj prepojenie v resolved prekladajú len názvy strojov s jedinou časťou, teda bez bodiek. Podľa správ k commitom v pull requeste resolved posiela machined iba jednoslovné názvy a machined v zozname filtrovaných domén ohlasuje len takéto názvy. Viacdielne názvy idú cez bežné DNS. Manuálová stránka systemd-resolved teraz vysvetľuje, že jednoslovné názvy a názvy pod `.local` sa prekladajú v lokálnom rozsahu, ostatné viacdielne názvy sa riadia pravidlami dôvery DNS.

Zmenu pripravil Lennart Poettering v pull requeste č. 45266 s názvom „tighten rules on machined/resolved integration“, ktorý bol zlúčený 8. decembra. Pribudol aj test, ktorý zaregistruje jeden jednoslovný a jeden bodkovaný názov stroja a overí, že dostupný je len prvý.

## Zvyšok systemd 263

Podľa Phoronixu sú ostatné zmeny v rc3 drobné opravy. Stabilné vydanie systemd 263 sa očakáva čoskoro a prinesie mnoho nových funkcií. Prvý kandidát na vydanie priniesol prvý kód v jazyku Rust, experimentálny sprostredkovateľ pseudo TTY a manifest, rc2 pridal zmenu pre periférie Thunderbolt a USB4.

## Čo to znamená pre vašu firmu

Ak prevádzkujete kontajnery alebo virtuálne stroje cez systemd-nspawn či iné nástroje, ktoré sa registrujú v systemd-machined, skontrolujte ich pomenovanie skôr, ako systemd 263 príde do vašej distribúcie. Stroj s názvom `web.internal.example` sa po aktualizácii cez machined nepreloží. Takéto stroje premenujte na jednoslovné názvy, napríklad `web`, alebo im pridajte riadne záznamy v DNS či v `/etc/hosts`. Skripty a konfigurácie služieb, ktoré sa na kontajnery odkazujú bodkovanými názvami, otestujte s kandidátom na vydanie.

Z pohľadu bezpečnosti zmena odstraňuje možnosť, aby lokálny proces s oprávnením registrovať stroje presmeroval verejný názov hostiteľa na tom istom systéme. Správcovia hostiteľov pre viacerých nájomcov a CI bežcov, ktorí spúšťajú kontajnery na požiadanie, by ju mali brať ako užitočné sprísnenie a naplánovať aktualizáciu, keď ich distribúcia vydá systemd 263.

Zdroj: [Phoronix](https://www.phoronix.com/news/systemd-263-rc3), [GitHub: systemd PR #45266](https://github.com/systemd/systemd/pull/45266)
