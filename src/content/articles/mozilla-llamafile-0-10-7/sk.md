---
title: "Mozilla vydala Llamafile 0.10.7 po troch mesiacoch"
description: "Llamafile balí jazykový model do jedného spustiteľného súboru."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source, AI]
date: 2026-12-05 14:15
---

Mozilla vydala Llamafile 0.10.7, prvú aktualizáciu svojho nástroja na spúšťanie AI modelov z jedného súboru od septembra. Phoronix o vydaní písal 5. decembra 2026 a poznamenal, že sa ním končí trojmesačná pauza.

## Čo je Llamafile

Llamafile zabalí veľký jazykový model a softvér potrebný na jeho spustenie do jedného spustiteľného súboru. Spája populárny otvorený inferenčný engine llama.cpp s knižnicou Cosmopolitan Libc, vďaka ktorej ten istý binárny súbor beží na väčšine operačných systémov a architektúr procesorov bez inštalácie. Projekt začal ako projekt Mozilla Builders a teraz ho spravuje Mozilla.ai, ktorá ho od verzie 0.10.0 prestavala s novým systémom zostavovania, aby zostal bližšie k aktuálnym verziám llama.cpp.

## Čo je nové v 0.10.7

Podľa zhrnutia FOSSWire je hlavnou zmenou prechod na oveľa novší základ llama.cpp. Do Llamafile sa tak dostáva nedávna práca pôvodného enginu na podpore modelov a výkone, v ktorej projekt počas trojmesačnej pauzy zaostal.

Vydanie pridáva aj podporu rozhodovacích modelov v príkazovom riadku aj v režime chatu a vylepšenia servera. Zabudovaný komponent na prevod reči na text, Transcribe.cpp, bol aktualizovaný na verziu 0.4.1. Skôr v sérii 0.10 Mozilla.ai pridala aj nástroj Transcribefile postavený na Transcribe.cpp. Používatelia Windows dostávajú opravy a dokumentácia bola prepracovaná pre nových používateľov a vývojárov.

## Agentfile

Najviac do budúcnosti hľadí Agentfile, veľmi raný agent pre príkazový riadok. Je postavený na Agent.cpp, samostatnom projekte Mozilla.ai pre lokálnych agentov v C++, ktorý sa zameriava na malé jazykové modely bežiace na llama.cpp. Vyvíja ho Davide Eynard z Mozilla.ai. Myšlienka sleduje rovnaký vzor ako samotný Llamafile: samostatný nástroj, ktorý beží na počítači používateľa namiesto volania cloudovej služby.

## Prečo na tom záleží

Llamafile súperí o tých istých používateľov ako iné lokálne AI nástroje, napríklad Ollama a LM Studio. Silnou stránkou Llamafile je, že model sa dá zdieľať ako jeden súbor, ktorý beží takmer všade. Jeho hodnota však závisí od toho, ako drží krok s rýchlo sa meniacim llama.cpp, takže dlhá pauza medzi vydaniami znamená chýbajúce novšie modely. S verziou 0.10.7 je projekt opäť v kroku a Agentfile naznačuje, kam ho chce Mozilla.ai posunúť.

Písali o tom aj [FOSSWire](https://fosswire.org/news/mozilla-ships-llamafile-0107-with-newer-llamacpp-base-and-ea).

Zdroj: [Phoronix](https://www.phoronix.com/news/Llamafile-0.10.7), 5. decembra 2026
