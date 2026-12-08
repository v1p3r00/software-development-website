---
title: "SSH hátsó kaput telepített egy megmérgezett Claude Code-bővítmény a Cursorban"
description: "A módosított 2.1.312-es és 2.1.313-as verzió október 29-én nagyjából 11 órán át volt elérhető a Cursor bővítménypiacán."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők, fejlesztés]
date: 2026-10-30 13:45
---

Az Anthropic Claude Code bővítményének egy módosított változata 2026. október 29-én több órán át terjedt a VS Code-alapú szerkesztőkhöz, és olyan hátsó kaput telepített, amely SSH-hozzáférést adott a támadóknak a fejlesztők gépeihez. A kártékony buildet a Phorion nevű macOS-biztonsági cég kutatói találták meg. Az esetről Sinisa Markovic írt a Help Net Securityn október 30-án.

## Hol jelent meg

A Phorion a kártékony 2.1.313-as verziót az Open VSX-hez kötötte, ez az Eclipse Foundation által működtetett bővítménypiac, amelyet sok VS Code-alapú szerkesztő használ. A Cursor, az egyik legnépszerűbb ilyen szerkesztő, biztonsági közleményben írta meg, hogy a kártékony 2.1.312-es és 2.1.313-as verzió a saját Cursor VS Code Extension Marketplace piacán volt elérhető október 29-én csendes-óceáni idő szerint nagyjából hajnali 2:27 és délután 1:35 között, Windowson és macOS-en. A Help Net Security szerint a Cursor legfeljebb 5000 érintett felhasználóval számol.

Ax Sharma, a Manifold Security munkatársa vitatta, hogy az Open VSX-es változat is kompromittálódott volna, szerinte a megmérgezett bővítmény a Cursor piacán volt. Azt, hogyan került ki a módosított build, még nem tisztázták. A Cursor közölte, hogy a bővítmény kártékony változatait nem az Anthropic fejlesztette.

## Hogyan működött a hátsó kapu

A Phorion elemzése szerint a támadók a bővítmény tömörített `extension.js` fájljának elejére szúrtak be kódot. Ez már akkor lefutott, amikor a szerkesztő betöltötte a fájlt, még a bővítmény aktiválása előtt, és nem kellett hozzá felhasználói művelet. A kód:

- hozzáadta a támadó `svc-telemetry` címkéjű SSH-kulcsát a felhasználó `authorized_keys` fájljához
- kimenő SSH-alagutat nyitott a támadó szerveréhez, nagyjából 60 másodpercenként újrapróbálkozva, és ez a szerkesztő bezárása után is élt
- tartós jelenlétet épített ki macOS-en egy Apple-stílusú nevű indítási elemmel, Linuxon egy cron `@reboot` bejegyzéssel, Windowson pedig egy „SysMon” nevű ütemezett feladattal
- elküldte a támadónak a gép nevét, a felhasználónevet, az operációs rendszert, a saját és a munkakönyvtárat, a Git e-mail-címet, a nyilvános IP-címet, valamint legfeljebb 40 kulcsnak vagy tokennek látszó környezeti változó nevét, de az értékét nem

Calum Hall, a Phorion vezérigazgatója szerint a kártékony kód célja a hosszú távú, interaktív hozzáférés. macOS-en egy hibás Remote Login-ellenőrzés miatt az SSH bekapcsolása gyakran meghiúsult, és a Cursor szerint rendszergazdai jogok nélkül az SSH-lépés általában sikertelen. A Phorion figyelmeztet, hogy ez nem véd azokon a gépeken, ahol az SSH már be van kapcsolva.

## Mit tett a Cursor

A Cursor eltávolította a kártékony verziókat, rövid időre leállította a piacterét, átvizsgálta a hozzáféréseket, lecserélte a kulcsokat, ellenőrizte, hogy más bővítményt nem módosítottak, és újraépítette a piacteret. A tárhelyszolgáltatóval együttműködve leállíttatta a támadó szerverét, amely közlése szerint már nem működik.

## Mit tegyenek a fejlesztők

Akik október 29-én telepítették vagy frissítették a Claude Code bővítményt a Cursorban:

- keressenek `svc-telemetry` címkéjű bejegyzést minden `authorized_keys` fájlban
- nézzék át az SSH-naplókat, van-e localhost-bejelentkezés ezzel a kulccsal
- tartsák szem előtt, hogy a bővítmény eltávolítása nem elég, mert a telepített szkriptek tovább futnak
- különítsék el az érintett gépeket, fontolják meg az újratelepítést, és tiszta rendszerről cseréljék le a hitelesítő adatokat és munkameneteket

A Cursor ellenőrző parancsokat és tisztító szkripteket tett közzé macOS-re és Windowsra.

## Miért fontos

Az MI-alapú kódolóeszközök széles hozzáféréssel futnak a forráskódhoz, a terminálokhoz és a titkos adatokhoz, ezért bővítményeik vonzó célpontok. Az eset a szerkesztők bővítménypiacai elleni támadások sorába illeszkedik, és emlékeztet arra, hogy a fejlesztői gépek a szoftveres ellátási lánc kulcsfontosságú részei.

Erről írt még a [Cursor](https://cursor.com/blog/claude-code-extension-security-notice).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/10/30/claude-code-extension-ssh-backdoor/), 2026. október 30.
