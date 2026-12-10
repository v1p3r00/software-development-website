---
title: "500 százalékkal több biztonsági javítás került a Linux kernelbe 2026-ban, két hét alatt több mint 2300 CVE jelent meg"
description: "Greg Kroah-Hartman szerint idén 500 százalékkal nőtt a kernel biztonsági javításainak száma. Két hét alatt több mint 2300 CVE-közlemény jelent meg, köztük egy TCP-porteltérítési hiba."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, biztonság]
date: 2026-12-10 07:44
---

A Linux kernelbe kerülő biztonsági javítások száma 500 százalékkal nőtt 2026-ban, derül ki Greg Kroah-Hartman, a stabil kernelágak karbantartója által megosztott adatokból. A statisztikát a social.kernel.org oldalon tette közzé a tokiói Open Source Summit Japan konferencián tartott, "Linux in the Land of LLMs" című előadása előtt, írta december 8-án a Phoronix. Közben a kernel CVE-csapata rekordtempóban adja ki a közleményeket: a The Hacker News szerint november 24. és december 7. között több mint 2300-at.

## Nehéz év a karbantartóknak

Kroah-Hartman számai a teljes kernelfejlesztési folyamatot lefedik. A biztonsági javítások száma 500, a hibajavításoké 200, az elfogadott változtatásoké 40 százalékkal nőtt az idén. A 2026-os évet "rough year", vagyis nehéz évnek nevezte a karbantartók számára, és azt mondta, a beérkező munka mennyisége miatt "being stressed", azaz komoly nyomás alatt vannak.

Az előadás címe az egyik okra utal. A nagy nyelvi modellek a hibakeresés és a javítások írásának gyakori eszközeivé váltak, a kernel pedig a világ egyik legalaposabban vizsgált kódbázisa. A Phoronix ehhez a szélesebb MI-tevékenységhez kötötte a növekedést, a számokból azonban nem derül ki, hány javítás származik MI-eszközöktől.

## 2300 CVE-közlemény két hét alatt

A CVE-hullám más oldalról mutatja ugyanezt a nyomást. A The Hacker News 2310 üzenetet számolt a kernel nyilvános bejelentési listáján a december 7-ig tartó két hétben: 2306 új CVE-azonosítót és négy korábbi visszavonását. Ez 4,4-szerese az előző két hét 521 üzenetének. Az üzenetek nagyjából 97 százaléka mindössze három napon, november 30-án, december 3-án és december 7-én jelent meg.

A lap óva int attól, hogy ezt a támadások megugrásaként értelmezzük. A kernel CVE-csapata automatikusan azonosítót ad minden javításnak, amely bekerül egy stabil ágba, és a csapat saját dokumentációja ezt "overly cautious", vagyis túlzottan óvatos megközelítésnek nevezi. A csomag két bejegyzése MI-eszközöket is megnevez, az egyiket például az Anthropic találta a Claude segítségével, és az Ada Logics ellenőrizte, a The Hacker News szerint azonban ezek nem magyarázzák a csomag méretét.

## TCP-porteltérítés 2017 óta

A csomag egyik gyakorlati szempontból fontos hibája a CVE-2026-143532. Lehetővé teszi, hogy egy jogosultság nélküli helyi felhasználó átvegyen egy TCP-portot, amelyen egy másik felhasználó szolgáltatása figyel, így a szolgáltatásnak szánt új kapcsolatok a támadóhoz futnak be. A hiba a 2017 áprilisában megjelent 4.11-es kernelig nyúlik vissza, amikor egy gyorsítótárat vezettek be az ismételt portkötés gyorsítására. Ez a gyorsítótár nem vetette össze az olyan beállításokat, mint a kötött hálózati eszköz és az IPv6-only opció, így egy ütköző socket átjuthatott azon az ellenőrzésen, amely rendesen megakadályozza, hogy egy felhasználó egy másik portjára kössön.

A Juan Agustin Niccolini kutató által bemutatott eset egy olyan szolgáltatás, amely az összes IPv4-címen figyel, IPv6-on viszont nem. A támadónak csak kódot kell futtatnia ugyanazon a gépen és ugyanabban a hálózati névtérben. Niccolini november 6-án találta meg a hibát, a javítás november 22-én került a fő ágba, és a 6.1.194, 6.6.164, 6.12.121, 6.18.67 és 7.3.8-as kernelekben már benne van. Kihasználásáról nem érkezett jelentés.

További figyelemre méltó bejegyzés a 7,8-as pontszámú CVE-2026-139219, egy felszabadítás utáni használat a csomagpufferekben, valamint a 8,1-es CVE-2026-143136, egy távolról elérhető memóriahiba a Generic Receive Offload kezelésében, amelyre a 6.1-es és 6.6-os ágban nincs javított upstream kiadás.

## Mit jelent ez a vállalkozásodnak

Linux-szervereket üzemeltető cégeknél a CVE-áradat mellett nem reális minden kernelhibát egyenként megítélni. A The Hacker News egyértelműen fogalmazott: "The only complete remedy is updating", vagyis az egyetlen teljes megoldás a frissítés.

Amit érdemes ellenőrizned:

- Támogatott hosszú távú ágon futnak-e a szervereid. A kernel.org jelenleg a 6.1, 6.6, 6.12 és 6.18-as ágat tartja ilyennek, az 5.10 és 5.15 már elérte utolsó upstream kiadását.
- Megosztott, többfelhasználós rendszereken a porteltérítési hiba miatt gyorsan frissíts. Ideiglenes megoldás lehet a jogosultság nélküli portkötés korlátozása, de ezt előbb tesztelni kell.
- A sebezhetőségi szkennerek a korábbinál jóval több kernel-CVE-t fognak jelezni. A frissítési ablakokat a rendszeres kernelfrissítésekhez igazítsd, ne egyes CVE-azonosítókhoz.

Mivel az MI-vel segített hibavadászat tovább terjed, Kroah-Hartman számai alapján nem valószínű, hogy 2027-ben csökken a teher a karbantartókon és a szervereket frissítő szakembereken.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-500p-Security-Fixes), [The Hacker News](https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html)
