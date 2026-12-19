---
title: "Sony szabadalmi bejelentés játékonként külön MI-zajszűrőt ír le a sugárkövetéshez"
description: "A december 17-én közzétett US 2026/0406372 A1 egy előre betanított gépi tanulásos zajszűrő játékonkénti finomhangolását írja le. Egy héttel korábban általánosabb Sony-bejelentés jelent meg."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Profi játékvezérlő elölről"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-hírek, gaming, playstation, ray-tracing]
date: 2026-12-19 07:21
image: /articles/ps6-patent-game-denoisers/share-hu.jpg
---

Egy frissen közzétett Sony szabadalmi bejelentés azt írja le, hogyan kaphatnak az egyes videojátékok saját, MI-alapú zajszűrőt a sugárkövetéses (ray tracing) grafikához, ahelyett hogy minden cím ugyanazt az általános modellt használná. A "Machine Learning Based Denoisers for Images" (Gépi tanuláson alapuló zajszűrők képekhez) című, US 2026/0406372 A1 számú bejelentést 2026. december 17-én tették közzé. Elsőként a Patentlyze szabadalomfigyelő oldal vette észre, a Wccftech december 18-án írt róla. A szabadalmi bejelentések nem igazolnak termékeket, és a Sony semmilyen konzolhoz nem kötötte a technológiát.

## A megoldandó probléma

A sugárkövetés azt számolja ki, hogyan verődik vissza a fény egy jelenetben, valós időben azonban egy játék pixelenként csak kevés sugarat engedhet meg magának. A nyers eredmény zajos, pöttyös és szemcsés, ezért a játékok zajszűrővel állítják helyre a tiszta képet. Az Nvidia DLSS Ray Reconstruction például több kézzel hangolt zajszűrőt egyetlen, nagy mennyiségű képadaton tanított MI-modellel vált ki.

Egy általános modellnek minden jelenettípuson és látványvilágon működnie kell. A Sony bejelentése "alkalmazásspecifikus zajszűrők biztosítását" írja le: egy előre betanított gépi tanulásos zajszűrőt egy adott alkalmazáshoz "finomhangolnak", mielőtt valós idejű zajszűrésre bevetnék.

## Hogyan működik a módszer

A dokumentum tanár-diák felállást ír le. A fejlesztő a játékból származó zajos tesztfelvételt egy felhőszolgáltatásba küldi. Ott egy nagy MI-"tanár" modell tiszta referenciaképkockákat készít a felvételből. Ezután egy kisebb "diák" zajszűrőt finomhangolnak a zajos és tiszta képkockapárokon, így az megtanulja az adott játék látványát. Az elkészült diákmodell a játékban fut, és a leírás szerint néhány ezredmásodperc alatt dolgoz fel egy képkockát.

A cél láthatóan egy olyan zajszűrő, amely elég kicsi ahhoz, hogy minden képkockánál fusson, mégis annak a játéknak a látványán tanult, amellyel együtt megjelenik. Ez a fix hardverű konzolokon számít igazán, ahol a képkockánkénti időkeret minden ezredmásodperce fontos.

## Kapcsolódó bejelentések sorozata

Ez körülbelül egy héten belül a második ilyen jellegű Sony-bejelentés. A Wccftech korábban egy általánosabb Sony szabadalmi bejelentésről is beszámolt egy MI-zajszűrőről, amelyet a DLSS Ray Reconstructionhöz hasonlított. A TweakTown a Patentlyze-ra hivatkozva december 15-én további két Sony Interactive Entertainment bejelentésről írt: az US 2026/0398177 A1 számú, "Temporally Stable Monte Carlo Denoising Using a Generative Adversarial Network" című dokumentum egy olyan diszkriminátort használ, amely elveti a villódzó képkockasorozatokat, így csökkenti a szellemképet, az US 2026/0398328 A1 pedig egy olyan modellt ír le, amely visszavert fényt ad egy olcsó, közvetlen megvilágítású rendereléshez.

A TweakTown kiemeli, hogy egyik bejelentés sem említi a PlayStation 6-ot, és a Sony nem mutatott be eredményt egyikből sem. A lap szerint "nehéz megmondani, hogy ezek a technológiák valaha bekerülnek-e egy játékrendszerbe".

## Mi várható

A nagyvállalatok rengeteg ötletre nyújtanak be szabadalmat, amelyek sosem válnak termékké, és egy közzétett bejelentés még nem megadott szabadalom. A bejelentések sora mégis azt mutatja, hogy a Sony befektet a gépi tanulásba a sugárkövetéses renderelés terén, ahol a jelenlegi PlayStation 5 Pro már MI-alapú felskálázást használ. Arról, hogy ezeket a technikákat hogyan használnák, valószínűleg csak egy következő generációs hardver hivatalos bejelentésekor derülne ki több, ilyet pedig a Sony nem tett.

## Mit jelent ez neked

A játékosok számára ma semmi sem változik. Ha a megoldás valaha konzolra kerül, gyakorlati haszna tisztább sugárkövetéses fények és tükröződések lennének kisebb teljesítményáron, játékonként hangolva. Egyelőre a bejelentéseket a kutatási irány jeleként érdemes kezelni, nem egy jövőbeli PlayStation funkciólistájaként.

Forrás: [Wccftech](https://wccftech.com/playstation-6-ray-tracing-boost-sony-patent-game-specific-denoisers-dlss-ray-reconstruction-equivalent/), [TweakTown](https://www.tweaktown.com/news/115297/sony-patents-ai-ray-tracing-denoiser-and-lighting-model-but-neither-names-the-ps6/index.html)
