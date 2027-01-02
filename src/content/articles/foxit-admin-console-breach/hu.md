---
title: "Feltörték a Foxit felügyeleti konzolját, az ügyfeleknek azonnal vissza kell vonniuk az Entra-kulcsokat"
description: "A támadók 16 perc alatt nagyjából 100 céges Microsoft-környezetben léptek be a Foxit alkalmazásaiba. A gyorsjavítás a már ellopott kulcsokat nem érvényteleníti."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, security, cloud]
date: 2027-01-02 07:41
image: /articles/foxit-admin-console-breach/share-hu.jpg
---

A PDF-szoftvereiről ismert Foxit megerősítette, hogy összehangolt támadás érte a rendszereit, köztük a Foxit Admin Console-t, amellyel a cégek a licenceket és a felhasználókat kezelik. A támadók egyes ügyfelek integrációs beállításaihoz és hitelesítő adataihoz is hozzáfértek. A Foxit arra kéri a Microsoft Entrát használó ügyfeleit, hogy azonnal vonják vissza az érintett alkalmazáskulcsokat.

Az esetről a The Hacker News írt 2027. január 1-jén. A vizsgálat még tart, az érintett ügyfelek számát nem ismerjük.

## Mi volt a hiba

A Foxit közleménye egy bérlők közötti jogosultságkezelési sebezhetőséget nevez meg az Admin Console-ban. Egy közös felhőszolgáltatásban minden ügyfél adatait el kell zárni a többiekétől. Az ilyen hiba ezt a határt teszi átjárhatóvá.

Sok cég összeköti a konzolt a Microsoft Entra azonosítási szolgáltatással, hogy a dolgozók egyetlen belépéssel használhassák, a felhasználói lista pedig magától frissüljön. Ehhez egy titkos kulcs, az úgynevezett client secret kell, amely az alkalmazás jelszavaként működik. Akinél ez megvan, az az alkalmazás nevében léphet be, egyetlen dolgozó jelszava nélkül is.

A Foxit gyorsjavítást adott ki a hibára. Ez a már kikerült kulcsokat nem érvényteleníti, azt az ügyfeleknek kell megtenniük.

## Hogyan zajlott a támadás

Az idővonal a Foxit közlése és a Huntress biztonsági cég adatai alapján:

- 2026. november 24.: az incidenshez köthető első jogosulatlan tevékenység
- december 29.: a Foxit szokatlan aktivitást észlel az Admin Console-ban
- december 31., 07:18 és 07:34 között (UTC): egyetlen IP-címről 591 belépés történik a Foxit alkalmazásaiba, 100 cég Microsoft-környezetében
- december 31.: a Foxit letiltja az ismert támadó címeket, és elkezdi értesíteni az ügyfeleket

A Huntress két kört látott. Először minden kulcsot egy-egy kéréssel próbáltak ki. Ahol működött, ott más Microsoft-szolgáltatásokhoz is hozzáférést kértek, például az Azure Resource Managerhez, a Key Vaulthoz, a Storage-hoz és az Exchange Online-hoz. A saját ügyfélkörében a Huntress 400 próbálkozást számolt, ebből 237 sikerült.

A sikeres belépés nem jelenti azt, hogy a támadó mindent elolvashatott. Az számít, milyen jogosultságot adott a cég az alkalmazásnak.

## Mi kerülhetett ki

A Foxit szerint a kikerült kulccsal a Microsoft Graphon keresztül a címtár adataihoz lehet hozzáférni. Ha az alkalmazás csak a felhasználókat és a csoportokat olvashatta, akkor valószínűleg a dolgozók és a csoportok listája érintett. Ha levelezési joga vagy Azure-szerepköre is volt, teljes körű vizsgálatra van szükség.

A cég még ellenőrzi, hogy más adat, integráció vagy rendszer érintett-e.

## Mit jelent ez a vállalkozásodnak

Ha a cégednél a Foxit Admin Console össze van kötve az Entrával, a Foxit ezeket a lépéseket javasolja:

1. Keress rá a belépési naplókban a 149.88.98.71 címre.
2. Vond vissza a Foxit egyszeri bejelentkezéséhez vagy címtár-szinkronjához létrehozott alkalmazás kulcsát, és a régi Foxit-kulcsokat is.
3. Állítsd le a címtár-szinkront, és ne hozz létre új kulcsot, amíg a Foxit nem jelzi, hogy lehet.
4. Nézd át az alkalmazás jogosultságait és tevékenységét, főleg december 31-ről.
5. Mentsd ki az audit- és belépési naplókat, mielőtt lejár a megőrzési idejük.

A kulcs törlése leállítja a címtár-szinkront. Az egyszeri bejelentkezés tovább működik, hacsak a vállalati alkalmazást is le nem tiltod.

Ha nem használsz Foxitot, akkor is jó alkalom ez arra, hogy összeírd a Microsoft-bérlődhöz kapcsolt külső alkalmazásokat. Mindegyiknek csak annyi jogot adj, amennyi kell, a kulcsoknak legyen lejárata, a használaton kívülieket pedig töröld. Kérdezd meg az informatikusodtól, ki kap riasztást, ha egy alkalmazás ismeretlen címről lép be, mert sok helyen csak az emberek fiókjait figyelik.

Forrás: [The Hacker News](https://thehackernews.com/2027/01/foxit-confirms-admin-console-breach.html), [Secure.com](https://www.secure.com/news/foxit-breach)
