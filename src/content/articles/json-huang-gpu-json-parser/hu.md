---
title: "JSON Huang: így olvasható be a JSON teljesen a videokártyán"
description: "Egy cikksorozat első része megmutatja, hogyan bontható a JSON feldolgozása párhuzamos lépésekre. A cél a simdjson legyőzése, mérések azonban még nincsenek."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, programming, rust, gpu]
date: 2026-12-29 07:12
image: /articles/json-huang-gpu-json-parser/share-hu.jpg
---

Olyan algoritmust mutatott be egy friendlymatthew néven író fejlesztő, amely teljes egészében a grafikus chipen dolgozza fel a JSON-fájlokat. A "JSON Huang" sorozat első része 2026. december 27-én jelent meg, a kód pedig a `pleasant` nevű Rust-könyvtár része. A kitűzött cél az, hogy sebességben és energiahatékonyságban is megelőzze a simdjsont, a legismertebb gyors JSON-feldolgozót.

## Miért nehéz darabolni a JSON-t

A JSON az a szöveges formátum, amelyben a legtöbb webes szolgáltatás adatot cserél. Egy hagyományos feldolgozó balról jobbra, karakterenként olvassa. A grafikus chip viszont akkor gyors, ha sok ezer apró számítás fut egymás mellett, és egyiknek sem kell a másikra várnia.

A kettő nehezen fér össze. Vegyél egy vesszőt a fájl közepén. Lehet, hogy két értéket választ el, de az is lehet, hogy egy szöveg része, mint a "Budapest, Fő utca" esetében. Ennek eldöntéséhez tudni kell, hogy korábban nyílt-e idézőjel, vagyis elvben minden megelőző karakter számít.

## A három állapot trükkje

A cikk az első akadályt egy kis állapotgéppel oldja meg. Az olvasó minden ponton három állapot egyikében van: szövegen kívül, szövegen belül vagy közvetlenül egy escape karakter után.

Az algoritmus nem azt kérdezi meg, hogy melyik állapot érvényes. Minden bájtnál azt jegyzi fel, hogyan változtatná meg mindhárom állapotot. Két ilyen feljegyzés egybe vonható, és ha a sorrend megmarad, mindegy, melyik párral kezded. A matematikában az ilyen szerkezet neve monoid.

Emiatt használható a prefix scan, a grafikus chipek egyik alapmódszere. Ez először a szomszédokat vonja össze párokba, aztán a párokat, és így tovább. A cikk a Brentről és Kungról elnevezett változatot alkalmazza. A végén minden bájtról kiderül az állapota úgy, hogy senki nem olvasta végig sorban a fájlt.

## Hat lépés a szövegtől a szerkezetig

A teljes terv hat szakaszból áll:

1. Kideríteni minden bájtról, hogy szövegen belül van-e.
2. Megkeresni a tokenek határait.
3. Kiszámolni, milyen mélyen van egymásba ágyazva egy-egy rész.
4. Megtalálni minden tokenhez az őt körülvevő zárójelet.
5. Egyetlen lapos listába, úgynevezett szalagra rakni a tokeneket.
6. Ellenőrizni az eredményt a JSON szabványa, az RFC 8259 alapján.

A megjelent rész főleg az első szakaszról szól, a következő a tokenhatárokkal folytatja.

## Számok még nincsenek

A szerző nagyon ígéretesnek nevezi az eredményeket, de mérést nem közöl, és a hardvert sem nevezi meg. A profilozást és a simdjsonnal való összevetést későbbi részekre ígéri.

A léc magasan van. Geoff Langdale és Daniel Lemire, a simdjson készítői a tanulmányukban olyan feldolgozót írnak le, amely egyetlen processzormagon másodpercenként gigabájtnyi adattal végez. Ezt SIMD utasításokkal éri el, amelyek egyszerre több bájttal dolgoznak.

A módszernek korlátai is vannak. A cikk szerint a költség az állapotok számával nő. Három állapot itt jó kompromisszum, egy bonyolultabb formátumhoz több kellene.

Van még egy nyitott kérdés, ezt már mi tesszük hozzá: a fájlok általában a fő memóriában vannak, és a videokártyára másolásuk időbe telik. Kis webes kéréseknél már ez elviheti a nyereséget.

## Mit jelent ez a vállalkozásodnak

A szoftvereiden most semmit nem kell változtatnod. Egy átlagos webes szolgáltatásnak bőven elég gyors a processzoros JSON-feldolgozás. Az ötlet azoknál a cégeknél lehet érdekes, amelyek hatalmas naplófájlokat vagy adatexportokat dolgoznak fel, főleg ha az adat utána úgyis videokártyára kerül. Várd meg a méréseket, mielőtt fejlesztési időt szánsz rá.

Források: [chunkofcoal.com](http://chunkofcoal.com/posts/gpu-json/), [a simdjson tanulmánya az arXiv-on](https://arxiv.org/abs/1902.08318)
