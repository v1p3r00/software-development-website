---
title: "Olcsó androidos tévédobozokon működött a Fuyao reklámcsaló hálózat"
description: "A Bitsight szerint előtelepített appokat, hamis eszközazonosítókat, AI-val készült oldalakat és lakossági proxykat használt."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-07-31 15:45
---

A Bitsight biztonsági cég kutatói egy olyan hirdetési csalást lepleztek le, amely olcsó androidos tévéokosítókon futott, és a csalási logikát mesterségesintelligencia-eszközökkel és egy gyerekeknek szánt programozási eszközzel építette fel. Az eredményekről a Help Net Security 2026. július 31-én számolt be. A Bitsight Fuyaónak nevezi a műveletet, és becslése szerint évente akár 40 millió dollárt is hozhatott.

## Hogyan bukkantak rá

A nyomozás Pedro Falé kutatásával kezdődött, amely az androidos tévéokosítókon gyárilag telepített távfelügyeleti hátsó kapukat vizsgálta. Az egyik ilyen hátsó kapu egy lejárt domaint használt. A Bitsight TRACE csapata regisztrálta, és adatokat kezdett kapni azoktól az eszközöktől, amelyek még mindig kapcsolódtak hozzá. Furcsa módon sokuk Xiaomi, Samsung, Huawei, Vivo és más márkájú telefonként azonosította magát. Valójában telefonnak álcázott tévéokosítók voltak.

## Mit csinál a Fuyao

A Bitsight szerint a Fuyao előre telepített androidos alkalmazásokat, hamisított eszközazonosítókat, mesterséges intelligenciával generált weboldalakat és lakossági proxyszolgáltatásokat kombinál, hogy a tulajdonosok tudta nélkül hirdetési bevételt termeljen. Az eszközök két üzemmód között váltanak. Ha nincs bedugva HDMI-kábel, és senki sem néz tévét, hirdetési csalást futtatnak, weboldalakat töltenek be és hirdetésekre kattintanak. Ha be van dugva kábel, lakossági SOCKS5 proxyként működnek, és mások forgalmát vezetik át a tulajdonos otthoni kapcsolatán. Egy nap alatt legalább minden hatodik eszköz mutatott mindkét tevékenységet, egy hét alatt minden negyedik.

A hirdetések megtalálásához és a kattintáshoz a szoftver az Android kisegítő szolgáltatásait, egy YOLO gépi látás modellt és szövegfelismerést (OCR) használ. A Bitsight az OpenAI GPT-4o modelljének Azure-on keresztüli hívására szolgáló, használaton kívüli kódot is talált, de úgy tűnt, ez nincs bekötve.

## Blocklyval építve

A legszokatlanabb részlet az, ahogyan a csalási logikát megírják. Az üzemeltetők a Blocklyt használják, egy húzd és ejtsd programozási eszközt, amelyet a Google azért hozott létre, hogy gyerekeket tanítson programozni. A lépéseket vizuálisan rakják össze, JavaScriptként exportálják, és felhőtárhelyre töltik fel, ahonnan az eszközök letöltik. A Bitsight két futtatás alatt mintegy 166 csalási modult rögzített, például a böngésző megnyitására, a lapok és a gyorsítótár törlésére, a navigálásra, a hirdetések megtalálására és a telemetria küldésére. Egy fejlesztői megjegyzés a Bitsight fordítása szerint arról szól, hogy csak néhány képzett fejlesztő kell a sablonok elkészítéséhez, ami nagyon csökkenti a működési költségeket.

## A méretek

Az üzemeltetők több mint 120 000 eszközből álló hálózatot hirdettek „AI digitális emberek” néven. A Bitsight elnyelő szervere 24 óra alatt mintegy 38 000 egyedi MAC-címet látott, de ez nem a fertőzött eszközök pontos száma, mert a hamisított azonosítók változhatnak. A Bitsight becslése szerint egy eszköz naponta 1 és 1,25 dollár közötti bevételt hoz. A kifizetéseket gyűjtő kiadói fiókok hongkongi és szingapúri fantomcégekhez, valamint Google AdSense- és Taboola-fiókokhoz kapcsolódtak.

## Miért fontos

Az olcsó, márkátlan androidos tévéokosítókon többször is találtak már gyárilag telepített kártevőt vagy hátsó kaput. A vásárló nem látja könnyen, mit csinál az eszköz a háttérben. Biztonsági kutatók általában azt javasolják, hogy ismert márkájú, Google Play Protect tanúsítvánnyal rendelkező streamingeszközt vegyünk.

Erről írt még a [The Hacker News](https://thehackernews.com/2026/07/cheap-android-tv-boxes-pose-as-phones.html).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/07/31/fuyao-ad-fraud-botnet-android-tv-boxes/), 2026. július 31.
