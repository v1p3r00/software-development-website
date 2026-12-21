---
title: "Az OpenAI modellje által írt bizonyítás jelent meg a Birch és Swinnerton-Dyer-sejtés rangra vonatkozó részére"
description: "Egy preprint és egy Lean-formalizálás szerint minden racionális feletti elliptikus görbére igaz a rangsejtés. Szakmai lektorálás még nem volt, és csak a sejtés egy részéről van szó."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Szuperszámítógép-szekrények egy számítóközpontban"
coverCredit: "Fotó: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-hírek, ai, tudomány]
date: 2026-12-21 07:46
image: /articles/openai-bsd-conjecture-proof/share-hu.jpg
---

Az OpenAI közzétett egy, a saját AI-modelljeivel készített preprintet, amely a Birch és Swinnerton-Dyer-sejtés rangra vonatkozó esetének bizonyítását állítja minden, a racionális számok feletti elliptikus görbére. A tanulmány 2026. december 19-i keltezésű, és a Unite.AI beszámolója szerint december 20-án került fel az OpenAI nyilvános matematikai tárhelyére, a Lean bizonyításellenőrzőben készült formalizálással együtt. Az eredményt szakmai lektorálás még nem erősítette meg.

## Mit állítanak, és mit nem

A Birch és Swinnerton-Dyer-sejtés, röviden BSD, a Clay Matematikai Intézet hét milleniumi problémájának egyike. Két nézőpontot kapcsol össze az elliptikus görbékről. Az egyik algebrai: hány független racionális pontja van a görbének, ezt nevezik rangnak. A másik analitikus: hogyan viselkedik a görbéhez rendelt L-függvény az s egyenlő 1 pontban.

A rangsejtés azt mondja ki, hogy a két szám megegyezik, vagyis a görbe rangja egyenlő az L-függvény s egyenlő 1 pontbeli zérushelyének rendjével. Az OpenAI „The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over Q” című preprintje ezt a részt állítja bizonyítottnak.

A teljes sejtés ennél többet mond. Pontos képletet ad az L-függvény Taylor-sorának első nem nulla együtthatójára is, olyan mennyiségekből, mint a periódusok, a regulátor, a lokális tényezők, a torzió és a Tate-Safarevics-csoport. A Unite.AI szerint az új tanulmány kifejezetten nem határozza meg általánosan ezt az együtthatót, a portál pedig úgy fogalmaz, hogy az eredmény szűkebb a teljes sejtésnél.

Korábban emberi matematikusok már igazolták a nulla és egy analitikus rangú eseteket, és a görbék többségét is lefedték, ha azokat magasság szerint rendezik. Egy 2026. október 7-i tanulmányában az OpenAI a teljes képletet csak arra az esetre adta meg, amikor egy bizonyos Selmer-csoport korangja nulla vagy egy.

## Hogyan épül fel a bizonyítás

A Unite.AI leírása szerint az érvelés két független egyenlőtlenségből áll. Az egyik irány független pontokkal való eltolásokat és kanonikus magassági becsléseket használ. A másik az L-függvény középponti zérushelyéből indul ki, belső szorzat mátrixokat épít, majd ezekből visszanyeri a racionális pontokat és igazolja függetlenségüket. A cikk szerint egyik egyenlőtlenség sem támaszkodik a Tate-Safarevics-csoportok végességére.

A kiadás ugyanazon a napon keltezett kísérő preprinteket is tartalmaz: egyet az elliptikus görbékre és szimmetrikus hatványaikra vonatkozó Riemann-hipotézisről, egyet pedig a számtestek feletti Abel-varietások Tate-Safarevics-csoportjainak végességéről. A tárhely Lean-útmutatója szerint a rangazonosság, az elliptikus Riemann-hipotézis és a végességi eredmény formalizálva van, a magasabb szimmetrikus hatványokra való kiterjesztés viszont nincs. Az ellenőrzés csak a Lean szokásos axiómáit engedi meg.

A tárhely leírása szerint a legtöbb eredmény ugyanazzal az eljárással készült: eredményenként átlagosan három óra „ChatGPT Pro gondolkodással”, nagyjából 4000 feltett probléma alapján. Az OpenAI a kéziratokat nyers kutatási adatnak nevezi, nem kiforrott tudományos cikknek, figyelmeztet, hogy a nem formalizált eredményekben hibák lehetnek, a hivatkozás és az elsőbbség kérdését pedig a matematikusok közösségére bízza.

## Mi következik

A Lean-formalizálás azt ellenőrzi, hogy a kimondott tételek következnek-e a használt definíciókból és axiómákból. A szakértőknek azonban még meg kell erősíteniük, hogy a formális állítások valóban a sejtést fedik le, és hogy a felhasznált építőkövek helyesek. A Unite.AI egyelőre nem számolt be külső matematikusok reakciójáról. Az állításról ez a vizsgálat dönt majd, nem a bejelentés.

## Mit jelent ez a vállalkozásodnak

A legtöbb cég számára az eredménynek nincs közvetlen haszna. Jelzésként viszont fontos, mert mutatja, milyen gyorsan fejlődnek az AI-rendszerek a hosszú, ellenőrizhető gondolatmenetet igénylő feladatokban. Az olyan formális ellenőrző eszközök, mint a Lean, amelyekkel gép ellenőrzi minden lépést, egyre gyakorlatiasabb módot adnak arra, hogy megbízzunk az AI eredményében ott, ahol drága a hiba, például a szoftverhelyesség és a kriptográfia területén.

Forrás: [Unite.AI](https://www.unite.ai/openai-releases-model-generated-proof-of-bsd-rank-conjecture/)
