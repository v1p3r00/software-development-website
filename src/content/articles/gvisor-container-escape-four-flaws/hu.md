---
title: "Négy gVisor-hibát fűztek össze a kutatók, és kitörtek a homokozóból root jogot szerezve a gazdagépen"
description: "Egy rosszindulatú konténerkép alapbeállítás mellett root jogot szerezhetett. A javítás a release-20261130.0-ban van, egy korábbi folt megkerülését még vizsgálják."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, biztonság, felhő]
date: 2026-12-10 07:27
---

Biztonsági kutatók megmutatták, hogyan törhet ki egy rosszindulatú konténerkép a gVisorból, abból a nyílt forráskódú homokozóból, amellyel a Google a nem megbízható munkafolyamatokat elszigeteli, és hogyan futtathat kódot root jogosultsággal a gazdagépen. A támadási lánc négy különálló hibát használ, és a gVisor alapértelmezett beállításaival működik. A részleteket a sebezhetőségkereső Xint platform tette közzé december 8-án, kedden. A javítások a múlt héten jelentek meg a gVisor release-20261130.0 kiadásában.

A hibákat Taisic Yun, a Theori kutatója találta meg és jelentette az Xint segítségével, amelyet a The Hacker News MI-alapú platformként ír le. Az Xint szerint a támadás egy támadó által irányított OCI-képből indul, és nincs szükség különleges kapcsolókra vagy extra beállításra. A leírás szerint a kép így olvashatta és írhatta a gazdagép gyökér blokkeszközét, és UID 0-ként futtathatott kódot a gazdagépen.

## Így működik a lánc

A gVisor a konténer és a gazdagép kernele között helyezkedik el, és maga kezeli a rendszerhívásokat, hogy egy feltört konténer ne férhessen hozzá közvetlenül a gazdagéphez. A négy hibából három a systrapben van, abban az alapértelmezett komponensben, amellyel a gVisor elfogja a rendszerhívásokat. A negyedik a DirectFS-ben található, egy alapból bekapcsolt funkcióban, amely a sebesség érdekében közvetlen hozzáférést ad a homokozónak a gazdagép fájljaihoz.

Az Xint így írja le a lépéseket:

- **1. hiba:** ha egy segédszál létrehozása meghiúsult, egy írható memórialeképezés megmaradt egy gazdagépen futó gyermekfolyamatban. A támadó felülírhatta ezt a területet, miután azt rendszerhívás-kérésekhez újra felhasználták.
- **2. hiba:** a `clone()` visszatérési értékét nem ellenőrizték, így a támadó egy előre elkészített folyamatot regisztrálhatott legitim segédfolyamatként.
- **3. hiba:** két objektum is birtokolhatta ugyanazt a seccomp értesítési leírót. Miután azt lezárták és újrahasznosították, egy DirectFS-leíró a gazdagép blokkeszköz-csomópontjait tartalmazó könyvtárra mutatott.
- **4. hiba:** a DirectFS írásra nyitott meg egy fájlt, mielőtt ellenőrizte volna a típusát, így rövid ideig létezett egy írható leíró egy blokkeszközhöz. A támadó ezt memóriába képezte, így a leíró lezárása után is használható maradt.

A gazdagép gyökérlemezének írásával a támadó módosíthatott egy olyan fájlt, amelyet a gazdagép később futtat, és így root jogot szerezhetett. A kutatók tesztjében a lánc olvasási és írási hozzáférést adott a gyökérlemezhez. Valós támadásról nem tudni, és a The Hacker News cikkének megjelenésekor még nem adtak ki CVE-azonosítókat.

## Idővonal és verziók

Az Xint szerint a csapat október 24-én találta meg a hibákat és a teljes láncot, és november 3-án jelentette őket a gVisor csapatának. A DirectFS-javítás november 17-én, a release-20261116.0-ban jelent meg. A három systrap-javítást november 30-án olvasztották be, és december 2-án adták ki a release-20261130.0-ban, amely már megakadályozza a láncot.

Az érintett kiadások a release-20261019.0-tól a release-20261109.0-ig terjednek. A The Hacker News kiemeli, hogy a teljes telepítést frissíteni kell: a runsc binárist, a containerd shimet és a sidecar binárisokat is. A projekt szabályai szerint egy rögzített kiadási dátum megkapja a homokozóhatárt érintő hibák visszaportolt javításait, egy pontos build rögzítése esetén viszont ezek nem érkeznek meg.

Egy kérdés nyitva maradt. A kutatók találtak egy módot a DirectFS-folt megkerülésére, és december 2-án, a javított kiadás megjelenésének napján újabb jelentést küldtek. Az Xint szerint ezt a fejlesztők még vizsgálják. Egy hasonló DirectFS-hibát korábban más kutatók is jelentettek, ezért az Xint erről szóló jelentését duplikátumként jelölték meg.

Az Xint következtetése szerint még egy megerősített konténeres homokozó is sebezhető lehet a konténerből való kitöréssel szemben.

## Mit jelent ez a vállalkozásodnak

A gVisort ott használják, ahol a cégek nem teljesen megbízható kódot futtatnak, például ügyfelek munkafolyamatait, CI-feladatokat vagy generált kódot végrehajtó MI-ügynököket. Erre épül a Google GKE Sandbox, és a Cloud Run első generációs futtatókörnyezete is. A The Hacker News nem tudta megállapítani, hogy ezek a szolgáltatások érintett kiadásokat futtattak-e, és cikke megjelenésekor egyetlen Google Cloud biztonsági közlemény sem említette a kutatást.

Ha saját magad üzemeltetsz gVisort, nézd meg, melyik kiadás fut az egyes csomópontokon, és frissíts a release-20261130.0-ra vagy újabbra, a shimmel és a sidecar binárisokkal együtt. Ellenőrizd, hogy pontos buildeket rögzítesz-e, mert az kizárja a visszaportolt biztonsági javításokat. Mivel a DirectFS-megkerülést még vizsgálják, érdemes azt is korlátozni, ki telepíthet konténerképeket a homokozós fürtökbe, és a homokozót csak egy védelmi rétegnek tekinteni a csomópontok elkülönítése és a megfigyelés mellett.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html), [Xint](https://xint.io/blog/4-vulnerabilities-that-enabled-a-gvisor-escape), [gVisor releases](https://github.com/gvisor/gvisor/releases)
