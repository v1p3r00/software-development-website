---
title: "Egyfoglalatos Zen 6: a Phoronix kétfoglalatos Turin és Xeon szerverekkel mérte össze az EPYC 9996-ot és a 9686F-et"
description: "A Phoronix egyfoglalatos szerverben tesztelte az AMD 256 magos EPYC 9996 és 96 magos EPYC 9686F processzorát az előző generációs 2P Turin és Xeon 6980P rendszerekkel szemben."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Régi processzorok gyűjteménye"
coverCredit: "Fotó: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-hírek, hardver, amd, epyc]
date: 2026-12-12 07:07
image: /articles/amd-epyc-venice-1p-benchmarks/share-hu.jpg
---

A Phoronix megmérte, mennyi teljesítmény marad egy szerverben, ha a két CPU-foglalatból csak az egyikben van az AMD új, Zen 6 alapú processzora. A december 10-én, csütörtökön megjelent tesztben a 256 magos EPYC 9996 és a 96 magos EPYC 9686F futott egyfoglalatos (1P) konfigurációban, és az előző generációs, kétfoglalatos (2P) AMD EPYC Turin és Intel Xeon Granite Rapids szerverekkel került összevetésre.

A teszt egy hónappal azután jelent meg, hogy az AMD bejelentette az SP7 platformra szánt EPYC 9006 sorozat elérhetőségét. Ezek a Zen 6 és Zen 6C magokra épülő "Venice" generáció első termékei.

## Miért egy foglalat

Michael Larabel, a Phoronix szerkesztője szerint az olvasók főleg a költségek miatt kértek egyfoglalatos eredményeket. A második foglalat nemcsak egy második processzort jelent, hanem akár 16 további DDR5 RDIMM vagy MRDIMM memóriamodult is, mivel minden Venice foglalat 16 memóriacsatornát hajt meg. A cikk szerint a magas memóriaárak mellett egyetlen 64 GB-os MRDIMM-8800 modul "nagyjából 3700 dollárba is kerülhet" (can go for around $3.7k USD).

A processzorok sem olcsók. A Tom's Hardware szerint az EPYC 9996 hivatalos ára 14 904 dollár, ezzel ez az eddigi legdrágább EPYC. A Hardware Busters rámutatott, hogy ez csak kicsivel több, mint a 192 magos Turin EPYC 9965 14 813 dolláros ára, amely az előző generáció csúcsmodellje volt. A Tom's Hardware szerint a Zen 6 akár 1024 MB L3 gyorsítótárat és 16 csatornás memóriát hoz, a StorageReview pedig az első PCIe Gen 6 szerverprocesszornak nevezte a Venicet.

## Hogyan készült a teszt

Az 1P mérések ugyanazon a platformon futottak, mint a Phoronix korábbi, kétfoglalatos Venice tesztje: a második foglalat egyszerűen üresen maradt, a gépben tizenhat MRDIMM-12800 modul volt. A szoftverkörnyezet Ubuntu 26.10 volt Linux 7.3 kernellel.

Az EPYC 9996 az AMD sűrű Zen 6C magjaiból 256-ot használ. Az EPYC 9686F frekvenciára optimalizált változat 96 teljes Zen 6 maggal, amelyek legfeljebb 5,3 GHz-ig gyorsulnak. A kétfoglalatos EPYC 9965, EPYC 9755, EPYC 9575F és az Intel Xeon 6980P összehasonlító adatai a Phoronix előző cikkéből származnak. Ehhez a teszthez nem készültek új, egyfoglalatos Turin vagy Granite Rapids mérések.

## Eredmények és fogyasztás

Az összes teszt geometriai átlagában a kétfoglalatos EPYC 9996 maradt a leggyorsabb konfiguráció. Larabel szerint az 1P rendszerek relatív teljesítménye megfelelt a várakozásoknak. Az összevetés lényege az, hogy megmutassa, hol helyezkedik el egyetlen Venice processzor az előző generáció teljes, kétfoglalatos szervereihez képest, és Larabel ezt önmagában is érdekesnek nevezte.

A fogyasztás az AMD specifikációin belül maradt. A mérések során az EPYC 9686F csúcsfogyasztása 561 watt, az EPYC 9996-é 600 watt volt, egyik sem lépte túl a névleges TDP-jét. Az EPYC 9006 SP7 család legfeljebb 600 wattos TDP-vel érkezik.

Larabel összegzése szerint a tizenhat MRDIMM-12800 modullal szerelt egyfoglalatos rendszer így is sok teljesítményt ad azoknak, akiknek a költségvetése vagy az áramellátási kapacitása nem bír el egy kétfoglalatos Venice rendszert.

## Mit jelent ez a vállalkozásodnak

Ha 2027-re tervezel szervervásárlást, az eredmény egy egyszerű számítást támaszt alá. Egy egyfoglalatos Venice szerverhez fele annyi memóriamodul és eggyel kevesebb processzor kell, mint egy kétfoglalatos géphez, a Phoronix adatai pedig megmutatják, hol áll a régebbi kétfoglalatos Turin és Xeon 6980P gépekhez képest. Ha egy 64 GB-os MRDIMM-8800 modul nagyjából 3700 dollár, akkor tizenhat modullal kevesebb körülbelül 59 000 dollár, ami az EPYC 9996 listaárának nagyjából négyszerese. Cserébe gépenként kevesebb a memóriakapacitás és a sávszélesség, így a nagy, memóriában futó adatbázisokhoz és a legnehezebb AI-folyamatokhoz továbbra is a 2P konfiguráció az erősebb.

A TechRadar arról is beszámolt, hogy bár a Venice már szállít SP7-en, a teljes Zen 6 szerverkínálat nagy része csak 2027-ben lesz elérhető, így az egyes típusok beszerezhetősége ugyanúgy befolyásolhatja a döntésedet, mint a mérések.

Forrás: [Phoronix](https://www.phoronix.com/review/amd-epyc-venice-1p), [Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/amd-drops-an-epyc-usd15-000-256-core-bomb-epyc-9006-zen-6-venice-cpus-get-full-spec-and-pricing-treatment-from-usd700-up-to-usd14-904), [Hardware Busters](https://hwbusters.com/news/amds-epyc-9006-pricing-puts-256-zen-6-cores-at-14904-barely-more-than-turins-192/), [Tom's Hardware (specs)](https://www.tomshardware.com/pc-components/cpus/amds-256-core-epyc-9996-venice-claims-up-to-a-3-4x-jump-over-intel-xeon-competition-20-percent-over-nvidia-vera-zen-6-comes-with-up-to-1024mb-of-l3-16-channel-memory-and-5ghz-clock-speeds), [StorageReview](https://www.storagereview.com/news/amd-6th-gen-epyc-venice-256-cores-1-6tb-s-and-the-first-pcie-gen-6-server-cpu), [TechRadar (availability)](https://techradar.com/pro/amds-venice-is-the-first-2nm-x86-server-chip-but-the-stack-doesnt-fully-ship-until-2027)
