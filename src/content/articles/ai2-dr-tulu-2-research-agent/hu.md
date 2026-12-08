---
title: "Megjelent a DR Tulu 2, egy kis nyílt kutatóágens"
description: "A 4 milliárd paraméteres ágens mellé a DR-Anything is jár, amellyel fizetős kereső API nélkül lehet ilyen ágenst tanítani."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-21 14:00
---

Az Allen Institute for AI (Ai2) kiadta a DR Tulu 2-t, egy nyílt MI-ügynököt alapos kutatómunkára. A kutatási kérdésekre úgy válaszol, hogy többször egymás után keres a weben, elolvassa az oldalakat, és az eredményeket válasszá foglalja össze. A DR-Tulu2-4B modell 4 milliárd paraméteres, és a Qwen3.5-4B-re épül. Az Ai2 a DR-Anything nevű keretrendszerrel együtt adta ki, amellyel ilyen ügynököket lehet tanítani.

Sok kis modellel ellentétben a DR Tulu 2-t nem egy nagyobb tanítómodell másolásával képezték. Az Ai2 közvetlenül megerősítéses tanulással tanította, három környezetben, ebben a sorrendben: általános web, tudomány és pénzügy. Az ügynöknek két eszköze van. A keresőeszköz az első tíz találat részleteit adja vissza, a webes terminál pedig lehetővé teszi, hogy teljes oldalakat olvasson olyan parancsokkal, mint a grep és a head. 128 ezer tokenes kontextusablakkal és próbálkozásonként legfeljebb 150 eszközhívással tanították.

Az Ai2 szerint a nyílt kutatóügynökök között 10 mérésből 9-ben a legjobb eredményt éri el. A tíz mérés átlaga 49,3, szemben az alapmodell 30,8 pontjával, és 9,7 ponttal jobb a Tongyi DeepResearchnél. A keresés sokat számít: kilenc mérésen a modell kereséssel 48,8, keresés nélkül 7,9 pontot ér el. A szimulált weben a tanítás keresési díja 17,52 dollár volt, az élő weben 4548 dollár.

A súlyok allenai/DR-Tulu2-4B néven érhetők el a Hugging Face-en, az adatokkal, a GitHubon lévő kóddal és egy technikai jelentéssel együtt.

Forrás: [Hugging Face](https://huggingface.co/blog/allenai/dr-tulu2), 2026. december 1.
