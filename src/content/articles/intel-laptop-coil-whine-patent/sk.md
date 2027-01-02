---
title: "Intel opisuje v patentovom dokumente notebook, ktorý zachytí vlastné pískanie a stíši ho"
description: "Dva mikrofóny by rozpoznali vysoký bzukot a systém by upravil napätie procesora. Intel zatiaľ neoznámil žiadny výrobok s touto technológiou."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Notebook otvorený na servis"
coverCredit: "Foto: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-správy, hardware]
date: 2027-01-02 07:26
image: /articles/intel-laptop-coil-whine-patent/share-sk.jpg
---

Intel opísal spôsob, ako môže notebook počas práce rozpoznať a znížiť vlastné elektrické bzučanie. Americký patentový úrad zverejnil dokument 31. decembra 2026 a web Wccftech o ňom písal 1. januára. Systém používa dva mikrofóny a jemne mení napájanie procesora.

Patentový dokument ukazuje, čo firma skúma. Intel neuviedol, že sa systém dostane do konkrétneho notebooku, a termín neexistuje.

## Odkiaľ zvuk prichádza

Pískanie cievok (po anglicky coil whine) môžete poznať ako slabý vysoký bzukot, ktorý často počuť pri ľahkej práci v tichej miestnosti. Napriek názvu ho nemusia spôsobovať cievky. Dokument sa zameriava na malé keramické kondenzátory na doske. Keď sa napätie na napájacích vetvách rýchlo mení, kondenzátory vibrujú a doska vibrácie zosilní do počuteľného zvuku.

Moderné procesory stále prepínajú medzi stavmi napájania, aby šetrili energiu, takýchto zmien je teda veľa. Výrobcovia ich môžu zmierniť pevným nastavením v BIOS-e. To však podľa článku míňa batériu neustále, aj keď nič nepočuť.

## Ako by systém fungoval

Podľa nápadu Intelu sa zasiahne iba vtedy, keď je hluk naozaj počuť:

1. Jeden mikrofón je v spodnej časti pri napájacích súčiastkach a ventilátore. Druhý je vo veku s displejom a sníma zvuk okolia.
2. Zvukový procesor oba signály porovná. Pozná otáčky ventilátora a počet jeho lopatiek, takže jeho hluk dokáže odpočítať.
3. Zvyšok považuje za bzučanie kondenzátorov.
4. Ak prekročí stanovenú hranicu a počuť ho aj cez ventilátor, algoritmus zmení napájanie príslušnej časti, napríklad výkonných jadier alebo grafiky.

Upravujú sa dve hodnoty. Prvou je rýchlosť zmeny napätia. Druhou je krátke oneskorenie medzi zmenami, hysteréza, vďaka ktorej kondenzátory vibrujú menej často. Algoritmus môže stáť na pevných pravidlách alebo na strojovom učení.

## Čísla z dokumentu

Intel uvádza príklad s kopírovaním súboru cez USB. Oneskorenie 50 milisekúnd na napájaní výkonných jadier znížilo hluk pri 6,3 kHz asi o 4 decibely, približne zo 14 na 10.

Monitorovací hardvér by spotreboval 3,3 miliwattu a mohol by ušetriť až 200 miliwattov. Wccftech to prepočítava na 9 až 30 minút výdrže navyše. Sú to údaje samotného Intelu a nezávislý test neexistuje.

Väčšina ladenia by prebehla v továrni. Notebook by sa znova kalibroval iba zriedka, napríklad po väčšej aktualizácii firmvéru alebo pri starnutí súčiastok.

## Otvorené otázky

Ak sa nápad dostane do predaja, mikrofón sledujúci počítač vyvolá otázky o súkromí. Článok neuvádza, ako by sa zvuk ukladal a či by sa funkcia dala vypnúť. Nevedno ani to, o koľko by ďalší mikrofón a spracovanie zvuku zvýšili cenu.

## Čo to znamená pre vás

Ak bzučí váš súčasný notebook, tento dokument vám nepomôže. Pomôcť môže niekoľko jednoduchých krokov:

- Počúvajte ho s nabíjačkou aj bez nej, zdrojom zvuku môže byť adaptér.
- Nainštalujte najnovší BIOS alebo firmvér od výrobcu.
- Prepnite režim napájania v operačnom systéme a sledujte, či sa zvuk zmení.
- Ak je notebook nový a hluk vám prekáža, využite lehotu na vrátenie. Pískanie cievok býva neškodné a reklamáciu môžu preto zamietnuť.

Pred kúpou si prečítajte recenzie, ktoré merajú hlučnosť, a notebook v prvých dňoch vyskúšajte v tichej miestnosti.

Zdroj: [Wccftech](https://wccftech.com/intel-patent-reduce-laptop-coil-whine-dynamic-voltage-control/)
