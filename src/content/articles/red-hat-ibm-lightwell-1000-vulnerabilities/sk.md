---
title: "Red Hat a IBM: projekt Lightwell s pomocou AI našiel viac ako 1 000 nových zraniteľností"
description: "Red Hat a IBM vďaka Lightwellu našli a opravili vyše 1 000 dosiaľ neznámych chýb v rozšírených balíkoch pre Javu. V októbri hlásili 400."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, red-hat, ibm]
date: 2026-12-12 07:36
image: /articles/red-hat-ibm-lightwell-1000-vulnerabilities/share-sk.jpg
---

Red Hat a IBM uvádzajú, že ich iniciatíva Lightwell poháňaná umelou inteligenciou už identifikovala viac ako 1 000 dosiaľ neznámych zraniteľností v open source softvéri, všetky v balíkoch pre Javu používaných v produkcii. Číslo, o ktorom vo štvrtok 10. decembra informoval portál Phoronix, je viac než dvojnásobkom vyše 400 zraniteľností, ktoré firmy ohlásili v októbri. Red Hat prácu opísal v blogu s názvom „Čo nás oprava 1 000 nových zraniteľností naučila o ére hrozieb poháňaných AI“ (What remediating 1000 novel vulnerabilities taught us about the era of AI-driven threats).

Podľa vyhlásenia, ktoré cituje Phoronix, boli chyby „identifikované, opravené a zabalené pre aktívne produkčné prostredia Javy“ (identified, remediated, and packaged for active production Java environments). Žiadna nemala identifikátor CVE ani sa neobjavila v tradičných databázach zraniteľností, takže tímy, ktoré sa spoliehajú len na štandardné skenery, ich nemohli vidieť.

## Čo je Lightwell

Lightwell je služba Red Hatu pre dodávateľský reťazec open source softvéru. Red Hat a IBM cez ňu dodali viac ako 100 000 overených balíkov pre Javu a Python. Októbrové oznámenie sa sústredilo na reálny kód v Jave a nový míľnik v tom pokračuje.

Gunnar Hellekson, viceprezident a generálny riaditeľ Lightwellu v Red Hate, v staršom blogu opisuje službu ako „dátový prúd, ktorý mení bezpečnostné opravy open source na veľkoobjemový tok v reálnom čase“ (a data firehose, turning open source security fixes into a high-volume, real-time stream). Zákazníci dostávajú podpísané binárky, zdrojový kód a zoznamy softvérových komponentov (SBOM) vo svojich existujúcich nástrojoch. Na vyššom stupni môžu pod embargom nahlasovať nové alebo verziovo špecifické zraniteľnosti a dostávať certifikované, spätne prenesené opravy pre staré alebo zafixované závislosti, napríklad knižnice pre Javu či Python. Podľa Helleksona môže byť certifikovaná oprava cez takúto službu dostupná do 24 hodín, zatiaľ čo niektorým organizáciám trvá šesť až deväť mesiacov, kým opravu nasadia do produkcie.

## Nie trofej, tvrdia firmy

Red Hat podáva číslo 1 000 skôr ako varovanie než úspech. „Zdôrazňujeme to ako prevádzkovú kontrolu reality, nie ako chvíľu na trofeje“ (We highlight this as an operational reality check, not as a trophy moment), píše sa vo vyhlásení. „Každá jedna z týchto chýb sa nachádzala vo vyspelých, široko nasadených balíkoch pre Javu“ (Every single one of these flaws sat inside mature, widely deployed Java packages). Podľa vyhlásenia tieto balíky podporujú produkčné bankové systémy, chrbticové telekomunikačné siete a zdravotnícku infraštruktúru.

Odkaz za číslami je, že nástroje AI dnes nachádzajú chyby vo vyspelom kóde rýchlejšie, než ich tradičný systém zverejňovania stíha katalogizovať. Ak obrancovia za pár mesiacov nájdu stovky nových chýb, útočníci s podobnými nástrojmi to dokážu tiež.

Hellekson zároveň upozorňuje, že služba sama osebe nie je všeliek. „Služba typu clearinghouse sama osebe zázračne nevyrieši vašu bezpečnostnú situáciu“ (A clearinghouse service alone won't magically fix your security posture), píše a dodáva, že firmy musia modernizovať aj build a procesy vydávania.

## Čo to znamená pre vašu firmu

Ak vaše aplikácie bežia na Jave, hlavné ponaučenie znie: čistý sken zraniteľností neznamená čisté závislosti. Chyby bez čísla CVE sú neviditeľné pre nástroje, ktoré porovnávajú s verejnými databázami. Praktické kroky: presne vedzte, aké verzie knižníc dodávate, udržiavajte SBOM pre svoje aplikácie a skráťte čas, za ktorý sa opravená závislosť dostane do produkcie. Čísla Red Hatu naznačujú, že objem opráv porastie, takže organizácie, ktoré dnes nasadzujú záplatu mesiace, budú zaostávať čoraz viac. Firmy, ktoré platia za podnikové predplatné Javy alebo Linuxu, by sa mali dodávateľov opýtať, ako narábajú so zraniteľnosťami, ktoré nikdy nedostanú CVE.

Zdroj: [Phoronix](https://www.phoronix.com/news/Red-Hat-1K-Plus-Vulnerabilities), [Red Hat](https://redhat.com/en/blog/lightwell-reality-check), [Red Hat tlačová správa](https://redhat.com/en/about/press-releases/ibm-and-red-hat-remediate-more-400-previously-unknown-open-source-vulnerabilities)
