---
title: "Open source mód odomyká interný ProRes a 100p open gate na Lumix S9"
description: "Mód lumix-s9-mod pod licenciou MIT upravuje pamäť RAM fotoaparátu, nie firmvér. Pridáva ProRes, All-Intra a nové open gate režimy, len na firmvéri 2.1."
cover: "/images/library/lib-creative-camera-2/cover.webp"
coverAlt: "Kompaktný bezzrkadlový fotoaparát so zoomovým objektívom"
coverCredit: "Foto: Petar Milošević / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Panasonic_Lumix_DMC-G80.jpg"
tags: [it-správy, kreatívne nástroje, reverzné inžinierstvo]
date: 2026-12-17 07:02
image: /articles/lumix-s9-firmware-mod-prores/share-sk.jpg
---

Nezávislý vývojár zverejnil open source úpravu, ktorá na kompaktnom full frame fotoaparáte Panasonic Lumix S9 odomyká videorežimy, aké výrobca nikdy nevydal. Projekt lumix-s9-mod pridáva interný záznam ProRes, kodeky All-Intra s vysokým dátovým tokom a celoformátový 3K open gate režim až pri 100 snímkach za sekundu. CineD o móde informoval v stredu 16. decembra. Vývojár vystupuje pod menom wlxz-v a kód zverejnil na GitHube pod licenciou MIT.

Mód funguje iba na modeli DC-S9 s firmvérom 2.1. Nástroje pred zápisom overia verziu fotoaparátu a pri nezhode sa zastavia.

## Čo odomyká

Podľa CineD, ktorý vychádza z dokumentácie vývojára, mód ponúka:

- 42 režimov ProRes 422 a ProRes 422 HQ vo FHD, 4K a C4K.
- 43 nastavení All-Intra s tokom 200 až 800 Mb/s v 10-bitovom 4:2:2.
- Režimy 6K a 4K CinemaScope.
- Celoformátový 3K open gate pri 50p, 60p a 100p.
- Možnosť vypnúť redukciu šumu a doostrovanie vo fotoaparáte.

Testovací klip, ktorý CineD ukázal, bol natočený v C4K ProRes pri 25p, 10-bit 4:2:2 a 818 Mb/s. Pre porovnanie: sériový S9 ponúka open gate v 6K a 4K iba do 30p a 4K pri 60p iba s orezom na APS-C.

README na GitHube je vo vlastnom počítaní opatrnejšie. Uvádza 14 overených režimov a jeden ďalší, s ktorým sa ešte nenakrúcalo, a šestnásť vetiev H.264 4:2:2 označuje ako netestované, z nich dve prešli testom.

## Ako to funguje

Mód neflashuje nový firmvér. Používateľ pri zapnutí spustí fotoaparát v servisnom režime a pripojí ho k počítaču cez USB. Nástroj potom otvorí sériovú konzolu a zapíše úpravy do pracovnej pamäte fotoaparátu. Podľa README sa nič nezapisuje do flash pamäte, eMMC ani EEPROM. Vybratie batérie zhruba na päť sekúnd úpravy vymaže a fotoaparát sa vráti do pôvodného stavu.

CineD opisuje aj webový aktivátor, ktorý beží v Chrome alebo Edge cez WebUSB a WebSerial a dokáže nainštalovať až 15 režimov. Nástroje porovnávajú cieľové adresy v pamäti s pôvodnými bajtmi a pri akomkoľvek rozdiele sa zastavia. Balík neobsahuje firmvér Panasonicu: potrebné obrazy oddielov si musí majiteľ vytiahnuť z oficiálneho firmvéru 2.1 sám. Podľa CineD metódy vychádzajú z projektu Lightbulb, práce LoredCast pre Lumix S5 II.

## Riziká a záruka

Vývojár označuje časť repozitára za experimentálnu a netestovanú. README upozorňuje, že experimentálne vetvy môžu zmraziť živý náhľad, zaseknúť sa pri spustení záznamu, zastaviť sa po jednej až troch sekundách, vytvoriť súbory so zelenými okrajmi alebo bez indexu, prípadne uviaznuť v slučke pri štarte. Riešením je vždy vybratie batérie. Podľa README to zabráni zničeniu fotoaparátu, záznam sa však môže stratiť.

CineD mód označuje za neoficiálny výskumný projekt, nie produkt Panasonicu. Podľa redakcie jej Panasonic v novembri oznámil, že úpravy firmvéru odporučiť nemôže. CineD pripomína aj FUJIFILM, ktorý varoval, že upravené fotoaparáty môžu prísť o záruku. Rada redakcie je jasná: neskúšajte to na fotoaparáte, ktorý zajtra potrebujete na platenú zákazku.

## Čo to znamená pre vás

Ak máte Lumix S9 s firmvérom 2.1, mód vám môže dať ProRes a vyššie snímkové frekvencie, ktoré inak vyžadujú drahšie telo. Úpravy sú dočasné, riziko je však skutočné: zamrznutia, stratené klipy a možný spor o záruku. Testujte na náhradnej karte, dôležité natáčania robte so sériovými nastaveniami a ak chcete mód používať, neaktualizujte firmvér.

Zdroj: [CineD](https://www.cined.com/lumix-s9-firmware-mod-adds-internal-prores-and-full-frame-open-gate-at-100p/), [GitHub: lumix-s9-mod](https://github.com/wlxz-v/lumix-s9-mod)
