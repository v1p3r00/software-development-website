---
title: "Výskumníci spojili štyri chyby v gVisore, unikli zo sandboxu a získali root na hostiteľovi"
description: "Škodlivý obraz kontajnera mohol v predvolenom nastavení gVisoru získať root na hostiteľovi. Oprava je v release-20261130.0, obídenie jednej záplaty sa ešte skúma."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, bezpečnosť, cloud]
date: 2026-12-10 07:27
---

Bezpečnostní výskumníci ukázali, ako by škodlivý obraz kontajnera mohol uniknúť z gVisoru, open source sandboxu, ktorým Google izoluje nedôveryhodné úlohy, a spustiť kód s právami roota na hostiteľskom stroji. Útok spája štyri samostatné chyby a funguje v predvolenej konfigurácii gVisoru. Podrobnosti zverejnila platforma na hľadanie zraniteľností Xint v utorok 8. decembra. Opravy vyšli minulý týždeň vo vydaní gVisor release-20261130.0.

Za objavom chýb stojí Taisic Yun zo spoločnosti Theori. Chyby boli nájdené a nahlásené pomocou platformy Xint, ktorú The Hacker News opisuje ako poháňanú umelou inteligenciou. Podľa Xintu útok začína z obrazu OCI pod kontrolou útočníka a nepotrebuje žiadne špeciálne prepínače ani dodatočnú konfiguráciu. Obraz tak podľa opisu mohol čítať a zapisovať na koreňové blokové zariadenie hostiteľa a spúšťať kód ako UID 0.

## Ako reťazec funguje

gVisor stojí medzi kontajnerom a jadrom hostiteľa a systémové volania spracúva sám, aby kompromitovaný kontajner nemohol hostiteľa priamo zasiahnuť. Tri zo štyroch chýb sú v systrape, predvolenom komponente, ktorým gVisor zachytáva systémové volania. Štvrtá je v DirectFS, predvolenej funkcii, ktorá sandboxu kvôli rýchlosti umožňuje priamy prístup k súborom hostiteľa.

Xint opisuje kroky takto:

- **Chyba 1:** keď zlyhalo vytvorenie pomocného vlákna, v podriadenom procese na hostiteľovi zostalo zapisovateľné mapovanie pamäte. Útočník ho mohol prepísať potom, ako sa oblasť znova použila na požiadavky systémových volaní.
- **Chyba 2:** návratová hodnota volania `clone()` sa nekontrolovala, takže útočník mohol pripravený proces zaregistrovať ako legitímny pomocný proces.
- **Chyba 3:** ten istý seccomp notifikačný deskriptor mohli vlastniť dva objekty. Po jeho zatvorení a opätovnom použití ukazoval deskriptor DirectFS na adresár s uzlami blokových zariadení hostiteľa.
- **Chyba 4:** DirectFS otvoril súbor na zápis skôr, než overil jeho typ, takže na krátky čas existoval zapisovateľný deskriptor blokového zariadenia. Útočník si ho namapoval do pamäte, a tak zostal použiteľný aj po zatvorení deskriptora.

So zápisom na koreňový disk hostiteľa mohol útočník zmeniť súbor, ktorý hostiteľ neskôr spustí, a získať tak root. V teste výskumníkov reťazec poskytol prístup na čítanie aj zápis na koreňový disk. O útokoch v praxi sa nevie a v čase správy The Hacker News ešte neboli zverejnené identifikátory CVE.

## Časová os a verzie

Podľa Xintu tím objavil chyby aj celý reťazec 24. októbra a 3. novembra ich nahlásil tímu gVisoru. Oprava DirectFS vyšla 17. novembra vo vydaní release-20261116.0. Tri opravy systrapu boli zlúčené 30. novembra a vydané 2. decembra v release-20261130.0, ktoré reťazec blokuje.

Zasiahnuté sú zostavy od release-20261019.0 po release-20261109.0. The Hacker News upozorňuje, že aktualizovať treba celú inštaláciu: binárku runsc, jej containerd shim aj sidecar binárky. Podľa pravidiel projektu dostáva pripnutý dátum vydania spätne portované opravy chýb hraníc sandboxu, pripnutie presnej zostavy však znamená, že ich nedostane.

Jedna otázka zostáva otvorená. Výskumníci našli spôsob, ako obísť záplatu DirectFS, a 2. decembra, v deň vydania opravenej verzie, podali druhé hlásenie. Podľa Xintu ho vývojári ešte posudzujú. Podobný problém v DirectFS predtým nahlásili aj iní výskumníci, preto bolo hlásenie Xintu označené ako duplikát.

Xint uzatvára, že aj spevnený kontajnerový sandbox môže byť zraniteľný voči úniku z kontajnera.

## Čo to znamená pre vašu firmu

gVisor sa používa tam, kde firmy spúšťajú kód, ktorému úplne nedôverujú, napríklad úlohy zákazníkov, CI úlohy alebo AI agentov, ktorí vykonávajú vygenerovaný kód. Využíva ho GKE Sandbox od Googlu aj prvá generácia prostredí Cloud Run. The Hacker News nedokázal zistiť, či tieto služby bežali na zasiahnutých zostavách, a v čase správy výskum nespomínal žiadny bezpečnostný bulletin Google Cloud.

Ak gVisor prevádzkujete sami, skontrolujte, ktoré vydanie beží na každom uzle, a prejdite na release-20261130.0 alebo novšie vrátane shimu a sidecar binárok. Preverte, či nepripínate presné zostavy, pretože tým prichádzate o spätne portované bezpečnostné opravy. Keďže obídenie DirectFS sa ešte skúma, oplatí sa obmedziť, kto môže nasadzovať obrazy kontajnerov do klastrov so sandboxom, a brať sandbox ako jednu vrstvu ochrany popri izolácii uzlov a monitorovaní.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html), [Xint](https://xint.io/blog/4-vulnerabilities-that-enabled-a-gvisor-escape), [gVisor releases](https://github.com/gvisor/gvisor/releases)
