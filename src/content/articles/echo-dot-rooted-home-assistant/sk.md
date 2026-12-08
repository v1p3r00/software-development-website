---
title: "Rootnutý Echo Dot sa stal lokálnym hlasovým satelitom Home Assistant"
description: "Andy prispájkoval USB k testovacím bodom Echo Dot 3 z roku 2018 a spustil na ňom hassmic."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo]
date: 2026-11-01 01:15
---

YouTube kanál a blog Andy's Tech Lab ukazujú, ako získať root prístup k reproduktoru Amazon Echo Dot 3. generácie z roku 2018, odstrániť z neho Alexu a premeniť ho na lokálny hlasový satelit pre Home Assistant. Za kanálom stojí tvorca, ktorý vystupuje pod menom Andy. O projekte informoval web Hackaday 31. októbra 2026 v článku s podpisom Maya Posch.

https://www.youtube.com/watch?v=a5bRPBtgw-U

## Otvorenie reproduktora

Echo Dot 3 nemá USB port, takže prvým krokom je práca s hardvérom. Podľa postupu treba otvoriť kryt a prispájkovať USB konektor na testovacie body dosky plošných spojov. Toto spojenie dáva prístup k softvéru zariadenia. Pri modeloch Echo, ktoré USB port už majú, tento krok odpadá.

Zariadenia Echo bežia na systéme Fire OS, verzii Androidu od Amazonu, ktorú Hackaday označuje v podstate za Android. Po pripojení cez USB postup odomkne bootloader a nainštaluje aplikáciu `hassmic`, ktorá v zariadení nahradí Alexu.

## Hlasový satelit pre Home Assistant

Softvérová časť pochádza z projektu echo-dot-assist, ktorého autorom je Julian Imhof. Mení podporované modely Echo Dot a Echo Show na hlasové satelity pre Home Assistant, open-source platformu na automatizáciu domácnosti. Vyslovené príkazy spracúva vlastný server Home Assistant používateľa, nie cloud Amazonu.

Spočiatku bola problémom rýchlosť. S modelom rozpoznávania reči Whisper trvalo spracovanie jednoduchého príkazu, napríklad zapnutia svetla, takmer minútu. Riešením bol prechod na Speech-to-Phrase, ľahší engine Home Assistant určený pre pevnú sadu krátkych príkazov, s ktorým je bežné ovládanie použiteľné.

## Slová opatrnosti

Hackaday upozorňuje, že kód echo-dot-assist vznikol prevažne s pomocou AI asistenta Claude. Podľa článku sa zdá, že kód funguje, ale je úplne neauditovaný. Kto ho inštaluje do zariadenia s mikrofónom vo svojej domácnosti, mal by to mať na pamäti. Podporované sú len modely Echo Dot a Echo Show uvedené na stránke projektu.

V komentároch čitateľ opisuje rovnaký postup na staršom Echo Dot 2 s iným projektom, EchoMuse, a podľa komentára to funguje celkom dobre.

## Prečo je to dôležité

Zariadenia Echo sú v miliónoch domácností a mnohí majitelia by uprednostnili hlasové ovládanie, ktoré zostáva v ich vlastnej sieti. Amazon navyše časom menil spôsob, akým Alexa zaobchádza s hlasovými nahrávkami, čo niektorých majiteľov urobilo opatrnejšími voči spracovaniu v cloude. Takéto projekty ukazujú, že starý hardvér môže dostať druhý život bez cloudového účtu, ale spájkovanie a neauditovaný kód z neho robia projekt pre skúsených kutilov, nie jednoduchú inštaláciu.

Podrobný návod krok za krokom je na blogu Andy's Tech Lab.

Písali o tom aj [Andy's Tech Lab](https://andystechlab.dev/p/rooting-an-echo-dot-3-for-local-home-assistant-voice-control/).

Zdroj: [Hackaday](https://hackaday.com/2026/10/31/rooting-an-amazon-echo-dot/), 1. novembra 2026
