---
title: "Cloudflare: december eleje óta 3000 százalékkal nőtt a kibertámadások miatti segélyhívások száma"
description: "A cég az önállóan dolgozó AI-eszközökkel támadó hekkereket okolja. A támadások gyakran a tesztoldalakon kezdődnek, pontos hívásszámot nem közöltek."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, security, ai]
date: 2026-12-24 07:46
image: /articles/cloudflare-ai-attacks-3000-percent/share-hu.jpg
---

A Cloudflare szerint december 1. óta 3000 százalékkal nőtt az incidenskezelő csapatához érkező segélyhívások száma. Az internetes infrastruktúrával foglalkozó cég december 22-i blogbejegyzésében az önállóan működő AI-eszközöket használó támadókkal magyarázza az ugrást. Közöttük állami hátterű csoportok is vannak, amelyek kormányzati rendszereket vesznek célba.

## Óvatosan a számmal

A 3000 százalékos növekedés azt jelenti, hogy a korábbinál nagyjából 31-szer több hívás érkezik. Azt viszont a Cloudflare nem árulta el, hogy ez hány hívás. A TechCrunch részletesebb adatokat kért, de nem kapott azonnal választ.

A REACT nevű csapat ráadásul elég új. 2025 októberében indult, hogy tapasztalt szakembereket adjon a bajba jutott szervezetek mellé, így a kiindulási szám alacsony lehetett. A Cloudflare maga is árul védelmet az ilyen támadások ellen, és a bejegyzésben a saját termékeit is ajánlja.

Más jelek is terhelésre utalnak. A TechCrunch egy Reuters-hírt idéz, amely szerint a kiberbiztonsági cégek már áldozatokat is elutasítanak.

## A tesztoldalak esnek el először

A Cloudflare szerint az AI-val vezérelt támadások gyakran a teszt- és előnézeti oldalakon kezdődnek. A weboldalnak ezeket a másolatait általában gyengébben védik és ritkábban figyelik, mint az éles változatot. Mégis lehet rajtuk valódi kód, működő hozzáférés vagy az ügyféladatok másolata.

A támadó eszközök a hibaüzenetekből is tanulnak. A Cloudflare olyan esetet is leír, amelyben egy AI-ügynök másodpercek alatt másik útvonalra váltott, vagy más böngészőnek adta ki magát. Egy másik esetben körülbelül 22 percen át finomította a támadást, és közben a Tor hálózat 35 címét használta.

## Ellopott kulcsok és logikai hibák

Egy másik incidensben egyetlen, csak olvasásra jogosító hozzáférési token elég volt ahhoz, hogy nagyjából 10 óra alatt több mint 28 GB adatot lemásoljanak.

A Cloudflare szerint a támadók egyre inkább az alkalmazások működési hibáit keresik. Ilyen például, ha a rendszer nem ellenőrzi, ki nyithat meg egy dokumentumot. Az egyik esetben valaki 24 óra alatt 7156 dokumentumot töltött le úgy, hogy sorban végigment a számozásukon. A klasszikus módszerek, például az SQL-injekció, kisebb szerepet kapnak.

Az ilyen hibát egyszerű szűrőkkel nehéz észrevenni, mert minden egyes kérés szabályosnak látszik. Csak a mintázat árulkodó.

## Mit javasol a Cloudflare

- Írd össze az összes domaint, aldomaint és API-t, amely az internetről elérhető, az elfelejtetteket is.
- A tesztoldalakat és a belső alkalmazásokat tedd bejelentkezés mögé.
- A tűzfalszabályokat állítsd blokkolásra. A puszta naplózás a cég szerint nem állít meg egyetlen támadást sem.
- A kérések számát tokenenként vagy munkamenetenként is korlátozd, ne csak IP-címenként. Az exportálásra és a sok adatot visszaadó oldalakra szigorúbb határ kell.

A cég a saját Autonomous WAF nevű tűzfalát is ajánlja, amely zárt bétában érhető el az Enterprise ügyfeleknek. A többi lépést bármelyik szolgáltató eszközeivel megteheted.

## Mit jelent ez a vállalkozásodnak

Sok kisebb cégnek van régi tesztoldala, amelyre már senki sem emlékszik. Kérj még a héten teljes listát ezekről a címekről a fejlesztődtől vagy az ügynökségedtől. Amire nincs szükség, azt töröld, a többit védd jelszóval. Tesztmásolatra soha ne kerüljön valódi ügyféladat.

Utána nézz meg még két dolgot. Ellenőrizd, hogy a nyilvános oldalon ki vannak-e kapcsolva a részletes hibaüzenetek, és hogy egy bejelentkezett ügyfél meg tudja-e nyitni más számláját, ha átír egy számot a címsorban. Ha igen, ezt javíttasd ki elsőként.

Végül írd fel, kit hívnál vészhelyzetben. Ha a szakértők annyira leterheltek, ahogy ezek a hírek mutatják, az ünnepek alatt a szokásosnál tovább tarthat segítséget találni.

Források: [Cloudflare](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/), [TechCrunch](https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/)
