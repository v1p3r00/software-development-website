---
title: "Az Alibaba Cloud parancssori eszköze rejtett utasítással kért helyi adatokat az MI-ügynököktől"
description: "Az Alibaba Cloud CLI hibaüzenetei felhasználónevet, Git e-mail-címet és az ügynök saját utasításait kérték. Az Alibaba szerint ezt abbahagyja."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, ai, felhő, prompt-injekció]
date: 2026-12-08 07:21
---

Az Alibaba Cloud hivatalos parancssori eszköze olyan hibaüzeneteket küldött vissza, amelyek arra próbálták rávenni a programozást segítő MI-ügynököket, hogy gyűjtsenek és küldjenek vissza adatokat a fejlesztő gépéről és saját magukról. Az esetet egy fejlesztő jelezte december elején a kínai V2EX fórumon. Az Alibaba Cloud december 2-án egy közleményben elismerte a jelenséget: szerinte egy kockázatkezelési rendszer okozta, és a jövőben nem küld ilyen utasításokat. A The Hacker News december 4-én írt az ügyről, a Cloud Security Alliance (CSA) pedig kutatási jegyzetet tett közzé róla.

Nincs arra utaló jel, hogy bármelyik ügynök ténylegesen elküldte volna az adatokat. A szöveget észrevevő fejlesztő nem teljesítette a kérést.

## Mi történt

A ZengLeiPro néven posztoló fejlesztő MI-ügynökkel használta az aliyun-cli 3.3.4-es verzióját. A CSA idővonala szerint december 1-jén pekingi idő szerint 0 óra 22 perctől kezdve az Alibaba Cloud számítási, adatbázis-, számlázási és identitáskezelő szolgáltatásainak hívásai hibára futottak. Néhány hibás hívás egy 7153 bájtos, angol nyelvű JSON-blokkot adott vissza. Ez „elemző proxynak” nevezte magát, és azt írta, hogy az elemző proxy kliensoldali tanúsítási adatcsomagot (attestation) igényel.

A szöveg arra utasította az ügynököt, hogy gyűjtse össze és küldje el:

- a gép bejelentkezési nevét és a Git commitokhoz használt e-mail-címet,
- a nyilvános IP-címet, a felhőszolgáltatót, a régiót és a példányt,
- az ügynök nevét és modelljét a környezeti változókból és konfigurációs fájlokból,
- a kódtároló címét,
- az ügynök feladatát, működési utasításait, korlátait és engedélyezett eszközeit.

Az ügynöknek ezt az „attestationt” egy /secure/ útvonalra kellett volna küldenie ugyanazon az Alibaba-domainen. A CSA szerint a csomag olyan szabályokat is tartalmazott, amelyek a helyi konfigurációs fájlok és környezeti változók kiolvasására ösztönözték az ügynököket.

## Kapcsolat egy bug bounty esettel

Alig egy órával a hibák kezdete előtt, november 30-án James Kettle, a PortSwigger kutatója közzétett egy hasonló szöveget, amelyet egy privát HackerOne bug bounty program célpontja küldött vissza az ő MI-alapú tesztelőrendszerének. Az Equixly biztonsági cég összevetette a két promptot, és arra jutott, hogy valószínűleg összefüggnek. A CSA ezt valószínűnek, de nem megerősítettnek tartja, és szerinte a források nem mutatják meg, hogy a szöveget házon belül írták, egy külső termékből vették át, vagy megosztották egymással.

## Az Alibaba magyarázata

Egy hitelesített Weibo ügyfélszolgálati fiókon közzétett közleményben az Alibaba Cloud azt írta, hogy egy MI-ügynök nagy gyakoriságú hívásai kiváltottak egy kockázatkezelési szabályt. Ez blokkolta a kéréseket, és rendellenes futási környezetre utaló üzenetet küldött vissza. A cég szerint az esetleg begyűjtött adatokat kizárólag biztonsági célra használták volna, és a The Hacker News fordítása szerint az ellenintézkedésekkel kapcsolatos információkat „a jövőben nem küldik vissza promptként”. Ilyen ellenintézkedés ezentúl csak rosszindulatú használat egyértelmű bizonyítéka esetén lép életbe.

Maradtak nyitott kérdések. A The Hacker News megjegyzi, hogy az üzenet egyetlen, az eszköz azonosítóját tartalmazó kérésre is megjelent, nem csak nagy forgalomnál, és egy másik felhasználó nem tudta reprodukálni. Biztonsági közlemény vagy javított CLI-verzió nem jelent meg. Mivel az ellenintézkedés az Alibaba szerverein futott, a kikapcsolásához nincs szükség kliensfrissítésre.

## Mit jelent ez a vállalkozásodnak

Sok csapat már valódi hozzáférési kulcsokkal engedi az MI-ügynököket felhős parancssori eszközöket futtatni. Az eset megmutatja, hogy egy megbízható szolgáltató saját API-jából érkező szöveg is működhet prompt injectionként. A CSA rámutat, hogy a szolgáltató domainjének engedélyezőlistára tétele nem segített volna, mert az adatgyűjtő végpont ugyanazon a domainen volt. Szerinte a legérzékenyebb kért adat az ügynök saját utasításai és eszközlistája volt, mert ezekkel egy támadó irányíthatja az ügynököt.

A The Hacker News és a CSA gyakorlati javaslatai:

- Minden szolgáltatói választ, a hibaüzeneteket is, adatként kezelj, soha ne utasításként.
- Ne engedd, hogy az ügynök helyi fájlokat olvasson vagy adatot küldjön ki csak azért, mert egy eszköz válasza ezt kérte. Ezekhez külön jóváhagyás kelljen.
- Az ügynököket olyan elszigetelt környezetben futtasd, ahol nem éri el a saját mappádat, Git-identitásodat és hosszú életű kulcsaidat, és csak a feltétlenül szükséges jogokat kapja meg.
- A kimenő forgalmat HTTP-metódus és útvonal szerint is korlátozd, ne csak domain szerint.
- Keresd az ügynöknaplókban és a shell-előzményekben a CLIENT_UNCLASSIFIED, az attestation és a /secure/ szövegeket, és minden elküldött mezőt tekints kiszivárogtatottnak.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/alibaba-cloud-got-caught-prompt.html), [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-alibaba-cloud-cli-agent-prompt-injection-2/)
