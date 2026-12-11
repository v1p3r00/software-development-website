---
title: "A Redox OS Orbital asztala kezdeti Wayland-támogatást kapott, emellett memóriahiány-kezelést és rendszer-helyreállítást"
description: "A Rustban írt operációs rendszer novemberi jelentése szerint Wayland-alkalmazások futnak Orbital-ablakok mellett, és alapszintű OOM-kezelés is érkezett."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, nyílt forráskód]
date: 2026-12-11 07:01
image: /articles/redox-os-wayland-orbital/share-hu.jpg
---

A Rustban írt mikrokernel-alapú operációs rendszer, a Redox OS mostantól Wayland-alkalmazásokat is képes futtatni saját Orbital nevű asztali környezetén. A projekt novemberi havi jelentése, amelyet a Phoronix december 9-én, szerdán foglalt össze, kezdeti Wayland-támogatást hozott az Orbitalhoz, alapszintű memóriahiány-kezelést a kernelben és a rendszer-helyreállítás első változatát, mellette teljesítményjavításokat és egy sor hibajavítást.

A Redox több mint tíz éve fejlődik a nulláról épített, Unix-szerű rendszerként, saját mikrokernellel, saját C-könyvtárral (relibc), saját fájlrendszerrel (RedoxFS), valamint saját megjelenítőszerverrel és ablakkezelővel, az Orbitallal. A projekt minden hónapban "This Month in Redox" bejegyzést tesz közzé a honlapján, ennek fő pontjait a Phoronix rendszeresen összefoglalja.

## Wayland az Orbital mellett

A legfontosabb újdonság az, amit a jelentés kezdeti Wayland-támogatásnak nevez. A Phoronix szerint az Orbital-ablakok és a Wayland-ablakok mostantól egyetlen megjelenítőszerveren osztozhatnak szoftveres renderelés mellett, és a GTK3-as, illetve más Wayland-alkalmazások is futtathatók rajta.

Ez az év korábbi munkájára épül. Júniusban a projekt GTK3-háttérrendszert fejlesztett az Orbitalhoz, hogy javítsa a teljesítményt, csökkentse a hibákat és kiiktassa az X11-en keresztüli kerülőút terhét, emellett tört skálázást is kapott a HiDPI kijelzőkhöz. Erről a Phoronix júliusban írt. Azzal, hogy a Wayland-kliensek már közvetlenül futhatnak, a Redox elvben hozzáférhet a Waylandre készülő linuxos asztali szoftverek nagy kínálatához, bár a renderelés egyelőre szoftveres, így a grafikailag igényes programok nem lesznek gyorsak.

## Memória és helyreállítás

A második fontos változás az alapszintű memóriahiány-kezelés (OOM) a kernelben. A Phoronix megjegyzi, hogy az új kezelésnek még vannak korlátai, vagyis ez első lépés, nem kész funkció.

A harmadik a rendszer-helyreállítás kezdeti támogatása. Ha egy Redox-telepítés már nem indul el, a RedoxFS-partícióját fel tudod csatolni egy linuxos gépen, és onnan futtathatod rajta a Redox csomagkezelőjét és hasonló eszközöket. Így újratelepítés nélkül javíthatsz meg egy elromlott rendszert, ami alapkövetelmény minden olyan operációs rendszernél, amely valódi hardveren is futni akar.

## További novemberi változások

A jelentés szerint sokkal gyorsabb lett a POSIX poll hívás, amelyre sok hálózati és eseményvezérelt program támaszkodik. Kijavítottak kernelholtpontokat, a uutils alapeszközöket, vagyis a GNU coreutils Rustban újraírt változatát 0.13-as verzióra frissítették, és a rendszer kezdeti DNS-gyorsítótárat, valamint összeomlási memóriakép (crash dump) támogatást kapott. A Phoronix összefoglalója nem közöl mérési eredményeket a poll gyorsulásáról.

A Redoxnak mozgalmas éve volt. A korábbi havi jelentések szerint már Go-programok is futnak rajta, portolták a GIMP képszerkesztőt, kapott egy io_uringhoz hasonló API-t, NUMA-támogatást, és sokat javult a futása valódi hardveren. Júniusban a projekt támogatást nyert az NGI Zero Commons alapból és az NLnettől arra, hogy a Redox virtuális gépekben is fusson, azzal a céllal, hogy webszerverként és mikroszolgáltatás-futtatókörnyezetként használható legyen Rust-VMM vagy QEMU konténerekben.

## Mit jelent ez neked

A Redox még kísérleti rendszer, munkagépen nem váltja ki a Linuxot. Ha viszont érdekel a Rust rendszerprogramozás és az alternatív operációs rendszerek világa, a Wayland-támogatás gyakorlati mérföldkő: utat nyit a meglévő grafikus alkalmazások előtt anélkül, hogy mindegyiket külön Orbitalra kellene portolni. A teljes változáslista és a közreműködők neve a projekt redox-os.org oldalán található bejegyzésben olvasható.

Forrás: [Phoronix](https://www.phoronix.com/news/Redox-OS-November-2026), [Phoronix, júniusi jelentés](https://www.phoronix.com/news/Redox-OS-June-2026), [Redox OS](https://www.redox-os.org/news/this-month-261130/)
