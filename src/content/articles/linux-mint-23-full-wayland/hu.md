---
title: "Teljes Wayland-támogatást kap a Linux Mint 23"
description: "A Wayland már nem kísérleti, az X11 mellette továbbra is támogatott marad."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók, asztali környezet]
date: 2026-07-08 19:15
---

A Linux Mint 23 teljes Wayland-támogatást kap. Clement Lefebvre, a projekt vezetője 2026. július 8-án a Linux Mint blog havi hírösszefoglalójában jelentette be, hogy a Cinnamon asztali környezet következő verziójában a Wayland már nem számít kísérletinek. Az OMG! Ubuntu még aznap beszámolt róla.

## Mindkét megjelenítő rendszer marad

A blogbejegyzés kulcsmondata szerint a Cinnamon következő verziójában az X11 és a Wayland is teljes támogatást kap. A Mint nem hagyja el az X11-et, azt a régebbi megjelenítő rendszert, amelyet a felhasználók többsége még használ. A Wayland egyenrangú lehetőséggé válik.

Arról még nincs döntés, melyik munkamenet lesz az alapértelmezett. Az OMG! Ubuntu szerint Lefebvre szeretné, ha a Wayland is szóba jöhetne erre a szerepre, de határidőt nem szabott. A Mint 23 2026 karácsonya körül jelenik meg.

## Mit javítottak

A Cinnamon 2023 óta kínál kísérleti Wayland-munkamenetet, de sok hiányossággal. A bejegyzés felsorolja az azóta elvégzett munkát:

- Az ablakok, kisalkalmazás-felugrók és helyi menük helyes elhelyezése.
- Fókuszlopás elleni védelem, így az új ablakok nem ragadják magukhoz váratlanul a billentyűzetet.
- Sok összeomlás javítása a Cinnamonban, a Muffin ablakkezelőben, a cinnamon-sessionben és az Xwaylandben.
- Jobb támogatás több monitorhoz és KVM-kapcsolókhoz.
- Hardveres gyorsítás és teljes HiDPI-támogatás.
- „Window Progress”, amely például a Nemo fájlmásolásának állását közvetlenül a panel gombján mutatja.
- A pkexec-kel rendszergazdaként indított alkalmazások natív Wayland-kliensként futnak.

További Cinnamon-változás az új cinnamon-list-windows parancs és a systemd grafikus munkamenet-céljának támogatása.

## További hírek

Ugyanez a bejegyzés egy súlyos biztonsági hibáról is beszámolt a Mint frissítéskezelőjében, CVE-2026-59159 azonosítóval. A javítások három héttel korábban jelentek meg a Mint és az LMDE összes támogatott és már nem támogatott kiadásához. A projekt javította a rendszerszintű SSH-kulcstartó támogatását és az ujjlenyomatos bejelentkezést a Slick Greeter bejelentkező képernyőn, ahol most elég megérinteni az olvasót.

## Miért fontos

A Wayland ma már alapértelmezett az Ubuntun, a Fedorán és a legtöbb nagy asztali környezetben, az X11 fejlesztése pedig egyre lassul. A Mint az utolsó nagy disztribúciók egyike volt, ahol csak az X11 kapott teljes támogatást. Azzal, hogy a Wayland teljes értékű választássá válik, a Mint felhasználói hozzáférnek például a jobb HiDPI-skálázáshoz és a gördülékenyebb többmonitoros beállításokhoz, anélkül hogy bárkit váltásra kényszerítenének, mielőtt készen áll.

Erről írt még a [Linux Mint blog](https://blog.linuxmint.com/?p=5046).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/linux-mint-wayland-fully-supported), 2026. július 8.
