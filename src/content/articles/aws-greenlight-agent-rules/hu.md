---
title: "Az AWS Greenlight a szöveges szabályokból kemény korlátokat csinál az AI-ágenseknek"
description: "A leírt szabályokat formálisan ellenőrzött irányelvekké alakítja, amelyek korlátozzák az ágenst a Strands Box homokozóban."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-20 04:00
---

Az Amazon Web Services bemutatta a Greenlightot, egy eszközt, amely a hétköznapi angol nyelven megírt szabályokból formálisan ellenőrzött szabályzatokat készít, és ezek korlátozzák, mit tehet egy MI-ügynök futás közben, írta az IEEE Spectrum december 1-jén. A hétköznapi nyelv pontos logikára fordítását régóta nagyon nehéz feladatnak tartják a számítógépek számára. A Greenlight ehhez nagy nyelvi modelleket használ, az eredményt pedig matematikai módszerekkel ellenőrzi.

## Hogyan működik

A Greenlight két korábbi AWS-kiadással együtt működik. Az októberben megjelent Strands Box homokozó elkap minden olyan ügynöki műveletet, amely a külvilágra hat, például egy API-hívást vagy fájlírást, és engedélyezi vagy letiltja. Alapértelmezésként mindent tilt, ezért a felhasználóknak szabályzatok írásával kell „lyukakat ütniük a dobozon”. A Greenlight ezt a lépést automatizálja. A szabályzatok a Dogwood nyelven készülnek, amelyet az AWS augusztusban indított, és amely elsőrendű temporális logikára épül, így le tudja írni, hogyan változnak a dolgok időben.

Marc Brooker, az AWS mérnöke példát is hozott: egy személyes ügynök tárolhatja a felhasználó bankkártyaadatait, de havonta legfeljebb 1000 dollárt költhet. Az ilyen szabályokat a korábbi szabályzatnyelveken nehéz volt megfogalmazni. A Greenlight bővítményként működik olyan programozási asszisztensekben, mint a Claude Code, a Codex és a Kiro. Elolvassa az ügynök dokumentációját és naplóit, kikövetkezteti a feladatát, és szabályzatokat javasol. A szabályokat Leanre, egy gépileg ellenőrizhető bizonyítások nyelvére alakítják, az AWS automatikus következtető motorjai pedig megvizsgálják, hogyan hatnak egymásra, hogy kiszűrjék a kiskapukat. A jóváhagyott szabályzatokat SQL-re fordítják, és minden ügynöki műveletet ezekhez mérnek, ami eszközhívásonként jellemzően néhány tíz ezredmásodpercet ad hozzá. Minden döntéshez magyarázó bizonyítás tartozhat, egy visszajátszó funkció pedig a régi ügynöki munkameneteket az új szabályokkal futtatja le.

## Korlátok

André Platzer, a Karlsruhei Technológiai Intézet kutatója arra figyelmeztetett, hogy fordítási hibák előfordulhatnak, és egy bizonyítás csak azt mutatja meg, hogy egy művelet nem sérti a leírt szabályokat, azt nem, hogy a szabályok helyesek. Cami Novelli-Killeen, az AWS munkatársa szerint a Greenlight nem „egyszer beállítod és kész” megoldás. Az AWS nem közölte, mikor lesz általánosan elérhető, és mennyibe kerül.

Forrás: [IEEE Spectrum](https://spectrum.ieee.org/aws-greenlight-formal-logic-agents), 2026. december 1.
