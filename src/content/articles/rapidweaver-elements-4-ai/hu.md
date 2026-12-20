---
title: "A RapidWeaver Elements 4-ben a Claude vagy a Codex is átdolgozhatja a weboldal-komponenseket"
description: "A Realmac Maces weboldalépítője Component Remixes funkciót kapott, így MI-eszközök vagy a felhasználók kód nélkül bővíthetik a komponenseket."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Grafikus rajzol egy tollas kijelzőn"
coverCredit: "Fotó: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-hírek, kreatív eszközök, webfejlesztés]
date: 2026-12-20 07:03
image: /articles/rapidweaver-elements-4-ai/share-hu.jpg
---

A Realmac Software december 16-án kiadta a RapidWeaver Elements 4-et, Maces weboldalépítőjének legújabb verzióját. A fő újdonság, a Component Remixes lehetővé teszi, hogy a felhasználók saját változatot készítsenek az alkalmazás beépített komponenseiből, akár kézzel, akár úgy, hogy egy MI-eszközt, például a Claude-ot, a Codexet vagy a Cursort kérik meg egy funkció hozzáadására. A frissítés az aktív előfizetőknek ingyenes, a csomagok évi 99 dollártól indulnak.

https://www.youtube.com/watch?v=ZZWzpYEK3Zw

## Hogyan működnek a remixek

A RapidWeaver Elements komponensekből, például szövegblokkokból, képekből, űrlapokból és videólejátszókból építi fel az oldalakat, amelyeket a felhasználó az oldalra húz, és egy Inspector panelen állít be. Eddig ha egy komponens majdnem azt tudta, amire szükség volt, vagy el kellett fogadni, vagy saját komponenst kellett írni. A Realmac bejelentése szerint az új funkció akkor ideális, ha egy beépített komponens a szükséges dolgok 90 százalékát tudja, és már csak az utolsó funkciót kellene hozzáadni.

A remix egy meglévő komponensre épülő új komponens. Létrehozható a komponensre jobb gombbal kattintva, a Remix, majd a New Remix menüponttal, vagy egy MI-eszköz is elkészítheti. A 9to5Mac példája egy írógépeffektus hozzáadása a Text komponenshez. A remix az eredeti mellett jelenik meg a Components panelen, és a későbbi módosításai az oldal minden olyan elemére érvényesek, amely használja.

## Claude, Codex és Cursor MCP-n keresztül

Az Elements beépített MI-asszisztense a felhasználó saját OpenAI- vagy Anthropic API-kulcsával működik. A 4-es verzióban külső eszközök is bekapcsolódhatnak: a Claude, a Codex és a Cursor az alkalmazás MCP-szerverén keresztül csatlakozik. Ez a Model Context Protocol felülete, amelyen MI-ügynökök más szoftverekkel dolgozhatnak. A remixet ezután maga az MI írja meg, a felhasználónak nem kell a komponens kódjához nyúlnia.

Az Elements áruházának komponensei is remixelhetők, ha a fejlesztőik engedélyezik. A Realmac szerint az áruházi komponensek 2-es verziója az új évben érkezik.

## További változások

A remixeken túl az Elements 4 áttervezett Inspector-vezérlőket hoz, köztük új csúszkákat, színválasztókat, kapcsolókat és jelölőnégyzeteket, valamint új komponensböngészőt csoportokkal, mappákkal, színkódolással és többszörös kijelöléssel. A láthatósági és közzétételi vezérlők az eszköztárra kerültek, a szöveg pedig alapértelmezett világos és sötét színt kapott.

A beépített CMS mostantól az oldal nyelvét használja az RSS-csatornákban, és frissíti az elemeket, ha egy erőforrást átneveznek vagy áthelyeznek. Az űrlapbeküldések kompatibilisebb módon jutnak célba, a Forms API pedig biztonsági és hibakezelési fejlesztéseket kapott. A kiadás számos hibát is javít, köztük azt, hogy a videókomponens figyelmen kívül hagyta a képarányt, hogy az űrlapmellékletek más fájlokat küldtek, mint amit az előnézet mutatott, valamint a színátmenetek és transzformációk hibáját macOS 27.3.0 alatt.

## Elérhetőség

Az előfizetőknek az alkalmazás felajánlja a frissítést, vagy az Elements menü Check for Updates pontját is használhatják. Egy csomag egy év frissítést tartalmaz, és aki lemondja, megtarthatja az alkalmazást. Ingyenes próbaverzió érhető el macOS Ventura vagy újabb rendszerre.

## Mit jelent ez a vállalkozásodnak

A RapidWeaverhez hasonló eszközökkel weboldalt építő kisvállalkozások és ügynökségek gyakran falba ütköznek, ha egy sablon vagy komponens nem illik pontosan az igényeikhez. Ha egy MI-ügynök az építőn belül bővítheti a komponenseket, a kisebb módosításokhoz nem kell fejlesztő. A megoldás ráadásul az eredményt egy újrahasznosítható komponensben tartja, nem szétszórt egyedi kódban, így az oldal könnyebben karbantartható. Mint minden MI által írt kódnál, a csapatoknak itt is érdemes valódi oldalakon tesztelniük a remixelt komponenseket közzététel előtt, különösen az űrlapokat és mindent, ami ügyféladatot kezel.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/18/rapidweaver-elements-4-mac-ai-remixes/), [Realmac Software](https://forums.realmacsoftware.com/t/rapidweaver-elements-4-0-now-available/58855)
