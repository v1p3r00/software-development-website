---
title: "Az első teszteken megelőzi az EPYC-et és a Xeont az NVIDIA 88 magos Vera CPU-ja"
description: "A korai eredmények nagyjából 63%-os előnyt mutatnak a Grace-hez képest."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, hardver, chipek, szerverek]
date: 2026-05-26 18:45
---

Az Nvidia Vera szerverprocesszorának első független tesztjei szerint a chip összteljesítményben az AMD EPYC és az Intel Xeon processzorait is megelőzi. A Wccftech 2026. május 26-án számolt be az eredményekről, amelyek a Phoronix nevű linuxos teljesítménytesztelő oldaltól származnak. A Vera Arm-alapú processzor 88 saját fejlesztésű Olympus maggal, ügynökalapú MI- és következtetési feladatokra tervezve.

## Az eredmények

A Phoronix széles tesztsorozatot futtatott, és az összes eredmény mértani átlagát vetette össze. Ezen a mércén a Vera 63 százalékkal volt gyorsabb elődjénél, az Nvidia 72 magos Grace processzoránál. Az AMD EPYC 9575F-nél, egy akár 5 GHz-en futó, 64 magos Zen 5 chipnél 10 százalékkal volt gyorsabb. Az Intel Xeon 6980P-vel, egy 128 magos Granite Rapids processzorral szemben 55 százalékos előnyt ért el.

A Phoronix a Verát az általa tesztelt legjobb teljesítményű ARM-alapú linuxos szerverprocesszornak nevezte. Ez erős eredmény egy Arm-tervezéstől, amely általános feladatokon versenyez a legújabb x86-os szerverchipekkel, nem csak az Nvidia saját platformjaira hangolt munkákon.

## A fenntartások

Az eredményeknek vannak korlátai. A Phoronix által tesztelt Vera korai, gyártás előtti hardver volt, így a végleges rendszerek teljesítménye eltérhet. A Phoronix nem futtathatott és nem tehetett közzé teljesítmény/watt teszteket sem, vagyis az Nvidia egyik központi állítását a chipről még senki nem ellenőrizte függetlenül.

Az Nvidia szerint a Vera 50 százalékkal jobb teljesítményt, kétszeres teljesítmény/watt arányt és négyszeres rack-sűrűséget nyújt a hagyományos x86-os processzorokhoz képest. A Phoronix ebből csak a nyers sebességet tudta ellenőrizni.

## Miért gyárt CPU-t az Nvidia

Az Nvidia a GPU-iról ismert, de adatközponti platformjain saját Arm-processzorokat párosít melléjük. Ezek közül a Grace volt az első, a Vera pedig az utódja az Nvidia következő generációs MI-rendszereiben. Az MI-fürtökben a CPU végzi az adatelőkészítést, a vezénylést és a GPU körüli egyéb feladatokat, és az ügynökalapú MI-munkák nagyobb súlyt helyeznek ezekre az általános célú részekre.

Egy önmagában is jól teljesítő CPU erősebb pozíciót ad az Nvidiának az adatközpontokban, ahol a szerverprocesszorok piacát régóta az AMD és az Intel uralja. Hogy a Verát nagy számban külön is árulják-e, vagy főleg az Nvidia teljes rendszereinek részeként, az még kérdés. A teljes eredmények a Phoronix tesztjében olvashatók.

Forrás: [Wccftech](https://wccftech.com/nvidia-vera-cpu-outperforms-amd-epyc-intel-xeon-in-debut-benchmarks/), 2026. május 26.
