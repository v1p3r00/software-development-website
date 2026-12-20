---
title: "Chyby v proxy LiteLLM umožňujú s ľubovoľným platným kľúčom prevziať bránu a čítať kľúče poskytovateľov"
description: "Päť upozornení LiteLLM, jedno s CVSS 9,9: s akýmkoľvek virtuálnym kľúčom sa dá získať admin prístup a hlavný kľúč. Opravy sú vonku."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, bezpečnosť, ai, litellm]
date: 2026-12-20 07:40
image: /articles/litellm-proxy-flaws-admin-takeover/share-sk.jpg
---

Správcovia LiteLLM, populárnej open source brány, cez ktorú firmy smerujú požiadavky k OpenAI, Anthropicu a ďalším poskytovateľom AI modelov, zverejnili 18. decembra 2026 päť bezpečnostných upozornení. Najvážnejšie chyby umožňujú komukoľvek s platným virtuálnym kľúčom, hoci aj obmedzeným na jediný model, získať administrátorskú kontrolu nad proxy a prečítať nastavené API kľúče poskytovateľov aj hlavný kľúč. Opravené verzie sú 1.108.33, 1.112.9, 1.113.7 a 1.114.1.

Žiadne z upozornení nemá číslo CVE. Podľa The Hacker News boli štyri z nich pod dvojtýždňovým embargom, počas ktorého boli opravy dostupné len v súkromnom registri projektu.

## Kritická chyba: hlavička s veľkými a malými písmenami

Najhoršia chyba, GHSA-6g5v-v6mm-qqfv, má kritické hodnotenie CVSS 9,9. Upozornenie na GitHube vysvetľuje, že proxy číta telo požiadavky dvakrát, raz pri overovaní a znova v obsluhe cesty. Ak klient pošle hlavičku Content-Type pre formulár napísanú zmiešanými písmenami, overovanie považuje telo za prázdne, zatiaľ čo obsluha ho spracuje ako JSON. Kontroly, ktoré majú zablokovať polia, ktoré volajúci nesmie nastaviť, tak bežia naprázdno.

Výsledkom je, že s akýmkoľvek virtuálnym kľúčom možno prinútiť proxy poslať požiadavku na adresu podľa výberu volajúceho, aj na interné servery, spolu s nastaveným API kľúčom poskytovateľa. Volajúci môže čítať aj premenné prostredia proxy vrátane hlavného kľúča, adresy databázy a cloudových prístupových údajov. Upozornenie, ktoré cituje The Hacker News, uvádza, že s hlavným kľúčom má volajúci plný administrátorský prístup k proxy. Chybu nahlásil výskumník s prezývkou jakored1.

Vero Security zverejnila ukážku útoku a uvádza, že problém správcom nahlásila 7. októbra. Výskumníci v testovacom prostredí získali kľúče poskytovateľa aj hlavný kľúč a potom pomocou funkcií logovania a guardrailov kopírovali prevádzku brány a prepisovali odpovede modelu na volania nástrojov. Ukážka predvádza vložený príkaz, ktorý na testovacom počítači v relácii Claude Code otvorí kalkulačku.

## Reťaz eskalácie a ďalšie tri chyby

Druhé upozornenie, GHSA-w3rf-r5cc-8jcg s hodnotením 8,8, opisuje reťaz, ktorá začína v záznamoch o útratách. Pri použití databázy a predvoleného logovania sa niektoré polia požiadavky zapisujú bez kontroly typu, takže upravená hodnota môže zmeniť databázový dotaz. Volajúci s akýmkoľvek kľúčom tak môže vytvoriť používateľa proxy_admin a potom pridať guardrail custom_code, ktorého kód unikne zo sandboxu a spúšťa príkazy ako proces proxy. Súvisiace upozornenie GHSA-pr9m-xfj5-j534 dosahuje rovnaký krok z požiadavky, ktorá neprešla overením. Projekt uvádza, že nejde o samostatnú zraniteľnosť.

Zvyšné dve sa týkajú falšovania útrat (CVSS 8,2), ktoré pri nastavenom rozpočte môže zablokovať všetky kľúče vrátane hlavného, a OAuth objavovania pre MCP (CVSS 7,5), kde proxy bez kontroly prijíma koncové body z dokumentu servera a dá sa nasmerovať na interné služby alebo cloudové metadáta.

Upozornenia neuvádzajú, či bola niektorá chyba zneužitá. The Hacker News pripomína, že staršiu SQL injekciu v LiteLLM, CVE-2026-42208, útočníci v apríli zneužili zhruba 36 hodín po zverejnení.

## Dočasné riešenia a kontroly

Pre tímy, ktoré nemôžu hneď aktualizovať, správcovia uvádzajú dočasné riešenia, každé s istou daňou. Reverzná proxy alebo load balancer môže odmietať požiadavky, ktorých Content-Type nie je napísaný malými písmenami. Nastavenie disable_spend_logs a disable_error_logs na true a vynechanie guardrailu custom_code preruší reťaz eskalácie, neúspešné požiadavky sa však prestanú zaznamenávať. Pri OAuth MCP serveroch treba koncové body nastaviť ručne. Aktualizácia neodstráni prístup, ktorý už útočník získal, napríklad nový administrátorský účet.

## Čo to znamená pre vašu firmu

LiteLLM často stojí medzi internými aplikáciami, programovacími agentmi a platenými AI účtami a drží kľúče ku všetkým. Prienik môže viesť k úniku kľúčov poskytovateľov, vysokým účtom, odhaleniu promptov aj k prepisovaniu odpovedí modelov. Firmy, ktoré proxy prevádzkujú, by mali hneď prejsť na opravenú verziu, prezrieť logy na okraji siete a záznamy o útratách kvôli neočakávaným položkám api_base alebo call_type, skontrolovať neznámych administrátorov a pri akejkoľvek pochybnosti vymeniť hlavný kľúč aj kľúče poskytovateľov.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html), [GitHub Security Advisory](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv)
