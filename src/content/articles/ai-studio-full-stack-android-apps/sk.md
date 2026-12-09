---
title: "Google AI Studio už vytvára plnohodnotné aplikácie pre Android s prihlásením a úložiskom Firebase"
description: "Agent AI Studio píše aplikácie pre Android v Kotline s úložiskom Firestore, prihlásením cez Google a kľúčmi Gemini na serveri a vie ich zverejniť na Google Play."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, softvér, ai, mobil]
date: 2026-12-09 07:22
---

Google rozšíril Google AI Studio, svoje vývojové prostredie v prehliadači, tak, aby dokázalo vytvárať plnohodnotné (full-stack) aplikácie pre Android v jazyku Kotlin. Podľa správy portálu InfoQ z 8. decembra a blogu Google Developers dokáže agent AI Studio na základe zadania v bežnom jazyku pridať do aplikácie ukladanie dát, prihlasovanie používateľov a funkcie AI a zároveň nastaviť služby Google, ktoré na to potrebuje.

Doteraz mali vygenerované aplikácie jasný limit. Ako uvádza Google, aplikácie pre Android vytvorené v AI Studio mohli predtým ukladať dáta iba lokálne v rámci relácie. Agent teraz rozpozná, kedy zadanie vyžaduje trvalé úložisko, prihlásenie alebo generatívnu AI, a zapojí príslušné služby Firebase.

## Čo agent nastaví

Jadrom aktualizácie sú tri služby Firebase. Cloud Firestore poskytuje úložisko naprieč zariadeniami s offline vyrovnávacou pamäťou a automatickou synchronizáciou po obnovení pripojenia. Google uvádza príklad, keď používateľ začne na tablete s Androidom a pokračuje na telefóne presne tam, kde skončil. Agent tiež napíše bezpečnostné pravidlá Firebase podľa dátového modelu aplikácie.

Firebase Authentication pridáva prihlásenie cez Google s pravidlami oprávnení pre jednotlivých používateľov a obmedzeniami prístupu. Firebase AI Logic uchováva kľúče k Gemini API na serveri namiesto v APK a Firebase App Check overuje, či požiadavky prichádzajú zo skutočnej aplikácie. Vkladanie API kľúčov priamo do mobilných aplikácií je častou bezpečnostnou chybou, takže ich predvolené uloženie na serveri zatvára zjavnú dieru v kóde generovanom umelou inteligenciou.

## Emulátor a zverejnenie

Zabudovaný emulátor Androidu sa spúšťa rýchlejšie, streamuje HD video v rozlíšení 1200p a prehráva zvuk v reálnom čase, takže sa dajú vytvárať a testovať aj hlasom ovládané aplikácie priamo v prehliadači. Vývojári môžu jedným kliknutím poslať agentovi snímku obrazovky, používať vlastné písma a pracovať s Android CLI. Z panela na zverejnenie si môžu založiť vývojársky účet Google Play a zverejniť aplikáciu vo svojej osobnej knižnici Google Play.

Oznámenia neuvádzajú, ktoré modely Gemini agenta poháňajú, ani ceny či limity používania.

## Reakcie

Podľa príspevku Rosário Pereira Fernandes na LinkedIne je stále ohromujúce, že funkčná aplikácia môže vzniknúť za pár minút. Iné reakcie boli zdržanlivejšie. Na sieti X zaznela otázka, či už niekto skúsil niečo zložitejšie než základné aplikácie typu CRUD. Ďalší príspevok pripomenul, že nové osobné vývojárske účty Google Play musia pred žiadosťou o produkčný prístup stále absolvovať 14-dňový uzavretý test s 12 testermi, čo AI neurýchli.

## Čo to znamená pre vašu firmu

Pre malé firmy a produktové tímy teraz AI Studio pokrýva tie časti jednoduchej aplikácie pre Android, na ktoré bol predtým potrebný backendový vývojár: účty, synchronizované dáta a bezpečné volania AI. Je to rýchla cesta k prototypom a interným nástrojom. Aplikácie určené na verejné vydanie však stále potrebujú ľudskú kontrolu vygenerovaného kódu a bezpečnostných pravidiel a tempo spustenia naďalej určujú testovacie požiadavky Google Play.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/google-ai-studio-full-stack-apps/), [Google Developers Blog](https://developers.googleblog.com/build-full-stack-android-apps-with-gemini-in-google-ai-studio/)
