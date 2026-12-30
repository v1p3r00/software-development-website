---
title: "PaperCut vydal záplaty: verzie 26.0.8 a 25.0.15 opravujú sedem bezpečnostných chýb"
description: "Aktualizácie zatvárajú diery zneužité pri útokoch na tlačové servery PaperCut NG a MF. Verzia 24 a staršie opravu nedostanú, útočníka treba hľadať zvlášť."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Pracovník pri stole v tichej kancelárii"
coverCredit: "Foto: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-správy, security, software]
date: 2026-12-30 07:44
image: /articles/papercut-zero-days-patched/share-sk.jpg
---

PaperCut vydal sľúbené bezpečnostné aktualizácie softvéru NG a MF na správu tlače. Verzie 26.0.8 a 25.0.15 opravujú sedem zraniteľností, z toho dve kritické. Bezpečnostné oznámenie má dátum 29. decembra 2026. Útočníci spájali až štyri chyby, aby na serveroch dostupných z internetu spustili vlastný kód.

Firmy a školy cez PaperCut riadia a účtujú tlač. Dňa 25. decembra sme písali, že výrobca do vydania opravy [žiadal odpojiť vystavené servery](/sk/articles/papercut-ai-zero-day-attacks/).

## Čo aktualizácie opravujú

Zasiahnuté sú všetky verzie NG a MF na Windows, Linuxe aj macOS. Produktov Hive, Pocket, Mobility Print a Print Deploy sa týchto sedem chýb netýka.

- **CVE-2026-160619, 9,2 bodu z 10, MF:** cez prepojenie s tlačovými zariadeniami možno na diaľku spustiť kód bez prihlásenia.
- **CVE-2026-160620, 9,2 bodu z 10, NG a MF:** dá sa zaregistrovať meno, ktoré systém vyhodnotí ako meno správcu, a tak získať správcovské práva.
- **Zvyšných päť chýb** má 5,9 až 7,5 bodu. Týkajú sa nastavení, ktoré mohli čítať alebo meniť používatelia s obmedzenými právami, zápisu súborov a pozastavených tlačových úloh, ktoré mohol cudzí človek zobraziť alebo zrušiť.

PaperCut vie o malom počte cielených útokov. Ktorú kombináciu chýb útočníci použili, zatiaľ nezistil. Niektoré zo siedmich chýb sa našli až počas vyšetrovania.

## Ktorú verziu nainštalovať

- **26.x do 26.0.7:** nainštalujte 26.0.8, aj keď už máte aktualizáciu z 10. decembra.
- **25.x do 25.0.14:** nainštalujte 25.0.15 alebo prejdite na 26.0.8. Na Linuxe a macOS sa odporúča 26.0.8, pretože v 25.0.15 tam chýbajú niektoré skoršie opravy.
- **24.x a staršie:** oprava neexistuje, treba prejsť na 26.0.8.

Pozor na Release Station, teda miesta, kde si používatelia preberajú pozastavené úlohy. Ak bežia na samostatných počítačoch, po aktualizácii sa nepripoja, pokiaľ ste predtým neurobili bezpečnostné kroky z 10. decembra.

Ak nemôžete aktualizovať hneď, zablokujte prístup k serveru z internetu, a to aj cez reverzný proxy server. Vo vnútornej sieti pustite k nemu len dôveryhodných používateľov a zariadenia.

## Kto chyby našiel

PaperCut na základe informácií od bezpečnostných skupín a firmy Anthropic hovorí o útokoch s pomocou AI. Podľa The Hacker News verejné dôkazy neukazujú, ktoré modely útočníci použili a akú časť práce zautomatizovali. Nie je jasné ani to, či za nimi stojí tá istá skupina ako za kampaňou zverejnenou v septembri, pri ktorej bolo napadnutých najmenej 440 inštalácií PaperCut.

Za prácu na chybách firma ďakuje týmto ľuďom a tímom: Aharon Shuvax, Ismail Kamran z Echo Secure, tím Threats firmy Anthropic a Attack Delta.

## Čo to znamená pre vašu firmu

Aktualizácia zatvorí diery, no útočníka, ktorý je už vnútri, neodstráni. Ak bol váš server dostupný z internetu, najprv ho skontrolujte. Varovné znaky sú:

- neznáme účty alebo účty, ktoré niekto vytvoril a rýchlo zmazal
- skenovacie akcie alebo Site Servery, o ktoré nikto nežiadal
- nečakané súbory .jar v priečinku server/lib-ext, kde bežne žiadne nie sú
- chýbajúci, skrátený alebo upravený server.log
- nevysvetlené reštarty a spojenia na neznáme adresy

Ak niečo z toho nájdete, PaperCut radí aplikačný server úplne vymazať, postaviť nanovo a obnoviť zálohu spred podozrivej aktivity. Samotné hlásenie skenera zraniteľností prienik nedokazuje, lebo skener pozerá iba na číslo verzie.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/papercut-ships-urgent-patches-after.html)
