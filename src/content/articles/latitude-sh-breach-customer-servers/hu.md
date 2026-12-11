---
title: "Betörés a Latitude.sh-nál: leállt a bare metal szolgáltató platformja, öt ügyfélszervert feltörtek"
description: "A Megaport tulajdonában lévő Latitude.sh szerint 20 ügyfélszerverhez fértek hozzá, ebből ötöt kompromittáltak. Ügyfelek kiürített kriptotárcákról számoltak be."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság]
date: 2026-12-11 07:16
image: /articles/latitude-sh-breach-customer-servers/share-hu.jpg
---

A Latitude.sh, az ausztrál Megaport hálózati cég tulajdonában lévő bare metal (dedikált fizikai) szerverszolgáltató megerősítette, hogy biztonsági incidens érte, amely megbénította a platformját, és ügyfélszerverek feltöréséhez vezetett. A Megaport az ausztrál értéktőzsdének (ASX) küldött bejelentésében azt írta, hogy több mint 16 ezer ügyfélszerveréből nagyjából 13 ezer naplóit átnézve 20 fizikai gépet talált, amelyekhez illetéktelenül hozzáfértek, ezek közül ötöt kompromittáltak. A cég szerint egy háttérirodai adatbázisban tárolt, korlátozott ügyféladatokhoz "a jelek szerint hozzáfértek" (appears to have been accessed).

A Cloud News által összefoglalt státuszoldali idővonal szerint a fennakadás hétfőn, december 7-én 15:16-kor (UTC) kezdődött. Az API és az ügyfélportál december 9-én kora reggel korlátozott funkciókkal tért vissza, a helyreállítás aznap később is tartott. A Latitude.sh nem árulta el, hogyan jutott be a támadó, és egyetlen csoport sem vállalta a behatolást.

## Elsőként a kriptós felhasználók jeleztek

A Latitude.sh kifejezetten Solana-validátoroknak és más kriptoinfrastruktúra-üzemeltetőknek kínálja szervereit, és az első nyilvános figyelmeztetések is ebből a közösségből jöttek. Hétfőn délután (amerikai keleti parti idő szerint) Shardo nevű X-felhasználó lehetséges komoly biztonsági incidensre figyelmeztetett, és azt tanácsolta: "ha bármilyen privát kulcsod van a szerverükön, azonnal vidd le onnan" (if you have any private keys on their server get them off right away). Pár perccel később arról írt, hogy kiürítették a tárcáit, de csak azokat, amelyek kulcsai a szerveren voltak.

Chaofan Shou kutató azt írta, hogy "a Latitude-ot nagy valószínűséggel tegnap feltörték" (Latitude is very likely hacked yesterday), és hogy saját és ismerősei bare metal gépeit is kompromittálták. A Cointelegraph szerint Shou nagyjából 1 millió dolláros veszteséggel számol. Az idővonalat közlő Unchained szerint a veszteségeket nem tudták függetlenül ellenőrizni, a Latitude.sh és a Megaport pedig semmilyen lopást nem erősített meg. A Megaport bejelentése nem említ kriptoveszteséget.

A Megaport kereskedési szünetet kért, és amerikai idő szerint kedden, december 8-án nyújtotta be bejelentését az ASX-nek, nagyjából 27 órával az első X-es figyelmeztetés után. A részvények a szünetig mintegy 13,7 százalékot estek, 14,08-ról 12,15 ausztrál dollárra, majd szerdán, a kereskedés újraindulásakor nagyjából 12,7 százalékot emelkedtek, 13,63 ausztrál dollárra.

## Mit tett a cég

A Megaport szerint újragenerálta a hitelesítési kulcsokat és belépési adatokat, külső kiberbiztonsági szakembereket vont be, és értesítette az ausztrál kiberbiztonsági központot (Australian Cyber Security Centre). Átmenetileg korlátozta az ügyfelek hozzáférését a Latitude.sh API-jához és vezérlősíkjához, vagyis ahhoz a felülethez és azokhoz az eszközökhöz, amelyekkel a szervereiket kezelik, a virtuális gépekhez való hozzáférést pedig felfüggesztette. Ezek a cég szerint a novemberi számítási bevétel nagyjából 0,3 százalékát adták. A bare metal szerverek online maradtak, a különálló Megaport-hálózatot pedig nem érintette az incidens.

A cég közölte, hogy "nem számít jelentős hatásra a működésében vagy pénzügyi teljesítményében" (anticipate a material impact on its operations or financial performance), ugyanakkor figyelmeztetett, hogy a törvényszéki vizsgálat "időbe telik" (will take time). Az ASX árfolyam-megkeresésére adott válaszában a Megaport az incidenssel magyarázta a részvényár esését, "tekintettel a vállalkozásokat világszerte érintő kiberincidensek jelenlegi gyakoriságára".

A maradék nagyjából 3000 szerver ellenőrzése még tart, így az érintett gépek száma változhat.

## Mit kell tenniük az ügyfeleknek

A Latitude.sh minden ügyfelének, nem csak azoknak, akiket megkeresett, azt tanácsolja, hogy változtassák meg a root jelszavakat, nézzék át az engedélyezett SSH-kulcsokat, és töröljék az ismeretleneket, cseréljék le a szervereken tárolt titkos adatokat, és figyeljék a gyanús aktivitást. A Cloud News hozzáteszi, hogy minden kulcsot, amely érintett gépen volt, beleértve az API-, adatbázis- és mentési hitelesítő adatokat, kiszivárgottnak kell tekinteni, és ha egy szerver épsége kétséges, azt nulláról újra kell telepíteni.

## Mit jelent ez a vállalkozásodnak

Egy tárhelyszolgáltatónál történt betörés akkor is elérheti a szervereidet, ha a saját biztonságod rendben van, mert a szolgáltató vezérlősíkja kiemelt hozzáféréssel bír a gépekhez. Ha bare metal vagy felhős szervereket bérelsz, lehetőleg ne tárold a titkos adatokat, például privát kulcsokat és API-tokeneket, sima fájlokban a szerveren, használj hardveres vagy menedzselt kulcstárolót, cseréld le a hitelesítő adatokat minden szolgáltatói incidens után, és legyen kipróbált terved a szerverek tiszta lemezképből történő újraépítésére.

Forrás: [Unchained](https://unchainedcrypto.com/megaport-discloses-latitude-sh-breach-a-day-after-a-user-said-wallets-were-drained/), [Cloud News](https://cloudnews.tech/latitude-sh-breach-customer-servers-compromised/)
