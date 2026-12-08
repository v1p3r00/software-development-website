---
title: "Rosszindulatú pull requestből futtattak parancsokat AI-kódolórobotok"
description: "A Novee Security három gyártó alapbeállítását tesztelte, és a robotok vissza is küldték a parancsok kimenetét."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, AI, fejlesztés]
date: 2026-07-29 09:15
---

Egy MI-alapú kódolóügynök minden biztonsági ellenőrzésen átmehet, és mégis kiszivárogtathat titkos adatokat. Ezt mutatja a Novee Security kutatása, amelyről a Help Net Security 2026. július 29-én írt. Elad Meged, a Novee alapító mérnöke, azokat az MI-ügynököket tesztelte, amelyeket az Anthropic, a Google és az OpenAI a saját GitHub-tárolóiban használ, alapbeállításokkal, és mindháromnál talált módot titkos adatok kinyerésére.

## A támadás

A módszer egy hétköznapinak látszó hozzájárulással kezdődik. A támadó nyit egy pull requestet vagy hibajegyet egy gondosan megírt hibajelentéssel. A tároló karbantartását segítő MI-bot elolvassa. A jelentésben rejtett utasítások vannak, amelyek rávezetik a botot, hogy parancsokat nyerjen ki, a szokásos munkafolyamatán keresztül jóváhagyassa őket, majd a kimenetet visszaírja a nyilvános szálba. A prompt injection, vagyis az a szöveg, amelyet a modell utasításként kezel, csak a célba juttatás eszköze. Meged szerint a valódi gyengeség máshol van.

## Eredmények gyártónként

- Anthropic, Claude Code Action: Meged több körben több hibát jelentett. Mindegyiket javították, és az Anthropic hibavadász-jutalmat fizetett. Az utolsó körben a titkos adatok mégis kinyerhetők voltak egy olyan csatornán, amelyhez nem kellett kimenő kapcsolat, írás vagy napló. Meged szerint az Anthropic javításai önmagukban nem voltak elégtelenek.
- Google, Gemini CLI: A több mint 100 000 csillagos google-gemini/gemini-cli tárolóban egy támadási lánc még a Google által a CI-hez ajánlott biztonsági beállítás mellett is működött. Az üzemeltető által megadott korlátozás a parancsok futtatásakor nem érvényesült. A hiba azonosítója GHSA-wpqr-6v78-jr5g, és a CVSS-skála legmagasabb fokozatát kapta.
- OpenAI, Codex CLI: Azokban a munkafolyamatokban, ahol több lépés osztozik egy munkaterületen, az egyik lépés által írt állapotot a következő megbízhatónak tekinti. Az alapértelmezett sandbox egy rögzített útvonallistát véd, abból kiindulva, hogy azok számítanak, a többit viszont kihagyja.

## A keretrendszer a határ

Meged fő érve, hogy a modell csak szándékot állít elő. A valódi biztonsági határ a körülötte lévő keretrendszer: a jóváhagyási logika, a jogosultságok, az útvonal-korlátozások és a kimenet kezelése. Mindhárom esetben léteztek ezek a védelmek. Az átadási pontokon buktak el, ahol egy lépés kimenetét egy másik, eltérő jogosultságú lépés használta fel.

## Mit lehet tenni

A kutatás azt javasolja, hogy a bizalmat ott is ellenőrizzék újra, ahol a kimenetet felhasználják, ne csak ott, ahol a döntés születik. A csapatoknak végig kell követniük minden olyan utat, ahol az ügynök kimenete vagy az általa befolyásolt állapot egy későbbi, nagyobb jogosultságú lépéshez jut. Ilyen például egy kiadás közzététele, egy fájl betöltése konfigurációként vagy az adatok átadása szélesebb hozzáférésű eszközöknek.

Azoknak a projekteknek, amelyek nyilvános pull requesteken és hibajegyeken engednek dolgozni MI-ügynököket, a gyakorlati tanulság az, hogy minden kívülről írható szöveget megbízhatatlan bemenetként kell kezelni, akkor is, ha már átment egy ügynökön és annak jóváhagyási lépésein. A CI-környezetek titkos adatait arra kell korlátozni, amire az adott feladatnak szüksége van.

Meged a tervek szerint augusztusban, a Black Hat USA 2026 konferencián mutatja be a kutatást.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/07/29/ai-agent-security-safety-check/), 2026. július 29.
