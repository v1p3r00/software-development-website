---
title: "Netdata: kis nyílt súlyú modellek is megtalálják a leállások okát, ha anomáliaadatokat kapnak"
description: "A Netdata 50 leállási forgatókönyves tesztjében egy-két munkaállomás-GPU-n futó modellek is felvették a versenyt a nagy LLM-ekkel, de a részleteket kitalálhatják."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, mi, devops]
date: 2026-12-20 07:31
image: /articles/netdata-open-models-diagnose-outages/share-hu.jpg
---

A Netdata megfigyelési (observability) cég szerint a kis, nyílt súlyú nyelvi modellek nagyjából olyan megbízhatóan megtalálják az infrastruktúra-leállások kiváltó okát, mint a nagy, élvonalbeli modellek, ha előre megkapják a megfelelő adatokat. A The Register december 18-án számolt be az eredményekről, amelyek a Netdata saját tesztjeiből származnak: 10 modellt vizsgáltak 50 leállási forgatókönyvön. A cég arra is figyelmeztet, hogy a modellek válaszainak konkrét részletei továbbra is hajlamosak a hallucinációra.

## Más adatot kap a modell

Az eredmények mögött az áll, hogy a Netdata megváltoztatta, mit ad a mesterséges intelligenciának. A 2025-ös MCP-bővítményei még hagyták, hogy a modell maga hívjon eszközöket a monitorozási adatok lekérésére. A The Register szerint azonban a modellek a gyakorlatban gyakran csak szűk kereséseket futtattak a naplókban ahelyett, hogy végigolvasták volna az adatokat.

Costa Tsaousis, a Netdata vezérigazgatója és alapítója a The Registernek úgy fogalmazott, hogy a Claude soha nem fog egy eszköztől 250 kilobájtnyi szöveget kapni és azt végigolvasni.

Az új megközelítés megfordítja a feladatot. A Netdata gépi tanulásos anomáliadetektálása először kiválogatja azokat a metrikákat, amelyek szokatlanul viselkedtek az incidens alatt, és ezeket az adatokat közvetlenül a modell kontextusába helyezi. A modell továbbra is hívhat eszközöket, de a dolga az, hogy megmagyarázza a kapott anomáliákat, nem pedig az, hogy a nulláról kivizsgálja a leállást.

Tsaousis szerint a forgatókönyvek és előre megírt képességek csak egy darabig segítenek, mert a nagy leállások többsége előre nem látható.

## A teszteredmények

A Netdata The Register által közölt adatai szerint a vizsgált modellek szinte mindegyike helyesen azonosította a kiváltó okot. A két Nvidia RTX Pro 6000 munkaállomás-GPU-n futó GLM-5.3-Flash a beszámoló szerint minden forgatókönyvben megtalálta az okot. Jól teljesített a Qwen3.8-Flash-Next és a GLM-5.3 Flash egy kisebb változata is, amelyek elférnek egy vagy két ilyen GPU-n. A GLM-5.3 egyszer hibázott, a Qwen3.7-Plus pedig az egyetlen modell, amely a beszámoló szerint teljesen elbukott. A paraméterszámokat nem közölték.

Ezek a Netdata saját mérései, független ellenőrzésük nem történt meg.

## A hallucináció megmarad

Még ha egy modell a helyes okra mutatott is, a magyarázat részletei lehettek kitaláltak. A Netdata ezért az „Ask AI” funkciót a vizsgálat kiindulópontjaként mutatja be, nem annak helyettesítőjeként. A The Register szerint Tsaousis azt mondta, hogy a módszerhez tapasztalt szem kell.

## Árazás és telepítés

A funkció benne van a Netdata meglévő, csomópontonkénti árazásában, külön díj nélkül. Azok az ügyfelek, akik szabályozási vagy más okból nem küldhetnek adatot a Netdata API-végpontjára, a saját modellvégpontjukat is beköthetik. Itt számítanak igazán a nyílt súlyú modellek eredményei: egy cég a saját hardverén is futtathatja az elemzést.

## Mit jelent ez a vállalkozásodnak

Az üzemeltetési csapatok számára a fő tanulság inkább az adatok előkészítéséről szól, mint a modell kiválasztásáról. Egy kisebb modell, amely szűrt anomáliákat kap, megközelítheti egy drága élvonalbeli modell teljesítményét, amelynek magának kell átásnia a nyers naplókat. Ez lehetővé teszi, hogy a mesterséges intelligenciával segített incidenselemzés a cég saját gépein fusson, ami azoknak a szervezeteknek fontos, amelyek nem küldhetnek telemetriát külső szolgáltatásnak. A hallucinációra vonatkozó figyelmeztetés ettől még érvényes. Az MI válaszát nyomként kell kezelni, amelyet a valós metrikákkal és naplókkal kell összevetni, és egy mérnöknek kell megerősítenie az okot, mielőtt bárki lépne.

Forrás: [The Register](https://www.theregister.com/ai-and-ml/2026/12/18/open-weight-models-as-good-as-frontier-llms-for-diagnosing-outages/5317820)
