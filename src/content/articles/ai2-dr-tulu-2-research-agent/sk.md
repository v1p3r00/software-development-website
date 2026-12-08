---
title: "Ai2 vydal DR Tulu 2, malého otvoreného výskumného agenta"
description: "Agent so 4 miliardami parametrov prichádza s DR-Anything na trénovanie bez platených vyhľadávacích API."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-21 14:00
---

Allen Institute for AI (Ai2) vydal DR Tulu 2, otvoreného agenta umelej inteligencie na hĺbkový výskum. Na výskumné otázky odpovedá tak, že opakovane vyhľadáva na webe, číta stránky a výsledky spája do odpovede. Model DR-Tulu2-4B má 4 miliardy parametrov a je postavený na Qwen3.5-4B. Ai2 ho vydal spolu s frameworkom DR-Anything na trénovanie takýchto agentov.

Na rozdiel od mnohých malých modelov DR Tulu 2 nevznikol kopírovaním väčšieho učiteľského modelu. Ai2 ho trénoval priamo posilňovaným učením v troch prostrediach v tomto poradí: všeobecný web, veda a financie. Agent má dva nástroje. Vyhľadávací nástroj vracia úryvky z prvých desiatich výsledkov a webový terminál mu umožňuje čítať celé stránky príkazmi ako grep a head. Trénoval sa s kontextovým oknom 128 000 tokenov a až 150 volaniami nástrojov na jeden pokus.

Ai2 uvádza najlepšie výsledky medzi otvorenými výskumnými agentmi v 9 z 10 testov. Priemer v desiatich testoch je 49,3, oproti 30,8 pri základnom modeli, a o 9,7 bodu viac než Tongyi DeepResearch. Vyhľadávanie je kľúčové: v deviatich testoch model dosahuje s vyhľadávaním 48,8 a bez neho 7,9. Trénovanie v simulovanom webe stálo na poplatkoch za vyhľadávanie 17,52 dolára, na živom webe 4 548 dolárov.

Váhy sú na Hugging Face ako allenai/DR-Tulu2-4B spolu s dátami, kódom na GitHube a technickou správou.

Zdroj: [Hugging Face](https://huggingface.co/blog/allenai/dr-tulu2), 1. decembra 2026
