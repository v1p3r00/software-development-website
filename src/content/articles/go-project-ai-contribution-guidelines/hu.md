---
title: "Szabályokat hozott a Go projekt az MI-vel készült hozzájárulásokra"
description: "A Go csapata szerint megháromszorozódott az LLM-es javaslatok száma, de csak 30% kerül be. Kötelező az önellenőrzés, MI nem lehet társszerző."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, nyílt forráskód, programozás]
date: 2026-12-17 07:29
image: /articles/go-project-ai-contribution-guidelines/share-hu.jpg
---

A Go programozási nyelv fejlesztőcsapata hétfőn, december 14-én szabályzatot tett közzé arról, mit vár el azoktól, akik nagy nyelvi modellek (LLM-ek) segítségével küldenek kódot, dokumentációt vagy hibajelentést a projektnek. A [Go Contributions in the LLM Era](https://go.dev/blog/llm-era) című bejegyzés szerint minden változtatásért egy embernek kell felelnie, a szabályokat megszegő beküldéseket pedig a karbantartók átnézés nélkül lezárhatják.

## Miért lépett a Go csapata

A Go blog szerint az LLM-ekkel készült hozzájárulások jelentősen megnövelték a karbantartók terhelését. Az alkalmi beküldések száma megháromszorozódott, a bekerülési arányuk viszont a felére, nagyjából 30 százalékra esett. A karbantartóknak minden változtatást el kell olvasniuk, tesztelniük és meg kell válaszolniuk, így a gyenge minőségű javítások áradata a valódi munkától veszi el az időt.

A bejegyzés egy mondatban foglalja össze az elvet: „Accountability for contributions to Go rests with people, not AI or other tools.” Vagyis a felelősség az embereké, nem az MI-é vagy más eszközöké. A szöveg azt is kimondja, hogy ha valaki nem nézte át a saját munkáját, akkor elfogadhatatlan és szakmaiatlan azt várni, hogy egy karbantartó a szűkös idejét erre fordítsa.

## Mit kell tenniük a hozzájárulóknak

A szabályok a kódra, a commit-üzenetekre, a dokumentációra és a hibajelentésekre is vonatkoznak. A Phoronix kedden számolt be a szabályzatról. A Go bejegyzése szerint a főbb pontok:

- Minden beküldést a szerzőnek magának kell átnéznie, mielőtt felülvizsgálatot kér, és az LLM által generált anyagot is gondosan meg kell szűrnie.
- A kódnak és a dokumentációnak illeszkednie kell a Go meglévő szabványaihoz és stílusához.
- A hozzájárulónak minden módosított sort el kell tudnia magyarázni, egy hibát pedig részletesen meg kell tudnia vitatni.
- MI-eszköz nem szerepelhet társszerzőként. Felelősséget vállalni és a hozzájárulási licencszerződést (CLA) aláírni csak ember tud.
- A hibajelentésnek és a javításnak meg kell indokolnia, miért fontos, beleértve a valós hatást is. Nem minden hiba érdemel javítást.
- A változtatások (CL-ek) leírása rövid összefoglalóval kezdődjön, lehetőleg kézzel írva.
- A nyers vázlatokat egyértelműen jelölni kell, például „WIP” vagy „unreviewed LLM draft” címkével, vagy kérdésként kell megfogalmazni őket.

## Szankciók és a következő lépések

A szabályokat megszegő hozzájárulásokat a karbantartók átnézés nélkül lezárhatják, az ismétlődő szabálysértőket pedig kitilthatják a projektből. A Go csapata egy AGENTS.md fájlt is fontolgat, amely közvetlenül a kódoló ügynököknek magyarázná el az elvárásokat, valamint egy önnyilatkozatot az új hozzájárulók számára. A szabályzat az eszközök fejlődésével változhat. A bejegyzés szerint az ítélőképesség most fontosabb, mint valaha.

A Go egyre hosszabb listához csatlakozik: idén több nyílt forráskódú projekt is írásba foglalta, hogyan kezeli az MI-vel támogatott munkát. A megközelítések eltérnek. Van, ahol teljesen tiltják a generált kódot, a Go viszont megengedi, ha egy ember kiáll mögötte.

## Mit jelent ez a vállalkozásodnak

- Ha a fejlesztőid a Go-hoz küldenek javításokat, vagy a cégednek upstream hibajavításokra van szüksége, ismerjék az új szabályokat. Egy átnézés nélkül lezárt javítás időbe és jó hírnévbe kerül.
- A Go szabályzata jó minta belső irányelvekhez is: aki beküld egy változtatást, az felel érte, minden sorát értenie kell, és meg kell tudnia indokolni.
- Az ellenőrizetlen LLM-vázlatok megjelölése olcsó szokás, és cégen belül is segíti a kódellenőrzők munkáját.
- Érdemes figyelni az AGENTS.md ötletét. Az ügynököknek szóló leíró fájlok egyre gyakoribbak, és ezeket ugyanúgy át kell nézni, mint a kódot.

Forrás: [The Go Blog](https://go.dev/blog/llm-era), [Phoronix](https://www.phoronix.com/news/Go-Guidelines-For-Ai-LLMs)
