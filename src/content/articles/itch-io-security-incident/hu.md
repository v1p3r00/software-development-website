---
title: "Az itch.io 2015-ös adatbázisát lopta el egy hacker, a játékbolt 43 ezer régi jelszót tiltott le"
description: "A támadó december 15-én tört be egy régebbi szerverre. Ha 2015 áprilisában volt itch.io-fiókod, cseréld le a máshol is használt jelszavadat."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Fekete vezeték nélküli játékvezérlő"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-hírek, gaming, security, data-breach]
date: 2026-12-22 07:09
image: /articles/itch-io-security-incident/share-hu.jpg
---

Betört egy támadó december 15-én az itch.io egyik régebbi szerverére, és ellopta a független játékbolt adatbázisának 2015. áprilisi másolatát. Az erről szóló, december 19-i közleményt Leaf Corcoran vezérigazgató írta alá, a hírről december 21-én a GamingOnLinux számolt be. A támadó a weboldal forráskódjának egy 2013-as tesztpéldányát is elvitte.

## Kiket érint

Az eset azokat érinti, akiknek 2015 áprilisában volt itch.io-fiókjuk, valamint azokat, akiknek az e-mail-címével korábban vásároltak az oldalon. A közlemény szerint a másolatban nincs 2015 áprilisa utáni tevékenység.

Az adatbázisban felhasználónevek, e-mail-címek és jelszóhashek vannak. A jelszavakat bcrypt védte, de a ma ajánlottnál gyengébb beállítással. Attól függően, ki hogyan használta az oldalt, a vásárlási előzmények, az IP-cím, a név, a cím és a kártyaszám egy része is szerepelhet benne. Teljes kártyaszámot és biztonsági kódot nem tároltak.

Az oldalon árusító fejlesztőknél több forog kockán. A másolat eladási és kifizetési adatokat, PayPal-e-mail-címeket, egy szűkebb körnél pedig a bank nevét és a számlaszám utolsó négy számjegyét is tartalmazza. API-kulcsok és külső kulcsok, például Steam-kulcsok is vannak benne.

## Mire használta a támadó

A régi kulcsok egy része még működött. A közlemény szerint a támadó korlátozott számú fióknál profilokat, játéklistákat és bevételi adatokat olvasott ki velük. Régi e-mail-megerősítő linkekkel 10 fiókba is belépett, kevesebb mint 25 percre. A naplók szerint csak alapvető oldalakat nyitott meg, és semmit sem módosított.

A támadó 575 régi vásárlást is a frissen létrehozott fiókjaihoz rendelt, és így néhány külső játékkulcshoz is hozzáfért. Ezeket az itch.io visszavonta. Régi hozzáférési tokenekkel a fizetési szolgáltatónál is megnézett néhány vásárlói és eladói rekordot, teljes kártyaszámok nélkül. A szolgáltató még vizsgálja, pontosan melyeket.

## Mit tett az itch.io

A bolt a másolatban lévő összes API-kulcsot, belépési linket és hozzáférési tokent érvénytelenítette. Nagyjából 43 ezer fióknál letiltotta a régi jelszót, és kiléptette a felhasználókat, akik e-mailben állíthatnak be újat. Lecserélte a 2015 áprilisa előtt kiadott összes letöltési linket és kulcsot, eltávolította az oldalról az ellopott külső kulcsokat, és elkezdte értesíteni a fejlesztőket, hogy vonják vissza őket.

## Mit jelent ez neked

Ha 2015. április 14-én vagy előtte már volt itch.io-fiókod, és ugyanazt a jelszót máshol is használtad, a bolt tanácsa egyértelmű: „kérjük, azonnal változtasd meg azokon az oldalakon”. Jelszókezelővel könnyebb minden oldalhoz külön jelszót tartani.

Kapcsold be a kétlépcsős azonosítást az itch.io-n, és légy óvatos a fiókodra vagy egy régi vásárlásodra hivatkozó e-mailekkel, mert az ellopott adatokkal egy hamis üzenet is valódinak tűnhet. Ha 2015 előtt játékot árultál itt, nézd meg, milyen Steam- vagy más kulcsokat töltöttél fel akkor, és vond vissza a fel nem használtakat. Kérdéseidet a közleményben megadott címre küldheted „2026 Security Incident” tárggyal.

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/game-store-itch-io-revealed-a-security-incident/)
