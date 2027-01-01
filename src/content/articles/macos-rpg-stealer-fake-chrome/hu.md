---
title: "Chrome-frissítésnek álcázza magát Maceken az RPG Stealer, és a belépett fiókokat is eléri"
description: "A Jamf olyan maces kártevőt talált, amely jelszavakat, kriptotárcákat és fejlesztői kulcsokat lop. Terminálba beillesztett paranccsal indul. Így kerülheted el."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini asztali számítógép"
coverCredit: "Fotó: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-hírek, security]
date: 2027-01-01 07:01
image: /articles/macos-rpg-stealer-fake-chrome/share-hu.jpg
---

Új maces kártevőt írt le a Jamf biztonsági cég, amely a Google Chrome frissítésének adja ki magát. Az RPG Stealer jelszavakat, sütiket, kriptotárcákat és fejlesztői kulcsokat gyűjt, és távoli irányítást ad a támadónak a gép felett. A Jamf Threat Labs 2026. december 29-én tette közzé az elemzését, amelyről a The Hacker News is beszámolt.

A kártevő nem a macOS vagy a Chrome hibáján át jut be. Az áldozatot veszik rá, hogy maga indítsa el.

## Egyetlen beillesztett parancs is elég

A módszer neve ClickFix. Egy oldal vagy üzenet arra kéri a felhasználót, hogy másoljon ki egy parancsot, és illessze be a Terminálba, például egy állítólagos hiba megoldására. A parancs a háttérben letölti és elindítja a kártevőt.

Az így letöltött fájl nem kapja meg azt a karanténjelölést, amelyet a böngésző tesz a letöltésekre. Ezért a Gatekeeper, a macOS letöltött programokat ellenőrző funkciója meg sem vizsgálja.

A programot ráadásul egy cégnévre kiállított, érvényes Apple fejlesztői azonosítóval írták alá. A Jamf jelentette ezt, az Apple pedig visszavonta a tanúsítványt. A tanúsítvány december 7-től volt érvényes, az első minta 11 nappal később jutott el a gyanús fájlokat ellenőrző VirusTotalra.

## Hamis ablakok kérik el a többit

Futás közben a kártevő több meggyőző ablakot is megjelenít:

- Az egyik szerint a Google Chrome biztonsági frissítésre szorul. macOS 27-en és újabb rendszeren a teljes lemezhozzáférés beállításához küldi a felhasználót.
- Egy hamis rendszerablak a Mac jelszavát kéri, és azt is ellenőrzi, hogy helyes-e.
- A Ledger Live és a Trezor Suite utánzata a kriptotárca 24 szavas helyreállító kifejezését kéri.

## Mit visz el

A Jamf szerint a célpontok között vannak a böngészőben tárolt jelszavak és sütik, a macOS kulcskarikája, a jelszókezelők, az Apple Jegyzetek, valamint olyan üzenetküldők, mint a Telegram, a Signal, a WhatsApp és a Slack. Keresi az SSH-kulcsokat, a felhős belépéseket, az AI-kódolóeszközök hozzáférési tokenjeit és a kétlépcsős azonosítás tartalék kódjait tartalmazó fájlokat is.

A támadó rejtett böngészőt nyithat az áldozat profiljának másolatával. A weboldalak ilyenkor már bejelentkezett munkamenetet látnak, ezért lehet, hogy nem kérnek újra jelszót vagy második lépcsőt.

Egy rendszerszolgáltatásnak álcázott második program minden leállítás után újraindítja a kártevőt. A Jamf nem nevez meg elkövetőt. A vezérlőpult orosz nyelvű, de a jelentés nem köti ismert csoporthoz.

## Mit jelent ez a vállalkozásodnak

Egyetlen fertőzött Mac a cég felhős fiókjait, forráskódját és ügyfélüzeneteit is veszélybe sodorhatja. Így csökkentheted a kockázatot:

- **Soha ne illessz be weboldalról vagy üzenetből származó parancsot a Terminálba.** Szólj erről mindenkinek a csapatban, azoknak is, akik nem programoznak.
- **A Chrome-ot csak a Chrome-ból frissítsd.** Nyisd meg a menüt, majd a Súgó alatt a Google Chrome névjegyét. Frissítéshez soha nem kell teljes lemezhozzáférés.
- **A helyreállító kifejezést ne írd be a gépbe.** Egy valódi hardvertárca nem kéri, hogy Macen gépeld be.
- **Ne tárold sima fájlban a tartalék kódokat** a Dokumentumok vagy a Letöltések mappában.

Fertőzés gyanúja esetén válaszd le a Macet a hálózatról, és kérj szakértői segítséget. Másik, tiszta eszközről cserélj jelszót, és léptess ki minden aktív munkamenetet, mert az új jelszó nem mindig szünteti meg az ellopottat. Cseréld le az SSH-kulcsokat és a felhős tokeneket, nézd át a belépési naplókat, az érintett tárcákból pedig vidd át a pénzt egy újba.

Forrás: [Jamf Threat Labs](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/), [The Hacker News](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)
