---
title: "Chyba vo Vime umožňuje spustiť príkazy už pri otvorení súboru"
description: "CVE-2026-160591 sa týka Vimu v termináli na unixových systémoch. Opravuje ju verzia 9.2.1608, verzia 9.2.1611 zatvára ďalších päť dier."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, security, vulnerabilities, linux]
date: 2026-12-29 07:39
image: /articles/vim-modeline-command-flaw/share-sk.jpg
---

Chyba v textovom editore Vim môže na vašom počítači spustiť príkazy, keď otvoríte špeciálne pripravený súbor. Projekt Vim ohlásil opravu 27. decembra 2026 a The Hacker News o nej informoval o deň neskôr. Chyba má označenie CVE-2026-160591 a závažnosť 8,5 z 10.

Týka sa Vimu používaného v termináli na unixových systémoch vo verziách starších ako 9.2.1608. Grafická verzia podľa The Hacker News zasiahnutá nie je. Do vydania článku neboli hlásené žiadne útoky, ktoré by chybu využívali.

## Ako to funguje

Vim dokáže čítať nastavenia priamo z textu súboru. Takéto riadky sa volajú modeline a zvyčajne určujú neškodné veci, napríklad šírku tabulátora. Predvolene sú zapnuté pre všetkých okrem používateľa root.

Pri štarte sa Vim tiež pýta terminálu, kde je kurzor, a terminál pošle krátku odpoveď. Pripravený súbor vie zmeniť, ako Vim túto odpoveď chápe. Editor ju potom spracuje, akoby ste ju napísali na klávesnici, a tak sa dovnútra dostanú cudzie príkazy.

Ochrana `modelinestrict` je predvolene zapnutá a obmedzuje, čo modeline smie. Tento trik nezastavila, pretože kódy klávesov sa nikdy neporovnávali so zoznamom povolených nastavení.

Stačí súbor otvoriť, nič ďalšie netreba stlačiť.

## Šesť opráv naraz

Ostatných päť chýb má strednú závažnosť:

- **9.2.1606:** vloženie kódu pri otvorení súboru Ruby
- **9.2.1607:** vloženie kódu pri otvorení súboru Cucumber feature
- **9.2.1609:** spustenie príkazov cez spätné apostrofy v názve priečinka
- **9.2.1610:** vloženie príkazov cez názvy súborov vo vstavanom prehliadači netrw
- **9.2.1611:** spustenie kódu príkazom `gf` na pripravenom riadku s importom

Všetkých šesť opráv teda obsahuje až verzia 9.2.1611 alebo novšia. Hlavnú chybu nahlásil s pomocou AI prispievateľ s prezývkou raster0x2a a poznámka k oprave uvádza ako pomocníka aj Claude.

## Čo urobiť

Aktualizujte Vim cez správcu balíkov svojho systému. Repozitár Alpine edge už ponúka 9.2.1611. Iné distribúcie môžu opravu pridať do balíka so starším číslom verzie, preto si pozrite bezpečnostné oznámenie svojej distribúcie a neriaďte sa iba číslom.

Aktuálne nastavenia zistíte priamo vo Vime:

```
:set modeline? modelines? modelinestrict?
```

Uvidíte iba konfiguráciu. Či máte opravenú verziu, z nej nezistíte.

Kým nemáte aktualizáciu, neotvárajte vo Vime v termináli súbory z neznámych zdrojov. Platí to aj pre čerstvo stiahnuté projekty, lebo útok sa môže skrývať aj v súbore `tags`, teda v indexe, ktorý pomáha skákať po kóde.

## Vypnúť modeline nestačí

Debian má vo svojom balíku Vimu modeline vypnuté. Jednu cestu to zatvára, no príkazy v pripravenom súbore tags by sa spustiť mohli. Berte to ako ochranu navyše a aktualizáciu nainštalujte v každom prípade.

## Čo to znamená pre vašu firmu

Vývojári a správcovia celý deň otvárajú cudzie súbory: logy, ukážky kódu, projekty zákazníkov. K ich účtom často patria kľúče k serverom. Požiadajte toho, kto sa vám stará o linuxové stroje, aby do najbližšieho kola aktualizácií zaradil aj Vim, a to aj na serveroch, kde si jeho inštaláciu nikto nepamätá. Na mnohých systémoch je jednoducho preto, že bol ich súčasťou.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html)
