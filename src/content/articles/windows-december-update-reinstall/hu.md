---
title: "Microsoft: egyes gépeken nem települ a decemberi Windows 11 frissítés, akár újratelepítés is kellhet"
description: "A KB5135566 egyes Windows 11 24H2, 25H2 és 26H2 gépeken 0x800f081f hibával elakad. Ha az automatikus javítás nem segít, helyben újratelepítés jöhet."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, windows, microsoft]
date: 2026-12-19 07:35
image: /articles/windows-december-update-reinstall/share-hu.jpg
---

A Microsoft megerősítette, hogy a Windows 11 2026. decemberi biztonsági frissítése, a KB5135566 egyes gépeken 0x800f081f hibakóddal nem települ. Ha a Windows Update-en keresztül érkező automatikus javítás nem oldja meg a gondot, a felhasználóknak újra kell telepíteniük a Windows aktuális verzióját, hogy a frissítések ismét működjenek, írta december 17-én és 18-án a BleepingComputer és a Wccftech.

## Mi a probléma

A hiba a Windows 11 24H2-es és újabb verzióit érinti, vagyis a 25H2-t és a 26H2-t is. A Microsoft szerint egyes eszközökön a frissítés telepítése meghiúsul, és 0x800f081f hibakód jelenik meg. A WI1588828 azonosítójú szolgáltatási riasztás szerint a frissítés sikeresen letöltődhet, a telepítés viszont megszakad, néha 99 százaléknál.

A Microsoft szerint a probléma azokon a gépeken jelentkezhet, amelyekre 2026. október 28-án vagy azután kiadott Windows-frissítés került, például a KB5127936 jelű opcionális októberi előzetes frissítés. A cég azután ismerte el a hibát, hogy a felhasználók tömegesen jelezték a Microsoft Q&A fórumon és a Redditen.

## A megoldás: először automatikus javítás, utána újratelepítés

A Windows release health oldalon közzétett frissítésben a Microsoft azt írta, hogy az érintett eszközök a Windows Update-en keresztül érkező automatikus javítás után telepíthetik a decemberi csomagot. Egyes gépek így felhasználói beavatkozás nélkül rendbe jönnek. A Wccftech szerint a Microsoft enyhítettként jelölte meg a problémát, végleges javítás és ütemterv azonban még nincs.

Ha egy eszköz nem javul meg automatikusan, a Microsoft a „Hibák javítása a Windows Update használatával” helyreállítási lehetőséget ajánlja. Ez újratelepíti a Windows aktuális verzióját, a programokat, személyes fájlokat és beállításokat megtartva. A lépések:

1. Start, majd Gépház, Rendszer, Helyreállítás.
2. A „Hibák javítása a Windows Update használatával” résznél válaszd az „Újratelepítés most” gombot.

Ha az „Újratelepítés most” gomb nem jelenik meg, a Microsoft a Windows aktuális verziójának újratelepítéséről szóló támogatási cikkét ajánlja. A helyben végzett újratelepítés hosszú ideig tarthat. A BleepingComputer egyik olvasója, a Microsoft által meg nem erősített hozzászólásban, nagyjából háromórás javításról írt.

## Egy év frissítési gondokkal

Ez korántsem az első telepítési probléma a Windows 11 frissítéseivel 2026-ban. A BleepingComputer több esetet is felsorol: márciusban a Microsoft visszavonta a KB5079391 előzetes frissítést 0x80073712 hibák miatt. Májusban 0x800f0922 hibákkal járó telepítési gondokat javított a májusi biztonsági frissítésnél, a KB5089549-nél. Egy hónappal később egyes frissített 24H2 és 25H2 gépek nem tudták telepíteni a havi frissítéseket. Novemberben pedig a Microsoft megerősítette, hogy a novemberi biztonsági frissítések elakadnak azokon a rendszereken, amelyekre az októberi előzetes frissítés került.

## Mi várható

A Microsoft szerint egy későbbi Windows-frissítésben javítja a hibát. Addig a hibánál elakadt gépek nem kapják meg a decemberi biztonsági javításokat, így ki vannak téve az e hónapban befoltozott sérülékenységeknek.

## Mit jelent ez a vállalkozásodnak

- Nézd át a frissítési jelentésekben azokat a Windows 11 eszközöket, amelyek 0x800f081f hibát jeleznek, vagy nem telepítették a KB5135566-ot.
- Hagyj időt az automatikus javításnak, majd a továbbra is hibás gépeken használd az „Újratelepítés most” helyreállítást. Munkaidőn kívülre ütemezd, mert órákig tarthat.
- Különösen figyelj azokra a gépekre, amelyek megkapták a KB5127936 opcionális októberi előzetes frissítést. Érdemes megfontolni, hogy éles gépeken visszatartsd az opcionális előzetes frissítéseket.
- A javítás megérkezéséig kezeld frissítetlenként az elakadt gépeket, és ahol lehet, csökkentsd a kitettségüket.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-update-failures-may-require-a-windows-reinstall/), [Wccftech](https://wccftech.com/microsoft-says-some-windows-11-users-may-have-to-reinstall-the-operating-system-just-to-get-security-updates-working-again/)
