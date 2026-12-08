---
title: "Javítás nélküli Hyper-Threading-hibát jegyzett fel az Intel a 12., 13. és 14. generációs processzoroknál"
description: "Az Intel novemberi dokumentációja szerint egy szál késleltetési hiba érinti az Alder Lake, Raptor Lake és egyes Core Ultra chipeket. BIOS-szintű enyhítés lehetséges."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processzormodul hőelosztóval"
coverCredit: "Fotó: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-hírek, hardware, intel, processzor]
date: 2026-12-08 07:38
---

Újabb processzorhibát (erratumot) dokumentált az Intel, amely a 12., 13. és 14. generációs Core asztali processzorokat, valamint több Core Ultra mobilchipet érint. A bejegyzés a cég 2026. novemberi specifikációs frissítéseibe került be, és elsőként a német PC Games Hardware írt róla. A hiba akkor jelentkezhet, ha a Hyper-Threading be van kapcsolva. Az Intel „No Fix", vagyis javítás nélküli státuszúnak jelölte, ugyanakkor szerinte BIOS-szinten enyhíthető lehet.

A 2024-es feszültségproblémával szemben, amely egyes Raptor Lake processzorokat maradandóan károsított, ez a hiba nem teszi tönkre a chipet, ahogy a PC Gamer december 7-i cikke fogalmazott.

## Mit írt az Intel

Az erratum címe: „Unexpected System Software Behavior on Systems With Intel Hyper-Threading Technology Enabled". Az Intel leírása szerint az egyik logikai szálon késhet az utasítások végrehajtása, ha az ugyanazon a fizikai magon futó másik szál hosszú késleltetésű utasításokat hajt végre, és bizonyos mikroarchitekturális feltételek is fennállnak.

A Hyper-Threading az Intel egyidejű többszálúsítási technológiája, amelyben egy fizikai mag két szálat futtat egyszerre. Ha az egyik szál elakad a társa lassú utasításai mögött, a rendszerszoftver váratlanul viselkedhet, magyarázta a Wccftech.

Az Intel nem árulta el, mely utasítások váltják ki a hibát, milyen gyakran fordul elő, és mekkora késésekről lehet szó. A Notebookcheck szerint emiatt a gyakorlati hatás egyelőre nem ismert.

## Mely chipek érintettek

A hiba termékcsaládonként más azonosítóval szerepel:

- ADL095: Alder Lake (12. generációs Core)
- RPL081: Raptor Lake és Raptor Lake Refresh (13. és 14. generáció), a PC Gamer szerint egyes Xeon szerverchipekkel együtt
- MTL085: Meteor Lake (Core Ultra 100-as sorozat)
- ARL080: Arrow Lake-U (Core Ultra 200U sorozat)

A PC Gamer kiemelte, hogy a Core Ultra 200S asztali Arrow Lake chipeket nem érinti a probléma, mert ezekben egyáltalán nincs Hyper-Threading. Az Intel az újabb, Lion Cove teljesítménymagokból kivette a funkciót, ezeket a Lunar Lake és az Arrow Lake használja, írta a Wccftech.

## Javítás nincs, de a firmware segíthet

A „No Fix" jelölés azt jelenti, hogy az Intel nem tervezi a szilícium módosítását. A dokumentáció ugyanakkor kimondja, hogy a hibát a BIOS enyhítheti. A Wccftech hangsúlyozta, hogy a jelölés nem akadályozza meg az alaplapgyártókat abban, hogy firmware-frissítéssel kezeljék a problémát.

A Wccftech szerint jelenleg semmi nem utal arra, hogy a hétköznapi alkalmazások vagy a játékok érezhetően lassulnának. A lap nem javasolja, hogy a felhasználók óvatosságból kikapcsolják a Hyper-Threadinget, és megjegyezte, hogy az Intel nem ad felhasználói szintű megoldást.

## Ismerős név a hibalistán

A 13. és 14. generációs gépek tulajdonosainak ez nem az első kellemetlen hír. 2024-ben az Intel a Raptor Lake asztali chipek tömeges összeomlásait a túl magas feszültségkérésekre vezette vissza, amelyek egyes processzorokat tartósan leromlasztottak. A cég BIOS-frissítésekben kiadott mikrokód-javításokkal és meghosszabbított garanciával reagált.

A PC Gamer az új erratumot jóval kevésbé súlyosnak tartja annál az ügynél. Az ilyen hibajegyzékek megszokottak: minden modern processzorhoz tartozik egy lista a specifikációtól való ismert eltérésekről, és ezek többségét csendben kezeli a firmware, vagy normál használat mellett elő sem jönnek.

## Mit jelent ez neked

Ha 12., 13. vagy 14. generációs Intel asztali géped, illetve Meteor Lake vagy Arrow Lake-U chipes laptopod van, most nincs teendőd a szokásoson túl. Tartsd naprakészen az alaplap vagy a laptop BIOS-át, mert az esetleges enyhítés ott érkezik majd. A PC Gamer is ezt javasolja, ami a korábbi feszültségjavítás miatt is fontos.

A Hyper-Threading kikapcsolása megszüntetné az erratumban leírt helyzetet, de a többszálú teljesítmény rovására menne, és eddig senki nem mutatott ki olyan mérhető problémát, amely ezt indokolná.

Forrás: [PC Gamer](https://www.pcgamer.com/hardware/processors/intel-13th-gen-and-14th-gen-cpus-confirmed-to-have-yet-more-issues-this-time-thankfully-not-of-the-chip-killing-variety/), [Notebookcheck](https://notebookcheck.net/Intel-finds-Hyper-Threading-bug-affecting-multiple-Core-CPU-generations-but-has-no-fix-for-it.1468434.0.html), [Wccftech](https://wccftech.com/intel-discovers-hyper-threading-bug-that-affected-multiple-cpu-generations/), [PC Games Hardware](https://www.pcgameshardware.de/Core-i9-14900K-CPU-279978/News/HT-SMT-Fehler-Dokumentation-1561804/)
