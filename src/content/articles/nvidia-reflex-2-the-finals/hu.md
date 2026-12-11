---
title: "Közel két évvel a bejelentés után megjelent az NVIDIA Reflex 2 a THE FINALS-ben, de a képkocka-generálással még nem működik"
description: "A THE FINALS az első játék NVIDIA Reflex 2 és Frame Warp támogatással. A késleltetés 26-ról 13 ms-ra csökken, a DLSS Frame Generationnel viszont még nem kompatibilis."
cover: "/images/library/lib-gaming-esports/cover.webp"
coverAlt: "E-sport versenyzők szimulátorokban egy élő eseményen"
coverCredit: "Fotó: Matti Blume / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DTM_esports,_EMS_2024,_Essen_(P1031995).jpg"
tags: [it-hírek, játék, nvidia]
date: 2026-12-11 07:27
image: /articles/nvidia-reflex-2-the-finals/share-hu.jpg
---

Az NVIDIA december 10-én, csütörtökön kiadta a Reflex 2-t, a késleltetéscsökkentő technológiája második generációját. Az első támogatott játék az Embark Studios ingyenes lövöldözős játéka, a THE FINALS. A megjelenés közel két évvel azután érkezett, hogy az NVIDIA 2025 januárjában, a CES-en először bemutatta a funkciót. A Reflex 2 minden GeForce RTX videokártyán és RTX Spark rendszeren fut, egyelőre azonban nem használható együtt a DLSS Frame Generation képkocka-generálással.

Az NVIDIA 2025 januárjában a THE FINALS-t és a VALORANT-ot nevezte meg az első játékokként, amelyek megkapják a Reflex 2-t. Utána hosszú csend következett, a játékosok hiába vártak megjelenési dátumra. A 2023. december 8-án indult THE FINALS így szinte pontosan a harmadik születésnapján kapja meg a funkciót.

## Így működik a Frame Warp

A Reflex 2 lényege a Frame Warp nevű eljárás. Az eredeti Reflex úgy csökkenti a késleltetést, hogy összehangolja a processzort és a videokártyát, így a képkockák nem várakoznak a renderelési sorban. A Frame Warp ennél tovább megy. Amíg a GPU még dolgozik egy képkockán, a CPU a legfrissebb egér- vagy kontrollerbemenet alapján kiszámítja, hol kell lennie a kamerának a következő képkockánál. Közvetlenül azelőtt, hogy a kész kép a monitorra kerülne, a Frame Warp ehhez az új kamerapozícióhoz igazítja.

A kép eltolása után a széleken kis hézagok maradnak, olyan részeken, amelyek az eredeti képkockán nem látszottak. Ezeket az NVIDIA egy prediktív renderelő algoritmussal tölti ki, amely a korábbi képkockák kamera-, szín- és mélységadatait használja. Az NVIDIA szerint a játékosok „frissített kameraperspektívával és lyukak nélkül látják a renderelt képet” (Players see the rendered frame with an updated camera perspective and without holes), ami a cég szerint pontosabb célzást és ellenfélkövetést tesz lehetővé.

A Wccftech fontos korlátra hívja fel a figyelmet: a Frame Warp „a kameraforgatás késleltetését csökkenti, nem a kattintásét” (reduces camera rotation latency, not click latency). Vagyis a nézet gyorsabban reagál az egér mozgatására, a tüzelőgomb megnyomása és a lövés közötti idő viszont nem rövidül ugyanígy.

A technika az NVIDIA e-sport kutatócsoportjának munkájára épül. A GamingOnLinux beszámolója szerint a kutatásban a frissebb egérbemenettel módosított képkockák 80 ms többletkésleltetést szüntettek meg, és a játékosok 30 százalékkal gyorsabban teljesítettek egy célzási tesztet.

## A számok

Az NVIDIA THE FINALS-re vonatkozó, a Wccftech által közölt adatai jól mutatják a különbséget. Reflex nélkül a rendszer késleltetése 50 ms volt, az eredeti Reflexszel 26 ms, a Reflex 2-vel és a Frame Warppal pedig 13 ms. Az NVIDIA szerint a Reflex 2 a felére csökkenti a késleltetést a Reflex 1-hez képest.

A cég egy processzorkorlátos tesztet is futtatott GeForce RTX 5090-en, 1080p felbontásban, átlagosan 246 képkocka per másodperc mellett. Itt a Reflex 1 17 ms-nál megállt, a Reflex 2 viszont 13 ms-ra vitte le a késleltetést. A hatást az NVIDIA FrameView alkalmazásával magad is lemérheted.

Az NVIDIA azt javasolja, hogy a Reflex 2-t csak 70 képkocka per másodperc fölött, korlátozatlan képfrissítéssel használd. Alacsonyabb képkockaszámnál nagyobbak a kitöltendő hézagok, ami ronthatja a képminőséget.

## Hiányzik a Frame Generation

A Reflex 2 jelenleg nem működik a DLSS Frame Generationnel. A Wccftech megjegyzi, hogy a versengő THE FINALS-játékosok közül sokan amúgy is kikapcsolják a képkocka-generálást, mert az többletkésleltetéssel jár, ugyanakkor az NVIDIA megfogalmazásából arra következtet, hogy dolgoznak a támogatáson. Dátumot nem közöltek.

Az NVIDIA kiad egy Reflex 2 SDK-t is, hogy bármely fejlesztő és modder beépíthesse a funkciót. A cég csak annyit mondott, hogy ez hamarosan megtörténik.

Linuxon egyelőre nyitott a kérdés. A GamingOnLinux szerint „jelenleg még nem világos, mennyire jól működik majd az NVIDIA Reflex 2 a Protonnal” (It's not currently clear how well NVIDIA Reflex 2 will work with Proton just yet).

## Mit jelent ez neked

Ha GeForce RTX kártyán játszol a THE FINALS-szel, és bőven 70 képkocka per másodperc fölött vagy, érdemes bekapcsolnod a Reflex 2-t. Gyors lövöldözős játékokban az egérrel való célzásnál a legnagyobb a nyereség. Ha a játszható képkockaszámhoz a Frame Generationre szorulsz, egyelőre választanod kell a két funkció között. Más játékokban a terjedés az SDK-n múlik, így amíg az NVIDIA nem adja ki, ne számíts gyors támogatási hullámra.

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/nvidia-reflex-2-released-with-the-finals-as-the-first-supported-game/), [Wccftech](https://wccftech.com/nvidia-reflex-2-arrives-the-finals-dlss-frame-generation/), [TechPowerUp](https://www.techpowerup.com/330822/nvidia-reflex-2-with-new-frame-warp-technology-reduces-latency-in-games-by-up-to-75-coming-to-the-finals-and-valorant)
