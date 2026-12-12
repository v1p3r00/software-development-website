---
title: "Az IEEE jóváhagyta a P802.3dj szabványt, az Ethernet eléri a másodpercenkénti 1,6 terabitet"
description: "Az IEEE Standards Association jóváhagyta az 1,6 Tb-es Ethernetet, amely nyolc, egyenként 200 Gb/s-os sávot használ. A Cisco, a Broadcom, az Nvidia és a Dell már szállít ilyen eszközöket."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Folyosó szerverszekrények között egy adatközpontban"
coverCredit: "Fotó: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-hírek, hardver, ethernet, ieee]
date: 2026-12-12 07:35
image: /articles/ieee-1-6-terabit-ethernet/share-hu.jpg
---

Az IEEE Standards Association jóváhagyta az IEEE P802.3dj szabványt, amely másodpercenként 1,6 terabitre emeli az Ethernet legnagyobb sebességét. A jóváhagyásról a The Register december 11-én, pénteken számolt be. Az 1,6 Tb Ethernet vagy 1.6TbE néven is ismert szabvány nyolc sávon, sávonként 200 Gb/s sebességgel visz adatot. Az eddigi csúcs, a 800 GbE ugyanezen a nyolc sávon sávonként 100 Gb/s-ot használt, így az új szabvány nagyjából megduplázza a switchportok kapacitását.

A mögötte álló igény az AI-ból fakad. A nagy nyelvi modellek tanításához óriási adatmennyiséget kell mozgatni a GPU-k között, és a The Register szerint az ágensalapú AI forgalma is növekedni fog.

## Szabvány, amelyet a hardver megelőzött

Ahogy a csúcskategóriás hálózatoknál megszokott, a gyártók nem várták meg a végső jóváhagyást. A Cisco már szállítja 1,6 Tb/s-ra kész G300 Silicon One ASIC-jét egyes Nexus 9000 switchekben és 8000-es sorozatú routerekben. A Broadcom és az Nvidia is épített ehhez a sebességhez chipeket, a Dell pedig 1,6 Tb/s-os hálózatokhoz szállít switcheket.

A jóváhagyás a vásárlóknak mégis fontos. Carl Solder, a Cisco ausztráliai és új-zélandi technológiai igazgatója a The Registernek azt mondta, hogy a végső jóváhagyás „igazolja az összes gyártó közötti együttműködést, és a következő evolúciós lépés az Ethernet sávszélességének növelésében” (validates interconnectivity across all vendors and is the next evolutionary step in increasing bandwidth in Ethernet).

A projekt évek óta készül. Egy 2024-es IEEE blogbejegyzésben John D'Ambrosia, aki a 800 GbE mögötti P802.3df munkacsoportot vezette, azt írta, hogy a P802.3dj munkacsoport „200 Gb/s-os vagy nagyobb elektromos és optikai jelzésen alapuló megoldások fejlesztésére” (on developing solutions based on 200 Gb/s or greater electrical and optical signaling) összpontosít, egy, kettő, négy és nyolc sávos megoldásokkal, amelyek a 200 GbE-től a 400 és 800 GbE-n át az 1,6 Tb/s-ig terjednek. A befejezést akkor 2026-ra tervezték, és ez a határidő teljesült.

## Nehezebb fizika, új adatközpont-tervezés

Az elemzők szerint a sávsebesség megduplázása nem egyszerű. Tom Hollingsworth, a Futurum Group kutatási igazgatója egy augusztusi tanulmányban azt írta: „A 800GbE-ről 1.6 TbE-re váltás nem a sávszélesség egyszerű megduplázása” (Moving from 800GbE to 1.6 TbE is not a simple doubling of bandwidth). Hozzátette: „Sávonként 200 Gbps mellett a jelintegritás rendkívül kíméletlenné válik” (At 200Gbps per lane, signal integrity becomes exceptionally unforgiving). A rézkábelek hatótávolsága csökken, az optikai veszteségkeretek szűkülnek, a hő pedig komoly gonddá válik.

Hollingsworth arra számít, hogy a switchek közelebb kerülnek a GPU-khoz, akár magukba a számítási rackekbe, ami felborítja a hagyományos háromszintű hálózati hierarchiát. „Azok a szervezetek, amelyek elszigetelten tervezik az infrastruktúrájukat, ismétlődő újratervezési ciklusok csapdájába kerülnek” (Organizations that maintain siloed infrastructure planning will find themselves trapped in iterative redesign cycles), írta, szerinte a hálózati, létesítményüzemeltetési és szervercsapatoknak szorosan együtt kell dolgozniuk.

A Gartner hasonló következtetésre jutott az AI-hardverről szóló, 2026 októberi Emerging Tech Impact Radar jelentésében. Eszerint az 1.6 TbE „a szerverinfrastruktúra újratervezését is szükségessé teheti” (may also necessitate rearchitecting server infrastructure), ami optikai alkatrészeket jelenthet közvetlenül a szilíciumlapon és chipig vezetett folyadékhűtést.

## Mi jön ezután

A Gartner szerint a nagy léptékű elterjedés egy-három évig tart, még az AI-adatközpontokban és az exascale szuperszámítógépeknél is. Az AI-n túl valós idejű média- és ipari alkalmazások, például ultranagy felbontású videostreamelés, fejlett robotika és automatizált minőségellenőrzés hajthatják az 1,6 Tb/s-os kapcsolatok iránti keresletet.

A legtöbb vállalati hálózatban az 1.6TbE még egy ideig a nagy adatközpontok magjában marad. Aki viszont AI-klasztert tervez, most már ratifikált szabványhoz igazodva vásárolhat, ami csökkenti a korai eszközöknél a gyártói függőség kockázatát. A gyakorlati szűk keresztmetszet inkább a kábelhossz, az optika, az energia és a hűtés lesz, mint maga a switch-szilícium.

Forrás: [The Register](https://www.theregister.com/networks/2026/12/11/newly-approved-p8023dj-standard-spins-ethernet-to-16-terabits-per-second/5316002), [IEEE Standards Association](https://standards.ieee.org/beyond-standards/ethernets-next-bar/)
