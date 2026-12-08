---
title: "Alapból bekapcsolja az Intel Nova Lake P grafikáját a Linux 7.5"
description: "Az Xe3P grafikához már nem kell a force_probe kapcsoló, ahogy a Nova Lake S-nél a Linux 7.3 óta."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, kernel, hardver]
date: 2026-12-04 20:45
---

A Linux 7.5 alapból bekapcsolja az Intel Nova Lake P processzorainak integrált grafikáját, anélkül a külön kernelkapcsoló nélkül, amelyre a kísérleti hardvernek általában szüksége van. A ciklus drm-xe-next beolvasztási kérelmének egyik javítása eltávolítja a chipek force_probe követelményét. A Phoronix szerzője, Michael Larabel 2026. december 4-én írt róla.

## Mit jelent a force_probe

Amikor az Intel új GPU támogatását adja hozzá linuxos meghajtóihoz, a kód általában hónapokkal a hardver megjelenése előtt érkezik. Hogy ne okozzon gondot olyan rendszereken, ahol a támogatás még hiányos, a meghajtó nem kapcsolódik az új GPU-hoz, hacsak a felhasználó indításkor meg nem ad egy force_probe kapcsolót. A követelmény eltávolítása azt jelzi, hogy az Intel fejlesztői szerint a támogatás kész a hétköznapi felhasználóknak.

A Nova Lake P-re vonatkozó javítás üzenete szerint a grafika elég stabil ahhoz, hogy elhagyják a force_probe követelményt.

## Nova Lake P és Xe3P

A Nova Lake P az Intel Core Ultra Series 4 processzorainak mobil változata. Integrált grafikája Xe3P architektúrájú, és az Intel újabb Xe kernelmeghajtója kezeli, nem a régebbi i915. A Linux 7.3 már megtette ugyanezt az asztali Nova Lake S chipekkel, valamint az U, H és HX változatokkal, így a 7.5 a család fő tagjainál teljessé teszi az alapértelmezett támogatást.

Az Intel már „hamarosan érkező” termékként harangozza be a Core Ultra Series 4-et, és a chipek várhatóan januárban, a CES-en mutatkoznak be. Ha a Linux 7.5 a szokásos menetrend szerint jelenik meg, a Nova Lake P-s laptopok grafikája működni fog az ezt vagy újabb kernelt szállító disztribúciókban.

## A kérelem további változásai

A drm-xe-next kérelem további kerülőmegoldásokat és javításokat is hoz az Intel grafikájához. Egy külön drm-intel-gt-next kérelem javításokat és fejlesztéseket ad, főleg a nagy objektumok lefoglalásához és a foliók, vagyis a kernel memórialap-egységeinek kezeléséhez.

## Miért fontos

A linuxos felhasználóknak a korai és alapból bekapcsolt támogatás teszi azonnal használhatóvá az új laptopot. Korábban az új Intel-gépek tulajdonosainak néha kernelfrissítésre kellett várniuk, vagy indítási kapcsolókat kellett megadniuk a működő grafikához. Mivel a Nova Lake P a 7.5-ben alapból engedélyezett, a kerneleiket rendszeresen frissítő disztribúciók, például a Fedora és az Arch Linux a megjelenés körül támogathatják a chipeket, a hosszú támogatású kiadások pedig az újabb kernelek átvételével követik őket.

Forrás: [Phoronix](https://www.phoronix.com/news/Nova-Lake-P-Xe3P-Stable-7.5), 2026. december 4.
