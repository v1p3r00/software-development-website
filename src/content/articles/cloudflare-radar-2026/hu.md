---
title: "Cloudflare: a weboldal-lekérések 60 százaléka már botoktól jön"
description: "A Cloudflare 2026-os Radar összesítője szerint 94 százalékkal nőtt a gépi forgalom, az emberi kapcsolatok 73 százaléka pedig posztkvantum titkosítást használ."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, web, internet]
date: 2026-12-28 07:27
image: /articles/cloudflare-radar-2026/share-hu.jpg
---

A Cloudflare hálózatán 2026-ban a weboldalak lekéréseinek körülbelül 60 százaléka botoktól érkezett, tehát a gépek megelőzték az embereket. Az adat a cég éves Radar összesítőjéből származik, amelyet az InfoQ december 26-án foglalt össze. Ugyanebből derül ki, hogy az emberi HTTPS-kapcsolatok közel 73 százaléka már posztkvantum titkosítást használ. Az év elején ez még 60 százalék körül volt.

## A gépi forgalom gyorsabban nő

A Cloudflare külön megnézte a stabil forgalmú oldalak egy csoportját is, hogy a saját ügyfélkörének bővülése ne torzítsa a képet. Ezeken január és november között 94 százalékkal nőtt az automatikus lekérések száma, az embereké 27 százalékkal.

Az ellenőrzött, vagyis magukat nyíltan azonosító botok így oszlanak meg:

- A keresők robotjai nagyjából megháromszorozódtak, és novemberre elérték a 19 százalékot. Ebben a Googlebot nincs benne.
- Az AI-modellek tanításához adatot gyűjtő robotok novemberben 18 százalék körül álltak, az augusztusi 25,5 százalékos csúcs után.
- A Google részesedése a januári 37 százalékról novemberre 26 százalékra esett, miközben az OpenAI és az Apple botjai erősödtek.
- A legkisebb csoport az AI-ügynököké, amelyek egy felhasználó kérésére valós időben nyitnak meg oldalakat. Arányuk novemberben 1 százalék volt.

Ez utóbbi csoportban változott a sorrend. Az Anthropic Claude-ja szeptemberben megelőzte az OpenAI ChatGPT-jét, és a negyedik negyedévben átlagosan az ügynöki lekérések felét adta.

## Titkosítás a kvantumszámítógépek ellen

A posztkvantum kulcscsere attól véd, hogy valaki ma rögzítse a forgalmat, és később egy kvantumszámítógéppel visszafejtse. A böngésző és a Cloudflare szervere magától egyezik meg róla, a látogatónak semmit sem kell bekapcsolnia.

Az útválasztás biztonsága is javult. Az IPv4-útvonalak nagyjából 70 százalékához tartozik már ROA, vagyis aláírt igazolás arról, melyik hálózat hirdethet meg egy címtartományt. Egy éve ez 60 százalék alatt volt. Az újabb védelem, az ASPA használata körülbelül ötvenszeresére nőtt, igaz, nagyon alacsony szintről.

## A leállások többsége nem műszaki hiba

A Cloudflare 137 jelentős internetkimaradást számolt össze 2026-ban. Ebből 102 esetben áramszünet, háború vagy kormányzati lekapcsolás volt az ok. Ez az esetek háromnegyede, jóval több, mint ahányszor maguk a hálózatok hibásodtak meg.

A Starlink 114 országban és területen volt az öt legnagyobb szolgáltató között, 14 helyen pedig az első.

Az összesítőben Magyarország is szerepel: az április 12-i országgyűlési választás után 68 százalékkal ugrott meg a forgalom. A nyári teljes napfogyatkozás idején viszont Izlandon akár 47, Spanyolországban 36 százalékkal csökkent.

## Hogyan olvasd a számokat

Az adatok a Cloudflare hálózatára vonatkoznak, ami nagy, de nem a teljes internet. A 60 százalék csak a HTML-oldalak lekéréseit jelenti, a képeket, szkripteket és API-hívásokat nem. Az egyes mutatók időszaka is eltér, ezért a novemberi robotarányokat és az AI-ügynökök negyedéves átlagát nem szabad közvetlenül összevetni.

## Mit jelent ez a vállalkozásodnak

Ha a nyers szervernaplóból ítéled meg a weboldalad forgalmát, a lekérések több mint fele géptől jöhet. Nézd meg, kiszűri-e a botokat a statisztikád, mielőtt nagyobb tárhelyre fizetsz elő vagy örülsz a növekedésnek.

Azt is érdemes eldöntened, melyik AI-robotot engeded be. A tanító robotok kevés látogatót hoznak, a kereső robotok és az AI-ügynökök mögött viszont leendő ügyfél is állhat. A `robots.txt` fájlban vagy a tűzfalban külön szabályt adhatsz nekik, de az elsőt csak a szabálykövető botok tartják be.

Végül kérdezd meg a tárhelyszolgáltatódat, támogatja-e az oldalad a posztkvantum kulcscserét. Ha a Cloudflare mögött fut, a friss böngészők és a Cloudflare között ez már működhet.

Források: [Cloudflare](https://blog.cloudflare.com/radar-2026-year-in-review/), [InfoQ](https://www.infoq.com/news/2026/12/cloudflare-radar-2026/)
