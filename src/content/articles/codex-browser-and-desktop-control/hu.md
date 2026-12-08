---
title: "A Codex már böngészőt és asztali környezetet is kezel a felhőben"
description: "A Codex a Codex Cloudban webalkalmazást épít, tesztel és hibakeres, és a laptop lecsukása után is dolgozik."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-19 16:00
---

Az OpenAI Codex nevű programozóügynöke mostantól webböngészőt és asztali környezetet is tud vezérelni a Codex Cloudban, írta a The Decoder december 1-jén. Az OpenAI az X-en jelentette be a funkciót. Ezzel a Codex új funkciókat építhet vagy hibákat reprodukálhat, majd a szoftver tényleges használatával ellenőrizheti a saját munkáját, ahogy egy emberi tesztelő tenné.

## Hogyan működik

A Codex ezeket a feladatokat az OpenAI által üzemeltetett virtuális gépen futtatja, így a munka akkor is folytatódik, ha a felhasználó lecsukja a laptopját. A felhasználók valós időben nézhetik, ahogy a Codex dolgozik, kipróbálhatják az elkészült webalkalmazást egy privát előnézeti linken, vagy SSH-n közvetlenül csatlakozhatnak a virtuális géphez. Egy bemutatóban a Codex egy kétdimenziós verekedős játékot épített, és egy okostelefon méretű böngészőablakban tesztelte. Egy másik, ügyfélszolgálatoknak szánt példában a Codex megkapta egy ügyfél buildjét és a hiba előidézésének lépéseit, majd a böngésző és az asztal használatával megtalálta a hibát.

A Plus, Pro és Business előfizetők kódtároló csatlakoztatása nélkül is indíthatnak szabványos környezetet a webről vagy az asztali alkalmazásból. Az OpenAI dokumentációja szerint a böngésző- és asztalhozzáférés nem minden felhőfeladatnál érhető el.

## Egy szélesebb fejlesztés része

Az OpenAI 2026 szeptemberének végén, a DevDay rendezvényén mutatta be először a Codex újrahasznosítható felhőkörnyezeteit. Azóta a Codex Cloud támogatja a GitLab és a GitHub Enterprise Cloud tárolókat, a Tailscale-en keresztüli hozzáférést belső adatbázisokhoz, valamint az OIDC-n, a szolgáltatások közötti biztonságos bejelentkezés szabványán keresztüli rövid életű hozzáférési adatokat. Helyi gépeken a Codex 2026 áprilisa óta tudja vezérelni a számítógépet.

A változással a Codex közelebb kerül azokhoz az eszközökhöz, amelyek a szoftverfejlesztés teljes körét elvégzik: megírják a kódot, futtatják, megnézik az eredményt, és kijavítják, ami rossz. Az Anthropic, a Google és a Cursor csapatának, ma Grok Buildnek a programozóügynökei is hasonló képességeket kaptak az alkalmazások önálló futtatására és tesztelésére.

Forrás: [The Decoder](https://the-decoder.com/codex-gains-browser-and-desktop-control-letting-it-build-and-test-web-apps-autonomously/), 2026. december 1.
