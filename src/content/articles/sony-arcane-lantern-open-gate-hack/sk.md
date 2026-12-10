---
title: "Neoficiálny hack Arcane Lantern prináša open gate video na Sony a7 IV, FX3, FX30 a FX6"
description: "Komunitný projekt cez servisný USB režim Sony zapisuje úpravy len do RAM a odomyká 3:2 záznam z celého snímača. Vybratie batérie vráti stav z výroby."
cover: "/images/library/lib-creative-cinema-camera/cover.webp"
coverAlt: "Digitálna filmová kamera s objektívom"
coverCredit: "Foto: MMuzammils / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Cinema_Camera_with_lens.JPG"
tags: [it-správy, video, reverzné inžinierstvo]
date: 2026-12-10 07:06
---

Komunitný projekt Arcane Lantern odomyká 3:2 open gate záznam videa na viacerých fotoaparátoch Sony, ktoré z výroby nahrávajú len vo formáte 16:9, informoval tento týždeň server CineD. Na modeli a7 IV hack zaznamenáva celý snímač v rozlíšení 3840 x 2560 aj 5,7K (5760 x 3840) a testeri hlásia funkčný open gate aj na filmových kamerách FX3, FX30 a FX6. Projekt je neoficiálny, nejde o produkt Sony a sám vývojársky tím označuje každé vydanie za testovací balík.

## Ako hack funguje

Open gate znamená záznam z celej výšky snímača namiesto orezu na širokouhlý obraz 16:9. Filmári ho využívajú na dodatočné prekomponovanie, na výrobu vodorovnej aj zvislej verzie z jedného záberu či pri anamorfných objektívoch. Podľa CineD firmvér a7 IV už obsahuje režim snímača 3:2 v plnej výške, z neho však nevedie žiadna cesta do video enkodéra. Arcane Lantern túto cestu vytvára.

Robí to bez nahrávania upraveného firmvéru. Každý balík prepne fotoaparát do servisného USB režimu Sony pomocou kódu z open source projektu Sony-PMCA-RE a zapíše dočasné nastavenia do pamäte prístroja. Úpravy existujú len v RAM. Studený štart, teda vybratie batérie zhruba na desať sekúnd, vráti fotoaparát do stavu z výroby. README projektu upozorňuje, že prístroj sa môže vrátiť do pôvodného stavu aj vtedy, ak zostane vypnutý dlhšie než pár sekúnd, takže po úplnom vypnutí treba úpravu použiť znova.

Inštalácia sa líši podľa platformy. Vo Windowse treba nainštalovať Python a ovládač libusb cez Zadig. Na Macu všetko potrebné nainštaluje skript, bez kroku s ovládačom. Aplikácia pre Android dokáže úpravu nahrať cez USB-C z telefónu s podporou OTG. Od 29. novembra prebiehajú všetky kroky v jednej USB relácii, takže potvrdenie „Image Transfer (MSC)" sa na displeji fotoaparátu zobrazuje zriedkavejšie.

Projekt uvádza aj prácu iných: výskum zverejnený pod prezývkou Erlla, ktorý ukázal, že cez bežný USB kábel sa dá na a7 IV spustiť kód, a výskum funkcií rovnakého modelu zverejnený pod prezývkou leogenot. Názov nadväzuje na tradíciu projektov Magic Lantern pre fotoaparáty Canon a Wonder Lantern.

## Stav podľa modelov

Najďalej je a7 IV. Open gate v plnom formáte s rozlíšením 3840 x 2560 funguje od 18. novembra 2026, testovaný pri 24p v 10-bitovom 4:2:2 log zázname vo formátoch XAVC S aj XAVC HS. Open gate v 5,7K projekt potvrdil o dva dni neskôr. Balík pre a7 IV vyžaduje firmvér 6.02.

Pri FX3, FX30 a FX6 podľa CineD testeri hlásia funkčný open gate, rozlíšenia ani podrobné výsledky však server neuvádza. To isté platí pre FX2, a7S III a ZV-E1. Podľa Sony Alpha Rumors má projekt na GitHube samostatné testovacie repozitáre aj pre ďalšie telá vrátane a7 III, a7C, a7C II, a1 II a a6700, s rôznym stupňom pokroku. Celkovo projekt pokrýva viac než tucet fotoaparátov Sony.

Tím má aj ďalší cieľ, ktorý zatiaľ nedosiahol. Sony obmedzuje kontinuálne automatické ostrenie s objektívmi tretích strán na 15 snímok za sekundu a projekt podľa Sony Alpha Rumors pracuje na reverznom inžinierstve algoritmov automatického ostrenia, aby tento limit odstránil.

## Riziká

Oba weby jasne opisujú nevýhody. Prepnutie do servisného režimu a úprava fotoaparátu sú na vlastné riziko majiteľa a môžu znamenať stratu záruky. Sony Alpha Rumors dodáva, že hacky môžu prístroj úplne znefunkčniť, náročný 5,7K záznam môže spôsobiť prehrievanie, na ktoré hardvér nie je stavaný, a budúce aktualizácie firmvéru od Sony môžu funkcie odstrániť. CineD neodporúča skúšať úpravu na fotoaparáte, ktorý je potrebný na platenú prácu, a radí počkať na ďalšie testy alebo na oficiálny 3:2 záznam od Sony.

Sony sa v prehľadaných správach k projektu verejne nevyjadrila.

## Čo to znamená pre vás

Ak natáčate na niektorom z týchto modelov a chcete open gate, Arcane Lantern je prvá možnosť vyskúšať ho bez kúpy nového fotoaparátu. Úpravy len v RAM sú menej riskantné než nahrávanie vlastného firmvéru, pretože vybratie batérie zmenu vráti. Stále však ide o servisný režim a testovacie balíky, preto je rozumné skúšať na záložnom tele, sledovať teplotu pri dlhých 5,7K záberoch a pracovný fotoaparát nechať na pôvodnom firmvéri, kým projekt nedozrie.

Zdroj: [CineD](https://www.cined.com/sony-open-gate-hack-arcane-lantern-comes-to-a7-iv-fx3-fx30-and-fx6-32-full-sensor-5-7k-and-ram-only-patches/), [Sony Alpha Rumors](https://www.sonyalpharumors.com/arcane-lantern-aims-to-extend-open-gate-on-all-sony-alpha-and-fx-camera-and-to-remove-the-15fps-limit-on-third-party-lenses/), [Arcane Lantern na GitHube](https://github.com/ArcaneLantern)
