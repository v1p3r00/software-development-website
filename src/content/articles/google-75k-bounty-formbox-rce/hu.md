---
title: "75 ezer dollárt fizetett a Google egy kódfuttatási hibáért a Formbox űrlapszolgáltatásban"
description: "Simon Koeck osztrák kutató egy űrlap hibaoldalából szerveroldali kódfuttatást csinált, és egy kiemelt jogú Google-szolgáltatásfiókig jutott."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, reverse-engineering, bug-bounty]
date: 2026-12-09 07:19
---

A Google 75 ezer dollárt fizetett Simon Koeck osztrák biztonsági kutatónak egy hibaláncért, amellyel kódot futtathatott a Formbox nevű belső Google-űrlapszolgáltatás szerverein. Koeck december 7-én, hétfőn tette közzé leírását, miután a Google november végén kijavította a hibát. A sebezhetőség révén egy egyszerű űrlapválasz beküldésétől egészen egy kiemelt hozzáférésű Google-szolgáltatásfiók hitelesítő adataiig jutott.

## Hogyan működött a hiba

A Formbox külön App Engine-alkalmazásként fut. Koeck a The Register szerint úgy bukkant rá, hogy követett egy űrlapbeküldési URL-t, amely a Google YouTube-blogjának tartalombiztonsági szabályzatában (CSP) szerepelt.

Az első gyengeség szerveroldali sablonbefecskendezés volt. Az űrlap hibaoldala ugyan escape-elte a HTML speciális karaktereit, a felhasználói bemenetben lévő Django-sablonkifejezéseket viszont kiértékelte. „Az űrlap hibaoldala a beküldött válaszokat Django-sablonkódként kezelte, nem egyszerű szövegként”, írta Koeck e-mailben a The Registernek.

Ez önmagában még nem adott teljes irányítást. A láncot egy második gyengeség zárta be. „A Formbox a tárolt űrlapdefiníciókat is a Python eval függvényén futtatta át, így az adatbázis-írási jog kódfuttatássá vált”, mondta Koeck. Vagyis ha írni tudott az űrlapot leíró adatokba, a Python bármit végrehajtott, amit oda tett.

A szerveren futó kóddal Koeck kinyert egy hozzáférési tokent és egy olyan Google-szolgáltatásfiók hitelesítő adatait, amely kiemelt jogokkal fért hozzá a Formboxhoz kapcsolódó szolgáltatásokhoz. A The Register szerint az ilyen belső App Engine-telepítések gyakran elérik a Stubbyt, a Google belső távoli eljáráshívási rendszerét. Koeck itt megállt, mert a hiba hatását már bizonyította.

## Erős év egy kutatónak

A Formbox-jutalommal Koeck 2026-os Google-bevétele 165 ezer dollárra nőtt. Októberben 90 ezer dollárt kapott egy távoli kódfuttatási hibáért a Google fejlesztői dokumentációs platformjában, a DevSite-ban. Ott egy saját kulccsal aláírt Flask-munkamenetsüti és egy nem biztonságos deszerializáció együtt okozta a bajt.

Koeck elmondta, hogy a kutatás során némi MI-segítséget is igénybe vett, de a kihasználási lánc és annak lépései a saját munkája.

A Google külön nyilatkozatot nem adott ki. A hibát még a leírás megjelenése előtt kijavította, a jutalmat pedig a sebezhetőségi jutalomprogramján keresztül fizette ki.

## Mit jelent ez neked

Fejlesztőknek az eset két régi hiba tankönyvi példája, amelyek ma is felbukkannak éles kódban. Ha a felhasználói bemenet sablonmotoron megy át, a HTML escape-elése után is futhat benne sablonlogika. Ha pedig tárolt adat kerül az `eval()` függvénybe, bármilyen írási jog kódfuttatássá válik. Egyikhez sem kell különleges eszköz, és érdemes rájuk keresni a belső eszközökben, amelyek ritkán kapnak olyan alapos ellenőrzést, mint a nyilvános termékek.

A biztonsági csapatoknak Koeck útvonala is tanulságos. Egy kevéssé ismert belső szolgáltatást egy nyilvános CSP-fejlécből talált meg. Ezek a fejlécek felsorolják, mely domainekben bízik egy oldal, és olyan háttérszolgáltatásokat is elárulhatnak, amelyeket senkinek sem szántak felfedezésre. Olcsó ellenőrzés átnézni, mit mutatnak ki a saját CSP-fejléceink.

Forrás: [The Register](https://www.theregister.com/security/2026/12/07/google-pays-75k-bounty-for-executing-code-in-feedback-forms/5315091), [Ecosistema Startup](https://ecosistemastartup.com/google-pago-us75-000-por-un-rce-en-su-servicio-formbox/), [The New Stack](https://thenewstack.io/google-devsite-rce-bounty/)
