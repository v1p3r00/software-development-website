---
title: "Beépített frissítőn keresztül fertőz botnetes kártevő androidos autós fejegységeket"
description: "A Kaspersky szerint a fertőzött egységek reklámcsalásra és proxyként szolgálnak."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők, autók]
date: 2026-08-24 13:15
---

A Kaspersky kutatói kártevőt találtak Android-alapú autós fejegységeken, amely az egységek saját, beépített szoftverfrissítőjén keresztül érkezik. A fertőzött eszközök hirdetési csalás eszközeivé és egy proxy-botnet csomópontjaivá válnak. A Help Net Security 2026. augusztus 24-én számolt be az eredményekről.

## Mely eszközök érintettek

Az érintett fejegységek a DoFun nevű kínai cég firmware-ét futtatják. A cég utólag beszerelhető autós multimédiás egységekhez szállít szoftvert, vagyis azokhoz az érintőképernyős készülékekhez, amelyeket a gyári rádió helyére szerelnek be. A Kaspersky nem nevezett meg konkrét autómárkákat, és a jelentés a fertőzött eszközök számát sem közli.

## Hogyan történik a fertőzés

A belépési pont a TWCore, egy legitim rendszeralkalmazás a fejegységeken, amely elemzési adatokat gyűjt és szoftverfrissítéseket telepít. Az utasításokat a cardoor[.]cn domainen működő üzenetközvetítőtől kapja. Egy installNotExists nevű beállítás lehetővé teszi, hogy olyan alkalmazásokat is telepítsen, amelyek eredetileg nem voltak az eszközön. A Kaspersky szerint ez az első dokumentált fejegység-kártevő, amelynek fertőzési lánca kifejezetten erre az eszköztípusra készült.

A támadás három lépésben zajlik. Egy JarService nevű kis telepítő kicsomagolja a következő szakaszt. Ezután egy betöltő adatokat küld az eszközről, és linket kap a fő kártevőhöz, amelynek a Kaspersky hét változatát találta. A fő kártevő 90 percenként jelentkezik, elküldi a képernyőfelbontást, a modellt, a Wi-Fi-hálózat nevét és a MAC-címet, majd parancsokra vár. Kilenc parancsot ismer, köztük új kód betöltésére szolgálókat. Ezek közül csak kettőt láttak használatban, a három kódbetöltő parancsból kettő pedig még befejezetlen volt.

## Ki áll mögötte

A Kaspersky nagy bizonyossággal a MoYu csoportnak tulajdonítja a kampányt, amely a BADBOX botnethez kötődik. A BADBOX-ot a HUMAN Security azonosította először 2023-ban olcsó androidos tévéokosítókon és táblagépeken. A Nokia Deepfield csapata egymástól függetlenül ugyanazt a zhima nevű fordított proxy modult találta meg tévés set-top boxokon.

## Miért támadnak autórádiót

A Kaspersky kutatói szerint egy fejegység általában semmi értékeset nem tárol a támadó számára. Az érték az eszköz internetkapcsolata. A proxy modulon keresztül a bűnözők több ezer hétköznapi kapcsolaton át terelhetik a forgalmukat, így a csalások és támadások normál felhasználóknak látszó címek mögé rejtőznek. A Kaspersky szerint ez megerősíti, hogy a támadók végső célja egy proxy-botnet felépítése.

## Mi történik most

A DoFun lezárta a rést, miután a Kaspersky bizalmasan jelezte. Az utólag beszerelt androidos fejegységek tulajdonosainak telepíteniük kell a firmware-frissítéseket, és óvatosnak kell lenniük az ismeretlen márkájú készülékekkel. A Kaspersky következtetése, hogy a hálózatra kapcsolt autós platformoknak is védelem kell a kártevők ellen, ugyanúgy, mint a telefonoknak és a számítógépeknek.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/08/24/android-malware-car-head-unit-badbox/), 2026. augusztus 24.
