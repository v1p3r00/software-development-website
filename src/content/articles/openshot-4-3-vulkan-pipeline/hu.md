---
title: "Az OpenShot 4.3 minden videóeffektet Vulkan alapú GPU-s feldolgozásra tesz át Linuxon, macOS-en és Windowson"
description: "Az ingyenes videószerkesztő 35 effektje és 24 keverési módja Vulkanon fut a GPU-n, és érkezett GPU-s exportkódolás, GPU-vizsgáló és jobb HDR-kezelés."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, videókészítés, nyílt forráskód]
date: 2026-12-10 07:05
---

Megjelent az ingyenes, nyílt forráskódú OpenShot videószerkesztő 4.3-as verziója, amely Vulkan-gyorsítású videófeldolgozást kapott, és ez mind a 35 videóeffektre és mind a 24 klipkeverési módra kiterjed. A kiadás Linuxra, macOS-re és Windowsra érhető el. A projekt blogján december 4-én Jonathan Thomas, az OpenShot megalkotója jelentette be, a Phoronix december 8-án számolt be róla. A GPU-s feldolgozás mellett az új verzió GPU-s kódolást hoz az exporthoz, GPU-vizsgálót, GPU-gyorsítású képernyő- és webkamera-felvételt, valamint jobb HDR-kezelést.

„This is the version of OpenShot that existed in my mind when I started the project back in 2008" (Ez az OpenShot-nak az a változata, amely a fejemben élt, amikor 2008-ban elindítottam a projektet), írta Thomas a kiadási bejegyzésben.

## Mit változtat a Vulkan-feldolgozás

Az új feldolgozási lánccal az olyan műveletek, mint a színkorrekció, az elmosás, a maszkok, a ragyogás és a lencsecsillanás, a videókártyán futhatnak, anélkül hogy a képkockákat újra és újra vissza kellene másolni a rendszermemóriába, majd az eredményt ismét feltölteni. Az OpenShot ellenőrzi, hogy elérhető és indítható-e a Vulkan, ha nem, a CPU-ra vált vissza. A Beállítások, Teljesítmény menüpontban az „Automatic (Vulkan)" opciót kell választani, de kiválasztható az előnyben részesített GPU vagy egy CPU-s kompatibilitási mód is.

Vannak korlátok. A hangfeldolgozás a CPU-n marad. A kezdeti elemfeltöltés, a megváltozott feliratrétegek és a szoftveresen dekódolt felvételek továbbra is igényelhetnek másolást a CPU és a GPU memóriája között. Az elérhetőség a csomagtól, az illesztőprogramtól, a kodektől és a hardvertől is függ.

## A mérési eredmények

A fő állítás akár 71,4-szeres gyorsulás a CPU-s feldolgozáshoz képest. Ez a szám egyetlen effektből, a Lens Flare-ből származik 4K felbontásban: a CPU-n 160,09 ms egy képkocka, Vulkannal 2,24 ms. A 4K-ban mért 34 effekt medián gyorsulása nagyjából 24-szeres volt, az Audio Visualization 6,8-szorosától a 71,4-szeresig. Az Object Mask 57,6-szoros, a Glow 20,3-szoros gyorsulást ért el. A kis, 852 x 480-as előnézetben 1,3 és 5,2-szeres közötti volt a nyereség.

A tesztekhez a nyílt „Sprite Fright" film egy 4K H.264-es részletét használták egy AMD Ryzen 9 5900XT processzoros, NVIDIA RTX 5070 kártyás gépen. A projekt jelzi, hogy a méréseket több fejlesztési szakaszban gyűjtötték, az exportálási időt nem mérték, és az eredmények nem az előző, 4.1.1-es kiadással való összevetések. Az eredmény hardvertől, illesztőprogramtól, felvételtől és beállításoktól függően eltérhet.

## További újdonságok

- **GPU-vizsgáló:** az előnézet alatti GPU-jelzőkre kattintva látható a dekódolás, a renderelés, a megjelenítés és a kódolás, valamint hogy a képek hol mozognak a GPU és a CPU memóriája között.
- **GPU-s export:** az exportablak gyorsabban nyílik meg, új exportnál a rendelkezésre álló GPU-kódolót részesíti előnyben, és minden opciónál CPU- vagy GPU-jelölés látszik.
- **Felvétel:** a képernyő- és webkamera-felvétel alapértelmezés szerint GPU-s kódolást használ, ha elérhető.
- **HDR:** javítások a fakó HDR-videókra, nagyobb pontosság 10 bites felvételeknél, jobb HLG és HDR10 tónusleképezés SDR-re. Teljes HDR-szerkesztés és -export nincs a kiadásban.
- **Helyreállítás:** az új Repair Project eszköz külön helyreállított másolatot készít. A csapat szerint a felhasználók által beküldött, valódi sérült fájlokból álló tesztkészlet nagyjából 90%-át sikerült helyreállítani. Egy nagy szintetikus projektben az automatikus mentés 4,1 másodpercről 0,63-ra gyorsult.
- **Szerkesztés:** Distort effekt szerkeszthető 4x4-es ráccsal, új mozgás-előbeállítások és két oktávig terjedő Pitch Shift hangeffekt.

Linuxon a Snap csomag Ubuntu 26.04-es alapra költözik, újabb FFmpeg-könyvtárakkal, natív Vulkan-dekódolással és -kódolással, alapértelmezés szerint natív Wayland-támogatással, de az X11 továbbra is működik. Windowson hordozható mód érkezett. A projekt emellett megerősítette a projektfájlok és a vágólap kezelését a nem biztonságos deszerializálás ellen.

## Mit jelent ez neked

A projekt által a 4.0.1 és 4.1.1 közötti verziókhoz gyűjtött felhasználói visszajelzésekben a sebesség és az előnézet volt a második leggyakoribb téma, 63 említéssel. Az összes effekt GPU-ra költöztetése éppen erre ad választ, feltéve hogy a gépeden működik a Vulkan-illesztő. Az új vizsgálóval az is könnyebben kideríthető, hogy egy lassú előnézetet a dekódolás, az effektek vagy a kódolás okoz. Ahogy a fejlesztők is jelzik, a gyorsulást effektenként, előnézetben mérték, ezért a saját projektjeid valódi exportidejét érdemes figyelni. Az OpenShot továbbra is ingyenes, és felhasználói adományokból működik.

Forrás: [OpenShot](https://www.openshot.org/blog/2026/12/04/openshot-4-3-vulkan-gpu-acceleration/), [Phoronix](https://www.phoronix.com/news/OpenShot-4.3)
