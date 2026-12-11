---
title: "Havonta már több mint hárommillió linuxos firmware-frissítést szállít az LVFS, Richard Hughes évértékelője szerint"
description: "A Linux Vendor Firmware Service és a fwupd tovább nő: több hardvergyártó és szponzor csatlakozott, védekeznek az AI-botok forgalma ellen, és új munkatársakat vennének fel."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux]
date: 2026-12-11 07:00
image: /articles/lvfs-three-million-updates-a-month/share-hu.jpg
---

A Linux Vendor Firmware Service (LVFS) és a hozzá tartozó fwupd kliens havonta már több mint hárommillió firmware-frissítést juttat el a linuxos felhasználókhoz. Ezt Richard Hughes, mindkét projekt vezetője, a Red Hat mérnöke írta az LVFS bejelentési levelezőlistáján közzétett évértékelőjében, amelyről a Phoronix december 9-én, szerdán számolt be.

Az LVFS az a szolgáltatás, amelyen keresztül a hardvergyártók laptopokhoz, dokkolókhoz, SSD-khez, perifériákhoz és más eszközökhöz tehetnek közzé firmware-t, a linuxos felhasználók pedig a fwupd segítségével telepíthetik, általában az asztali szoftverközpontból vagy parancssorból, anélkül hogy Windowst vagy gyártói eszközt kellene indítaniuk. Hughes blogja évek óta követi a projekt növekedését: 2020-ban 20 millió letöltésről, később összesen 100 millió kiszolgált frissítésről írt. A havi hárommillió a jelenlegi ütemet mutatja.

## Több gyártó, több szponzor

A Phoronix szerint az évértékelő megjegyzi, hogy sok hardvergyártó sokáig lassan vagy vonakodva állt hozzá a linuxos firmware-frissítésekhez, de egyre több független hardvergyártó kezd frissítéseket kiadni a fwupd és az LVFS révén. A levelezőlistás bejegyzés szerint több gyártó szponzorálja is a szolgáltatást, és a projekt további embereket vonna be a munkába.

A szponzorációs törekvés Hughes 2025 augusztusában közzétett fenntarthatósági tervét követi, amely rögzítette, hogyan járuljanak hozzá a költségekhez az LVFS-re támaszkodó gyártók. Azóta több nagy név csatlakozott. 2026 májusában Hughes bejelentette, hogy a HP "vállalta, hogy kiemelt szponzora lesz a Linux Vendor Firmware Service-nek (LVFS)" (agreed to be premier sponsor for the Linux Vendor Firmware Service), csatlakozva a már meglévő támogatókhoz, akiket így sorolt fel: Lenovo, Dell, Framework, OSFF, a Linux Foundation és a Red Hat. Augusztusban az NVIDIA is kiemelt szponzor lett.

A fenntarthatósági tervben erre a hónapra is van mérföldkő: 2026 decemberétől az LVFS korlátozni kívánja a hitelesített automatizált robotfeltöltések számát azoknál a gyártóknál, amelyek a Startup szponzori szint alatt vannak.

## Botok és AI-támogatású támadások

Sok más nyílt forráskódú infrastruktúra-projekthez hasonlóan az LVFS-nek is meg kellett birkóznia az AI- és LLM-crawlerek nagy forgalmával. A Phoronix szerint a szolgáltatás nemrég változtatásokat vezetett be az infrastruktúráját túlterhelő botok kezelésére. Az évértékelő azt is írja, hogy a projekt felkészül az AI-támogatású és ágensalapú támadási kísérletekre, ám a Phoronix összefoglalója nem részletezi az intézkedéseket.

Egy ilyen szolgáltatásnál a biztonság kulcskérdés, mert a firmware az operációs rendszer alatt fut, és egy feltört frissítési csatorna komoly bajt okozna. Az AI a védekező oldalon is megjelent: a Phoronix korábban arról írt, hogy a fwupd 2.0.21 több mint 250, AI-eszközök segítségével talált lehetséges biztonsági hibára hozott javítást.

A Phoronix cikke nem közöl eszközszámot, finanszírozási összegeket vagy a részt vevő gyártók számát, a teljes évértékelő az LVFS bejelentési levelezőlistáján olvasható.

## Mit jelent ez a vállalkozásodnak

Ha a céged linuxos laptopokat vagy munkaállomásokat használ, az LVFS-en keresztül jutnak el ezekre a gépekre a BIOS-, Thunderbolt-dokkoló-, SSD- és perifériafirmware-ek kézi munka nélkül. Minél több gyártó vesz részt, annál kevesebb eszközhöz kell csak Windowson futó eszköz a biztonsági javításokhoz. Ha linuxos géppark számára vásárolsz hardvert, érdemes megnézni, hogy a gyártó közzéteszi-e firmware-eit az LVFS-en. Ha pedig hardvergyártóként támaszkodsz a szolgáltatásra, az e hónapban életbe lépő fenntarthatósági szabályok miatt a nagy volumenű automatizált használathoz mostantól szponzorációt várnak el.

Forrás: [Phoronix](https://www.phoronix.com/news/LVFS-EOY2026), [Richard Hughes blogja](https://blogs.gnome.org/hughsie/)
