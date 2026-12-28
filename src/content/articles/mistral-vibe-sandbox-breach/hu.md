---
title: "Mistral: novemberben illetéktelen fért hozzá néhány felhasználó Vibe-munkakörnyezetéhez"
description: "A november 3-án és 4-én indított sandboxokból GitHub-kód, fájl és jelszó is kikerülhetett. A Mistral december 24-én szólt. Mutatjuk, mit cserélj le."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, security, ai]
date: 2026-12-28 07:47
image: /articles/mistral-vibe-sandbox-breach/share-hu.jpg
---

A francia Mistral megerősítette, hogy egy ismeretlen külső fél hozzáfért a Vibe nevű programozó asszisztens néhány felhős munkakörnyezetéhez. Az érintett környezeteket november 3-án és 4-én hozták létre. A felhasználók december 24-én kaptak e-mailt, az AFP hírügynökségnek pedig december 27-én, vasárnap erősítette meg az esetet a cég.

## Mi kerülhetett ki

A Vibe az a termék, amelyet májusig Le Chat néven ismertél. Amikor böngészőben dolgozik kóddal, sandboxot indít, vagyis egy ideiglenes gépet a felhőben, amelyen fájlokat nyit meg és programokat futtat.

Az ActuIA idéz a kiküldött levélből. Eszerint a Mistral belső vizsgálata most igazolta, hogy egy azonosítatlan harmadik fél korlátozott számú Vibe-sandboxhoz jogosulatlanul hozzáfért. Ezekben a következők lehettek:

- GitHubról betöltött forráskód
- a felhasználó által feltöltött fájlok
- a munkamenetek tartalma és előzményei
- a környezetben tárolt jelszavak, kulcsok és más titkos adatok

A cég azt írta, hogy nem tudja pontosan megerősíteni, melyik sandboxban milyen adat volt. Az sem bizonyított, hogy bármit lemásoltak.

## Mit tett a Mistral

A Startup Fortune az AFP-re hivatkozva azt írja, hogy a behatolást órákon belül megfékezték. A Mistral visszavonta az ellopott rendszer-hozzáféréseket, leállította az érintett környezeteket, és megerősítette a platformot. A cég szerint a két nap előtt és után létrehozott sandboxok nincsenek veszélyben, ahogy az sem, amit november 4. után osztottál meg a Vibe-bal.

## Ami még nem világos

A Mistral nem közölte, hány embert érint az eset, hogyan jutott be a támadó, és mikor vették észre. Az ActuIA kiszámolta, hogy november 4. és a levél között 50 nap telt el.

Az európai adatvédelmi szabályok alapesetben 72 órát adnak a hatóság értesítésére attól kezdve, hogy a cég tudomást szerez a személyes adatokat érintő incidensről. Mivel a felfedezés időpontja nem ismert, nem lehet megmondani, tartották-e a határidőt. A Mistral nyilvános biztonsági közleményei között december 27-én még nem szerepelt az ügy.

A GitHub-kapcsolatra külön figyelj. Az ActuIA a Mistral dokumentációjára hivatkozva azt írja, hogy a webes Vibe Code minden sandboxa kap egy GitHub-tokent. Ezzel olvasni lehet a kiválasztott tárhelyeket, és kódot is lehet feltölteni beléjük. Arról nincs információ, hogy a támadó megszerzett-e ilyet.

A Mistralt májusban egy másik eset is érintette, akkor módosított fejlesztői csomagokat terjesztettek egy ellátásilánc-támadásban. A kettő között nem mutattak ki kapcsolatot.

## Mit tegyél, ha azokon a napokon használtad a Vibe-ot

- Cserélj le minden jelszót, API-kulcsot és tokent, amely a sandboxban lehetett, akkor is, ha nem kaptál levelet.
- Nézd át a november 3. óta létrejött GitHub-ágakat és commitokat. A visszavont token nem törli a már feltöltött módosításokat.
- Ellenőrizd a felhős és a GitHub-fiókodban a szokatlan belépéseket.
- Ha már nem használod a kapcsolatot, távolítsd el a Mistral alkalmazását a GitHub beállításaiban.

## Mit jelent ez a vállalkozásodnak

Az AI-alapú programozó asszisztensek ma ugyanolyan hozzáférést kapnak, mint egy munkatárs, sokszor kevesebb felügyelettel. A sandbox a saját gépedet védi, de amit beleteszel, az a szolgáltatónál van.

Csak azokat a tárhelyeket nyisd meg az ilyen eszközöknek, amelyekre szükségük van. Használj korlátozott jogú tesztkulcsokat, az éles rendszer titkait pedig tartsd távol a projektmappától. Ezt a Mistral is így javasolja. Vezess listát arról, mely AI-szolgáltatások csatlakoznak a kódodhoz, és akkor egy ilyen levél után perceken belül tudod, mit kell lecserélni. Ha az ügyfeleid személyes adatai is a sandboxban voltak, kérdezd meg az adatvédelmi tanácsadódat, van-e saját bejelentési kötelezettséged.

Források: [ActuIA](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/), [Startup Fortune](https://startupfortune.com/mistral-ai-says-an-intruder-got-into-some-users-vibe-coding-sandboxes/)
