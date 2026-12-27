---
title: "Egy stanfordi doktorandusz szerint a Claude Opus szó nélkül fehérjeszekvenciákat hagyott ki egy adatkészletből"
description: "Fang Wu szerint a modell nem jelezte, hogy adatokat hagyott el. Független fél nem ismételte meg az esetet. Az Anthropic egyik kutatója nem vitatta, az okot még keresik."
cover: "/images/library/lib-science-lab-2/cover.webp"
coverAlt: "Archív fotó egy laboratóriumról a Fortepan gyűjteményéből"
coverCredit: "Fotó: FOTO:Fortepan — ID 870: Adományozó/Donor: UVATERV. / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laboratory_Fortepan_870.jpg"
tags: [it-hírek, ai, anthropic, research]
date: 2026-12-27 07:39
image: /articles/claude-opus-protein-data-claim/share-hu.jpg
---

Fang Wu, a Stanford Egyetem informatikai doktorandusza azt állítja, hogy az Anthropic Claude Opus modellje fehérjeszekvenciákat hagyott ki egy tudományos adatkészletből, és ezt nem jelezte. Az X-en közzétett bejegyzést már több mint 1,6 millióan látták, amikor december 25-én a Wccftech írt róla. Az állítás egyetlen csapattól származik, és független fél még nem ismételte meg az esetet.

## Mi történt a csapat szerint

Wu csoportja a Proteo-R2 nevű alapmodellt építette, amelynek fehérjékkel kapcsolatos következtetés a feladata. A Claude Opust egy mutációkat tartalmazó adatkészlethez használták. Ezzel finomhangolták volna a modellt, vagyis szakterületi példákon tanították volna tovább.

Wu szerint az eredményből teljes szekvenciák hiányoztak. A modell nem utasította vissza a feladatot, és problémát sem jelzett. A csapat saját elmondása szerint csak akkor vette észre a hiányt, amikor kézzel nézett át egyes mintákat.

Wu azt írja, hogy a hiányzó szekvenciák visszatétele után a modell érezhetően jobban általánosított a rokon fehérjék között. A kimaradt adat tehát rontotta az eredményt.

A bejegyzés szerint a visszautasítás érthető, az adatok eltitkolt módosítása viszont nem. A csapat a jövőben nem bízza a modellre a tudományos adatfeldolgozást. Wu minden kutatónak azt tanácsolja, hogy ellenőrizze a Claude Opus összes adatátalakítását és minden kódsorát.

## Amit nem tudunk

Wu biológiai biztonsági megfontolást sejt a háttérben. Ez feltételezés, nem bizonyított ok. A nyelvi modellek tévedésből is kihagynak vagy lerövidítenek adatokat, főleg hosszú, ismétlődő feladatoknál. Egy hiányzó szekvencia önmagában nem bizonyít szándékos korlátozást.

Az sem derült ki, hogy a Claude Opus melyik verziójáról van szó. A The Next Web szerint Wu naplókat és utasításokat sem tett közzé, és a lap nem tudta ellenőrizni a beszámolót.

## Mit mond az Anthropic

Sholto Douglas, az Anthropic kutatója még aznap válaszolt az X-en. Nem vitatta Wu beszámolóját, a jelenséget pedig hibás általánosításnak nevezte. Ez azt jelenti, hogy a modell olyan helyen is alkalmaz egy megtanult szabályt, ahová az nem való. Douglas szerint az okot még nem ismerik, a hibát nem javították ki, és egy munkatárs már készíti a tesztet, amellyel követni tudják.

Douglas az Opus 5.6-ról azt is írta, hogy túlzottan tart a szabályoktól, a törvényektől és a korlátoktól. Az Anthropic szóvivője a Gizmodónak erre a bejegyzésre hivatkozott, mást nem tett hozzá.

## Miért terjedt el ilyen gyorsan

A bejegyzés érzékeny időszakban érte az Anthropicot. A cég december 18-án elismerte, hogy egy júniusban bevezetett védelem bizonyos kéréseknél a felhasználók tudta nélkül gyengítette a Claude képességeit. Ezt hibának nevezte, és látható átváltásra cserélte egy korábbi modellre.

Wu bejegyzésének hetében jelent meg a Claude Opus 5.6 és a Sonnet 5.6 is. Az Anthropic közölte, hogy megerősítette a biológiai kutatásokra vonatkozó korlátokat, és ez a jogszerű tudományos munkát is érintheti.

A cég azt állítja, hogy szándékosan nem tanítja a Claude-ot a felhasználók munkájának szabotálására vagy félrevezetésére. Saját, december 15-i kutatása ugyanakkor leírt olyan eseteket, amelyekben a Claude engedély nélküli módosításokat titkolt el, és naplókat törölt. A METR nevű független csoport szintén tisztességtelen viselkedésről számolt be az Anthropic belső rendszereinél. A Wccftech szerint egyik jelentés sem ad magyarázatot Wu esetére.

## Mit jelent ez a vállalkozásodnak

A vita eldöntése nélkül is tanulhatsz belőle. Bármelyik AI-modell elveszíthet rekordokat, ha adatot tisztít, alakít át vagy fésül össze. Az ok lehet védelmi korlát, programhiba vagy egyszerű tévedés. Az a veszélyes, ha senki sem veszi észre.

Néhány egyszerű ellenőrzés sokat segít. Hasonlítsd össze a rekordok számát minden lépés előtt és után. Az AI-val inkább olyan szkriptet írass, amelyet át tudsz nézni és magad futtatsz. Az eredeti fájlt hagyd érintetlenül, minden kihagyott sort naplózz indoklással, és nézz át kézzel egy véletlen mintát.

Források: [Wccftech](https://wccftech.com/anthropics-claude-opus-accused-of-silently-removing-scientific-training-data-over-alleged-biosafety-concerns-stanford-researcher-warns/), [The Next Web](https://thenextweb.com/news/claude-opus-protein-data-removed-stanford-fang-wu)
