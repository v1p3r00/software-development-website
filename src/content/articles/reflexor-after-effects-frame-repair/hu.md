---
title: "Az RE:Flexor After Effects-bővítmény kijavítja a hibás képkockákat, és átmenetet készít két kameraállás között"
description: "Az RE:Vision Effects nyílt bétában lévő After Effects-bővítménye a szomszédos kockákból javít, és két szinkronizált kamera képéből köztes nézetet épít."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, video-production, after-effects, vfx]
date: 2026-12-09 07:04
---

Az RE:Vision Effects, az RE:Flex morfolóeszközök és a Twixtor sebességmódosító bővítmény fejlesztője, kiadta az RE:Flexort. Ez egy új Adobe After Effects-bővítmény, amely a meglévő felvételből új képkockákat hoz létre. Az 1.0.0A verzió nyílt bétában érhető el, a Digital Production december 8-án közölt róla részletes ismertetőt. Pierre Jasmin, az RE:Vision fejlesztője egy november 24-i bejelentésben erősítette meg a különálló bővítmény 249,95 dolláros árát.

A bővítménynek két fő feladata van. Egy snitten belül kijavítja a sérült képkockákat, és két, ugyanazt a pillanatot rögzítő kamera képéből új, köztes kameraállást épít.

## Cut Morph és View Morph

A **Cut Morph** egy klipen belüli rést hidal át. Hiányzó, duplikált és villanó képkockákhoz, rövid záridőből adódó hibákhoz, kamerarántásokhoz és a lencse előtt egy pillanatra átsuhanó tárgyakhoz készült. Automatikus elemzés segít megtalálni a hibás kockákat. Ha a vágás előreugrik, a Cut Morph a hangot is ehhez igazítja, nézetváltásnál pedig a hangsávok között áttűnést készít.

A **View Morph** két szinkronizált kamerából hoz létre köztes nézetet. A felhasználó mindkét képen pontokat tesz az egymásnak megfelelő részletekre, ezek irányítják az eredményt. A Digital Production példájában a felvételeket előbb az RE:Vision RE:Match Color eszközével hangolták össze, hogy eltűnjön az expozíciós eltérés.

További funkciók:

- A snitt kiválasztott részei megtarthatják eredeti sebességüket, miközben a köztük lévő felvétel összenyomódik.
- Stilizált átmenetek, elsőként Spin, Streaks és Swirls.
- Pontokkal vezérelt illesztés, amely egymástól eltérő képeken is működik, mozgóképen és állóképen egyaránt.
- Külön kezelés arcokhoz. A fejlesztő azt javasolja, hogy az átmenet elején és végén a száj és a szem állapota egyezzen.
- Rövid, MI-vel generált videoklipek összekötése interpolációval. Magukat a klipeket az eszköz nem hosszabbítja meg.

## Korlátok és licencek

Az RE:Flexor a szomszédos kockákból építi újra a képet, így nem tud visszahozni olyan részletet, amelyet a kamera sosem rögzített. A Digital Production megfogalmazásában: „The original detail lost to defocus is still lost”, vagyis ami az életlenség miatt elveszett, az elveszett marad. A cikk nem közöl GPU-követelményeket vagy méréseket.

A bővítmény macOS-en és Windowson fut After Effectsben. A kiadási jegyzet szerint minden After Effects-verzióval működik, a gazdaprogram saját követelményein belül. Más gazdaprogramok támogatása tervben van. A próbaverzió vízjellel renderel.

Az RE:Flexort megkapják az RE:Flex V6 és a 2611-es vagy újabb Effections Plus Max csomag tulajdonosai. Interaktív és csak renderelésre szolgáló licencek is kaphatók, lebegő és fix változatban. A csak renderelő licenc az Adobe parancssori aerender eszközével működik, az After Effects Render Queue-hoz viszont interaktív licenc kell. Oktatási és mennyiségi kedvezmény kérésre elérhető.

## Mit jelent ez neked

Vágóknak és kompozitoroknak az RE:Flexor egy gyakori, fárasztó munkát céloz: néhány rossz képkocka kijavítását vagy egy ugró vágás elrejtését újraforgatás nélkül. A View Morph többkamerás felvételeknél ad új lehetőséget, ha a kameraállások közötti vágás túl hirtelen. Az RE:Flex V6 tulajdonosai külön költség nélkül kipróbálhatják, mindenki más a vízjeles próbaverziót tesztelheti a béta alatt.

Forrás: [Digital Production](https://digitalproduction.com/2026/12/08/reflexor-after-effects-frame-repair-view-morph/), [Toolfarm: RE:Flex](https://www.toolfarm.com/?p=5664)
