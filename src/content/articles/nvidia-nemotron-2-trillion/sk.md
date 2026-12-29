---
title: "Nvidia vyvíja model Nemotron s približne 2 biliónmi parametrov, tvrdí George Grigorev"
description: "Vlajkový model má prísť v roku 2027 a naraz používať asi 100 miliárd parametrov. Informácia pochádza z rozhovoru, Nvidia ho oficiálne neohlásila."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-správy, ai, nvidia]
date: 2026-12-29 07:29
image: /articles/nvidia-nemotron-2-trillion/share-sk.jpg
---

Nvidia pracuje na AI modeli s približne 2 biliónmi parametrov. Hovorí o tom George Grigorev z výskumu Nvidie, ktorý sa venuje trénovaniu modelov, v rozhovore pre MTS Markets. Wccftech o ňom informoval 28. decembra. Model má prísť v neskoršej časti budúceho roka, teda v roku 2027.

Parametre sú čísla, ktoré sa model naučí počas trénovania. Keď ich je viac, dokážu uchovať viac vedomostí, potrebujú však aj viac pamäte a výpočtového výkonu. Slovenský bilión je tisíc miliárd, v angličtine sa mu hovorí trillion.

## Naraz pracuje len časť

Podľa rozhovoru má model zhruba dva bilióny parametrov, z toho 100 miliárd aktívnych. Celkový počet je teda približný a aktívna časť sa používa pri spracovaní každého tokenu, čiže malého kúska textu.

Takejto stavbe sa hovorí zmes expertov (mixture of experts). Model sa skladá z mnohých špecializovaných častí a v každom kroku zapne len niektoré. Odpoveď je tak lacnejšia na výpočet, než keby vždy pracoval celý model. V pamäti však musia byť uložené všetky parametre.

Mierku ukazuje náš vlastný hrubý výpočet. Aj keby sa každý parameter stlačil na pol bajtu, 2 bilióny zaberú asi 1 terabajt. To sa nezmestí do bežného počítača ani do jednej grafickej karty.

## Tvrdenie o šesťnásobnej rýchlosti

V rozhovore zaznelo aj to, že model má byť šesťkrát rýchlejší. Článok nevysvetľuje, oproti čomu, takže údaj zatiaľ veľa nehovorí. Nvidia sa má sústrediť na rýchlosť a na množstvo textu, ktoré sa dá spracovať na Vera Rubin, jej novej platforme pre dátové centrá.

## Menšia verzia na stôl

V pláne je aj menší model na lokálne použitie. Vzniknúť má tak, že sa odstránia málo využívaní experti. Cieľovým zariadením je DGX Spark, malý počítač Nvidie pre vývojárov AI. Podľa Wccftech je táto práca na začiatku. Veľkosť menšieho modelu nie je známa.

## Čo nevieme

Správa stojí na jedinom rozhovore. Chýba oficiálne oznámenie Nvidie, presný dátum, výsledky testov, cena aj licenčné podmienky. Plány pri modeli, ktorý sa ešte vyvíja, sa môžu zmeniť.

Z článku nie je jasné ani to, ako model súvisí s [rodinou otvorených modelov Nemotron 4](/sk/articles/nvidia-nemotron-4-open-models/), ktorú Nvidia predstavila v decembri. Prvý z nich, Nemotron 4 Super, má vyjsť začiatkom roka 2027.

## Čo to znamená pre vašu firmu

Zatiaľ nie je čo kupovať ani o čom rozhodovať. Model takejto veľkosti by bežal v dátových centrách, takže väčšina firiem by ho používala nanajvýš cez cloudovú službu.

Užitočnejšia môže byť menšia verzia, pretože pri modeli na vlastnom hardvéri zostávajú dokumenty vo firme. Ak vás to zaujíma, vyskúšajte niektorý z dostupných otvorených modelov na skutočnej úlohe, napríklad na triedení prichádzajúcich e-mailov. Zistíte, akú kvalitu potrebujete, a nové modely sa vám budú ľahšie posudzovať.

Zdroj: [Wccftech](https://wccftech.com/nvidia-2t-parameter-nemotron-model-2027-launch/)
