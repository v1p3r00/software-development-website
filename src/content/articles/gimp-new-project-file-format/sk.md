---
title: "GIMP pracuje na nástupcovi formátu XCF"
description: "Binárny formát používaný od roku 1997 naráža na čoraz viac obmedzení."
cover: "/images/library/lib-creative-drawing-tablet-2/cover.webp"
coverAlt: "Grafický tablet s perom"
coverCredit: "Foto: Joe Ravi / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wacom_Intuos4_Pen_Tablet.jpg"
tags: [it-správy, kreatívne nástroje, open source, grafika]
date: 2026-08-21 00:15
---

Tím GIMP vyvíja nový formát projektových súborov ako nástupcu XCF, binárneho formátu, ktorý bezplatný editor obrázkov používa od roku 1997. Plán ohlásila augustová vývojová správa projektu zo 16. augusta 2026 a OMG! Ubuntu o ňom písal 20. augusta.

## Prečo sa XCF musí zmeniť

XCF ukladá všetko, čo projekt v GIMP potrebuje: vrstvy, masky, kanály, cesty a nastavenia. Takmer tri desaťročia to zvláda dosť dobre a jeho výdrž je pozoruhodná: logo Google uložené do XCF v roku 1998 sa v súčasnom GIMP stále otvorí. Vývojársky tím však naráža na čoraz viac obmedzení binárnej štruktúry. Veľmi veľké alebo zložité projekty sa spracúvajú ťažko a funkcie plánované pre GIMP 3.6, viacstranové dokumenty a animácia, by starý formát posunuli ďalej, než na čo bol navrhnutý.

## Zbalené XML

Podľa správy bude nový formát postavený na zbalenom XML. Rovnaký základný prístup používajú súbory OpenDocument v LibreOffice a mnohé iné programy: komprimovaný archív s XML opisom dokumentu a s obrazovými dátami. Praktickou výhodou je, že GIMP bude zapisovať iba zmenené časti súboru. Ukladanie sa zrýchli, čo pri veľkých obrázkoch spraví reálnejším aj automatické ukladanie.

Podrobnosti sú zatiaľ otvorené. Podľa OMG! Ubuntu je ešte priskoro hovoriť o presných technických detailoch alebo o prípone súborov. Tím GIMP neuviedol verziu ani dátum, kedy formát príde.

## Čo bude s existujúcimi súbormi

XCF nezmizne. GIMP bude súbory XCF načítavať vo všetkých budúcich verziách, takže staré projekty zostanú použiteľné. Keď bude nový formát hotový, projekty s najnovšími funkciami sa budú predvolene ukladať doň. GIMP už dnes číta a zapisuje aj iné formáty s vrstvami, napríklad Photoshop PSD a OpenRaster (ORA), ktoré zostávajú možnosťou na výmenu práce s inými programami.

## Zvyšok správy

Tá istá vývojová správa uvádza aj ďalšiu prácu pre nasledujúcu veľkú verziu. Nový príspevok z komunity pridal do nástroja štetca MyPaint spektrálne miešanie, takže farby sa miešajú skôr ako skutočné pigmenty. Filtre sa dajú nedeštruktívne použiť na masky vrstiev a nástroj Prechod dostal upraviteľný nedeštruktívny režim. Import PSD zvláda viac textových a korekčných vrstiev, GIMP prechádza na natívne dialógy výberu súborov každej platformy a 78 ikon kurzora dostalo novú podobu vo formáte SVG. Ďalšie stabilné vydanie GIMP 3.2.6 je plánované na najbližšie týždne, no pôjde o opravné vydanie bez väčšiny týchto noviniek.

Písali o tom aj [GIMP](https://www.gimp.org/news/2026/08/16/dev-update-august-2026/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/gimp-new-project-file-format), 20. augusta 2026
