---
title: "Epoch AI: otvorené modely pre notebook zaostávajú za špičkou asi o 11 mesiacov"
description: "Otvorené modely, ktoré sa zmestia na MacBook Pro so 48 GB pamäte, doženú špičku v priemere do roka. Pri znalosti faktov však zaostávajú asi o 28 mesiacov."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, ai, open-models]
date: 2026-12-25 07:19
image: /articles/laptop-open-models-gap/share-sk.jpg
---

Otvorené modely AI, ktoré sa dajú spustiť na notebooku, dosahujú úroveň najlepších modelov sveta približne s 11-mesačným oneskorením. Vypočítala to výskumná skupina Epoch AI. Analýza, ktorú podpisuje Avery Yen, vyšla 22. decembra a zahŕňa modely vydané od januára 2024. Našla aj jasnú slabinu, malé modely si pamätajú oveľa menej faktov ako veľké.

## Ako sa rozdiel meral

Epoch skúmal modely s otvorenými váhami a menej ako 40 miliardami parametrov, ktoré sa zmestia na MacBook Pro so 48 GB pamäte. Porovnal ich na vlastnom indexe Epoch Capabilities Index (ECI), ktorý spája výsledky mnohých testov do jedného skóre.

Priemerné oneskorenie bolo 11,2 mesiaca, s 90-percentným intervalom spoľahlivosti od 9,8 do 12,2 mesiaca. Malé modely sa zlepšujú približne o 13,5 bodu ročne, špička o 17,2 bodu. Bodový rozdiel sa teda zväčšuje, aj keď malé modely naďalej napredujú.

Rekord v malej kategórii drží model Muse Glimmer 1.5 od firmy Meta, vydaný 18. decembra, so skóre 156,3. To je blízko modelom Claude Opus 4.6 a Gemini 3.1 Pro z februára 2026. Viac sa dočítate v našom [článku o modeli Muse Glimmer 1.5](/sk/articles/meta-muse-glimmer-1-5-open-model/). Nasleduje Inkling 2 Mini od Thinking Machines so 151,0 bodu a Qwen 3.8 27B od Alibaby so 150,7 bodu.

## Silné v kóde, slabé vo faktoch

Za priemerom sa skrývajú veľké rozdiely medzi úlohami:

- V samostatnom programovaní a vedeckom uvažovaní zaostávajú malé otvorené modely zhruba o päť až sedem mesiacov. Viaceré špičkové modely nemajú v niektorých testoch zverejnený výsledok, takže skutočný rozdiel môže byť väčší.
- Pri vybavovaní faktov bez prístupu na internet zaostávajú asi o 28 mesiacov.

V teste faktov SimpleQA Verified dosiahol najlepší malý otvorený model Qwen4 35B-A3B 12,9 percenta. GPT-4o mal v auguste 2024 výsledok 26,0 percenta. Podľa Epoch AI v tomto teste rozhoduje najmä počet parametrov a dátum vydania takmer vôbec. Novší malý model teda nemusí vedieť viac.

## Hodina programovania na notebooku

Skupina vyskúšala aj približne hodinovú programátorskú úlohu na MacBooku Pro s čipom M5 Pro a 48 GB pamäte. Muse Glimmer 1.5, Inkling 2 Mini aj Qwen4 35B-A3B dokončili programovaciu časť načas a každý zvládol kontext s najmenej 256 000 tokenmi.

Muse Glimmer 1.5 generoval 38,3 tokenu za sekundu a Inkling 2 Mini 71,9 tokenu. Rýchlosti pochádzajú z jedinej úlohy a inde sa môžu líšiť.

## Čo bude ďalej

Ak trend vydrží, otvorený model pre notebook by mohol dosiahnuť úroveň Claude Fable 5 približne v polovici roka 2027. Interval, ktorý Epoch uvádza s 90-percentnou spoľahlivosťou, siaha od mája do novembra 2027. Ide o odhad z doterajších výsledkov a zmena v stavbe modelov môže termín posunúť.

## Čo to znamená pre vašu firmu

Pri modeli, ktorý beží na vlastnom počítači, ostáva zdrojový kód aj dokumenty vo firme a nepotrebujete poskytovateľa cloudu. Štúdia ukazuje, na čo je to dnes reálne.

- Lokálne modely používajte na pomoc s kódom, zhrnutia a prácu s textom, ktorý im sami dáte.
- Nespoliehajte sa na fakty, ktoré uvedú spamäti. Prepojte ich s vlastnými dokumentmi alebo vyhľadávaním a odpovede kontrolujte.
- Ak na takúto prácu kupujete notebooky, pozerajte najprv na pamäť. V štúdii mal počítač 48 GB.
- Pred rozhodnutím otestujte dva či tri modely na vlastných úlohách, pretože skóre v indexe neukáže, ako si model poradí so slovenčinou alebo s vašimi údajmi.

Zdroj: [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
