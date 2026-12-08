---
title: "A Claude Code alapértelmezetten hibajelentéseket ír az Anthropicnak"
description: "A funkció jelentésenként néhány száz tokent használ, és a /config menüben kikapcsolható."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-08 10:00
---

Az Anthropic Claude Code nevű programozási asszisztense alapértelmezésben hibajelentéseket ír saját magáról, és ehhez a felhasználó saját tokenjeit használja. A Notebookcheck december 7-én arról számolt be, hogy a funkció, amelyet az Anthropic Claude-drafted feedback néven emleget, a 2.1.238-as verzió óta, augusztus vége óta be van kapcsolva.

## Hogyan működik

Ha egy eszköz ismételten hibát jelez, ha a Claude nem tud segíteni egy kérésben, vagy ha hiba merül fel, a Claude Code magától rövid jelentést ír, és sorba állítja. Ezután a parancssor fölött megjelenik egy kártya, amely felajánlja az elküldést. A vázlatok helyben, a ~/.claude/feedback/drafts/ mappában tárolódnak. Az Anthropic dokumentációja szerint semmi nem jut el a céghez, amíg a felhasználó el nem küldi.

A funkció akkor került a figyelem középpontjába, amikor egy @game00dev néven posztoló fejlesztő azt írta az X-en, hogy az eszköz a felhasználó saját tokenjeit égeti el az Anthropicnak szánt visszajelzés-vázlatokra. A Notebookcheck ellenőrizte az állítást, és azt találta, hogy igaz, de a költség kicsi. Egy vázlat néhány száz tokent használ, ami az Anthropic közzétett Opus 5.5-árai mellett kevesebb mint egy cent.

## Adatvédelmi részletek

Az elküldött jelentéseket öt évig őrzik, ugyanúgy, mint a /feedback paranccsal küldötteket. Ha a felhasználó megnyit egy vázlatot, hogy átnézze, alapértelmezésben a teljes munkamenet átirata is hozzá csatolódik. Ha közvetlenül a kártyáról küldi el, az átirat kimarad.

Egy szeptemberben nyitott GitHub-hibajegy (#92649) szerint egyetlen számbillentyű is elküldhetett egy vázlatot, ugyanazok a billentyűk, amelyekkel a felhasználók a Claude számozott kérdéseire válaszolnak. Ez növelte a véletlen küldés kockázatát. A dokumentáció szerint most kétszer kell megnyomni a 2-es gombot a küldéshez. A Notebookcheck megjegyezte, hogy az Anthropic magán a hibajegyen nem válaszolt. A cég ugyanakkor ritkábbá tette a vázlatokat apró hibák esetén.

## Hogyan kapcsolható ki

A vázlatkészítés csendes módra állítható vagy kikapcsolható a Claude Code /config menüjében. A Zero Data Retention vagy HIPAA beállítást használó szervezeteknél a funkció eleve ki van kapcsolva.

Egyéni fejlesztőknek a költség kicsi, de az alapértelmezés számít. Az alapból bekapcsolt, fizetős tokeneket használó és teljes munkamenet-átiratokat csatolni képes visszajelző eszközöket érdemes átnézni, különösen annak, aki privát kóddal dolgozik. A Claude Code-ot központilag kezelő csapatok mindenkinek beállíthatják ezt az opciót.

Lásd a [GitHub-hibajegyet](https://github.com/anthropics/claude-code/issues/92649) és a [Claude Code változásnaplóját](https://code.claude.com/docs/en/changelog).

Forrás: [Notebookcheck](https://www.notebookcheck.net/Claude-Code-is-spending-your-tokens-writing-bug-reports-about-itself-and-it-s-on-by-default.1470412.0.html), 2026. december 7.
