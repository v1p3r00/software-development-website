---
title: "Steam-kliens fut a feltört Switch 2 konzolokon a Steamgratorral"
description: "A házi fejlesztésű program belép a Steambe, játékokat tölt le és menti az állásokat. A windowsos játékokhoz Wine is kell, a Nintendo pedig kitilthatja a konzolt."
cover: "/images/library/lib-gaming-switch-2/cover.webp"
coverAlt: "Nintendo Switch 2 konzol"
coverCredit: "Fotó: Kyu3a / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_-_1.jpg"
tags: [it-hírek, gaming, modding]
date: 2026-12-28 07:15
image: /articles/steamgrator-switch-2-steam/share-hu.jpg
---

Steamgrator néven Steam-kliens készült a módosított Nintendo Switch 2 konzolokra. A fejlesztő, a marcussacana néven ismert Marcus André 2026. december 26-án tette közzé a GitHubon, írja a Notebookcheck. A Wine segítségével windowsos játékok is futhatnak magán a konzolon, de az erőforrás-igényes címekkel gondok lesznek.

## Mit tud az alkalmazás

Egy QR-kód beolvasásával léphetsz be. Ezután a program megmutatja a játéktáradat, letölti a játékokat, és szinkronizálja a teljesítményeket meg a felhőbe mentett állásokat.

A windowsos játékokat nem a Steamgrator futtatja, hanem a Wine külön átirata. A Wine olyan program, amely a windowsos szoftvereket más rendszerek számára fordítja le. Ha a Wine fájlja hiányzik, az alkalmazás belép és letölt, de elindítani semmit sem tud.

## Segédprogram a PC-re

A projekthez egy választható program is tartozik, amely az azonos hálózaton lévő PC-n fut. Háromféleképpen segít:

- Internetet ad a konzolnak, ha az csak a helyi hálózatot éri el.
- Átmásolja a PC-re már telepített játékokat, így nem kell őket újra letölteni.
- Van benne egy mód, amelyben a játék a konzolon fut, de a fájljait a számítógépről olvassa.

A projekt oldala szerint a segédprogram csak olvassa a játékokat, nem módosít és nem töröl semmit. Jelszó viszont nincs rajta. A hálózat bármelyik eszköze használhatja, ezért a fejlesztő figyelmeztet, hogy nyilvános hálózaton ne futtasd.

## Mennyire jól fut

Ne várj játékra szánt PC-s sebességet. A fejlesztő szerint a processzort erősen terhelő játékok nehezen boldogulnak, a Dark Souls 3 viszont 30 képkocka/másodperccel ment. Ez az adat tőle származik, független mérést nem találtunk róla.

Korai hibák is vannak. Az egyik tesztelő beleütközött a Steam belépési korlátjába, mert az alkalmazás minden újraindításkor újra bejelentkezik. A javításon már dolgoznak.

## Nem minden része nyílt forráskódú

Az alkalmazás és a PC-s segédprogram MIT licencű, a Wine LGPL alatt érhető el. Kivétel a mellékelt, előre lefordított Steam-könyvtár, amelynek a forráskódja nem nyilvános. Ebben a részben ellenőrzés nélkül kell megbíznod, ami egy Steam-fiókhoz kapcsolódó programnál nem mellékes.

## A kockázatok

A Steamgratorhoz olyan Switch 2 kell, amely már futtat homebrew-t, vagyis a Nintendo által jóvá nem hagyott szoftvert. A fejlesztő azt tanácsolja az átlagos felhasználóknak, hogy várják meg a rendes telepítési útmutatókat, mert egy hibás beállítás miatt a Nintendo kiszúrhatja a konzolt. A Notebookcheck hozzáteszi, hogy a homebrew miatt elveszhet a garancia, és a Nintendo online szolgáltatásaiból is kitilthatnak.

Egyre több a hasonló Switch 2-es kísérlet. Decemberben egy fejlesztő [az inFAMOUS Second Son című PS4-es játékot](/hu/articles/infamous-second-son-switch-2-homebrew/) mutatta be a konzolon.

## Mit jelent ez neked

Ha nem módosítottad a Switch 2-det, semmi sem változik. A Valve és a Nintendo nem jelentett be Steam-alkalmazást a konzolra, ez a program pedig nem működik rajta.

Ha már használsz homebrew-t, várj meg néhány frissítést és a kipróbált útmutatókat. A PC-s segédprogramot csak az otthoni hálózatodon futtasd, és zárd be, ha nem kell. Ha főleg a Steam-játékaidat vinnéd magaddal, jobban jársz egy kézi PC-vel, például a Steam Deckkel. Azon nem kell a készülék módosítása miatti kitiltástól tartanod.

Források: [Notebookcheck](https://www.notebookcheck.net/Steamgrator-brings-a-native-Steam-client-to-hacked-Nintendo-Switch-2-consoles-with-Windows-games-running-through-Wine.1488886.0.html), [Steamgrator a GitHubon](https://github.com/marcussacana/Steamgrator-Switch)
