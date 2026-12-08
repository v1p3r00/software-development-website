---
title: "Rámec Freehand od Microsoftu v testoch prekonal Codex aj Claude Code"
description: "Preprint uvádza lepšie výsledky než vlastné prostredie modelov pri o 49 % nižších nákladoch. Nie je recenzovaný."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-19 04:00
---

Výskumníci z Microsoft Research vydali Freehand, open source rámec pre agentov, ktorý podľa nich prekonáva oficiálne rámce veľkých laboratórií umelej inteligencie. Ich predbežnú štúdiu „Freehand: The Bitter Lesson Comes to Agent Harnesses“ (arXiv:2612.02442) zverejnil 1. decembra desaťčlenný tím pod vedením Zezi Zenga a Chonga Lua. Štúdia zatiaľ neprešla recenziou.

## Daj modelu shell a nepleť sa mu do toho

Rámec pre agenta je softvér okolo modelu, ktorý mu dáva nástroje, sleduje rozhovor a rozhoduje, kedy skončiť. Autori tvrdia, že bežné rámce vopred určujú príliš veľa: prompty, súbory nástrojov, časové limity aj to, kedy sa starý kontext skomprimuje. Tieto nastavenia nazývajú barličkou pre slabšie modely a klietkou pre špičkové. Názov odkazuje na „trpkú lekciu“, esej výskumníka Richarda Suttona, podľa ktorej všeobecné metódy využívajúce viac výpočtov z dlhodobého hľadiska porazia ručne písané pravidlá.

Freehand sa riadi jedným pravidlom: daj modelu shell, vlastnú pamäť a merač a všetko ostatné nech rozhodne sám. Systémový prompt má asi 200 slov a opisuje len prostredie, bez pracovných postupov či pravidiel správania. Je tu jediný nástroj bash a model si pri každom príkaze sám nastaví časový limit. Históriu rozhovoru môže model sám upravovať, bez automatickej kompresie pri pevnej hranici. Po každom kole merač ukáže veľkosť kontextu, spotrebované tokeny, náklady a uplynutý čas.

## Výsledky

Tím testoval Freehand s modelmi GPT-6-astra, Claude Opus 5.5 a Gemini 4 Carbon v piatich testoch: Terminal-Bench 4, Terminal-Bench Science, Agents' Last Exam, OSWorld 2.1 a AutomationBench. Vo všetkých 11 nastaveniach dosiahol najvyššie skóre pri najnižších nákladoch. V porovnaní s vlastnými rámcami laboratórií, Codexom, Claude Code a Gemini CLI, dosiahol v priemere o 5,1 bodu viac pri o 49 percent nižších nákladoch a ostatné rámce potrebovali o 17 až 62 percent viac času. Prekonal aj OpenCode, Pi a DeepSeek Harness. S menšími a lacnejšími modelmi však opäť vyhrali vlastné rámce laboratórií.

Freehand je dostupný pod licenciou MIT na GitHube v repozitári microsoft/FreeHand s terminálovým a webovým rozhraním a beta verziou desktopovej aplikácie.

Zdroj: [Hugging Face Papers](https://huggingface.co/papers/2612.02442), 1. decembra 2026
