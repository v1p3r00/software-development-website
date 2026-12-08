---
title: "Anthropic zverejnil krivku straty z predtrénovania"
description: "Jared Kaplan tvrdí, že strata je užitočná, no obmedzená miera tempa vývoja špičkovej AI."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Skrine superpočítača vo výpočtovom centre"
coverCredit: "Foto: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [ai-news, ai-safety]
date: 2026-12-13 22:00
---

Anthropic zverejnil svoju krivku straty pri predtrénovaní. Tá meria, ako dobre model predpovedá text v prvej a najväčšej fáze trénovania. Jared Kaplan, spoluzakladateľ a vedecký riaditeľ Anthropicu, graf ukázal 4. decembra vo výskumnom príspevku ako odpoveď na návrh OpenAI. Podľa neho je strata užitočná, ale príliš obmedzená na to, aby bola jediným základom limitov pre najvyspelejšiu AI.

## Návrh OpenAI

Príspevok reaguje na Jakuba Pachockého, hlavného vedca OpenAI. Ten zverejnil vlastnú krivku straty OpenAI až po GPT-3.5 a navrhol, aby sa laboratóriá dohodli na spoločných limitoch založených na strate, ktoré by určovali tempo vývoja. Kaplan otvorenosť víta a krivku Anthropicu kreslí vedľa krivky OpenAI. Keďže každé laboratórium používa vlastný kód a dáta, obe stupnice sa nedajú priamo porovnať.

## Prečo strata nestačí

Kaplan súhlasí, že strata je oveľa lepšie meradlo ako celkový výpočtový výkon na trénovanie, pretože väčšinu nedávneho pokroku priniesli lepšie algoritmy. Uvádza, že väčšina modelov Claude z roku 2026 bola trénovaná s menej ako 10^26 operáciami. So stratou však vidí tri problémy:

- Nezachytí veľkú časť toho, čo robí model schopným, najmä zlepšenia z posilňovaného učenia po predtrénovaní.
- Dá sa obísť, napríklad iným rozvrhom trénovania alebo dodatočnými cieľmi.
- Limit na stratu by tlačil laboratóriá k posilňovanému učeniu, ktoré môže byť z hľadiska zosúladenia rizikovejšie.

Príklady sú výrečné. GPT-4o a o1 majú takmer rovnakú stratu, asi 0,904, no v internom indexe schopností Anthropicu má o1 skóre 142,5 a GPT-4o 127. GPT-4.5 má nižšiu stratu, asi 0,876, ale skóre iba 137. Claude 3.5, 3.6 a 3.7 Sonnet majú takmer rovnakú stratu, no skóre 130, 133 a 140.

## Čo navrhuje Anthropic namiesto toho

Kaplan navrhuje sledovať viac ukazovateľov naraz: celkové indexy schopností, testy, či modely dokážu obísť dohľad, a to, ako veľmi AI zrýchľuje samotný výskum AI. Uvádza tiež, že najlepšie verejné modely laboratórií sú od seba vzdialené asi 10 bodov indexu a že podľa odhadu METR strata OpenAI od začiatku roka 2026 klesá zhruba 4 až 10-krát rýchlejšie.

## Prečo na tom záleží

Je zriedkavé, aby popredné laboratóriá zdieľali takéto údaje z trénovania. Výmena ukazuje, že obe firmy riešia, ako nastaviť spoločné limity, no zatiaľ sa nezhodujú v tom, čo merať.

Zdroj: [Anthropic](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier), 4. decembra 2026
