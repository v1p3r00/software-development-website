---
title: "„Biztonsági aggály" miatt lekapcsolta rendszereit az AdvancedMD, 65 ezer egészségügyi szolgáltató maradt szoftver nélkül"
description: "A leállás több mint 14 ezer amerikai praxisban bénította meg az elektronikus betegdokumentációt, az e-receptet, a telemedicinát és a számlázást."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, egészségügy]
date: 2026-12-19 07:41
image: /articles/advancedmd-outage-security-concern/share-hu.jpg
---

Az orvosi praxisoknak felhőszoftvert szállító amerikai AdvancedMD 2026. december 17-én lekapcsolta rendszereit, amíg kivizsgál egy általa „biztonsági aggálynak" nevezett ügyet. A leállás miatt az ügyfelek nem érték el az elektronikus betegdokumentációt (EHR), az e-receptet, a telemedicinát, a betegportált, az időpontfoglalást és a számlázást, és december 18-án is tartott, írja a TechCrunch. A cég szerint EHR-szoftverét nagyjából 65 ezer egészségügyi szakember használja több mint 14 ezer amerikai praxisban.

## Hogyan zajlott a leállás

Az első jelek szerdán, december 16-án jelentkeztek. Az AdvancedMD állapotoldala hegyvidéki idő szerint 20:55-kor rögzített egy incidenst: egyes felhasználók 504-es hibát kaptak, amikor jelentéseket futtattak a Report Centerben, auditjelentéseket vagy bizonyos igény szerinti jelentéseket kértek le.

December 17-én reggel új incidens jelent meg „Users Unable to Access AdvancedMD Services" címmel. 07:08-kor a cég közölte, hogy elővigyázatosságból, a fiókok védelme érdekében szüneteltette a bejelentkezéseket, és helyreállítási időpontot nem adott meg. A nap folyamán több frissítés is ezt ismételte. 17:03-kor az állapotoldal már azt írta, hogy az AdvancedMD elővigyázatosságból átmenetileg offline, amíg a csapat kivizsgál egy biztonsági aggályt. A cég ekkor arra számított, hogy a leállás legalább december 18. délig tart.

Pénteken reggel a becslés ismét csúszott. Hegyvidéki idő szerint 06:45-kor az AdvancedMD közölte, hogy a leállás legalább december 18. munkaidő végéig folytatódik, pontos helyreállítási időpontot továbbra sem adott meg.

## Amit nem tudunk

Az AdvancedMD nem árulta el, milyen biztonsági incidenst vizsgál, hozzáfértek-e betegadatokhoz, és hogy zsarolóvírus áll-e a háttérben. A cég a megjelenésig nem válaszolt a TechCrunch kérdéseire. A feldolgozott tudósítások szerint egyetlen csoport sem vállalta nyilvánosan a támadást.

## Továbbgyűrűző hatások

A leállás az AdvancedMD saját rendszerein túl is érezteti hatását. A Redox egészségügyi adatintegrációs platform elővigyázatosságból lekapcsolta az AdvancedMD-hez vezető kapcsolatait, így egyes integrációk a fő szolgáltatás visszatérése után is leállva maradhatnak. A Redditen az orvosok és asszisztensek ötleteket osztanak meg: kinyomtatják az időpontlistákat, a jegyzeteket Google Docsban vezetik, és ideiglenes számlázási és receptírási eszközökre váltanak.

Az egészségügyi szoftvergyártóknál nem új a hosszú leállás. A TechCrunch korábbi esetekre emlékeztet: az Ascensionnél 2024-ben mintegy hat hétig, az Aprimánál 2021-ben közel három hétig, az Allscriptsnél 2018-ban körülbelül nyolc napig tartott. A Change Healthcare elleni 2024-es támadás pedig megmutatta, hogy egyetlen szolgáltató kiesése hogyan bénítja meg a számlázást és a receptkiadást az amerikai egészségügyben.

## Mi jöhet ezután

Az AdvancedMD következő közleményeiből derül ki, hogy rövid, elővigyázatossági leállásról vagy hosszabb incidenskezelésről van szó. Ha betegadatokat is érintett az ügy, az amerikai egészségügyi szabályok szerint értesíteni kell a betegeket és a hatóságokat. A praxisoknak az újraindulás után is több munkával kell számolniuk, mert a leállás alatt papíron kezelt időpontokat, recepteket és elszámolásokat be kell vinni a rendszerbe.

## Mit jelent ez a vállalkozásodnak

Egy kis vagy közepes orvosi praxisban a felhős EHR-szoftver maga az egész rendelő. Ha leáll, egyszerre áll meg az időpontkezelés, a receptírás és a bevétel. A praxisoknak érdemes offline vészforgatókönyvet tartaniuk: a következő napok időpontjainak friss exportját, papíralapú űrlapokat a jegyzetekhez és receptekhez, valamint a betegek és gyógyszertárak elérhetőségeit az EHR-en kívül tárolva. Bármely iparág IT-csapata levonhatja ugyanezt a tanulságot. Egyetlen SaaS-szolgáltató is lehet egyetlen hibapont, ezért érdemes rákérdezni a szállítók incidenskezelésére, ellenőrizni, mit csinálnak az integrációk, ha egy partner kiesik, és a rendszer nélküli működést még azelőtt begyakorolni, hogy élesben kellene.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/18/advancedmd-takes-healthcare-software-used-by-65000-providers-offline-over-a-security-concern/), [AdvancedMD állapotoldal](https://status.advancedmd.com/)
