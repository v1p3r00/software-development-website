---
title: "Rejtett bonyolultságelméleti áttörést találtak egy OpenAI-tanulmányban"
description: "Egy AI által írt mátrixszorzásos tanulmányban talán az első szuperlineáris alsó korlát szerepel Boole-áramkörökre."
cover: "/images/library/lib-science-lab/cover.webp"
coverAlt: "Modern biokémiai laboratórium"
coverCredit: "Fotó: Masur / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Biochemistry_laboratory_MPI-CBG-panorama.JPG"
tags: [ai-hírek, tudomány]
date: 2026-12-12 00:00
---

Az OpenAI egyik AI-modellje által írt matematikai cikk az informatika egyik fontos eredményét tartalmazhatja, amelyre maga az OpenAI sem hívta fel a figyelmet. Két kutató, a Tel-avivi Egyetemen dolgozó Or Zamir és az MIT-n dolgozó Ryan Williams a cikk olvasása közben talált rá, írta a New Scientist december 4-én.

## A cikk

Az OpenAI a múlt héten tett közzé egy előzetes tanulmányt „The matrix multiplication exponent is nine fourths” címmel. A cég egyik még ki nem adott modellje írta, és azt állítja, hogy elméletileg lezárja a kérdést, milyen gyorsan lehet mátrixokat szorozni, ami az informatika egyik központi kérdése. Az állítás egyes részeit a Lean bizonyításellenőrzővel, egy számítógépes bizonyításellenőrző eszközzel ellenőrizték.

## A rejtett eredmény

A bizonyítás a fő állításhoz vezető úton egy segédtételt használ az elemek különbözőségének problémájáról: el kell dönteni, hogy egy lista minden eleme különböző-e. A cikk bebizonyítja, hogy a Boole-hálózatoknak, a számítás egyik alapmodelljének, lineárisnál több kapura van szükségük a probléma megoldásához. A korlát úgy nő, mint n szorozva log n valamelyik hatványával.

Ez kicsinek tűnhet, de nagy dolog. Eddig minden ismert ilyen típusú alsó korlát hasonló problémákra lineáris volt. Williams szerint a probléma a 70-es évek eleje óta lényegében fekete lyuknak számított a kutatásban. Zamir szerint a segédtétel lenne az első lineárisnál erősebb alsó korlát Boole-hálózatokra egy nem triviális problémánál.

## Még nincs ellenőrizve

Az OpenAI a kiadáskor nem emelte ki a segédtételt, és Leanben sem ellenőrizték. A kutatók még nem értik pontosan, hogyan vezette le a modell, ezért alapos átvizsgálás kell, mielőtt elfogadják. Az OpenAI nem válaszolt a megkeresésekre.

Zamir bírálta a cikk megfogalmazását. Szerinte rosszul megírt, hosszú és homályos, és nem tudni, hogy bárki elolvasta-e a kiadás előtt, ami szerinte bizarr. A modellről azt mondta, hogy nem a tudomány iránt érdeklődő tudós, hanem jól megfogalmazott kérdésekre válaszoló robot.

## Miért fontos

Ha a segédtétel megállja a helyét, áttörés lenne a hálózati bonyolultságelméletben, amely évtizedek óta alig haladt. Újfajta problémát is felvet: az AI-rendszerek ma már gyorsabban írnak hosszú, sűrű bizonyításokat, mint ahogy az ember elolvassa őket, és fontos eredmények sikkadhatnak el. A hír egy nappal azután jött, hogy az OpenAI egy másik állítólagos eredményt is közzétett, a sima négydimenziós Poincaré-sejtés cáfolatát.

Erről írt még az [AI Weekly](https://aiweekly.co/alerts/zamir-and-williams-find-openai-proof-hides-1970s-circuit-bound).

Forrás: [New Scientist](https://www.newscientist.com/article/2602472-openai-solved-a-huge-problem-in-computer-science-and-didnt-even-notice/), 2026. december 4.
