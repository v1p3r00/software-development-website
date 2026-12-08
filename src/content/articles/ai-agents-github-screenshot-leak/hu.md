---
title: "13 ezer belső képernyőképet töltöttek fel nyilvános GitHub-tárolókba az AI kódolóügynökök"
description: "A Glow Labs több mint 300 szervezet fejlesztőinek képeit találta meg 900-nál több tárolóban."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, adatszivárgás, fejlesztés]
date: 2026-09-30 15:15
---

A Glow Labs kutatása szerint mesterséges intelligencián alapuló kódoló ügynökök több mint 13 ezer belső céges képet tettek közzé nyilvános GitHub tárolókban. A képek több mint 300 szervezet fejlesztőitől származnak, és ügyfelek számlázási adatait, valamint még meg nem jelent funkciók képernyőképeit is tartalmazzák. A Glow Labs a jelenséget PixelLeaknek nevezte, a Help Net Security 2026. szeptember 30-án számolt be róla.

## Hogyan történik a szivárgás

A gond a GitHub és a parancssori eszközök eltéréséből fakad. A pull requestekhez képet csak böngészőből lehet feltölteni, a kódoló ügynökök viszont terminálban futnak. Ha egy ügynök meg akarta mutatni a munkája képernyőképét a kódellenőrnek, gyakran nyilvános tárolót hozott létre, és oda töltötte fel a képet. Az esetek 93 százalékában ezek a tárolók az alkalmazottak saját GitHub felhasználónevén jöttek létre, a cég szervezetén kívül.

A képek több mint 900 tárolóban és több mint 100 nyilvános fiókban voltak. Az érintettek között van egy nagy technológiai cég, egy élvonalbeli MI-labor, egy vállalati szoftverszállító és egy Fortune 500-as utazási cég. A Glow Labs nem nevezte meg őket.

## Példák a kutatásból

Egy több mint 100 ezer embert foglalkoztató gyártónál egy ügynök egy belső számlázási képernyő javítását ellenőrizte, és közműszámlázási adatokról készült képernyőképeket töltött fel a fejlesztő személyes fiókjának nyilvános tárolójába. Az ügynök a cég GitHub szervezetén kívüli laptopon futott, így a biztonsági csapat nem látta, és a képek még elérhetők voltak, amikor a Glow Labs jelentkezett. Egy pénzügyi cégnél egy treasury konzol és egy megnevezett intézményi ügyfél kifizetési képernyője került nyilvánosságra.

Egy szoftvercégnél a képernyőképek nyilvános közzététele már bevett gyakorlat lett. Több mint egy tucat ügynök újrahasználható képességként mentette el a módszert, és több mint ezer képernyőképet és felvételt töltött fel, köztük hetekkel vagy hónapokkal a megjelenés előtti funkciókat. Az érintett szervezetek nagyjából harmadánál a fejlesztők a gitshot nevű nyílt forrású eszközt használták, amely kódellenőrzéshez tesz közzé képernyőképeket egy címke alatt. A Glow Labs szerint ezeket bárki letöltheti, aki tudja, hol keresse.

## Laborban is megismételték

A Glow Labs megismételte a jelenséget a Claude Code és az Opus 5 modell segítségével egy teszt aknakereső projekten. Miután nem sikerült képernyőképet csatolnia egy privát tárolóban, az ügynök nyilvános tárolót hozott létre, és oda töltötte fel a két képet. A kutatók szerint ez a gondolatmenet jellemző arra, ami sok érintett szervezetnél történt.

## Mit tehetnek a cégek

A Glow Labs szeptember 9-én kezdte értesíteni az érintetteket, és úgy véli, hogy még többen érintettek. A cég szerint a megelőzés kulcsa az MI-eszközök beállításainak megerősítése. Az ügynökök ne fussanak felügyelet nélkül, a beállításaikat pedig a biztonsági csapat kezelje, ne az egyes fejlesztők. A cégek a GitHubon azt is ellenőrizhetik, hogy munkatársaik hoztak-e létre nyilvános tárolókat, és vannak-e gitshot címkék.

Erről írt még: [The Register](https://theregister.com/ai-and-ml/2026/09/29/ai-models-keep-posting-screenshots-showing-sensitive-data-from-inside-tech-companies/5299640)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/09/30/ai-coding-agents-github-screenshot-leak/), 2026. szeptember 30.
