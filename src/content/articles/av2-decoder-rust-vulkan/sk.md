---
title: "Dekodér AV2 napísaný v Ruste zapája do prehrávania videa aj grafickú kartu"
description: "Otvorený projekt AV2-Vulkan je podľa vlastných meraní 1,5 až 2,1-krát rýchlejší než dav2d. Väčšinu práce však zatiaľ stále robí procesor."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, linux, open-source, video]
date: 2026-12-29 07:09
image: /articles/av2-decoder-rust-vulkan/share-sk.jpg
---

Nový otvorený projekt AV2-Vulkan dekóduje video vo formáte AV2 s pomocou grafickej karty. Je napísaný v jazyku Rust a grafický čip využíva cez výpočtové shadery Vulkan. Phoronix o ňom informuje 28. decembra 2026. Podľa vlastných meraní projektu dosahuje 1,5 až 2,1-násobok rýchlosti dekodéra dav2d od VideoLAN, ktorý používa iba procesor.

## Prečo AV2 potrebuje softvér

AV2 je nástupca formátu AV1, za ktorý sa neplatia licenčné poplatky. Verzia 1.0 jeho špecifikácie bola dokončená v roku 2026. Grafické karty majú na dekódovanie starších formátov samostatné obvody, ich návrh a uvedenie na trh však trvá roky. Phoronix pripomína, že na natívne dekódovanie AV2 v grafických čipoch si ešte počkáme.

Dovtedy musí prácu zvládnuť softvér. VideoLAN zverejnil dav2d na jar 2026. Vychádza z dekodéra dav1d pre AV1, ktorého [verzia 1.6 vyšla pred niekoľkými dňami](/sk/articles/dav1d-1-6-released/). Na kódovanie slúži [SVT-AV2](/sk/articles/svt-av2-open-source-encoder/).

AV2-Vulkan skúša strednú cestu. Výpočtové shadery sú malé programy, ktoré bežia na univerzálnej časti grafického čipu. Nepotrebujú špeciálny obvod na video, takže v princípe môžu nový formát priniesť aj na hardvér, ktorý ľudia už majú.

## Čo projekt zvláda

Dekodér spracuje oba základné typy snímok:

- **Kľúčové snímky**, ktoré obsahujú celý obraz.
- **Medzisnímky**, ktoré opisujú iba zmeny oproti iným snímkam.

Väčšina práce zatiaľ prebieha na procesore a cieľom je presunúť jej na grafický čip viac. Zdrojový kód je na GitHube v účte fer-marino pod voľnou licenciou BSD 2-Clause. Firmy ho teda môžu použiť aj vo vlastných produktoch.

## Ako čítať údaje o rýchlosti

Zrýchlenie 1,5 až 2,1-krát je vlastný výsledok projektu. Phoronix k nemu nezverejnil samostatný test. Podobné porovnanie závisí od procesora, grafického čipu, rozlíšenia aj skúšobných videí, takže na vašom počítači môže byť rozdiel iný.

Vyvíja sa aj konkurencia. Pri zverejnení dav2d boli v pláne ďalšie optimalizácie pre procesory x86, ARM a RISC-V.

Popri rýchlosti je na notebooku dôležitá aj spotreba. Dekodér využívajúci grafický čip musí presúvať dáta medzi dvoma časťami počítača. Koľko energie to stojí, článok Phoronixu neuvádza.

## Čo to znamená pre vás

Na bežné pozeranie videa si zatiaľ nemusíte nič inštalovať. Videí v AV2 je málo a projekt je v ranom štádiu, určený najmä vývojárom. Ak pracujete na softvéri pre video alebo sa učíte Vulkan, kód je dobrou ukážkou toho, ako sa dá dekódovanie rozdeliť medzi procesor a grafický čip.

Ak si vyberáte grafickú kartu, nerozhodujte sa podľa podpory AV2 cez shadery. Overte si radšej, či karta hardvérovo dekóduje AV1, lebo to využijete už teraz.

Zdroje: [Phoronix o AV2-Vulkan](https://www.phoronix.com/news/AV2-Vulkan), [Phoronix o dav2d](https://phoronix.com/news/dav2d-open-source-av2-decode)
