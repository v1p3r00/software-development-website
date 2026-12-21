---
title: "Apps Lab érkezett a Googlebookokra: egykattintásos áruház linuxos asztali programokhoz"
description: "A Googlebook decemberi frissítése hozza az Apps Labot, egy kísérleti katalógust több mint 100 linuxos programmal, köztük a GIMP-pel, a Blenderrel és a LibreOffice-szal."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, kütyük, googlebook]
date: 2026-12-21 07:11
image: /articles/googlebook-apps-lab-linux-apps/share-hu.jpg
---

Új módon futtathatók linuxos asztali programok a Googlebook laptopokon. A 2026. decemberi Googlebook-frissítéssel érkezett kísérleti Apps Lab funkció áruházszerű katalógusból telepít grafikus linuxos alkalmazásokat, terminál nélkül. A funkciót a múlt héten jelentették be a Redditen, a „Better Together” fejlesztésekkel együtt, az Android Authority december 17-én, a 9to5Google vasárnap, december 20-án írt róla.

A Googlebook a Google Androidra épülő laptopplatformja. Eddig linuxos szoftvert ezeken a gépeken csak a Linux Terminallal lehetett futtatni, amelyet a Google elsősorban parancssori és ügynökalapú fejlesztési munkára tervezett.

## Hogyan működik az Apps Lab

Az Apps Lab az első kísérlet az új Googlebook Labs részben. A bekapcsoláshoz a decemberi frissítés kell, a CL3B.260622.301.R2 vagy újabb build, majd a Beállítások, Rendszer, Speciális, Googlebook Labs menüpontban kell bekapcsolni az Apps Labot. Az Android Authority szerint a telepítés öt-tíz percig tart, és nagyjából 230 MB-ot tölt le. Ezután az Apps Lab automatikusan feltelepít egy Debian 13 környezetet. Az Apps Lab megnyitása után a Get started, majd az Install Linux gombra kell koppintani, átnézni a jogosultságokat, a katalógus pedig a Discover lapon böngészhető. Ha a Labs menüpont hiányzik a Beállításokból, az Android Authority szerint előbb újra kell indítani a gépet. Külön regisztráció nem kell.

A katalógus több mint 100 ajánlott programot kínál, amelyek néhány kattintással telepíthetők. Az Android Authority tesztjében 116-ot számolt meg. Köztük van a GIMP, a Blender, a LibreOffice, a Kdenlive, a Shotcut, az Audacity és a Spotify asztali változata. A programok átméretezhető ablakokban nyílnak meg az androidos alkalmazások mellett. A másolás-beillesztés és a fogd és vidd működik a kettő között, az értesítések az androidosakkal együtt jelennek meg, a linuxos programok pedig elérik a Letöltések, a Dokumentumok és a Képek mappát. A 9to5Google hozzáteszi, hogy az Apps Labban teljes értékű terminál, a Fájlok alkalmazással való integráció, alkalmazásonkénti méretezés és jogosultságkezelés is van.

## Döcögős részek

A Google lapkakészlettől függő „döcögős részekre” figyelmeztet. Az Intel-alapú gépek csak x86_64-es, a Snapdragon-alapúak csak ARM64-es programokat futtatnak. GPU-gyorsítás mindkettőn van. A 9to5Google szerint a Steam sok felhasználónál nem működik, és az USB-eszközök átadása sem támogatott még. Az Apps Lab felügyelt vagy szülői felügyelet alatt álló fiókkal nem működik, és Dockert sem kínál, az a Linux Terminal funkciója marad. Az Android Authority azt írja, hogy a Google kifejezetten azt tanácsolja, ne bízzanak kritikus munkát az Apps Labra.

Az Apps Lab nem váltja le a meglévő Linux Terminalt, amelyet a Google elmondása szerint tovább fejleszt. Ben Schoon, a 9to5Google szerzője üdvözlendő, de régóta esedékes újításnak nevezi a funkciót, és szerinte a telepítés natívabbnak érződik, mint a Chromebookok csak terminálos módszere.

## Mit jelent ez neked

- Ha Googlebookod van, a decemberi frissítés használhatóbb munkagéppé teszi. A GIMP-es fotószerkesztéshez, a Kdenlive-os vágáshoz vagy a LibreOffice-os irodai munkához már nem kellenek terminálparancsok.
- Mielőtt egy adott programra számítasz, nézd meg, milyen chip van a gépedben. A csak x86-ra fordított szoftver nem fut Snapdragon-alapú Googlebookon.
- Kezeld kísérletként az Apps Labot. Készíts mentést, és ne tegyél át rá kritikus munkafolyamatot, amíg a Google le nem veszi róla a Labs címkét.
- A felügyelt fiókkal használt munkahelyi és iskolai gépek egyelőre nem kapják meg a funkciót.

Forrás: [9to5Google](https://9to5google.com/2026/12/20/googlebook-linux-apps-lab-feature/), [Android Authority](https://androidauthority.com/googlebooks-apps-lab-linux-3747898)
