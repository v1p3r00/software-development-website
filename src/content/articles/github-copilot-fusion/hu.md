---
title: "A GitHub szerint a Copilot Fusion harmadannyi költséggel vezet egy kódoló ügynök rangsort"
description: "Az Artificial Analysis indexén a Fusion Max 60 pontot ért el feladatonként 4,13 dollárért, a Claude Code és az Opus 5.5 párosa 12,61 dollárba került."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, ai, fejlesztői-eszközök, github]
date: 2026-12-09 07:38
---

A GitHub szerint a Copilot Fusion rendszere most az első egy független kódoló ügynök rangsorban, miközben feladatonként nagyjából harmadannyiba kerül, mint az Anthropic Claude Code eszköze az Opus 5.5 modellel. A cég 2026. december 7-én tette közzé az eredményeket a blogján, mintegy hat héttel azután, hogy a Fusion október végén, a GitHub Universe konferencián általánosan elérhetővé vált.

## Mit csinál a Copilot Fusion

A Copilot Fusion nem egyetlen AI-modellre épül. Egy programozási feladat minden lépéséhez kiválasztja és kombinálja a modelleket. A rendszer a szeptemberi Project HydraFusion kutatási előzetesből nőtt ki, és ezt az irányító réteget a Copilot automatikus modellválasztásával egyesíti. A GitHub megfogalmazásában a Fusion „a rutinmunkát hatékony modellekhez rendeli, az összetett, nagy hatású lépéseket pedig erősebbekhez továbbítja”.

Háromféle munkafolyamatot használ. Az egyszerű módban egy modell végez el egy lépést. A lépcsőzetes módban egy minőségellenőrzés vagy elfogadja egy olcsóbb modell válaszát, vagy továbbadja egy erősebbnek. A kritikai módban az egyik modell a másik munkáját nézi át. A fejlesztők három erőfeszítési szint közül választhatnak: Standard, High és Max. A The New Stack az indulásakor arról írt, hogy a rendszergazdák korlátozhatják, mely modelleket használhatja a Fusion, modellenként szabályokat állíthatnak be, és eldönthetik, hogy ez legyen-e az alapértelmezés a szervezetben.

## A számok

A GitHub az Artificial Analysis Coding Agent Index 2.1-es változatára hivatkozik, amely 17 ügynököt tesztelt. A Copilot Fusion Max 60 pontot kapott, feladatonként átlagosan 4,13 dolláros költséggel, 7,7 millió tokennel és 30 perccel. Utána a Google Antigravity CLI következett a Gemini 4 Neon modellel, 59 ponttal és 6,86 dollárral. A Claude Code a Fable 5.2-vel 58 pontot ért el feladatonként 15,47 dollárért, a Claude Code az Opus 5.5-tel szintén 58 pontot 12,61 dollárért, 15,9 millió tokennel és 66 perccel. Az Opus 5.5-öt és a GPT-6 Lunát kombináló Devin Fusion 58 pontot ért el 8,75 dollárért.

A Claude Code és az Opus 5.5 párosához képest a GitHub szerint a Fusion Max feladatonként körülbelül 67 százalékkal olcsóbb, nagyjából feleannyi tokent használ, és kevesebb mint feleannyi idő alatt végez. A Terminal-Bench 4.1 ranglistáján a Fusion Max 71,2 százalékot ért el, 5,4 ponttal többet, mint a Claude Code az Opus 5.5 Max vagy a Fable 5.2 Max beállítással.

A GitHub belső adatokat is megosztott. Egy éles kísérletben a fő modell cseréje a lépések 52 százalékáról 37 százalékára csökkent. A Fusion Max az indexen 95 százalékos prompt-gyorsítótár találati arányt ért el. A teljes beszélgetési előzmény használata az irányításhoz 10,5 százalékkal csökkentette a lemorzsolódó felhasználók arányát, 7 százalékkal magasabb költség mellett.

Ezek a GitHub saját, egy külső index alapján közölt eredményei. Az első öt ügynök között csak egy-két pont a különbség, a költségekben viszont sokkal nagyobb az eltérés.

## Elérhetőség és árazás

A Fusion minden Copilot-csomagban elérhető. A felhasználóknak frissíteniük kell a Copilot klienst, a modellválasztóban a Copilot Fusiont kell kijelölniük, majd erőfeszítési szintet választaniuk. Minden háttérmodell a szokásos díjjal számlázódik, a fizetős csomagok pedig 2026 végéig 30 százalékos kedvezményt kapnak a modellköltségekből.

## Mit jelent ez a vállalkozásodnak

Azoknak a csapatoknak, amelyek használat alapján fizetnek az AI-alapú programozásért, a költség a legfontosabb. Ha a GitHub számai valódi projektekben is megállnak, a munka nagyobb részének olcsóbb modellekhez irányítása felére vagy annál is jobban csökkentheti az ügynökök számláit, kevés minőségromlással. A piacon is változást jelez: az előny egyre inkább abból származik, hogy ki dönti el jól, melyik lépéshez melyik modell kell, nem abból, hogy kié a legjobb modell. Érdemes a saját kódbázison kipróbálni a Fusiont a váltás előtt, és figyelni, mikor jár le a 30 százalékos kedvezmény.

Forrás: [GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/), [AlphaSignal](https://alphasignal.ai/news/github-s-copilot-fusion-tops-coding-agent-rankings-at-one-third-the-cost), [The New Stack](https://thenewstack.io/github-copilot-fusion/)
