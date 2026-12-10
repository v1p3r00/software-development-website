---
title: "A QEMU feloldja az MI-vel segített kód tilalmát, és szűkíti, mi számít biztonsági hibának"
description: "A nyílt forráskódú emulátor mostantól elfogad korlátozott, jelölt LLM-segítséget. A hibajelentések áradata miatt több komponens kikerül a biztonsági határból."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, nyílt forráskód, mesterséges intelligencia]
date: 2026-12-10 07:17
---

A QEMU, a Linuxos virtualizáció jelentős részének alapját adó nyílt forráskódú gépemulátor és virtualizáló, enyhített az MI által generált tartalmat érintő hozzájárulások tilalmán. Paolo Bonzini karbantartó commitja, amelyet Eric Blake és Peter Maydell vizsgált át, a korábbi teljes tiltást olyan szabályokra cseréli, amelyek korlátozott és jelölt LLM-használatot engednek. A Phoronix december 7-én számolt be a változásról, egy másik döntéssel együtt, amely szűkíti, mely hibákat kezel a projekt biztonsági sebezhetőségként.

## A teljes tiltástól a "jobban, nem gyorsabban" elvig

A QEMU 2025 közepén vezetett be egy kóderedetre vonatkozó szabályt, amely elutasított minden olyan hozzájárulást, amelyről feltételezhető volt, hogy MI által generált tartalmat tartalmaz vagy abból származik. Bonzini 2026 május végén javasolta először a lazítást, a végleges változat most került be. A commit üzenete szerint a teljes tiltást könnyű volt fenntartani, amíg az LLM-ek kimenete önmagában ritkán volt használható, az eszközök fejlődésével azonban egyre nehezebb lett indokolni és betartatni. A szöveg megjegyzi, hogy más projektek a teljes tiltástól a korlátozott használatig, például a GCC szabályáig, különféle álláspontra jutottak, és hogy a QEMU új szabályai valamivel tovább mennek a GCC-énél.

Az új szöveg vezérelve: "LLMs are allowed as a tool to write *better*, not *faster*.", vagyis az LLM eszköz lehet ahhoz, hogy jobb kód szülessen, nem ahhoz, hogy gyorsabban. A gyakorlatban ez a következőket jelenti:

- A háttérsegítség, például a kódkiegészítés, a kódátnézés vagy a magyarázat, nem igényel jelölést.
- A kis, nagyjából 10 sornál rövidebb, LLM-mel segített hibajavítások jelöléssel elfogadhatók.
- Nagyobb patchek részeként a tesztek, a sablonkód, az átvett kód és a mechanikus módosításokat végző eszközök általában rendben vannak. A nem triviális funkcionális változtatásokat jelölni kell.
- Az olyan nagy hozzájárulásokat, ahol az LLM írja a funkcionális kód jelentős részét, továbbra sem fogadják el. Erről később döntenek.

A jelölés egy új, "AI-used-for:" sorral történik a Signed-off-by előtt, code, tests vagy docs értékkel. A modellt vagy az eszközt nem szabad megnevezni, a promptokat nem kell mellékelni, és az Assisted-by, Co-authored-by vagy Generated-by sorok sem használhatók. A projekt checkpatch.pl szkriptje mostantól jelzi, ha valaki más módon próbálja feltüntetni egy MI-ügynök közreműködését.

Néhány terület kizárólag emberi kézben marad. A kísérőleveleket, a commitüzeneteket, a bírálóknak adott válaszokat és a hibaleírásokat embernek kell megírnia, enyhe MI-alapú szöveggondozás megengedett. Tilos LLM-et használni a GPLv2 vagy későbbi licenccel össze nem egyeztethető kód úgynevezett clean-room újraírására. A szabályzat hangsúlyozza azt is, hogy az MI használata semmit nem változtat a Developer Certificate of Origin követelményein: a Signed-off-by azt jelenti, hogy a szerző a patch teljes tartalmáért felelősséget vállal. A tárolóban lévő AGENTS.md fájlt is frissítették, hogy a kódoló ügynökök emlékeztessék az embereket a jelölésre, és maguk is hozzáadják a sort.

## Szűkebb biztonsági határ

A második változás a hibajelentések növekvő áradatára reagál. A Phoronix szerint a projekt nehezen tud lépést tartani, a cikk egy egyre emelkedő hibaszámot mutató grafikont is közölt. Az új hozzájárulási szabályzat azt is kimondja, hogy a fuzzerekből vagy LLM-alapú hibakeresésből származó jelentéseket beküldés előtt embernek kell átnéznie, és a karbantartókkal is embernek kell kommunikálnia.

A QEMU emellett nem kezel többé minden összeomlást, assertion hibát vagy puffertúlcsordulást biztonsági sebezhetőségként. Egy hibának a virtualizációs felhasználásban kihasználhatónak kell lennie úgy, hogy áttörje a vendég elszigetelését. Daniel P. Berrangé, a Red Hat fejlesztője szerint a TCG emulátor, az MSHV és néhány más gyorsító, a teljes VirtIO GPU kód, valamint az XHCI-n kívüli USB-vezérlők mostantól a biztonsági határon kívül esnek. A VirtIO GPU-ról Berrangé azt írta, hogy a VirtIO 3D-támogatása jelenleg túl bonyolult ahhoz, hogy kellően megbízzanak a biztonságában.

## Mit jelent ez a vállalkozásodnak

Ha a céged éles környezetben futtat QEMU-t és KVM-et, közvetlenül vagy olyan eszközökön keresztül, mint a libvirt vagy a Proxmox, érdemes összevetned a konfigurációidat az új határral. A kizárt komponensek hibáit továbbra is javíthatják, de nem biztonsági sebezhetőségként kezelik őket, ezért egy VirtIO GPU-t vagy régebbi USB-vezérlőt használó vendéggépet kevésbé elszigeteltnek kell tekintened. Ha a csapatod hozzájárul a QEMU-hoz, át kell állnotok az AI-used-for sorra, és egyelőre nem érdemes nagy, MI által írt patcheket beküldenetek.

Forrás: [Phoronix](https://www.phoronix.com/news/QEMU-AI-Changes), [QEMU commit a GitHubon](https://github.com/qemu/qemu/commit/d16faf691ce428691e691dd700be0bb1f8980b17), [Patchew](https://patchew.org/QEMU/20260528073412.551117-1-pbonzini@redhat.com/)
