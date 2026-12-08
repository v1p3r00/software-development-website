---
title: "A Google szerint kevesebb erőforrás is elég lehet az elliptikus görbés titkosítás feltöréséhez"
description: "A kriptoprojekteknek kevesebb idejük maradhat felkészülni a kvantumtámadásokra."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, kriptográfia, kripto]
date: 2026-04-01 02:15
---

Egy jövőbeli kvantumszámítógép a korábban gondoltnál kevesebb erőforrással törheti fel a Bitcoint, az Ethereumot és a legtöbb más blokkláncot védő kriptográfiát. Ez a Google Quantum AI kutatóinak tanulmányából derül ki, amelyről a Help Net Security 2026. március 31-én számolt be. A legaggasztóbb forgatókönyvben egy privát kulcs nagyjából kilenc perc alatt visszafejthető, vagyis egy tranzakció megerősítéséhez szükséges időn belül.

## Mit találtak a kutatók

A legtöbb blokklánc elliptikus görbés kriptográfiával védi a tárcákat. Ennek erőssége az elliptikus görbe diszkrét logaritmus problémáján alapul, amelyet egy nagy, Shor-algoritmust futtató kvantumszámítógép meg tudna oldani. A tanulmány szerint a széles körben használt paraméterek feltöréséhez nagyjából 1200-1450 logikai qubit és több tízmillió kvantumkapu-művelet kellhet. Ez kevesebb a korábbi becsléseknél.

Egy ilyen géppel a kutatók szerint egy privát kulcs kiszámítása kevesebb mint fél órát venne igénybe, bizonyos forgatókönyvekben akár csak kilenc percet. Ekkora kvantumszámítógép ma még nem létezik. A logikai qubitek hibajavított egységek, amelyek mindegyikéhez sok fizikai qubit szükséges.

## Háromféle támadás

A tanulmány háromféle támadást ír le:

- Költéskor: amikor a felhasználó elküld egy tranzakciót, a nyilvános kulcs láthatóvá válik. A támadó a megerősítés előtt kiszámítja a privát kulcsot, és egy versengő tranzakciót küld be.
- Nyugvó állapotban: a támadó a régóta látható nyilvános kulcsokat veszi célba, például az újrahasznált címeken vagy az alvó tárcákban.
- Beállításkor: gyenge protokollparaméterekkel újrafelhasználható hátsó ajtókat hoz létre.

A gyors hardverek, például a szupravezető vagy fotonikus gépek élő tranzakció közben is végrehajthatnák a költéskori támadást. A lassabb gépek inkább a régóta kitett kulcsokat céloznák.

## Felelős közzététel

A csapat szerint az eredményeket egyeztették az amerikai kormánnyal. Lépésről lépésre leírt módszer helyett zero-knowledge bizonyítással mutatták meg, hogy a sebezhetőségek valósak, anélkül, hogy útmutatót adnának a támadóknak.

## Mi a teendő

A kutatók arra kérik a kriptoközösséget, hogy még azelőtt lépjen, hogy a támadás lehetségessé válik, többek között a blokkláncok kvantumálló, poszt-kvantum kriptográfiára (PQC) való átállításával. A Help Net Security megjegyzi, hogy az átállás műszakilag megoldható, de összetett és lassú, különösen a decentralizált hálózatokban, ahol a változtatásokhoz széles egyetértés kell. A Google saját maga 2029-et tűzte ki a poszt-kvantum kriptográfiára való átállás céldátumaként.

## Miért fontos

A régi vagy újrahasznált címeken lévő érméket utólag nem lehet megvédeni, ha nyilvános kulcsuk már látható. Minél rövidebb a működő támadásig becsült út, annál kevesebb idejük van a blokkláncoknak megegyezni az új aláírási eljárásokban és bevezetni azokat.

Kapcsolódó: a [Google Research blogbejegyzése](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) és a [tanulmány (PDF)](https://quantumai.google/static/site-assets/downloads/cryptocurrency-whitepaper.pdf).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/quantum-computers-cryptocurrency-risks-google-research/), 2026. március 31.
