---
title: "Ingyenes eszközzel AI-asszisztens is vezérelheti az ARRI, a RED és a Sony kameráit"
description: "Az Osmo Film Set MCP nyílt forráskódú, és csak olvasható módban indul. Eddig három kamerával próbálták ki, az első változat a kísérletező kedvűeknek való."
cover: "/images/library/lib-creative-cinema-camera/cover.webp"
coverAlt: "Digitális filmkamera objektívvel"
coverCredit: "Fotó: MMuzammils / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Cinema_Camera_with_lens.JPG"
tags: [it-hírek, video-production, ai]
date: 2026-12-26 07:18
image: /articles/osmo-film-set-mcp-cameras/share-hu.jpg
---

Az Osmo nevű San Franciscó-i videóstúdió ingyenes eszközt adott ki, amely AI-asszisztenseket köt össze profi filmes kamerákkal. Az Osmo Film Set MCP hálózaton keresztül kiolvassa az ARRI, a RED és a Sony kamerák állapotát, engedéllyel pedig a beállításokat is módosítja, vagy elindítja a felvételt. A CineD december 25-én írt róla. A stúdiónak nincs köze a DJI Osmo kameráihoz.

## Mire képes

Az eszköz a Model Context Protocolt, röviden MCP-t használja. Ez egy szabványos mód arra, hogy az AI-asszisztensek más szoftvereket kezeljenek. Egy olyan számítógépen fut, amely a kamerákkal azonos hálózaton van, és többek között a Claude Code-dal, a Claude Desktoppal és a Cursorral működik.

Az asszisztens látja a képbeállításokat, az időkódot, az áramellátást, a hőmérsékletet, az objektív adatait és a memóriakártyák állapotát. A forgatás előtti ellenőrzés jelzi, ha a kamerák beállításai eltérnek egymástól. Ez akkor hasznos, ha több kamera veszi ugyanazt a jelenetet, és az egyiken más a fehéregyensúly vagy a zárszög.

Ha egy ember engedélyezi az írást, az asszisztens a képkockasebességet, a zárszöget, az expozíciós indexet, a fehéregyensúlyt, az árnyalatot és az ND-szűrőt is átállíthatja. Egyszerre indíthatja és állíthatja le az összes kamerát, számozhatja a jeleneteket és a felvételeket, és naplót vezethet, amely kamerajelentésként exportálható.

## Csak három kamerával tesztelték

- **ARRI AMIRA:** a beállítások, a felvétel és a napló Wi-Fin keresztül működött. A kamerához kell az ARRI Wi-Fi Remote licence. Az ALEXA Mininek elvileg ugyanígy kell működnie, de ezt senki nem próbálta.
- **RED KOMODO 6K:** az 1.7.5-ös firmware-rel tesztelték. A KOMODO-X és a V-RAPTOR várhatóan szintén működik, megerősítés még nincs.
- **Sony FX3:** az expozíciós index, a zárszög, a felvétel és a kártyák állapota működik. A képkockasebesség és az időkód hiányzik.

A lámpák vezérlése már benne van a kódban, de valódi lámpával még nem próbálták. A Blackmagic és a Canon kamerák támogatása egyelőre csak terv. Az ARRI kameráknál az asszisztens a képet nem látja, csak az adatokat.

## Biztonsági korlátok

Az eszköz csak olvasható módban indul, és az AI magának nem adhat írási jogot. Felvétel közben a beállítások zárolva vannak. Minden módosítás után visszaolvassa az értéket a kamerából, és az asszisztens csak ezután jelentheti, hogy sikerült. A kártyák formázása, a klipek törlése, valamint a firmware és a hálózat átállítása minden módban tiltott.

Gond így is lehet. Egy terhelési próbán, másodpercenként körülbelül nyolc módosítás mellett az AMIRA kilépett a készenléti állapotból, nem indította a felvételt, és csak ki- és bekapcsolás után tért magához. A pontos ok ismeretlen. A szoftver azóta legalább 0,3 másodpercet vár két módosítás között.

A dokumentáció a felelősségről egyenesen fogalmaz: az elszalasztott felvételért senki nem vállal felelősséget.

## A hálózat a gyenge pont

A CineD olyan kockázatot is leír, amelyhez AI sem kell. A dokumentáció szerint az AMIRA webes vezérlője nem kér bejelentkezést, és olvasható formában megmutatja annak a Wi-Fi-hálózatnak a jelszavát, amelyhez csatlakozik. A KOMODO vezérlőkapcsolata sem kér jelszót. Aki ugyanazon a hálózaton van, az tehát átállíthatja a kamerát. A Sony FX3 alapból felhasználónevet és jelszót kér.

A CineD külön, zárt hálózatot javasol a kameráknak, és azt, hogy kapcsold ki a Wi-Fit, amikor nincs rá szükség.

## Elérhetőség

A kód MIT-licenccel a GitHubon van, a változat száma 0.1.0. Az ARRI, a RED és a Sony nem vesz részt a projektben. Mind a 14 látható kódfrissítés december 20-i, és társszerzőként a Claude AI-modell szerepel bennük.

## Mit jelent ez neked

Ha több kamerával dolgozol, most a csak olvasó ellenőrzés a leghasznosabb része. Az első felvétel előtt megtalálhat egy rossz beállítást, a kamerán pedig nem tud elrontani semmit. Tesztnapon próbáld ki, ne fizetett forgatáson, és a felvétel indítását hagyd emberre.

Akkor is nézd át a kamerák hálózatát, ha nem szeretnél AI-t a forgatáson. Adj nekik külön routert erős jelszóval, és ne engedd rá a vendégeket, a megrendelőt vagy a stáb többi tagját.

Források: [CineD](https://www.cined.com/osmo-film-set-mcp-ai-agents-control-arri-red-sony-cameras/), [GitHub](https://github.com/osmo-media/osmo-film-set-mcp)
