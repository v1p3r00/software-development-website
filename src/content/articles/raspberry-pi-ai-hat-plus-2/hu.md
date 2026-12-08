---
title: "Helyben futtat nyelvi modelleket a Raspberry Pi AI HAT+ 2"
description: "A 130 dolláros kártya 40 TOPS-ot és 8 GB RAM-ot kínál."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 egylapos számítógép"
coverCredit: "Fotó: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-hírek, hardver, Raspberry Pi, AI]
date: 2026-01-15 20:45
---

A Raspberry Pi bemutatta az AI HAT+ 2-t, egy Raspberry Pi 5-höz készült bővítőkártyát, amely kisebb generatív MI-modelleket helyben is futtat. A cég 2026. január 15-én jelentette be, az OMG! Ubuntu még aznap írt róla. Ára 130 dollár (125 font), és a hivatalos Raspberry Pi viszonteladóknál kapható.

## Mi van a kártyán

Az AI HAT+ 2 a Hailo-10H gyorsítót használja, amely 40 TOPS (INT4) következtetési teljesítményt nyújt. Az első AI HAT+-tól eltérően saját, 8 GB-os memóriája van, így a modelleknek nem kell a Pi memóriáján osztozniuk. A Raspberry Pi szerint ez az első olyan MI-terméke, amely a generatív MI-re készült.

Gépi látásban, például YOLO objektumfelismerésben, testtartás-becslésben és jelenetszegmentálásban a teljesítménye nagyjából az első AI HAT+ 26 TOPS-os változatának felel meg.

## Modellek induláskor

A kártya a következő nyelvi modelleket támogatja Raspberry Pi 5-ön:

- DeepSeek-R1-Distill, 1,5 milliárd paraméter
- Llama 3.2, 1 milliárd paraméter
- Qwen2.5-Coder, 1,5 milliárd paraméter
- Qwen2.5-Instruct, 1,5 milliárd paraméter
- Qwen2, 1,5 milliárd paraméter

Nagyobb modellek később érkeznek. A Raspberry Pi példái a Hailo fejlesztői oldaláról elérhető hailo-ollama szervert és az Open WebUI felületet használják helyi csevegésre, programozási segítségre, fordításra és egy kamerakép leírására látás-nyelvi modellel. A kártya a nyelvi modellek LoRA-alapú finomhangolását is támogatja, az adaptereket a Hailo Dataflow Compiler fordítja.

A Raspberry Pi szerint az AI HAT+ 2 minden MI-feldolgozást helyben, hálózati kapcsolat nélkül végez, ezért megbízhatóan és kis késleltetéssel működik.

## Ár és teljesítmény

A kártya csak a Raspberry Pi 5-tel működik, és több mint kétszer annyiba kerül, mint egy 4 GB-os Pi 5. Az első generációs AI HAT+ továbbra is kapható, a 13 TOPS-os nagyjából 68, a 26 TOPS-os nagyjából 105 fontért, de azt nem generatív MI-re tervezték.

Az OMG! Ubuntu Jeff Geerling mérésére hivatkozott, amely szerint a nyelvi modellek gyorsabban futottak a Pi 5 saját processzorán, mint a Hailo-10H-n.
Erről írt még: https://www.raspberrypi.com/news/introducing-the-raspberry-pi-ai-hat-plus-2-generative-ai-on-raspberry-pi-5/

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/raspberry-pi-ai-hat-2-runs-llms), 2026. január 15.
