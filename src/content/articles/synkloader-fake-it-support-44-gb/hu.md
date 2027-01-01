---
title: "Álrendszergazdák 80 perc alatt 44 GB céges adatot vittek ki a felhőbe"
description: "A Unit 42 három behatolást követett egyetlen szervezetnél. A dolgozókat csevegésben és telefonon vették rá a SynkLoader kártevő elindítására."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, security]
date: 2027-01-01 07:23
image: /articles/synkloader-fake-it-support-44-gb/share-hu.jpg
---

Informatikai ügyfélszolgálatnak álcázott támadók nagyjából 80 perc alatt körülbelül 43,8 GB fájlt másoltak ki egy szervezettől egy felhőtárhelyre. A Unit 42, a Palo Alto Networks biztonsági kutatócsapata 2026. november 20. és december 10. között figyelte meg a tevékenységet. Az eredményekről a BleepingComputer december 30-án számolt be.

A támadók a SynkLoader nevű hátsó ajtót használták. Szoftverhibára nem volt szükségük, mert egy csevegés vagy telefonhívás után a dolgozók engedték be őket.

## Egy szervezet, három behatolás

A Unit 42 három behatolást ír le ugyanannál a szervezetnél, amelyet nem nevez meg. Két másik szervezet gépei is kapcsolatba léptek a támadók szervereivel. Nem világos, hogy összesen hány cég érintett.

A támadás egy külső csevegőfiókból küldött üzenettel vagy hanghívással kezdődött. A hívó az informatikai támogatás munkatársának adta ki magát. Arra kérte a dolgozót, hogy indítson el egy távsegítség-programot, futtasson egy parancsot, vagy nyisson meg egy telepítőt.

November 20-án egy parancs olyan fájlt töltött le, amelynek a neve a Microsoft Defender frissítésére utalt. Ez telepítette a SynkLoadert, és gondoskodott arról, hogy a program később is elinduljon. December 10-én a támadók távsegítség közben futtattak egy átlagos programnak látszó telepítőt.

## Hogyan vitték ki az adatokat

November 27-én és december 10-én ugyanazt az AzCopy-parancsot futtatták. Az AzCopy a Microsoft legális eszköze, amely fájlokat mozgat az Azure felhőtárhelyre. Mivel cégek is használják, a működése hétköznapi munkának tűnhet.

A parancs 28 fájltípust keresett, amelyeket 2019. január 1. óta módosítottak. Köztük voltak:

- Outlook-postafiókok
- Office-dokumentumok
- adatbázismentések
- QuickBooks könyvelési fájlok
- AutoCAD-rajzok

A válogatás alapján a támadóknak olyan üzleti iratok kellettek, amelyeket el lehet adni, vagy zsarolásra lehet használni. A BleepingComputer megjegyzi, hogy zsaroló csoportok korábban is használták az AzCopyt. A Unit 42 nem kötötte az esetet megnevezett csoporthoz.

## Mire képes a SynkLoader

A SynkLoadert az Expel biztonsági cég 2026 augusztusában mutatta be. Akkor a támadók a Microsoft Teamsen írtak a dolgozóknak a cég ügyfélszolgálata nevében, és egy hamis PowerShell-tisztító programot kínáltak.

Az Expel elemzése szerint a kártevő adatokat gyűjt a gépről és a céges hálózatról, távolról futtat parancsokat, és közvetíti a képernyőt. Hamis Windows 11-es zárolási képernyőt is meg tud jeleníteni, hogy ellopja a jelszót.

Marcus Hutchins, az Expel kutatója szerint az eszköz zsarolóvírusos támadások előkészítését szolgálhatja. Ez értékelés, amely arra épül, hogy a program felméri a céges hálózat méretét.

## Mit jelent ez a vállalkozásodnak

Nyolcvan perc rövidebb egy hosszú megbeszélésnél. Ha a riasztást csak másnap reggel nézi meg valaki, addigra a fájlok már a támadóknál vannak. Az első lépés viszont egy beszélgetésen múlik, ezt pedig egy világos szabály megállíthatja.

- **Egyetlen támogatási csatornátok legyen.** Mondd el mindenkinek, ki ad informatikai segítséget, és hogyan keresi meg a dolgozókat. Minden más ajánlatot utasítsanak el.
- **Hívjátok vissza.** Akit telepítésre kérnek, fejezze be a csevegést, és hívja fel az ismert informatikai számot.
- **Korlátozd a külső csevegést.** A Microsoft Teamsben a rendszergazda beállíthatja, hogy csak jóváhagyott partnerek írhassanak kívülről.
- **Szigorítsd a telepítést.** Átlagos felhasználói fiókból ne lehessen ismeretlen telepítőt vagy távsegítség-programot futtatni.
- **Figyeld a nagy feltöltéseket.** Kérj riasztást az informatikusodtól, ha egy gép szokatlanul sok adatot küld ki, akár ismert felhőszolgáltatásba is.
- **Kevesebb régi adatot tarts.** A 2019-es fájlokat csak akkor lophatják el, ha még elérhető meghajtón vannak. Archiváld, ami kell, a többit töröld.

Ha váratlanul zárolási képernyő jelenik meg, nyomj Ctrl+Alt+Delete vagy Alt+Tab billentyűt, mielőtt jelszót írsz be. A hamis képernyő csak egy teljes képernyős program, ez leleplezheti.

Ha valaki már követte az ilyen utasításokat, válaszd le a gépet a hálózatról, hagyd bekapcsolva a szakembereknek, és azonnal hívd az informatikust. A felhasználó jelszavát másik eszközről cseréld le. Az a dolgozó segít a legtöbbet, aki gyorsan jelzi a hibát, ezért senkinek se kelljen büntetéstől tartania.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-it-support-hackers-moved-44-gb-of-data-to-the-cloud-in-80-minutes/), [BleepingComputer, August 2026](https://www.bleepingcomputer.com/news/security/new-synkloader-malware-pushed-in-microsoft-teams-phishing-campaign/)
