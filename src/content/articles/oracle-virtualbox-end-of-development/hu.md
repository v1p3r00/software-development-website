---
title: "Úgy tűnik, leáll az Oracle VirtualBox fejlesztése"
description: "Kulcsfejlesztők hagyták el az Oracle-t, szeptember óta csak karbantartási commitok érkeznek, és egy régi fejlesztő szerint a csapat elvesztette a hozzáférést a tárolóhoz."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, virtualizáció]
date: 2026-12-17 07:41
image: /articles/oracle-virtualbox-end-of-development/share-hu.jpg
---

Az Oracle VirtualBox, az egyik legismertebb ingyenes asztali virtualizációs eszköz fejlesztése a végéhez közeledhet. A Phoronix hétfőn, december 14-én arról írt, hogy kulcsfejlesztők távoztak az Oracle-től, szeptember vége óta erősen visszaesett a kódaktivitás, és egy régi csapattag szerint a projektet karbantartó emberek már nem tudják frissíteni a hivatalos tárolót. Az Oracle nem tett hivatalos bejelentést a termék jövőjéről.

A VirtualBox Windows, macOS és Linux gazdagépeken futtat virtuális gépeket, és sok fejlesztő, diák és kisebb IT-csapat használja. A 7.2-es verzió jelenleg a 7.2.22-es javítókiadásnál tart.

## Mit mutatnak a jelek

A legegyértelműbb jelzés egy [Flathub pull requestben](https://github.com/flathub/flathub/pull/6985) érkezett, amely a VirtualBox linuxos csomagolásáról szól. Klaus Espenlaub, a projekt régi fejlesztője ott azt írta, hogy egyik megjelölt ember sem tudja már frissíteni a hivatalos VirtualBox tárolót.

Ugyanebben a szálban egy frissen létrehozott GitHub-fiók azt állította, hogy az Oracle elbocsátotta a teljes fejlesztőcsapatot és felhagyott a projekttel. Ez névtelen forrásból származik, és sem a Phoronix, sem az Oracle nem erősítette meg.

A projekt [nyilvános Git-története](https://github.com/VirtualBox/virtualbox/commits/main) is lassulást mutat. Szeptember vége, vagyis az Oracle harmadik negyedévének zárása után a commitok száma erősen visszaesett. Azóta főleg karbantartási változtatások érkeznek, például a csomagolt könyvtárak frissítése, többnyire egyetlen embertől.

## Távoztak a kulcsemberek

A Phoronix LinkedIn-profilokra is hivatkozik. Knut St. Osmundsen, aki 2002 óta, még az InnoTek idejéből a VirtualBox gazdája és architektusa volt, nagyjából 24 év után októberben távozott az Oracle-től, és most egy biztonsági cégnél dolgozik. Vadim G., aki a VirtualBox kernelmoduljaiért felelt, főleg Linux fókusszal, több mint öt év után novemberben távozott. Több más Oracle VirtualBox fejlesztő is „open to work” állapotra állította a profilját.

## Évek óta veszít a súlyából

A VirtualBox már egy ideje nyomás alatt van. Linuxon a KVM lett a fő virtualizációs megoldás, a jobb nyílt forráskódú GPU-támogatás pedig elvette a VirtualBox korábbi előnyeinek egy részét. Michael Larabel, a Phoronix szerzője szerint a kilátások nem túl fényesek. Larabel úgy véli, az Oracle vagy megszünteti a terméket, vagy hosszú távú karbantartási módban tartja a vállalati ügyfelek kedvéért, ahogy a Solarisszal is tette. Ez feltételezés, nem az Oracle álláspontja.

A VirtualBox alapcsomagja GPL licencű nyílt forráskód, így maga a kód nem tűnik el. Hogy egy közösségi fork átveszi-e, egyelőre nyitott kérdés.

## Mit jelent ez a vállalkozásodnak

- Készíts listát arról, hol használod a VirtualBoxot: fejlesztői laptopokon, oktatótermekben, Vagrant-környezetekben, tesztkörnyezetekben és régi virtuális appliance-oknál.
- Nem kell pánikolni. A meglévő telepítések tovább működnek, de kevesebb javításra, lassabb új operációsrendszer-támogatásra és esetleges biztonsági résekre számíts.
- Teszteld most az alternatívákat. Linuxon a KVM virt-managerrel vagy GNOME Boxes-szal a kézenfekvő választás, Windowson ott a beépített Hyper-V. A VMware Workstation és Macen a Parallels is szóba jöhet.
- Ha Oracle támogatási szerződésed fedi a VirtualBoxot, kérdezd meg közvetlenül az Oracle-t a terveiről és a támogatási határidőkről.

Forrás: [Phoronix](https://www.phoronix.com/news/Oracle-VirtualBox-Apparent-End), [Flathub a GitHubon](https://github.com/flathub/flathub/pull/6985#issuecomment-7242161088)
