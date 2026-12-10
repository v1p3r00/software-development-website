---
title: "iPhone-ra és iPadre is megérkezik a Firefox ingyenes beépített VPN-je, havi 5 GB-tal, fiók nélkül"
description: "A Mozilla elkezdte kiadni a böngészős VPN-t iOS-re. Csak a Firefoxon belüli böngészést védi, a WebKit korlátai miatt pedig több webes funkciót kikapcsol."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, szoftver, adatvédelem]
date: 2026-12-10 07:12
---

A Mozilla elkezdte elérhetővé tenni a Firefox böngészőbe épített ingyenes VPN-t iPhone- és iPad-felhasználóknak. Az iOS-es változat havonta 5 GB védett böngészést ad, és az asztali és androidos Firefoxszal ellentétben nem kell hozzá Mozilla-fiók. A 9to5Mac december 8-án számolt be a bevezetésről. A funkció fokozatosan jelenik meg a támogatott országok felhasználóinál.

## Miben más az iOS-es változat

A VPN a Firefox alkalmazáson belüli böngészést védi. Elrejti a felhasználó IP-címét a meglátogatott oldalak elől, amit a Mozilla főleg nyilvános wifihálózatokon tart hasznosnak. A telefon többi alkalmazásának forgalmát nem tereli át. A teljes eszközre kiterjedő védelem továbbra is a Mozilla külön, fizetős VPN-előfizetésének része.

A Firefox márciusban asztali gépen, júliusban Androidon kapta meg a beépített VPN-t. Induláskor négy országban volt elérhető, havi 50 GB-os kerettel, Mozilla-fiókhoz kötve. A Mozilla azóta több tucat országra bővítette, és a szerver helyének kiválasztását is lehetővé tette. A Help Net Security novemberben arról írt, hogy a Mozilla asztali gépen és Androidon január 31-ig ideiglenesen feloldotta az 50 GB-os korlátot.

iOS-en egyszerűbb, de kisebb a csomag. Nincs bejelentkezés, a keret havi 5 GB. A 9to5Mac szerint a Mozilla a következő hónapokban opcionális bejelentkezést vezet be, amely nagyobb adatkeretet ad. Azt nem közölte, hogy ez eléri-e a többi platformon elérhető 50 GB-ot.

A Mozilla nyíltan beszél az ingyenes szolgáltatás határairól. Amikor az év elején a mobilos változatot bemutatta, "a limited amount of browser-level protection for free" megfogalmazással élt, vagyis korlátozott, böngészőszintű ingyenes védelemről beszélt. Akik a készülék minden alkalmazását védeni szeretnék, azokat a fizetős Mozilla VPN-hez irányította. Az iOS-es kiadás ezt a megosztást megtartja: a beépített VPN böngészőfunkció, a teljes eszközre kiterjedő megoldás továbbra is a fizetős termék. Aki tehát csak alkalmanként, egy nyilvános hálózaton szeretné elrejteni az IP-címét böngészés közben, annak a beépített változat is elég lehet.

## A WebKit korlátozza a Firefoxot

Az iOS-es Firefox az Apple WebKit motorjára épül, és ez kihat a VPN működésére. Amíg a VPN be van kapcsolva, a Firefox több funkciót letilt:

- A WebRTC-t, így a böngészős videohívások és a képernyőmegosztás nem feltétlenül működnek.
- A WebTransportot, amelyet egyes többjátékos játékok és élőben frissülő oldalak használnak.
- A DNS-előtöltést, ezért egyes oldalak kicsit lassabban tölthetnek be.
- Az érintett oldalakon a több webhelyet átfogó passkey-bejelentkezést.

A Mozilla szerint folyamatosan frissíti a támogatási dokumentációt, és a korlátozások változhatnak, ha "Apple addresses the underlying WebKit limitations", vagyis ha az Apple orvosolja a mögöttes WebKit-korlátokat. Határidőt nem adott meg.

Az iOS-es indulással egy éven belül a Firefox összes fő platformján elérhetővé vált a funkció. A Mozilla érve az, hogy ebben a VPN-ben jobban lehet bízni, mint sok ingyenes VPN-alkalmazásban, mert a Firefox nem adja el a böngészési adatokat, és nem szúr hirdetéseket a forgalomba. Ezt a cég már a funkció első bemutatásakor hangsúlyozta.

## Mit jelent ez a vállalkozásodnak

Céges szempontból a funkció főleg szabályozási kérdés. Ha a munkatársaid céges iPhone-on Firefoxot használnak, mostantól egyetlen érintéssel, fiók nélkül bekapcsolhatnak egy VPN-t, ami megváltoztatja azt az IP-címet, amelyet a weboldalak és a belső szolgáltatások látnak. Ez zavarhatja az IP-alapú engedélylistákat, a földrajzi ellenőrzéseket és a hálózatfigyelést, és független minden céges VPN-től vagy mobileszköz-kezelési profiltól. Ha iOS-eszközöket menedzselsz, érdemes ellenőrizned, hogy a szabályzataitok kiterjednek-e a böngészőszintű VPN-ekre. Ha kisvállalkozásként nincs céges VPN-ed, az ingyenes szint alapvédelmet nyújt a szállodai vagy kávézói wifin történő böngészéshez, de az 5 GB-os korlát és a letiltott WebRTC miatt videohívásokra vagy intenzív napi használatra nem alkalmas.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/08/firefox-expands-its-free-built-in-vpn-to-ios-no-account-required/), [Mozilla Support](https://support.mozilla.org/en-US/kb/mobile-ios-vpn), [Help Net Security](https://helpnetsecurity.com/2026/11/10/firefox-free-vpn-data)
