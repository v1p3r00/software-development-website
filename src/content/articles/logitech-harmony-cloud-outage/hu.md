---
title: "Napokig tartó leállás után helyreállt a Logitech Harmony felhője, a távirányítók addig használhatatlanok voltak"
description: "A Logitech december 9-én biztonsági karbantartásra hivatkozva lekapcsolta a Harmony felhőszolgáltatásait. A szolgáltatás december 11-én késő este állt helyre."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router külső antennákkal"
coverCredit: "Fotó: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-hírek, kütyük, logitech, okosotthon]
date: 2026-12-13 07:37
image: /articles/logitech-harmony-cloud-outage/share-hu.jpg
---

Sok tulajdonos számára több mint két napig használhatatlanok voltak a Logitech Harmony univerzális távirányítói ezen a héten, miután a cég lekapcsolta a Harmony felhőszolgáltatásait. A leállás szerdán, december 9-én kezdődött, a Logitech állapotoldala pedig pénteken, december 11-én csendes-óceáni idő szerint 19:19-kor jelezte, hogy minden szolgáltatás helyreállt, és az incidenst lezárták.

A Logitech a BleepingComputernek azt mondta, hogy „biztonsági karbantartás elvégzése érdekében” kapcsolta le a Harmony felhőszolgáltatásait. Azt nem árulta el, mi tette szükségessé a karbantartást.

## Nem reagáló távirányítók

A Logitech december 9-én 11 órakor (PST) ismerte el először a hibát, és közölte, hogy vizsgálja. Néhány órával később „sürgős rendszerkarbantartásról” írt, és jelezte, hogy átmenetileg nem érhető el a távirányítók beállítása, a Harmony mobilalkalmazás, valamint az Amazon Alexa és a Google Assistant integráció.

A Redditen a tulajdonosok arról számoltak be, hogy a távirányítóik nem reagáltak, a Harmony alkalmazás pedig nem tudott csatlakozni a Logitech szervereihez. Egyes parancsok akár tízperces késéssel érkeztek meg. A MyHarmony.com oldal az Amazon CloudFront „504 Gateway Timeout” hibáját mutatta.

Az állapotoldal hosszú listát adott az érintett összetevőkről: fiókkezelés, tokenkezelés, tartalomkezelés, a Harmony szolgáltatás, a nyilvános API, a támogatási oldal és a Pro Portal.

A december 9-i, 14:25-ös frissítés után az állapotoldal majdnem két napig nem változott. A Logitech ezután a BleepingComputernek azt közölte, hogy a szolgáltatás visszaállításának utolsó lépéseinél tart, és 24 órán belül újra elérhetővé teszi, a fejleményekről pedig a status.logitech.com oldalon tájékoztat. December 11-én 12:07-kor az állapotoldal már azt írta, hogy megtalálták a hiba okát és dolgoznak a javításon, este pedig lezárták az incidenst.

## Nyitott kérdések az okról

A Logitech nem mondta meg, hogy óvintézkedésről vagy egy behatolásra adott válaszról volt-e szó. A BleepingComputer megjegyzi, hogy a Harmony felhőszolgáltatásainak egy része Microsoft IIS-en és .NET-en futott. A NemesIIS néven ismert kritikus IIS- és ASP.NET-sebezhetőséget a Microsoft egy nappal a leállás előtt javította, és azóta széles körben kihasználják. A Logitech nem válaszolt arra, hogy a leállás összefügg-e ezzel a hibával vagy egy biztonsági incidenssel. Egyes vásárlók kibertámadásra gyanakodnak, de ezt semmi nem erősítette meg.

## A tulajdonosok kerülőmegoldásai

Amíg a felhő nem működött, a tulajdonosok különféle kerülőmegoldásokat osztottak meg, vegyes eredménnyel. Az egyik szerint ideiglenesen le kell tiltani minden Wi-Fi-hálózatot, amelyhez a Harmony Hub csatlakozhat, 30 másodpercre áramtalanítani a hubot, majd visszadugni, és még a Wi-Fi visszakapcsolása előtt kipróbálni a távirányítókat. Volt, aki letiltotta, hogy a hub elérje a Logitech szervereit, majd újraindította, és így visszakapta a helyi vezérlést. Egyes modelleken, például a Harmony Elite-en, kikapcsolható a felhőhozzáférés, ez viszont megszünteti az Alexa-integrációt.

A BleepingComputer olyan közösségi projekteket is említett, amelyekkel a Harmony eszközök a Logitech felhője nélkül vezérelhetők, például a GitHubon elérhető Harmony-NG-t és a Melodioust.

## Mit jelent ez neked

Ha a Harmony távirányítód még mindig furcsán viselkedik, most, hogy a szolgáltatás visszatért, indítsd újra a hubot. Tágabb értelemben a leállás megmutatta, mennyire függhet egy nappaliban használt eszköz a gyártó szervereitől, akár olyan alapfunkcióknál is, mint a csatornaváltás.

- Nézd meg, tud-e a távirányítód felhő nélkül, helyben működni, és mit veszítesz, ha ezt bekapcsolod.
- Tartsd kéznél a tévé és a többi eszköz eredeti távirányítóját.
- Okosotthon-eszköz vásárlásakor válassz olyat, amelynek alapfunkciói internetkapcsolat nélkül is működnek.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/technology/logitech-harmony-cloud-outage-leaves-tv-remotes-unusable-for-days/), [Logitech Status](https://status.logitech.com/incidents/fl531xycv6v2)
