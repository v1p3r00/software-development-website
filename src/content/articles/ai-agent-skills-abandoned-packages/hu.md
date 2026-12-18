---
title: "Gazdátlan csomagneveket foglaltak le AI-ügynökök skilljeiből, 48 óra alatt 200 ezer letöltés jött"
description: "A Bloom Security lefoglalta azokat a csomagneveket, amelyekre AI-ügynökök skilljei még hivatkoznak. Fortune 500 cégek ügynökei több mint 200 ezerszer töltötték le őket."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, mesterséges-intelligencia, ellátási-lánc]
date: 2026-12-18 07:18
image: /articles/ai-agent-skills-abandoned-packages/share-hu.jpg
---

A Bloom Security biztonsági cég kimutatta, hogy az AI-ügynökök attól is letöltenek csomagot, aki egy skill-fájlban hivatkozott nevet birtokol, akkor is, ha az eredeti projekt már rég megszűnt. A The Hacker Newsszal előzetesen megosztott, 2026. december 17-én közzétett jelentés szerint a kutatók lefoglalták a meglévő ügynök-skillekben hivatkozott, gazdátlan csomagneveket, és ártalmatlan helyőrző csomagokat tettek fel alájuk. Több vállalat, köztük Fortune 500 cégek ügynökei az első 48 órában több mint 200 000 alkalommal töltötték le ezeket.

## Mi az a skill rotsquatting

Az ügynök-skillek újrahasznosítható csomagok, amelyek természetes nyelvű utasításokat, szkripteket és háttérinformációt tartalmaznak arról, hogyan oldjon meg az AI-ügynök egy feladatot. Egy skill utasíthatja az ügynököt csomag telepítésére, tároló klónozására vagy dokumentum letöltésére. A Bloom „skill rotsquatting” néven írja le a támadást. Ha a hivatkozott projektet törlik, a tárolót átnevezik vagy egy domain lejár, a skill továbbra is egy senkihez sem tartozó névre mutat. A támadó lefoglalhatja ezt a nevet, és az ügynök az ő tartalmát követi.

A jelentés szerint ehhez nem kell feltört tároló, módosított utasítás vagy emberi közreműködés. Mivel a skilleket megbízható utasításként kezelik, a parancsaik az ügynök jogosultságaival futnak, ez pedig hozzáférést jelenthet forráskódhoz, hitelesítő adatokhoz és a fejlesztő gépéhez.

A Bloom szerint egy elavult hivatkozás önmagában csak hibás utasítást eredményez, ezért egy skillben lógó hivatkozás nem egyszerű elírás a dokumentációban. A kutatók arra is felhívják a figyelmet, hogy az ügynökök tovább rontanak a helyzeten: ha egy telepítés nem sikerül, egy ügyes ügynök újrapróbálja, kipróbálja a név egy közeli változatát, vagy rákeres a csomagjegyzékben.

## Mekkora a baj

A Bloom öt nyilvános skill-piacteret és gyűjtőoldalt vizsgált meg, köztük a LobeHubot, a skills.sh-t és az agentskill.sh-t. 3526 skillben 3749 lógó hivatkozást talált. A hivatkozott nevek közül 2692-t bárki regisztrálhatott, ezeket 5183 skill használta. Egyetlen törölt GitHub-fiókra 337 skill mutatott.

A probléma népszerű kódot is érint. Regisztrálható nevek 56 olyan GitHub-tárolóban szerepeltek, amelynek több mint 1000 csillaga van, és 11 olyanban, amelynek több mint 10 000. A piacterek és a GitHub együttes adatai alapján a Bloom 10 185 skillt talált elavult hivatkozással és 5377 különböző nevet. A skilleket tükröző gyűjtőoldalak tovább terjesztik a rossz hivatkozásokat.

## Ismerős minta, gyengébb védelem

A technika rokona más, az AI korszakában megjelent ellátásilánc-támadásoknak. Ilyen a slopsquatting és a HalluSquatting, amelyeknél a támadók a nyelvi modellek által kitalált csomagneveket foglalják le, és a Palo Alto Networks Unit 42 csapata által leírt phantom squatting. A The Hacker News a Montana Empire adathalász-készleteket is említi, amelyek LLM-ek által kitalált domaineket használtak.

A Bloom megjegyzi, hogy a PyPI és az npm csomagjegyzékekben vannak lockfájlok, integritás-ellenőrző hash-ek és névtérvédelem. A skill-jegyzékekből a kutatók szerint hasonló védelem hiányzik.

## Mit jelent ez a vállalkozásodnak

- Kezeld a skilleket kódként. Használat előtt nézd át őket, és tartsd nyilván, mely skilleket töltenek be a fejlesztők és az ügynökök.
- A Bloom javaslata szerint a skillekben rögzítsd a pontos csomagverziókat, tárolókat vagy commitokat.
- A belső skilleket tartsd belső tárolókban, és ne hivatkozz belső csomagokra, jegyzékekre vagy domainekre, mielőtt azok nyilvánosak. Ha ez elkerülhetetlen, nevezd meg kifejezetten a szükséges jegyzéket.
- Egy skill közzététele előtt futtasd le minden parancsát egy tiszta gépen.
- Tároló átnevezésekor vagy áthelyezésekor keresd meg azokat a skilleket, amelyek még a régi névre mutatnak, a más gyűjteményekben lévő másolatokat is.
- Korlátozd, mit tehetnek az ügynökök a fejlesztői gépeken. A skill az ügynök jogosultságaival fut.

## Mi jön ezután

A Bloom ártalmatlan helyőrzőket használt, de a letöltési számok azt mutatják, hogy egy valódi támadó ugyanígy éles fejlesztői környezetekig juthatott volna. Amíg a skill-piacterek nem vezetnek be integritás-ellenőrzést és névvédelmet, a teher a skillek szerzőin és azokon a cégeken marad, amelyek engedik, hogy az ügynökök szoftvert telepítsenek.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)
