---
title: "Megjelent a Linux Mint 27 'Adrien', Ubuntu 26.04 alappal és teljes Wayland-támogatással"
description: "Az új Mint Ubuntu 26.04 LTS-re és Linux 7.0-ra épül, a Cinnamon 6.8 teljesen támogatja a Waylandet, a frissítések 2031-ig járnak."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, nyílt forráskód, linux-mint]
date: 2026-12-20 07:45
image: /articles/linux-mint-27-released/share-hu.jpg
---

A Linux Mint projekt december 18-án kiadta a Linux Mint 27-et, amelynek kódneve "Adrien". A népszerű asztali disztribúció új főverziója Ubuntu 26.04 LTS alapra költözött, a Linux 7.0 kernelt használja, és a Cinnamon 6.8 asztali környezettel érkezik, amely már teljes mértékben támogatja a Waylandet. A hosszú támogatású alapnak köszönhetően a kiadást 2031-ig karbantartják.

Ez már a végleges kiadás, a fejlesztési ciklus korábbi szakaszában nyilvános béta előzte meg. A letöltések és a teljes kiadási megjegyzések a Linux Mint hivatalos blogján érhetők el.

## Új alap két év után

A Linux Mint fő kiadásai az Ubuntu LTS csomagjaira épülnek. A Phoronix szerint a 27-es verzió a korábbi Mint 22.x kiadások "öregedő Ubuntu 24.04 LTS alapját" váltja le. Az Ubuntu 26.04 LTS újabb meghajtókat, könyvtárakat és fejlesztőeszközöket hoz, a Linux 7.0 kernel pedig jobban kezeli a friss hardvereket.

A GamingOnLinux összefoglalója szerint a kiadás az Ubuntu LTS alapnak köszönhetően 2031-ig kap támogatást. Azoknak a felhasználóknak és szervezeteknek, amelyek sok gépen használják a Mintet, ez nagyjából öt év frissítést jelent nagy verzióváltás nélkül.

## A Wayland végre teljes értékű

A Cinnamon asztal legnagyobb változása a Wayland. A GamingOnLinux úgy fogalmaz, hogy a Wayland mostantól teljesen támogatott a Cinnamon környezetben. A Cinnamon 6.8 Wayland alatt is tud 3D-gyorsítást, HiDPI-t és tört arányú skálázást. A hardveres gyorsítás a natív Wayland és az XWayland alkalmazásokra is kiterjed, NVIDIA grafikus kártyákon is. Javult a többmonitoros munka és a KVM-kapcsolók kezelése.

A képernyővédőt és a zárolási képernyőt újraírták, így Waylanden és X11-en is működnek. A touchpad- és érintőképernyős gesztusok fejlődtek, és animációkat is kaptak. A GamingOnLinux cikke alatti hozzászólók szerint a HDR egyelőre nem támogatott.

## Új alkalmazások és eszközök

A Mint 27 több saját fejlesztésű új programmal érkezik:

- Superlight, egy rendszerfigyelő, amely a GPU, a CPU, a memória, a hőmérséklet és a ventilátorfordulat adatait mutatja, és azt is, mennyi helyet foglalnak a Steam-játékok és a Flatpak-csomagok.
- Clockenstein, naptár és ébresztő Google Naptár- és CalDAV-támogatással, valamint egy külön Clocks nevű eszköz az ébresztőkhöz.
- Új terminálemulátor testreszabható fülekkel és könyvjelzőkkel.
- Unfold archívumkezelő, Xepub e-könyv-olvasó és az újratervezett Thingy dokumentumkönyvtár.
- Új képernyőkép-készítő monitoronkénti rögzítéssel és vágással.

A rendszer kernelkezelőt is kapott, amelyben választható a kernelsorozat, a régi kernelek automatikusan törölhetők, és egyes kernelek védetté tehetők. A rendszerszintű környezeti változók grafikus felületen állíthatók. Támogatott a hibernálás, a hibrid alvás és az alvás utáni hibernálás. A Nemo fájlkezelő gyorsabban vált mappát, előnézetet mutat a médiafájlokról, jobban keres és visszaállítja a füleket, a cserélhető meghajtókra másolásnál pedig pontosabb a folyamatjelző.

További újdonság a WPA3, az OWE és a környezeti fényérzékelő támogatása, a jobb ujjlenyomatos bejelentkezés, a szüneteltethető automatikus Timeshift-pillanatképek, a monitoronkénti háttérkép és az alkalmazásonként állítható értesítések. Az új Live Installer váltja az évek óta használt Ubiquityt.

## Mit jelent ez a vállalkozásodnak

Azok a cégek, amelyek irodai gépeken vagy fejlesztői laptopokon Linux Mintet futtatnak, 2031-ig támogatott platformot kapnak friss kernellel és meghajtókkal. A Cinnamon teljes Wayland-támogatása megszünteti az X11-en maradás egyik utolsó okát, a jobb HiDPI és tört skálázás pedig a modern laptopokon és monitorokon segít. Széles bevezetés előtt érdemes Wayland alatt kipróbálni a kritikus alkalmazásokat, a távoli asztali eszközöket és a képernyőmegosztást, mert ezek másként viselkedhetnek, mint X11-en. Meglévő telepítéseknél jobb megvárni a Mint csapat hivatalos frissítési útmutatóját, mint kézzel frissíteni.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-Mint-27-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/linux-mint-27-adrien-released-with-full-wayland-support/)
