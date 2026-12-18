---
title: "Open-source nástroj UnhobbleX rozkladá starý PhysX až na 32 vlákien procesora v klasických hrách"
description: "Bezplatný nástroj z GitHubu upravuje staré knižnice PhysX tak, aby fyzika v hrách ako Batman: Arkham City bežala na viacerých jadrách."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, modding, gaming, physx]
date: 2026-12-18 07:07
image: /articles/physx-multicore-unhobblex/share-sk.jpg
---

Nezávislý vývojár vystupujúci na GitHube pod menom „villevu" vydal UnhobbleX, open-source nástroj, vďaka ktorému staré hry s PhysX počítajú fyziku na mnohých jadrách procesora namiesto jedného. Podľa článku Wccftech zo 17. decembra 2026 nástroj upravuje podporované staršie runtime knižnice PhysX tak, aby sa výpočty rozložili až na 32 vlákien. Stiahnuť sa dá zadarmo zo stránky vydaní projektu na GitHube a autor ho označuje za rozpracovaný.

## Problém jedného jadra

PhysX je fyzikálny engine od NVIDIA. Koncom prvej dekády a začiatkom druhej dekády tohto storočia ho mnohé hry používali na efekty ako trosky, látky, dym a častice. Tie boli navrhnuté pre grafické karty NVIDIA. Ak hráč nemal podporovanú kartu alebo vypol GPU PhysX, práca prešla na procesor. Podľa článku je táto stará cesta jednovláknová a používa zastarané inštrukcie x87 pre výpočty s pohyblivou čiarkou. Aj moderný viacjadrový procesor tak na fyziku využíva len jedno jadro, a keď obrazovku zaplnia výbuchy alebo trosky, snímková frekvencia prudko klesne.

Téma sa nedávno vrátila do pozornosti. NVIDIA s radom GeForce RTX 50 na architektúre Blackwell ukončila podporu 32-bitovej CUDA, a tým staršie 32-bitové hry s PhysX na týchto kartách prišli o akceleráciu na GPU. Majitelia najnovších kariet NVIDIA aj používatelia AMD Radeon a Intel Arc tak mali na výber pomalú cestu cez procesor alebo druhú, staršiu kartu NVIDIA len na fyziku.

## Čo UnhobbleX mení

Nástroj má dva režimy. Štandardný viacvláknový režim zachováva pôvodné fyzikálne efekty a mení len rozdelenie práce. Experimentálny režim UnhobbleX+ pridáva optimalizácie pre konkrétne hry, ktoré môžu ďalej zrýchliť beh, no za cenu možnej straty vizuálnej presnosti.

Autor uvádza, že viacvláknový režim na procesore môže v niektorých situáciách predbehnúť aj PhysX akcelerovaný na GPU, pretože grafická karta sa potom venuje len vykresľovaniu. Článok neobsahuje tabuľku meraní. Úvodný obrázok ukazuje scénu so streľbou, ktorá s pôvodným PhysX beží pri 15 snímkach za sekundu a s UnhobbleX pri 200. Testovací počítač mal procesor AMD Ryzen 7 3700X a kartu GeForce RTX 3090, pričom PhysX bežal na procesore. Wccftech pripomína, že 3700X vyšiel v roku 2019, takže zatiaľ nie je jasné, ako sa nástroj škáluje na súčasných procesoroch.

## Podporované hry

Aktuálny zoznam: Borderlands 2, Metro 2033, Metro: Last Light, Batman: Arkham Asylum, Batman: Arkham City, Mafia II Classic, verejné demo Mafia II, Mirror's Edge a technické demo Cryostasis. Edície Metro Redux podporované nie sú. Borderlands 2, Batman: Arkham City a Metro 2033 patria medzi najznámejšie ukážky efektov GPU PhysX.

## Ohlasy

Projekt sa objavil aj na subreddite r/pcgaming pod názvom „Fixing the single core problem in PhysX". Keďže nástroj beží celý na procesore, zaujíma najmä hráčov s hardvérom inej značky ako NVIDIA, ktorí doteraz plné efekty plynulo spustiť nemohli.

## Čo to znamená pre vás

Ak máte niektorú z podporovaných hier a viacjadrový procesor, UnhobbleX vám môže umožniť zapnúť efekty PhysX bez obvyklého spomalenia, bez ohľadu na grafickú kartu. Ide o komunitný a stále rozpracovaný projekt, preto rátajte s chybami, zálohujte pôvodné súbory hry a pred inštaláciou si na GitHube overte aktuálny zoznam hier.

Zdroj: [Wccftech](https://wccftech.com/developer-fixes-nvidia-physxs-longstanding-single-core-cpu-bottleneck-delivering-performance-that-can-even-surpass-gpu-accelerated-physx/), [UnhobbleX na GitHube](https://github.com/villevu/UnhobbleX)
