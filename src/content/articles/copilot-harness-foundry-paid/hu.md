---
title: "Fizetős lett a Copilot harness a Foundry Agent Service-ben"
description: "A Microsoft a modell- és eszközhasználat mellett vCPU-óra és GiB-óra alapján is számláz."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-22 10:00
---

A Microsoft fizetőssé tette a Copilot harness nevű eszközt a Foundry Agent Service-ben. Az eszköz 2026. október 28. óta nyilvános előzetesben érhető el, a futtatása pedig november végéig ingyenes volt. December 1-jétől használat alapján kell fizetni érte. A homokozó számítási kapacitását és memóriáját vCPU-óránként és GiB-óránként számlázzák, a modellhívásokat és a külön árazott eszközöket pedig továbbra is külön.

A Copilot harness egy felügyelt megoldás olyan MI-ügynökök építésére, amelyek következtetnek, eszközöket használnak, és hosszú feladatokat hajtanak végre. Az ügynök ciklusát és a homokozót, amelyben dolgozik, a Microsoft futtatja. Négy építőeleme van: újrahasznosítható készségek, a Foundryn vagy a Model Context Protocolon (MCP) keresztül csatlakoztatott eszközök, beépített alügynököknek kiadható feladatok, valamint verziókezelésben tárolt ügynökleírások. Az ügynökök fájlokkal és kóddal dolgozhatnak, az eszközkapcsolatok pedig kifejezetten beállított hitelesítést és jóváhagyást használnak. A fejlesztők a vezérlés átírása nélkül választhatnak támogatott Foundry-modellt.

A Foundry háromféle építési módot kínál: promptalapú ügynököket a harness nélkül, promptalapú ügynököket a harnesszel, valamint hosztolt ügynököket azoknak a csapatoknak, amelyek saját keretrendszert hoznak. Az előzetes alatt a harnesst az ügynök létrehozásakor kell kiválasztani, a meglévő ügynököket később nem lehet átállítani rá. Ügynököt a Foundry portálon vagy az Azure Developer CLI-vel lehet létrehozni. A Microsoft példája egy kutatási ügynök, amely webes keresést és Code Interpretert használ, a készségei pedig egy SKILL.md fájlban vannak leírva.

Forrás: [Microsoft](https://devblogs.microsoft.com/foundry/microsoft-copilot-harness-in-foundry/), 2026. december 1.
