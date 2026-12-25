---
title: "Pangram 4.2: detektor textov od AI sa preučil na najnovšie modely"
description: "Firma tvrdí, že zachytí 98,23 percenta textov od 12 nových modelov AI. Slovenčina v zozname podporovaných jazykov chýba a slabinou sú právne stanoviská."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, ai, ai-tools]
date: 2026-12-25 07:15
image: /articles/pangram-4-2-ai-detector/share-sk.jpg
---

Spoločnosť Pangram Labs vydala verziu 4.2 svojho detektora textov od umelej inteligencie. Preučila ho na väčšom množstve textov od najnovších špičkových jazykových modelov. Podľa dokumentácie k modelu z 23. decembra nástroj rozpozná 98,23 percenta dokumentov od 12 nových modelov AI. Všetky čísla v nej pochádzajú z vlastného testovania firmy.

## Čo sa zmenilo oproti verzii 4.1

Architektúra ostala rovnaká. Pangram pridal do trénovania viac textov od nových modelov a opravil menšie chyby. Dôvod vidno na výsledkoch pre GPT-6.3 Astra. Verzia 4.1 neodhalila 7,1 percenta textov tohto modelu, verzia 4.2 už len 2,2 percenta.

Najväčší posun nastal pri dlhých literárnych textoch. V náročnom teste klesol podiel neodhalených textov od AI zo 48 na 0,3 percenta. Zo 126 846 dokumentov od všetkých 12 modelov nástroj neodhalil 1,77 percenta.

## Ako často obviní človeka

Pri kontrole študentov, uchádzačov či autorov je falošný poplach závažnejší ako prehliadnutý text. Pangram uvádza tieto hodnoty:

- 0,0107 percenta pri milióne anglických webových dokumentov od ľudí, teda približne jeden z 9 300
- 0,007 percenta pri podobnej zbierke v 104 jazykoch
- v priemere 0,009 percenta pri 11 typoch ľudských textov, vo verzii 4.1 to bolo 0,014 percenta

Vo viacerých zbierkach esejí od ľudí, pre ktorých angličtina nie je materinským jazykom, nástroj nikoho neobvinil neprávom.

## Kde má slabiny

Dokumentácia pomenúva aj obmedzenia. Pri právnych stanoviskách od AI, ktoré neboli súčasťou trénovania, detektor neodhalil 23 percent textov. To je jeho najhorší výsledok. Pri textoch upravených nástrojom StealthGPT, ktorý písanie AI maskuje, mu uniklo 2,7 percenta.

Pangram potrebuje aspoň 50 slov súvislého textu v celých vetách. Nie je určený na kód, poéziu, recepty, matematiku, prepisy ani strojové preklady. Firma odporúča vložiť čistý text alebo súbor .docx namiesto PDF a vopred odstrániť hlavičky a iný nadbytočný text.

V zozname podporovaných jazykov je maďarčina, čeština, poľština aj nemčina. Slovenčina v ňom chýba, hoci podľa firmy môže nástroj fungovať aj v ďalších jazykoch.

## Ako čítať výsledok

Nástroj označí každú časť dokumentu ako ľudskú, vytvorenú s pomocou AI alebo vygenerovanú AI. Celý dokument považuje za ľudský, ak tak vyhodnotí aspoň 90 percent znakov, a za text od AI, ak je strojových aspoň 80 percent. Všetko medzi tým dostane označenie zmiešaný. Nástroj odhaduje aj to, či text prešiel takzvaným humanizérom.

Pangram priznáva, že chybovosť nie je nulová a že falošné obvinenie môže spôsobiť vážnu škodu.

## Čo to znamená pre vašu firmu

Detektor vám môže pomôcť pri kontrole článkov od externistov, recenzií produktov alebo žiadostí o prácu. Jeho výsledok je však len dôvodom na otázky a ako dôkaz nestačí.

- Najprv si určte, čo povoľujete. Mnohé firmy akceptujú pomoc AI pri úpravách, ale chcú o nej vedieť.
- Nikdy neodmietajte človeka ani text na základe jediného skóre. Vyžiadajte si koncept, poznámky alebo krátky rozhovor.
- Nekontrolujte ním preložené texty, pretože na to podľa firmy nie je určený.
- Skôr než nahráte žiadosti či dokumenty klientov do externej služby, overte si svoje pravidlá ochrany údajov.

Pri slovenských textoch berte každý výsledok s veľkou rezervou, keďže jazyk nie je medzi podporovanými.

Zdroj: [Pangram Labs](https://www.pangram.com/research/model-card/pangram-4-2)
