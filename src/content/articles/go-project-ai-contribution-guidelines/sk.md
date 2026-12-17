---
title: "Projekt Go zaviedol pravidlá pre príspevky vytvorené s pomocou AI"
description: "Tím Go uvádza, že príspevkov z LLM je trikrát viac, no prijme sa len asi 30 %. Pravidlá vyžadujú vlastnú kontrolu a AI nesmie byť spoluautorom."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, open source, programovanie]
date: 2026-12-17 07:29
image: /articles/go-project-ai-contribution-guidelines/share-sk.jpg
---

Tím, ktorý vyvíja programovací jazyk Go, zverejnil v pondelok 14. decembra pravidlá pre prispievateľov, ktorí pri písaní kódu, dokumentácie alebo hlásení chýb používajú veľké jazykové modely (LLM). Príspevok [Go Contributions in the LLM Era](https://go.dev/blog/llm-era) kladie zodpovednosť za každú zmenu na človeka a správcom umožňuje zatvoriť nevyhovujúce príspevky bez kontroly.

## Prečo tím Go zasiahol

Podľa blogu Go príspevky generované pomocou LLM zvýšili záťaž správcov projektu. Počet príležitostných príspevkov sa strojnásobil, no podiel tých, ktoré sa napokon prijmú, klesol na polovicu, približne na 30 %. Správcovia musia každú zmenu prečítať, otestovať a reagovať na ňu, takže záplava slabých opráv berie čas skutočnej práci.

Princíp zhŕňa jedna veta: „Accountability for contributions to Go rests with people, not AI or other tools.“ Zodpovednosť teda nesú ľudia, nie AI ani iné nástroje. Text tiež uvádza, že ak prispievateľ vlastnú prácu neskontroloval, je neprijateľné a neprofesionálne očakávať, že jej správca venuje svoj vzácny čas.

## Čo musia prispievatelia robiť

Pravidlá platia pre kód, správy commitov, dokumentáciu aj hlásenia chýb. O politike v utorok informoval aj Phoronix. Podľa blogu Go sú hlavné body tieto:

- Prispievateľ musí všetko sám skontrolovať skôr, než požiada o revíziu, vrátane úpravy materiálu, ktorý vytvoril LLM.
- Kód a dokumentácia musia zodpovedať existujúcim štandardom a štýlu Go.
- Prispievateľ musí vedieť vysvetliť každý zmenený riadok alebo podrobne diskutovať o probléme.
- Nástroje AI nesmú byť uvedené ako spoluautori. Zodpovednosť môže prijať a licenčnú zmluvu prispievateľa (CLA) podpísať len človek.
- Hlásenia chýb a opravy musia vysvetliť, prečo sú dôležité, vrátane reálneho dopadu. Nie každý problém si zaslúži opravu.
- Opis zmeny (CL) má začínať krátkym zhrnutím, ideálne napísaným ručne.
- Hrubé koncepty musia byť jasne označené, napríklad ako „WIP“ alebo „unreviewed LLM draft“, prípadne formulované ako otázka.

## Sankcie a ďalšie kroky

Správcovia môžu príspevky porušujúce pravidlá zatvoriť bez revízie a používateľom, ktorí ich opakovane porušujú, môžu zakázať prispievanie. Tím Go zvažuje aj súbor AGENTS.md, ktorý by očakávania vysvetlil priamo kódovacím agentom, a čestné vyhlásenie pre nových prispievateľov. Pravidlá sa môžu meniť spolu s vývojom nástrojov. Podľa blogu je úsudok dôležitejší než kedykoľvek predtým.

Go sa tak pridáva k ďalším open source projektom, ktoré tento rok spísali pravidlá pre prácu s pomocou AI. Prístupy sa líšia. Niektoré projekty generovaný kód úplne zakazujú, Go ho pripúšťa, ak zaň ručí konkrétny človek.

## Čo to znamená pre vašu firmu

- Ak vaši vývojári prispievajú do Go alebo potrebujete opravy z upstreamu, mali by nové pravidlá poznať. Oprava zatvorená bez revízie stojí čas aj dobré meno.
- Politika Go je použiteľnou šablónou aj pre interné pravidlá: kto zmenu odošle, ten za ňu zodpovedá, rozumie každému riadku a vie vysvetliť jej význam.
- Označovanie nekontrolovaných konceptov z LLM je lacný zvyk, ktorý pomáha recenzentom aj vo firme.
- Sledujte myšlienku súboru AGENTS.md. Súbory s pokynmi pre agentov sú čoraz bežnejšie a treba ich kontrolovať rovnako ako kód.

Zdroj: [The Go Blog](https://go.dev/blog/llm-era), [Phoronix](https://www.phoronix.com/news/Go-Guidelines-For-Ai-LLMs)
