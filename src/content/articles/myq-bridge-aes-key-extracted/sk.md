---
title: "Hacker vytiahol AES kľúč z mosta MyQ na garážovú bránu"
description: "Kusha prečítal kľúč cez ladiace piny SWD a s lokálnym MQTT brokerom zariadenie už offline nereštartuje."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo]
date: 2026-11-19 17:15
---

Projekt s prezývkou autora Kusha rieši, aby sa most LiftMaster myQ na ovládanie garážovej brány nereštartoval zakaždým, keď nedosiahne cloud výrobcu: zo zariadenia vytiahne šifrovací kľúč a nasmeruje ho na lokálny server. O projekte informoval Hackaday 19. novembra 2026 v článku s podpisom Maya Posch.

## Problém

Ide o zariadenie LiftMaster MyQ Home Bridge, model 819LMB. LiftMaster je značka firmy Chamberlain, ktorá sa už v minulosti dostala do sporu s používateľmi domácej automatizácie kvôli prístupu k cloudu myQ. Podľa Hackaday sa most aj pri čisto lokálnom používaní stále pripája na určité vzdialené servery a kvôli vypršaniu časových limitov sa neustále reštartuje. Pre každého, kto chce mať garážovú bránu mimo internetu, je tak zariadenie takmer nepoužiteľné.

## Získanie kľúča

Most komunikuje so servermi cez MQTT, odľahčený protokol na posielanie správ, a túto prevádzku šifruje. Kľúč je uložený v mikrokontroléri Cortex-M4. Doska necháva prístupné ladiace piny SWD aj zvyšok obvodu. Po pripojení čipu sa tak kľúč dal prečítať krátkym programom pre Arduino, ktorý je zverejnený na GitHube.

## Falošný cloud

S kľúčom v rukách Kusha prevádzkuje lokálny MQTT broker, ktorý ho používa a odpovedá na pravidelné hlásenia mosta. Lokálny DNS server presmeruje domény výrobcu mqdevice.com na tento broker. Most si myslí, že komunikuje s cloudom, limity nevypršia a reštarty prestanú. Riešenie obsahuje aj konfiguráciu pre Docker, aby ho majitelia rovnakého modelu mohli ľahšie spustiť.

## Prečo na tom záleží

Mnohé zariadenia inteligentnej domácnosti sú navrhnuté tak, aby záviseli od cloudu výrobcu, aj pri funkciách, ktoré by mohli bežať lokálne. Keď sa cloud zmení, zanikne alebo ho majiteľ jednoducho zablokuje, hardvér prestane dobre fungovať. Takéto projekty ukazujú, že otvorené ladiace porty a jednoduché nástroje môžu majiteľom vrátiť kontrolu nad kúpenými zariadeniami. Ukazujú aj to, že kľúč uložený v nechránenom čipe je tajný len dovtedy, kým sa k doske nikto nedostane.

Písali o tom aj [blog Kushu](https://kusha.me/blog/stop_myq_homebridge_819lmb_rebooting/).

Zdroj: [Hackaday](https://hackaday.com/2026/11/19/preventing-a-garage-door-opener-from-rebooting-when-offline/), 19. novembra 2026
