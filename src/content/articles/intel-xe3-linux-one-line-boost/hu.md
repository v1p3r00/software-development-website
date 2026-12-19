---
title: "Egy sornyi Mesa-módosítás akár 12,6 százalékkal gyorsítja a játékokat Intel Xe3 grafikán Linuxon"
description: "Az ANV Vulkan-driverben a subgroup méret 32-re emelése Xe3-on akár 12,63 százalékkal több fps-t adott a Phoronix tesztjeiben. A Mesa 27.0-ban érkezik."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód, intel, gpu]
date: 2026-12-19 07:18
image: /articles/intel-xe3-linux-one-line-boost/share-hu.jpg
---

Egy apró módosítás az Intel nyílt forráskódú Linuxos Vulkan-driverében érezhetően magasabb képkockasebességet hoz a cég legújabb integrált grafikus egységein. A javítás a Mesa 27.0 fejlesztői ágába került, és a Phoronix 2026. december 17-én számolt be róla. Lényege, hogy az Xe3 és az újabb GPU-kon az alapértelmezett subgroup méret 32 lett. A Phoronix játéktesztjeiben ez akár 12,63 százalékos gyorsulást hozott.

## Mi változott

A módosítás az Intel ANV driverét érinti, vagyis azt a Mesa-komponenst, amely a Vulkan API-t valósítja meg Intel GPU-kon. Eddig az ANV az Xe2 és újabb hardveren 16-os, a régebbi chipeken 8-as subgroup méretet használt. Mostantól az Xe3 és minden újabb architektúra 32-t kap.

A subgroup a shaderhívások azon csoportja, amelyet a GPU együtt, egy ütemben futtat, hasonlóan az NVIDIA "warp" vagy az AMD "wave" fogalmához. A méret befolyásolja, mennyire hatékonyan tölti ki a shadermunka a végrehajtó egységeket, és az ideális érték architektúránként eltér. Az Xe3-nál a szélesebb csoport sok játék esetében jobban beválik.

A Phoronix leírása szerint egyetlen feltételes utasítás változott. A sorhossz-szabályok miatt ez a forráskódban több sorra nyúlik, és a javítás egy elavult kódkommentet is töröl. Ez a komment egyébként már az Xe2-nél is az érték emelését javasolta. A változás a Mesa GitLabján a 47541-es merge requestként szerepel.

## Mérési eredmények

Az Xe3 az Intel Panther Lake és Wildcat Lake processzoraiban található grafikus architektúra, a beállítás pedig a jövőbeli Xe3P hardverre is vonatkozik. A Phoronix eredményei Xe3 grafikán:

- Elder Scrolls cím: +12,63 százalék, a tesztsorozat legnagyobb javulása
- A Plague Tale: +8,48 százalék
- Returnal: +5,24 százalék
- Resident Evil 4: +1,15 százalék
- A többi tesztelt játék: nagyjából 1 százalék

A haszon tehát játékonként nagyon eltér. Néhány cím kétszámjegyű gyorsulást kap, mások alig mozdulnak.

## Miért csak most

A Phoronix meglepőnek tartja, hogy a váltás nem az Xe3 hardver megjelenésekor történt meg, hiszen a kódkomment már ebbe az irányba mutatott. A lap szerint az Intel új, a Mesa 26.3 óta stabil "Jay" shaderfordítója is szerepet játszhat abban, hogy a nagyobb subgroup méret megtérül. Más fordító mellett ugyanis az egyes méretek előnyei és hátrányai is eltolódhatnak.

Ez illeszkedik a Linuxos grafika általános mintájába. A gyártók és a közösségi fejlesztők a chipek megjelenése után még sokáig találnak tartalékokat a driverek alapbeállításaiban és a fordítók heurisztikáiban, és ezek a nyereségek a disztribúciós frissítésekkel automatikusan eljutnak a felhasználókhoz.

## Mikor érkezik

A változás a Mesa 27.0-devel ágban van. A Phoronix várakozása szerint a Mesa 27.0 nagyjából 2027 első negyedévének közepén jelenik meg. A folyamatosan frissülő disztribúciók, például az Arch Linux, általában néhány napon vagy héten belül átveszik az új Mesa-verziókat. A fix kiadási ciklusú rendszerek lassabbak, hacsak a felhasználó nem telepít újabb Mesát külső tárolóból. Aki Gitből fordítja a Mesát, már most kipróbálhatja.

Az alkalmazásokon semmit sem kell változtatni. A Vulkanon futó játékok, köztük a Protonnal és DXVK-val vagy VKD3D-Protonnal futtatott windowsos címek is profitálnak az új driverből.

## Mit jelent ez a vállalkozásodnak

Azoknak a cégeknek, amelyek Panther Lake chipes Linuxos laptopokat telepítenek, vagy Intel integrált grafikára építenek termékeket, ez ingyenes teljesítménynövekedés egy rutinszerű driverfrissítéssel. Egyben emlékeztető arra is, hogy Linuxon a GPU-teljesítmény nagyban függ a Mesa verziójától. Aki hardvert mér vagy minősít, rögzítse a pontos driververziót, mert egy későbbi Mesa-kiadás a hardver változása nélkül is több százalékkal módosíthatja az eredményeket.

Forrás: [Phoronix](https://www.phoronix.com/news/Intel-Xe3-Subgroup-32), [Mesa GitLab, 47541-es merge request](https://gitlab.freedesktop.org/mesa/mesa/-/merge_requests/47541)
