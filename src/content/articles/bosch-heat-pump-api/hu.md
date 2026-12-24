---
title: "Hivatalos API-kkal köthetők okosotthonba a Bosch hőszivattyúi, helyben és neten át"
description: "A Bosch két hivatalos API-t kínál a hőszivattyúk tulajdonosainak. A helyi csak olvasható, a webes vezérelni is tud, és 2027 elején válik elérhetővé."
cover: "/images/library/lib-energy-solar/cover.webp"
coverAlt: "Földre telepített napelemek"
coverCredit: "Fotó: Grendelkhan / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Ground_mounted_solar_panels.gk.jpg"
tags: [it-hírek, smart-home, energy]
date: 2026-12-24 07:04
image: /articles/bosch-heat-pump-api/share-hu.jpg
---

A Bosch Home Comfort hivatalos módot ad arra, hogy a hőszivattyúk tulajdonosai a saját szoftverükhöz kössék a rendszert. A fejlesztői portálon két programozási felület szerepel magánfelhasználóknak, az Open Local API és az Open Web API. A helyi változat csak adatot olvas. A webes a beállításokat is módosíthatja, és a Bosch áttekintő oldala szerint 2027 elején lesz elérhető.

## Két felület a tulajdonosoknak

**Open Local API.** Az otthoni hálózaton olvassa ki a rendszer adatait, internet nélkül is. A Bosch a K40 RF vagy K21 átjáróval, illetve EasyControl CT200 szabályozóval felszerelt hőtermelőkhöz sorolja fel. Folyamatos költsége nincs, a dokumentáció a GitHubon van.

**Open Web API.** Interneten át működő REST API, amely olvasni és írni is tud. A Bosch a Home Assistantot említi felhasználási példaként. A K40 RF átjárós Bosch hőszivattyúkhoz való, és a végfelhasználóknak ingyenes.

A portál szerint a webes változat csak nem kereskedelmi célra használható, és napi 1000 hívás a határ. Ez éjjel-nappal számolva nagyjából másfél percenként egy lekérdezés. Műszerfalhoz és időzített vezérléshez elég, néhány másodpercenkénti méréshez nem.

A webes API-hoz a GitHub közösségi fórumán jár támogatás, hagyományos ügyfélszolgálatra tehát ne számíts.

## Más lehetőségek

A végfelhasználóknak szánt listán az EEBus is szerepel. Ez egy energiagazdálkodási protokoll, amellyel korlátozható a hőszivattyú teljesítményfelvétele, látható a fogyasztása, és jobban kihasználható a saját napelem árama. A teljesítménykorlátozást az áttekintés a német energiatörvény 14a paragrafusához köti.

A Matter-támogatás szűkebb, mint elsőre gondolnád. Az áttekintésben három légtisztító és a Climate 7000i klíma szerepel, hőszivattyú nem.

## Változatok szakembereknek

A telepítők és a platformok üzemeltetői külön felületeket kapnak:

- **Partner Web API** az ügyfelek hőszivattyúinak és kazánjainak távoli kezeléséhez, folyamatos költséggel és éves díjjal
- **Partner Local API** nyilvános internet nélküli energiagazdálkodáshoz, folyamatos költség nélkül
- **KNX** épületautomatizáláshoz, 2026 szeptemberétől, külön modullal
- **Modbus RTU** napelemhez és dinamikus tarifához, a tervek szerint 2027 áprilisától, szintén modullal

## Miért fontos ez

A Home Assistant felhasználói már készítettek saját integrációkat Bosch és Buderus fűtéshez, többről is szó esik a projekt közösségi fórumán. A hivatalos felületnek dokumentációja és rögzített feladatköre van, így a tulajdonos kevésbé szorul nem hivatalos megoldásokra.

Van viszont egy egyértelmű korlát. Az internet nélkül is működő helyi felület semmit nem tud vezérelni. Aki a nyílt API-kkal állítani is szeretne, annak a webes változat kell, vele együtt pedig élő kapcsolat és a Bosch szerverei.

## Mit jelent ez neked

Ha Bosch hőszivattyúd van, először nézd meg, milyen átjáró van benne. A K40 RF adja a legtöbb lehetőséget. Utána a fejlesztői portál kompatibilitási listáján ellenőrizd a pontos típust.

Ha csak a hőmérsékletet és a fogyasztást szeretnéd látni, a helyi API az egyszerűbb út. Ha a fűtést olcsóbb vagy napos órákra tennéd át, várd meg a webes API-t, és legyen biztonságos alapbeállításod arra az esetre, ha elmegy a net.

Ha most veszel hőszivattyút, kérd írásban az átjáró típusát és a támogatott felületek listáját.

Források: [Bosch Home Comfort fejlesztői portál](https://developer.bosch-homecomfortgroup.com/), [Bosch Home Comfort interfészek](https://www.bosch-homecomfort.com/global/en/interfaces/)
