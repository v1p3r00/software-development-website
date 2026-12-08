---
title: "AM PravaH 3.0 pridáva simuláciu WAAM pre 3D tlač kovov"
description: "Indický vývojár Paanduv pridáva aj termomechanickú analýzu a nástroje na skenovacie vzory."
cover: "/images/library/lib-3dp-printer-3/cover.webp"
coverAlt: "3D tlačiareň vo fablabe"
coverCredit: "Foto: Adoscam / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Imprimante_3D.jpg"
tags: [it-správy, maker, 3D tlač]
date: 2026-11-28 14:45
---

Indický vývojár simulačného softvéru Paanduv Applications vydal AM PravaH v3.0 s kódovým názvom "Enchanting Eagle", ktorý rozširuje simuláciu 3D tlače kovov od taveniny až po celé diely a tlačové platformy. O vydaní informoval web 3D Printing Industry 28. novembra 2026 v článku s podpisom Rodolfo Hernández.

## Od taveniny po diel

Staršie verzie AM PravaH sa sústreďovali na dynamiku taveniny a mikroštruktúru, teda na veľmi malú mierku, kde sa kov taví a tuhne. Verzia 3.0 pridáva modul Part Scale založený na metóde konečných prvkov. Používateľ importuje geometriu STEP, ktorú program vysieťuje a simuluje vrstvu po vrstve. Tepelná analýza dáva rozloženie teplôt a mechanická predpovedá deformácie a zvyškové napätia, dve hlavné príčiny krútenia a praskania kovových výtlačkov.

Teplo sa dá zadať dvoma spôsobmi. Flash heating privedie krátky tepelný impulz na celú vrstvu pred jej vychladnutím. Pohyblivý zdroj tepla používa elipsoidný Goldakov tepelný tok, ktorý môže sledovať presnú alebo zjednodušenú dráhu skenovania.

## WAAM a LPBF

Druhou hlavnou novinkou je postup pre aditívnu výrobu drôtom a oblúkom (WAAM), ktorá stavia veľké kovové diely zváracím oblúkom. Spája simuláciu na úrovni húsenice na ladenie parametrov a predpoveď chýb, modelovanie mikroštruktúry a analýzu konečných prvkov po vrstvách. Vstupom sú napríklad rýchlosť podávania drôtu, rýchlosť posuvu, prúd a napätie. Výstupom je tepelná história, hromadenie tepla, rýchlosti chladnutia, deformácie a zvyškové napätia.

Pri laserovom tavení v práškovom lôžku (LPBF) sa vzory skenovania dajú teraz vytvárať priamo v rozhraní, s nastaveniami ako počet vrstiev, rýchlosť skenovania, rozostup stôp, hrúbka vrstvy a pauzy medzi vrstvami. Vydanie prináša aj prepracované rozhranie orientované na procesy a aktualizované riešiče pre WAAM a laserovú výrobu drôtom.

## Dostupnosť

AM PravaH beží na Windows a Linuxe, s pripraveným inštalačným balíkom pre Ubuntu 20.04. Paanduv ponúka výučbové, výskumné a komerčné licencie s predplatným aj viacročnými možnosťami. Ceny nie sú verejné. Podľa vyjadrenia Adwaitha Guptu (generálny riaditeľ a zakladateľ firmy) bolo cieľom Paanduv vždy posilniť úlohu fyzikálnej simulácie v aditívnej výrobe.

## Súvislosti

Termomechanická simulácia sa v kovovej tlači stáva štandardom. 3D Printing Industry spomína firmu AMCM, ktorá integrovala simuláciu PanX do EOSPRINT, a Aibuild, ktorý v roku 2025 pridal tepelnú simuláciu do svojho softvéru na dráhy pre veľkoformátovú tlač.

Písali o tom aj [Paanduv Applications](https://www.paanduvapplications.com/).

Zdroj: [3D Printing Industry](https://3dprintingindustry.com/news/paanduv-adds-part-scale-analysis-and-waam-simulation-to-am-pravah-v3-0-257497/), 28. novembra 2026
