---
title: "Az OpenAI biztonsági modelljei az Amazon Bedrockra kerülnek"
description: "A jogosult ügyfelek használhatják az OpenAI biztonsági modelljeit a Bedrockon, és akár 25 millió dollár AWS-kreditet kaphatnak."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-21 04:00
---

Az OpenAI és az Amazon Web Services kibővítette az együttműködését az AWS re:Invent konferencián, a kibervédelemre és arra összpontosítva, hogy a nagyvállalatok éles működésben használhassák az MI-t. A legfontosabb változás, hogy az OpenAI biztonsági célú modelljei mostantól elérhetők a jogosult ügyfeleknek az Amazon Bedrockon, az AWS MI-modell-futtató szolgáltatásán.

## Biztonsági modellek a Bedrockon

Az OpenAI Daybreak programján keresztül a jogosult AWS-ügyfelek a Daybreak Red részeként támadó jellegű biztonsági munkára használhatják a GPT-6 Cyber modellt, a Daybreak Blue részeként pedig védekezésre a GPT-6 Sol és a GPT-6 Luna modellt. Az újabb GPT-6.2 Cyber modell hamarosan érkezik. Az OpenAI szerint a JPMorgan Chase már most a Bedrockon futó kibermodelljeit használja red teaminghez és behatolásteszteléshez, amikor a biztonsági csapat a saját rendszereit támadja, hogy a bűnözők előtt találja meg a gyenge pontokat.

Az AWS Continuum nevű kódsebezhetőség-kereső eszköze általánosan elérhetővé vált a Daybreakben. Az ügyfél saját AWS-környezetéből származó adatok, például hálózati útvonalak és hozzáférési jogosultságok alapján rangsorolja, mely hibák használhatók ki ténylegesen. A fejlesztők a találatokat átadhatják a Codexnek, és kipróbálhatják, hogy egy javasolt javítás valóban bezárja-e a rést. Jacob Brackett, a Notion platformbiztonsági vezetője szerint a Continuum találatai segítségével „gyorsan be tudjuk olvasztani a hibák javításait”.

A bevezetés támogatására az OpenAI legfeljebb 25 millió dollárnyi AWS-kreditet ajánl fel, az alapvető szolgáltatásokat nyújtó ágazatokban jogosult ügyfelenként 50 ezer dollárt. A kreditek 2027. március 31-én járnak le.

## Több OpenAI-eszköz az AWS-en belül

Az OpenAI szerint a Bedrockon futó modelljei kevesebb mint fél év alatt gyorsabban nőttek, mint bármely más szolgáltatóé. A fejlesztők mostantól az Astrát és más élvonalbeli modelleket, valamint a Codexet is használhatják a Bedrockon. Az Amazon Bedrock Managed Agents for OpenAI nyilvános előzetesbe került, ezzel hosszú feladatokon is a kontextust megtartó ügynököket lehet építeni, a ChatGPT Enterprise pedig már az AWS Marketplace-en is megvásárolható.

A két cég közösen helyez ki mérnököket közvetlenül az ügyfelek környezetébe. Az AWS AI Factories révén az OpenAI modelljei az ügyfél saját adatközpontjában is futhatnak, úgy, hogy a futtatás az ügyfél biztonsági határain belül marad. Az OpenAI nem közölte, mely AWS-régiókban érhetők el az új szolgáltatások.

Forrás: [OpenAI](https://openai.com/index/openai-aws-reinvent-2026), 2026. december 1.
