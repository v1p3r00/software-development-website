---
title: "Új Vulkan-futtatókörnyezetet javasol a Mesának a Collaborás Faith Ekstrand, egyfajta „Gallium for Vulkant”"
description: "Faith Ekstrand szerint a Mesa Vulkan-futtatókörnyezete tele van rétegsértésekkel, ezért egy API és GPU-meghajtók közötti köztes rétegen kezdett dolgozni."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, vulkan]
date: 2026-12-19 07:06
image: /articles/vulkan-runtime-mesa-proposal/share-hu.jpg
---

Faith Ekstrand, a Collabora Mesa-grafikus fejlesztője amellett érvel, hogy ideje új Vulkan-futtatókörnyezetet (runtime) építeni a Mesához, a legtöbb Linux-rendszeren használt nyílt forráskódú grafikus csomaghoz. A 2026. december 16-án megjelent, „Is it time to build a new Vulkan runtime?” című blogbejegyzésében Ekstrand egy közös réteget javasol a Vulkan-alkalmazások és az egyes GPU-meghajtók közé, hasonlóan ahhoz, amit a Gallium végez az OpenGL esetében. A tervről a GamingOnLinux december 17-én számolt be. A munka elindult, de hosszú távú projektről van szó, a felhasználók számára a közeljövőben semmi nem változik.

## Hogyan jutott ide a Mesa

A Mesa 2015-ben kezdett Vulkan-meghajtókat írni, egy évvel a Vulkan 1.0 megjelenése előtt. A fejlesztők akkor megvitatták, hogy a Vulkan legyen-e „egy újabb Gallium state tracker”, és nemet mondtak rá. Ekstrand két okot említ: a Gallium és a Vulkan felépítése nem illett egymáshoz, és úgy gondolták, hogy a Vulkan annyira alacsony szintű lesz, hogy alig marad mit absztrahálni.

Ez utóbbi feltételezés nem igazolódott. A Vulkan az elmúlt évtizedben jóval összetettebbé vált. A Mesa ma Ekstrand szavaival „jelentős futtatókörnyezetet” tartalmaz, a Vulkan pipeline-ok és render passok teljes megvalósításával, amelyek shader objektumokra és dinamikus renderelésre épülnek. Az ablakrendszer-integráció tisztán a meghajtókon kívül él, a régebbi belépési pontokat az újabbakon keresztül valósítják meg, a közös segédfüggvények pedig olyan bővítmények grafikus állapotát kezelik, mint a VK_EXT_graphics_pipeline_library.

## Mi a gond a mostani felépítéssel

A probléma az, ahogyan ezek a részek összekapcsolódnak. Ekstrand szerint „a jelenlegi futtatókörnyezet rétegsértések zűrzavara”. A meghajtók olyanok, mint egy „klubszendvics, amelyben a futtatókörnyezet a kenyér”, és minden réteg feltételezésekkel él a többiről. Az alapobjektum-típust és a diszpécsertáblákat leszámítva a futtatókörnyezet minden eleme opcionális, így egyetlen kódrész sem számíthat arra, hogy egy adott elem jelen van.

A belépési pontok többségét még mindig maguk a meghajtók valósítják meg. Ez megakadályoz bizonyos hasznos közös megoldásokat. Ekstrand példája a YCbCr formátumok emulációja, amely azért nem kerülhet a futtatókörnyezetbe, mert „egy futtatókörnyezeti kép nem tartalmazhat több meghajtói képet”. Az eredmény a GamingOnLinux összefoglalója szerint a meghajtók közötti párhuzamos munka, és az, hogy nehezebb új Vulkan-funkciókat bevezetni.

## Milyen lenne az új futtatókörnyezet

A javaslat megfordítaná a szerkezetet, hogy a futtatókörnyezet „tisztán az API és a meghajtók között” helyezkedjen el. Minden elérhető belépési pont a futtatókörnyezetből jönne, és minden objektum egy meghajtóobjektummal alátámasztott futtatókörnyezeti objektum lenne. Mivel minden ezen a köztes rétegen halad át, a futtatókörnyezet útközben módosíthatná az állapotot. Az első változatok egyszerűen továbbíthatnák a hívásokat, a tényleges funkciók később érkeznének.

Ekstrand ezt „Gallium for Vulkannak” nevezi. Maga a Gallium továbbra sem alkalmas a feladatra, mert „ugyanazok az eltérések megvannak, és valószínűleg csak rosszabbak lettek”, de az OpenGL-ben betöltött szerepe a minta. A bejegyzés a Galliumot „a Mesa egyik legnagyobb értékének” nevezi.

## Lassú átállás

A Gallium története jól mutatja, mennyi időt vehet igénybe a váltás. A Gallium 2007 májusában került a Mesába, az Intel Iris Gallium-meghajtója pedig 2019 februárjában, nagyjából 12 évvel később érkezett. Ekstrand hasonlóan fokozatos átmenetre számít, és úgy véli, hogy a meglévő „klasszikus” Vulkan-meghajtók legalább 5-10 évig az új megoldás mellett is használatban maradnak. A bejegyzés nem nevezi meg, mely meghajtók válthatnának elsőként.

A tervet az idei X.Org Developer's Conference-en mutatták be, ott kezdődtek a megbeszélések is. Ekstrand „komolyan” nekilátott a munkának, és arra számít, hogy egy ideig egyedül dolgozik rajta. A fejlesztés nyilvánosan zajlik majd, az NVK-meghajtó példáját követve, a következő blogbejegyzés pedig az új futtatókörnyezet tervezési elveiről szól.

## Mit jelent ez a vállalkozásodnak

Azoknak a cégeknek, amelyek Mesa-meghajtókkal szállítanak linuxos asztali gépeket, kézi konzolokat vagy beágyazott eszközöket, ezzel egyelőre nem kell tervezniük. Hosszabb távon egy közös Vulkan-réteg gyorsabb támogatást hozhat az új Vulkan-funkciókhoz a különböző gyártóknál, kevesebb meghajtóspecifikus hibát és jobb kompatibilitást a régebbi játékokkal és alkalmazásokkal. A saját Mesa-meghajtót karbantartó vagy upstream fejlesztésben részt vevő csapatoknak érdemes már most követniük a tervezési vitát, mert ez határozza meg, hogyan írják a meghajtókat a következő évtizedben.

Forrás: [Collabora](https://www.collabora.com/news-and-blog/blog/2026/12/16/is-it-time-to-build-a-new-vulkan-runtime/), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/faith-ekstrand-of-collabora-thinks-its-time-for-a-new-vulkan-runtime-for-gpu-drivers/)
