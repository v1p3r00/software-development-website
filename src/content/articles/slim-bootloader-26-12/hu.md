---
title: "Panther Lake és Wildcat Lake támogatást kapott az Intel Slim Bootloader 26.12, a projekt félévente ad ki új verziót"
description: "A Slim Bootloader 26.12 Panther Lake és Wildcat Lake támogatást, Clang-buildeket és biztonsági szigorításokat hoz, egy nappal az első, 26.06-os kiadás után."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Számítógép-alaplap közelről"
coverCredit: "Fotó: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-hírek, nyílt forráskód, intel, firmware]
date: 2026-12-19 07:00
image: /articles/slim-bootloader-26-12/share-hu.jpg
---

Az Intel kiadta a Slim Bootloader 26.12-t, nyílt forráskódú rendszerbetöltő firmware-ének új verzióját, amely támogatja a Core Ultra Series 3 néven árult Panther Lake és Wildcat Lake processzorokat. A kiadást 2026. december 18-án címkézték meg a GitHubon, alig néhány órával a december 17-én megjelent 26.06-os verzió után. A két kiadás változást jelez a projekt működésében: a Slim Bootloader féléves ütemezésre áll át, júniusi és decemberi verziókkal. Mindkét kiadásról a Phoronix számolt be.

## Mi az a Slim Bootloader

Az Intel 2018-ban indította el a Slim Bootloadert, egy könnyű, biztonságra összpontosító firmware-t a rendszerek gyors indításához. Elsősorban ipari és beágyazott hardvereket gyártó cégeknek fejlesztik, és hagyományosan kis méretű PC-ken és beágyazott alaplapokon használják, nem fogyasztói laptopokon és asztali gépeken.

A projekt eddig nem adott ki számozott verziókat. A fejlesztők a fő kódbázisból és funkcióágakból dolgoztak. Az Intel most évente két címkézett kiadást tervez, hogy kiszámítható ütemet adjon az új platformok támogatásának és más frissítéseknek. A 26.06-os verziónak 2026 júniusában kellett volna megjelennie, de decemberre csúszott, ezért érkezett két kiadás egy napon belül. A Phoronix szerint a projekt most építi ki az új kiadási infrastruktúráját.

## A 26.06-os verzió

Az első címkézett kiadás támogatja a Xeon Granite Rapids D processzorokat, a 12 teljesítménymagos Bartlett Lake S-t és az AAEON TWL alaplapot. Frissíti az ACPI-könyvtárat, javítja a firmware-frissítést, megújítja a payloadokat, és bemutatja az SBL GUI Buildert, egy grafikus eszközt a Slim Bootloader buildek összeállításához.

## A 26.12-es verzió

A 26.12 fő újdonsága a Panther Lake és Wildcat Lake alaplapcsomag, kizárólag 64 bites x86-ra. A Phoronix szerint az új chipek támogatásához FSP-módosításokra, ACPI-frissítésekre és más munkára volt szükség. A kiadási jegyzék ezekhez a platformokhoz natív beállítómenüt is említ, amely alapértelmezésben ki van kapcsolva, és build-opcióval engedélyezhető.

További változások:

- LLVM és Clang eszközlánc-támogatás a firmware fordításához, valamint AddressSanitizer build-támogatás a memóriahibák felderítéséhez.
- Teljes indítási teljesítményadatok az FPDT táblában.
- PCI-támogatás több host bridge-dzsel rendelkező rendszerekhez és egy második soros hibakereső port.
- Jobb FIT payload kezelés, a 32 bites payloadokat is beleértve, valamint az EDK II csomagok szinkronizálása az edk2-stable202608 verzióval.
- Egy eszköz, amellyel a firmware újrafordítása nélkül cserélhetők az aláírókulcsok, és új FwUpdate és CfgData fülek a grafikus buildereszközben.

A változásnapló nagy részét biztonsági munka teszi ki. A mért indítás (measured boot) most a PCR1 regiszterbe rögzíti az SMBIOS táblákat, és a betöltő leáll, ha egy mért indítási lépés hibát jelez. Átszervezték a hibatűrési funkciókat, a sérült CSME és IOE firmware helyreállításával. Szigorítás érkezett az SMM és az S3 ébresztés, a secure boot és a kriptográfiai kód területén, és bemenet-ellenőrzési javítások a betöltőkben, fájlrendszerekben, tárolókezelésben és ACPI-kezelésben.

Néhány alapértelmezés is változik. Alder Lake és Raptor Lake alaplapokon az USB már nem az első indítási lehetőség. A kényszerített BIOS-frissítés alapértelmezésben ki van kapcsolva, a Stage 2 utáni írás a teljes flash-területen tiltott, és megszűnt az UDK hibakereső támogatása.

## Mi következik

Ha az új ütemezés tartható, a következő kiadás 2027 júniusában jön. A buildek a projekt GitHub-oldalának kiadási részéről érhetők el.

## Mit jelent ez a vállalkozásodnak

Az Intel chipekre épülő ipari PC-k, peremeszközök és beágyazott rendszerek gyártóinak a számozott kiadások megkönnyítik a Slim Bootloader bevezetését. A csapatok egy konkrét verziót minősíthetnek, követhetik a változásokat, és ismert naptár szerint tervezhetik a frissítéseket ahelyett, hogy egy folyamatosan mozgó ágat követnének. A 26.12 biztonsági változásait, különösen a szigorúbb mért indítást és a flash-írásvédelmet, érdemes a következő termékfirmware-ciklus előtt átnézni, mert némelyikük megváltoztatja az alapértelmezett viselkedést.

Forrás: [Phoronix](https://www.phoronix.com/news/Slim-Bootloader-26.12), [Phoronix](https://www.phoronix.com/news/Slim-Bootloader-26.06), [Slim Bootloader a GitHubon](https://github.com/slimbootloader/slimbootloader/releases/tag/SBL_26.12)
