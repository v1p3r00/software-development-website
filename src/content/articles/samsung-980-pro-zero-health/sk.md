---
title: "Samsung 980 PRO hlási po zápise 129 TB stav 0 %, známa chyba firmvéru to nemusí vysvetľovať"
description: "Disk s kapacitou 1 TB z príspevku na Reddite klesol na nulu pri pätine garantovaného zápisu. Jeho firmvér nie je verzia spájaná s poruchami z roku 2023."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2,5-palcový disk SSD SATA"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-správy, hardware, ssd, samsung]
date: 2026-12-27 07:29
image: /articles/samsung-980-pro-zero-health/share-sk.jpg
---

Na Reddite sa objavil prípad 1TB disku Samsung 980 PRO, ktorý po zápise približne 129 TB hlási stav 0 %. Samsung pri tomto modeli uvádza životnosť 600 TB, disk sa teda dostal na nulu asi pri 21,5 % tejto hodnoty. Web Wccftech o tom písal 25. decembra a za možnú príčinu označil chybný firmvér.

Ide o jediné hlásenie podložené snímkou obrazovky. Vyjadrenie Samsungu v článku nie je a disk nikto nezávisle nepreveril.

## Čo ukazuje snímka

Príspevok zverejnil účet Braynless. Na poruchu disku najprv upozornil Windows, potom nasledovala kontrola v programe CrystalDiskInfo. Ten ukázal tieto údaje:

- zápis 129 361 GB a čítanie 99 844 GB
- 21 924 hodín prevádzky, teda asi dva a pol roka
- teplota 55 °C
- nula chýb média a integrity údajov
- firmvér vo verzii 4B2QGXA7

Táto kombinácia je zvláštna. Podľa ukazovateľa stavu je disk opotrebovaný, no nezaznamenal ani jednu chybu. V diskusii zaznelo aj to, že množstvo rezervných buniek ešte nekleslo pod kritickú hranicu.

## Otázka firmvéru

Model 980 PRO už problémy mal. Tom's Hardware v januári 2023 písal, že americký výrobca počítačov Puget Systems eviduje veľa porúch, najmä pri 2TB verziách. Disky sa prepli do režimu iba na čítanie a údaje sa potom nedali obnoviť. Samsung vydal opravu.

Vtedajšia chyba sa týkala firmvéru 3B2QGXA7. Ten istý článok uvádza, že verzie 4B2QGXA7 a 5B2QGXA7 zasiahnuté nie sú. Na disku z Redditu beží 4B2QGXA7, takže podľa dostupných informácií chyba z roku 2023 tento prípad nevysvetľuje.

Líšia sa aj príznaky. V roku 2023 varoval rastúci počet chýb média, tu žiadne nie sú. Možná je iná chyba firmvéru, nesprávny údaj o stave aj skutočné opotrebovanie.

## Čo radila diskusia

Na Reddite odporúčali úplnú kontrolu a rozšírený test v programe Samsung Magician. Niektorí radili aktualizovať firmvér. Iní upozorňovali, že aktualizácia existujúce opotrebovanie nevráti a veľká záťaž môže slabý disk prepnúť do režimu iba na čítanie.

Údaje z disku sú už podľa príspevku zálohované.

## Čo to znamená pre vás

Jeden prípad nedokazuje, že disky 980 PRO hromadne zlyhávajú. Päťminútovú kontrolu si však zaslúži. Otvorte Samsung Magician alebo CrystalDiskInfo a pozrite si stav, počet chýb média a verziu firmvéru.

Ak vidíte 3B2QGXA7, najprv zálohujte a potom aktualizujte, pretože pri tejto verzii je chyba potvrdená. Ak stav klesá oveľa rýchlejšie, než zodpovedá objemu zápisu, skopírujte si súbory inam ešte pred testami. Potom sa v predajni alebo v Samsungu opýtajte na záruku.

Percento stavu je len odhad samotného disku. Pravidelná záloha vás ochráni lepšie ako číslo na obrazovke.

Zdroje: [Wccftech](https://wccftech.com/samsung-980-pro-1tb-0-percent-health-129tb-buggy-firmware/), [Tom's Hardware](https://www.tomshardware.com/news/samsung-980-pro-ssd-failures-firmware-update)
