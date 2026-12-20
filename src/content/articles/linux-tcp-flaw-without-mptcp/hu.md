---
title: "A Project Zero szerint a kritikus Linux TCP-hiba Multipath TCP nélkül is előidézhető"
description: "Jann Horn IP-töredékekkel, egy hétköznapi TCP-kapcsolaton keresztül váltotta ki a CVE-2026-98432 hibát. A javítás októbere óta elérhető."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, linux]
date: 2026-12-20 07:42
image: /articles/linux-tcp-flaw-without-mptcp/share-hu.jpg
---

A Linux kernel TCP-kódjában lévő kritikus use-after-free hiba hétköznapi TCP-kapcsolaton keresztül is kiváltható, nem csak olyan rendszereken, amelyek Multipath TCP-t (MPTCP) használnak. Jann Horn, a Google Project Zero kutatója december 18-án tett közzé egy laboratóriumi bemutatót a CVE-2026-98432 jelű hiba új elérési útjáról. A kernelfejlesztők 10-ből 9,8 pontra értékelik a sebezhetőséget. A javítás októbere óta elérhető, így a rendszergazdáknak egy dolguk van: ellenőrizni, hogy a javított kernel tényleg fel van-e telepítve és fut-e.

## A hiba

A probléma az új IPv4 TCP-kapcsolatokat felépítő kódban van. A The Hacker News magyarázata szerint a kernel a kapcsolatkérés IP-opcióit másolás nélkül adja át az új socketnek. Ha egy újraküldött csomag rossz pillanatban érkezik, az egyik processzormag akkor olvassa ezeket az opciókat, amikor egy másik mag már felszabadította őket. A hiba a 4.4-es kernel óta létezik.

A korábbi nyilvános munkák, köztük az Anthropic októberi bemutatója, ahol az egyik modellje által készített exploit root jogosultsággal futtatott parancsokat egy MPTCP-t használó szerveren, a Multipath TCP-re építettek ahhoz, hogy két mag egyszerre kezelje ugyanazt a kapcsolatot. Emiatt sokan biztonságosnak tekintették az MPTCP nélküli rendszereket. A Go biztonsági csapata már októberben figyelmeztetett, hogy az alapprobléma nem kötődik az MPTCP-hez.

## Hogyan jutott el Horn a hibáig MPTCP nélkül

Horn a Project Zero blogján megjelent írásában a receive-side scaling (RSS) funkciót használja ki, amellyel a hálózati kártyák több processzormag között osztják el a bejövő forgalmat. Az RSS általában a kapcsolat címeiből és portjaiból számol hash-t, így egy kapcsolat minden csomagja ugyanarra a magra kerül. Az IP-töredékekben viszont nincs TCP-portszám, ezért ezeket csak az IP-címek alapján lehet besorolni.

A tesztgépen egy kétsoros fogadású Broadcom BCM5762 kártya dolgozott. Horn programja kapcsolatot nyitott egy SSH-szolgáltatással, majd IP-töredékekre bontva küldött egy duplikált kapcsolatkérést. A töredékek így más sorba és más magra kerülhettek, mint a kapcsolat többi csomagja. Amikor ez megtörtént, a kernel KASAN memóriaellenőrzője felszabadított memória olvasását jelezte az IPv4-opciókat kezelő kódban.

A tesztet úgy hangolták, hogy a versenyhelyzet könnyebben előálljon: Horn a 7.2.9-es kernelt használta KASAN-nal, és 200 ezredmásodperces késleltetést tett a sebezhető függvénybe. Támadásról és kódfuttatásról nem számol be, a célja szerinte nem az volt, hogy felmérje a hiba gyakorlati kihasználhatóságát. Fő üzenete, hogy az RSS és a töredezés kölcsönhatását figyelembe kell venni, amikor a hálózati verem versenyhelyzeti hibáinak súlyosságát értékelik.

## Javítások és kerülőutak

A javítás a 7.3-as fő kernelágban van. A The Hacker News által idézett CVE-rekord szerint az első javított stabil kiadások: 5.10.272, 5.15.223, 6.1.190, 6.6.159, 6.12.113, 6.18.56 és 7.2.10.

- Az Ubuntu az 5.15.0-203.213 (22.04 LTS), a 6.8.0-149.149 (24.04 LTS) és a 7.0.0-43.43 (26.04 LTS) csomagokban javította, a régebbi LTS-kiadások az Ubuntu Prón keresztül kapják meg.
- A Debian 12-höz a 6.1.190-1, a Debian 13-hoz a 6.12.113-1 verzió érhető el.
- A Red Hat Enterprise Linux alapból kikapcsolt MPTCP-vel érkezik, mégis sebezhető. A Red Hat december 5-én frissített közleménye egy nftables-szabályt ír le, amely eldobja az IP-opciókat tartalmazó bejövő IPv4 TCP-csomagokat. Ez csökkenti a kockázatot, de megzavarhat legitim forgalmat, és az OpenShift podok közötti forgalmát nem fedi le.

## Mit jelent ez a vállalkozásodnak

Egyelőre nem tudni, milyen gyakran áll elő a versenyhelyzet módosítatlan kernelen, valós forgalom mellett, és ezen az úton senki sem mutatott be kódfuttatást. Az viszont már nem érv a frissítés halogatására, hogy a cég nem használ MPTCP-t. Minden internetre néző Linux-szerver érintett lehet, amelyen TCP-szolgáltatás figyel, vagyis az SSH-, web- és levelezőszerverek is. Érdemes ellenőrizni, hogy a gépek valóban újraindultak-e a javított kernellel, beleértve a gyakran lemaradó appliance-eket és konténergazdákat is.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/google-finds-new-way-to-trigger.html), [Google Project Zero](https://projectzero.google/2026/12/linux-ip-concurrency.html)
