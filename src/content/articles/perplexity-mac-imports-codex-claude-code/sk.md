---
title: "Perplexity pre Mac už vie importovať projekty, skilly a konektory z Codexu a Claude Code"
description: "Aplikácia Perplexity pre Mac ponúka prenos projektov, skillov a konektorov z Codexu a Claude Code, dva dni po štarte Perplexity for Engineering."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, ai, vývojárske nástroje, perplexity]
date: 2026-12-20 07:32
image: /articles/perplexity-mac-imports-codex-claude-code/share-sk.jpg
---

Aplikácia Perplexity pre Mac teraz dokáže importovať projekty, skilly a konektory z konkurenčných AI nástrojov na programovanie vrátane Codexu od OpenAI a Claude Code od Anthropicu. Podľa správy 9to5Mac z 19. decembra 2026 aplikácia rozpozná, aké iné AI aplikácie sú nainštalované, a ponúkne prenos ich nastavení, takže vývojári nemusia pracovné prostredie budovať odznova. Funkcia prišla dva dni po tom, čo Perplexity spustil vlastného programovacieho agenta Perplexity for Engineering.

## Čo sa prenesie a čo nie

Podľa 9to5Mac sa ponuka na import zobrazí sama, keď aplikácia nájde na Macu iné AI nástroje. V Perplexity sa dá aj ručne cez Nastavenia a položku Import vybrať, čo preniesť. Na obrázku v článku sú ako zdroje uvedené aj Claude, ChatGPT, Grok Build a Antigravity.

Pri importe projektu sa prenesie aj jeho súbor s inštrukciami vrátane pokynov na zostavenie a testovanie. Pri importovaných konektoroch sa treba znova prihlásiť. Import je jednorazová kópia, nie synchronizácia. Podľa 9to5Mac sa neskoršie zmeny v Codexe do Perplexity nepremietnu.

Pri histórii chatov sa zdroje rozchádzajú. 9to5Mac píše, že chaty sa neprenášajú a konverzácie zostávajú v Codexe, stránka pomocníka Perplexity o Perplexity for Engineering však medzi položkami, ktoré sa dajú importovať z nástrojov ako Claude Code a Codex, uvádza aj chaty.

## Stručne o Perplexity for Engineering

Perplexity for Engineering, spustený 17. decembra, umožňuje agentovi Perplexity Computer písať, testovať a kontrolovať kód a pripravovať pull requesty. Stránka pomocníka vysvetľuje, že samotný agent beží v cloude Perplexity, jeho nástroje ako príkazy, úpravy súborov a testy však bežia tam, kde si používateľ vyberie: na Macu, na pripojenom vývojárskom stroji či GPU serveri alebo v cloude Perplexity. Model sa dá zvoliť pre každú úlohu a meniť aj medzi správami bez straty histórie relácie.

Relácie sa spúšťajú v aplikácii pre Mac alebo v Perplexity CLI pre macOS a Linux a sledovať a pokračovať v nich možno na webe aj v aplikáciách pre iOS a Android. Funkcia je súčasťou plánov Pro, Max a Enterprise, ktoré zahŕňajú Computer, a čerpá z limitu Computer daného plánu. Pre organizácie s plánom Enterprise sa ešte postupne sprístupňuje.

## Ďalšie zmeny v aplikácii pre Mac

Aplikácia pre Mac má aj vstavaný prehliadač, oddelený od prehliadača Comet od Perplexity. Skratka Shift-Command-B otvorí bočný panel, kde sú zdroje vedľa odpovedí. Z iného prehliadača sa dajú importovať cookies, heslá, rozšírenia a história a samostatne sa nastavuje, kde sa otvárajú odkazy a ktorý prehliadač používa Computer pri úlohách. Pri programátorských projektoch môže bočný panel zobraziť terminál, súbory projektu a zmeny, ktoré Computer urobil. Od verzie 26.50.0 nastavenie Allowed folders obmedzí, kde môže Computer vytvárať, upravovať a mazať súbory. Predvolene je vypnuté.

## Čo to znamená pre vašu firmu

AI nástroje na programovanie tvrdo súťažia o vývojárov, ktorí už investovali čas do skillov, konektorov a projektových inštrukcií v inom nástroji. Import znižuje náklady na vyskúšanie alternatívy, takže tímy môžu nástroje porovnať na skutočnej práci. Pred importom by si firmy mali overiť, ktoré konektory a prístupové údaje sa s projektom prenesú, keďže pri každom sa treba znova prihlásiť, a zapnúť nastavenie Allowed folders, aby agent nemal prístup k citlivým priečinkom.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/19/perplexity-for-mac-import-codex-claude-code/), [Perplexity Help Center](https://www.perplexity.ai/help-center/en/articles/2026121702-what-is-perplexity-for-engineering)
