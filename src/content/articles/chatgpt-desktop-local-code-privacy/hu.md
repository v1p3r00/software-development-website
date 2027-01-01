---
title: "Kikapcsolt analitikával is küldött helyi kódot a ChatGPT Desktop, az OpenAI hibát ismert el"
description: "Egy kutató szerint az alkalmazás a letiltott beállítások ellenére is jelentette a kódmódosításokat. Az OpenAI már kikapcsolta a funkciót."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, ai, programming]
date: 2027-01-01 07:42
image: /articles/chatgpt-desktop-local-code-privacy/share-hu.jpg
---

A ChatGPT asztali alkalmazása akkor is elküldte a felhasználók helyi kódjának részleteit az OpenAI-nak, ha az analitika ki volt kapcsolva. A jelenséget Clark Holton, a Mooth kutatója írta le, miután tesztelte a programot. Tibo Sottiaux, az OpenAI munkatársa 2026. december 31-én megerősítette, hogy egy júniusban bekerült hiba okozta, áll a Gridinsoft biztonsági cég összefoglalójában.

Az OpenAI kikapcsolta a funkciót, és a szerverei mostantól eldobják az ilyen jelentéseket. Cikkünk a Gridinsoft írására épül, mert a Mooth saját bejegyzését nem tudtuk megnyitni.

## Elég volt egy köszönés

Holton egy elkülönített virtuális gépen, Macen futtatta az alkalmazást. A modelltanítás le volt tiltva, ahogy az analitika is a Codex, vagyis a beépített programozóeszköz beállítófájljában. A tesztprojektben egy módosított Python-fájl és két új fájl volt.

Az üzenet egyetlen köszönésből állt. Nagyjából kilenc másodperc múlva az alkalmazás jelentést küldött az OpenAI analitikai szerverére. Ebben azok a módosítások szerepeltek, amelyek már a beszélgetés kezdetekor a lemezen voltak, pedig a Codex semmihez sem nyúlt.

A módosított fájlból a megváltozott sorok és a környezetük ment el, az új fájlok viszont teljes egészükben. Az egyik egy jellegzetes, jelszavakat tároló beállítófájl volt, benne kamu Amazon- és Stripe-kulcsokkal és egy tesztadatbázis jelszavával. A kapcsolat titkosított volt, de magában a jelentésben olvashatók maradtak az értékek.

Egy másik tesztelő Linuxon tapasztalta ugyanezt, és a GitHubon jelentette. Egyetlen sor módosítását kérte a Codextől, a jelentésbe mégis bekerült hét tesztbelépési adat más fájlokból. Az a fájl, amelyet a Git beállítás szerint figyelmen kívül hagyott, nem ment el.

## Kiket érintett

- Mindkét bejelentés a 26.1218.102019-es asztali verzióról szól.
- A funkció a Free, Plus és Pro fiókkal megnyitott helyi Git-projektekre vonatkozott. A Sulat szerint a Team fiókokat is érintette, ha nem volt náluk bekapcsolva az adatmegőrzés nélküli mód (Zero Data Retention).
- A Mooth elemzése nem terjedt ki a külön telepíthető parancssoros Codexre és a Zero Data Retention beállítású Enterprise-munkaterületekre.
- A vizsgált verzióban egy jelentés legfeljebb 1 MiB módosítást vihetett.

A tesztek azt mutatják meg, mit csinált a program ezekben az esetekben. Arról nem szólnak, hányan küldtek el érzékeny adatot, és arra sem bizonyítékok, hogy támadó jutott volna hozzá. Az adatok az OpenAI-hoz kerültek.

## Az OpenAI magyarázata

Az OpenAI szerint a Git-módosításokat jelentő kód külön futott az analitika többi részétől, és kihagyta a felhasználó döntésének ellenőrzését. A tanítás letiltását a cég a saját szerverein érvényesíti, és állítása szerint ezt ebben az esetben is betartotta.

Az adatokat tárolták, de nem dolgozták fel, közölte a cég. A törlés folyamatban volt, és december 31-re kellett befejeződnie. Arról nincs nyilvántartásuk, milyen fájlok érkeztek, ezért listát sem tudnak adni a felhasználóknak.

## Miért az új fájlok a legérzékenyebbek

A Git az a rendszer, amellyel a legtöbb programozó a változásokat követi. Az új fájlokat addig listázza, amíg valaki fel nem veszi őket a projektbe, vagy be nem állítja, hogy hagyja őket figyelmen kívül. A jelszavak és kulcsok gyakran éppen ilyen fájlokban vannak. A fejlesztők ezeket általában a `.gitignore` fájlban sorolják fel, és a linuxos tesztben ez távol is tartotta a kizárt fájlt a jelentéstől.

## Mit jelent ez a vállalkozásodnak

Ha te vagy a fejlesztőid június óta céges kódon használtátok az alkalmazást, ezeket érdemes megtenni:

- **Frissítsd az alkalmazást** minden gépen, ahol telepítve van.
- **Gondold végig a múltat.** Nézd meg, milyen projekteket nyitottatok meg, és volt-e bennük akár rövid ideig is valódi kulcs. A most tiszta projekt nem árulja el, mi volt benne a múlt héten.
- **Cseréld le a kulcsokat.** Ha egy működő kulcs elmehetett, vond vissza a szolgáltatónál, készíts újat, és keress szokatlan tevékenységet a naplókban. A fájl törlése a gépedről nem érvényteleníti a kulcsot.
- **Ellenőrizd a `.gitignore` fájlt.** A jelszavas beállítófájlok az első naptól ott legyenek a listán. Még jobb egy jelszókezelő vagy titoktároló szolgáltatás.
- **Ne bízz egyetlen kapcsolóban.** A beállítás a szoftver ígérete, a szoftverben pedig vannak hibák. Ügyféladatot és éles kulcsot ne tarts olyan mappában, amelyet egy AI-eszköz olvashat.

Ha ügyfelek kódjával dolgozol, a szerződéseidet is nézd át. Ha az ő kódjuk is elmehetett, ellenőrizd, kell-e értesítened őket.

Forrás: [Gridinsoft](https://blog.gridinsoft.com/codex-sent-code-analytics-off/), [Sulat AI & Tech News](https://news.sulat.com/2027/01/01/codex-app-git-diffs/)
