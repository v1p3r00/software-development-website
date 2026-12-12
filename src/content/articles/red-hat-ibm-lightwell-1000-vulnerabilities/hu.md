---
title: "A Red Hat és az IBM szerint az AI-alapú Lightwell projekt már több mint 1000 új sebezhetőséget talált"
description: "A Red Hat és az IBM több mint 1000 korábban ismeretlen hibát talált és javított széles körben használt Java-csomagokban a Lightwell révén, októberben még 400-nál tartottak."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, red-hat, ibm]
date: 2026-12-12 07:36
image: /articles/red-hat-ibm-lightwell-1000-vulnerabilities/share-hu.jpg
---

A Red Hat és az IBM szerint az AI-alapú Lightwell kezdeményezésük már több mint 1000 korábban ismeretlen sebezhetőséget azonosított nyílt forráskódú szoftverekben, mindegyiket éles környezetben használt Java-csomagokban. A Phoronix által december 10-én, csütörtökön ismertetett szám több mint kétszerese az októberben bejelentett 400-nál is több sebezhetőségnek. A Red Hat egy blogbejegyzésben írt a munkáról „Mit tanított nekünk 1000 új sebezhetőség javítása az AI-alapú fenyegetések koráról” (What remediating 1000 novel vulnerabilities taught us about the era of AI-driven threats) címmel.

A Phoronix által idézett közlemény szerint a hibákat „azonosították, javították és becsomagolták aktív, éles Java-környezetek számára” (identified, remediated, and packaged for active production Java environments). Egyiknek sem volt CVE-azonosítója, és egyik sem szerepelt a hagyományos sebezhetőségi adatforrásokban, vagyis aki csak a szokásos szkennerekre hagyatkozik, nem láthatta őket.

## Mi az a Lightwell

A Lightwell a Red Hat nyílt forráskódú szoftverellátási lánc szolgáltatása. Ezen keresztül a Red Hat és az IBM eddig több mint 100 000 ellenőrzött Java- és Python-csomagot szállított. Az októberi bejelentés valós Java-kódra összpontosított, és az új mérföldkő is ezt folytatja.

Gunnar Hellekson, a Red Hat Lightwellért felelős alelnöke és ügyvezetője egy korábbi blogbejegyzésben „adattűzcsapként” írta le a szolgáltatást, amely „a nyílt forráskódú biztonsági javításokat nagy volumenű, valós idejű folyammá alakítja” (a data firehose, turning open source security fixes into a high-volume, real-time stream). Az ügyfelek aláírt binárisokat, forráskódot és szoftverösszetevő-listákat (SBOM) kapnak a meglévő eszközeikben. Egy későbbi szinten embargó alatt beküldhetnek új vagy verzióspecifikus sebezhetőségeket, és tanúsított, visszaportolt javítást kapnak régi vagy rögzített függőségekhez, például Java- vagy Python-könyvtárakhoz. Hellekson szerint egy ilyen szolgáltatással a tanúsított javítás akár 24 órán belül elérhető lehet, miközben egyes szervezeteknek hat-kilenc hónapba telik, mire egy javítás élesbe kerül.

## Nem trófea, mondják a cégek

A Red Hat inkább figyelmeztetésként, mint sikerként tálalja az 1000-es számot. „Ezt működési realitásvizsgálatként emeljük ki, nem trófeaként” (We highlight this as an operational reality check, not as a trophy moment), áll a közleményben. „Minden egyes hiba érett, széles körben használt Java-csomagokban rejtőzött” (Every single one of these flaws sat inside mature, widely deployed Java packages). A közlemény szerint ezek a csomagok éles banki rendszereket, telekommunikációs gerinchálózatokat és egészségügyi infrastruktúrát szolgálnak ki.

A számok mögötti üzenet az, hogy az AI-eszközök gyorsabban találnak hibákat érett kódban, mint ahogy a hagyományos bejelentési rendszer katalogizálni tudja őket. Ha a védekezők néhány hónap alatt több száz új hibát találnak, a hasonló eszközöket használó támadók is képesek erre.

Hellekson arra is figyelmeztetett, hogy a szolgáltatás önmagában nem csodaszer. „Egy clearinghouse szolgáltatás önmagában nem fogja varázsütésre rendbe tenni a biztonsági helyzetedet” (A clearinghouse service alone won't magically fix your security posture), írta, és szerinte a cégeknek a build- és kiadási folyamataikat is korszerűsíteniük kell.

## Mit jelent ez a vállalkozásodnak

Ha az alkalmazásaid Javán futnak, a legfontosabb tanulság: a tiszta sebezhetőségi szkennelés nem jelent tiszta függőségeket. A CVE-szám nélküli hibák láthatatlanok azoknak az eszközöknek, amelyek nyilvános adatforrásokkal vetnek össze. Gyakorlati lépések: tudd pontosan, milyen könyvtárverziókat szállítasz, vezess SBOM-ot az alkalmazásaidhoz, és rövidítsd le, mennyi idő alatt jut el egy javított függőség élesbe. A Red Hat adatai arra utalnak, hogy a javítások száma nőni fog, így aki ma hónapokig telepít egy javítást, egyre jobban lemarad. Ha vállalati Java- vagy Linux-előfizetésért fizetsz, kérdezd meg a szállítódat, hogyan kezeli azokat a sebezhetőségeket, amelyek sosem kapnak CVE-t.

Forrás: [Phoronix](https://www.phoronix.com/news/Red-Hat-1K-Plus-Vulnerabilities), [Red Hat](https://redhat.com/en/blog/lightwell-reality-check), [Red Hat sajtóközlemény](https://redhat.com/en/about/press-releases/ibm-and-red-hat-remediate-more-400-previously-unknown-open-source-vulnerabilities)
