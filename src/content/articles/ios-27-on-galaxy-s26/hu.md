---
title: "Emulátor és root nélkül fut az iOS 27 egy Samsung Galaxy S26-on az iDroid alkalmazással"
description: "A nyílt forráskódú iDroid alkalmazásként indítja el az iOS 27-et androidos telefonokon. A Kamera működik, az iCloud és az App Store viszont nem."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Különböző operációs rendszereket futtató okostelefonok"
coverCredit: "Fotó: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-hírek, reverse-engineering, apple, android]
date: 2026-12-23 07:37
image: /articles/ios-27-on-galaxy-s26/share-hu.jpg
---

Egy Samsung Galaxy S26-on is elindítható az Apple iOS 27 rendszere, mégpedig úgy, mintha egyszerű androidos alkalmazás volna. Filipe Esposito, a Macworld szerzője próbálta ki a telefonon az iDroid nevű nyílt forráskódú projektet, az eredményről a 9to5Mac december 22-én számolt be. Nem kell hozzá emulátor, egyedi ROM vagy root, de több Apple-szolgáltatás nem működik.

## Hogyan működik az iDroid

A projekt leírása szerint az iDroid az iOS módosítatlan példányát futtatja közvetlenül a telefon arm64-es processzorán. Az iPhone-ok és az androidos telefonok is ezt az architektúrát használják, ezért az utasításokat nem kell emulálni.

Egy androidos telefonon az Apple XNU kernele hiányzik, vagyis az operációs rendszer magja. Ezt az iDroidban egy ikernel nevű kis program helyettesíti. Elfogja azokat a kéréseket, amelyeket az iOS a kernelnek küld, és válaszol rájuk. A támogatott grafikus chipeken az Apple Metal felületének parancsait az Androidon használt Vulkanra fordítja le. A leírás hangsúlyozza, hogy sem processzoremuláció, sem hipervizor nincs a rendszerben.

Esposito szerint az alkalmazás mesterséges intelligenciával fordítja le az iOS kódját. A projekt leírása nem említ MI-t, így nem világos, pontosan mi a szerepe.

## Mi működik, és mi nem

Az iOS a Galaxy S26-on iPhone 14-ként azonosítja a készüléket. Esposito tapasztalata szerint a legtöbb dolog működik, az Apple saját Kamera alkalmazásában még a telefon kamerái között is lehet váltani. Az iDroid bezárása után visszakerülsz az Androidra.

A legfontosabb korlátok:

- az iCloud nem működik
- az App Store Apple-fiókkal sem használható
- nincs zárolási képernyő
- az App Store-ból letöltött, titkosított alkalmazások nem futnak, csak titkosítatlan alkalmazásfájlokat lehet telepíteni

A fejlesztők is azt írják, hogy a munka még tart, és hiányzó funkciókra, csiszolatlan részekre kell számítani.

## Milyen telefon kell hozzá

Az iDroid arm64-es androidos telefont kér, legalább 6 GB memóriával, de inkább 8 GB-tal. Szabad tárhelyből 50 GB szükséges. A használható grafikához Android 11 vagy újabb rendszer és támogatott grafikus chip kell. Ha ez nincs meg, a processzor rajzolja a képet, ami lassú.

Az első indítás néhány percig tart. Utána a leírás szerint egy percen belül megjelenik a kezdőképernyő. A közzétett változat az iPhone 14-hez készült iOS 27.2.1-et használja.

## A jogi háttér

A projekt állítása szerint a kódtárban nincs sem Apple-firmware, sem Apple-kód. Az alkalmazás a beállításkor az Apple szervereiről tölti le a rendszert. A leírás arra is figyelmeztet, hogy a firmware használatára az Apple licence vonatkozik, és ennek betartása a felhasználó felelőssége. Az iDroid független az Apple-től és a Google-től. A 9to5Mac cikkében nem szerepel az Apple reakciója.

## Mit jelent ez neked

Az iDroid egyelőre kíváncsi felhasználóknak való kísérlet. iCloud és App Store nélkül nem váltja ki az iPhone-t. Ha kipróbálnád, használj egy tartalék telefont, és ne tarts rajta fontos adatot. Csak a projekt saját GitHub-oldaláról töltsd le, mert az ilyen népszerű projekteknek gyakran hamis másolatai is megjelennek.

Ha alkalmazást fejlesztesz, továbbra is valódi iPhone-on tesztelj. A helyettesítő kernel és a lefordított grafika másképp viselkedhet, mint az Apple hardvere.

Források: [9to5Mac](https://9to5mac.com/2026/12/22/ios-27-running-on-a-samsung-galaxy-s26-without-an-emulator/), [Az iDroid leírása a GitHubon](https://raw.githubusercontent.com/tiann/iDroid/main/README.md)
