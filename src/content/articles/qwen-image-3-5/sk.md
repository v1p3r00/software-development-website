---
title: "Alibaba predstavila Qwen-Image-3.5, model na viac ako 100 úprav obrázka za sebou"
description: "Spojí až 10 referenčných obrázkov a vytvorí aj grafiku s priehľadným pozadím. Obrázok stojí od 0,012 dolára, model sa však nedá stiahnuť."
cover: "/images/library/lib-creative-drawing-tablet-2/cover.webp"
coverAlt: "Grafický tablet s perom"
coverCredit: "Foto: Joe Ravi / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wacom_Intuos4_Pen_Tablet.jpg"
tags: [it-správy, ai, creative-tools]
date: 2027-01-01 07:27
image: /articles/qwen-image-3-5/share-sk.jpg
---

Tím Qwen spoločnosti Alibaba predstavil 30. decembra 2026 model Qwen-Image-3.5. Vytvára obrázky z textu, upravuje existujúce a v úpravách dokáže pokračovať mnoho kôl. Hlavným sľubom je stálosť. Časti obrázka, ktoré sa meniť nemajú, majú podľa tímu zostať rovnaké aj po viac ako 100 úpravách.

Ide o tvrdenie samotnej firmy. Podrobnosti pochádzajú z oznámenia Alibaby a z článku Yahoo News Taiwan.

## Prečo sú opakované úpravy ťažké

Mnohé generátory pri každej požiadavke prekreslia celý obrázok. Zmena pozadia tak môže zmeniť tvár, posunúť logo alebo rozmazať nápis. Podľa Alibaby sa pri starších nástrojoch mohlo takéto poškodenie objaviť už po troch až piatich úpravách.

Qwen-Image-3.5 má meniť iba požadovanú oblasť. Používateľ ju označí výberom, maskou alebo štetcom. Ako typické využitie firma uvádza internetové obchody, reklamu značiek a filmové storyboardy.

## Čo ešte dokáže

- **Až 10 referenčných obrázkov:** ľudí, produkty, rekvizity a miesta z rôznych obrázkov spojí do jednej scény. Model zladí veľkosť, perspektívu a svetlo.
- **Priehľadné pozadie:** priamo vytvorí PNG s priehľadnosťou a zachová ju aj pri úprave existujúcej grafiky.
- **Text v obrázku:** zvláda desiatky jazykov vrátane angličtiny, nemčiny, francúzštiny, španielčiny, arabčiny, čínštiny a japončiny. Či je medzi nimi slovenčina a maďarčina, článok neuvádza.
- **Pomoc so zadaním:** krátky opis rozšíri na podrobnejší a súvislosti si vie vyhľadať na webe.

## Koľko to stojí

Cena závisí od veľkosti výsledku a počtu referenčných obrázkov:

- 0,012 dolára za obrázok v rozlíšení 1K
- 0,024 dolára za obrázok v rozlíšení 2K
- 0,008 dolára za každý referenčný obrázok

Obrázok 1K z desiatich predlôh teda vyjde asi na 0,092 dolára, s jednou predlohou na 0,020 dolára. Každé ďalšie kolo úprav je nová požiadavka, takže cena dlhej série zmien narastá.

Model je dostupný cez rozhrania QwenCloud a Alibaba Cloud Model Studio a existuje aj webová stránka na vyskúšanie. Limit je 60 požiadaviek za minútu a 10 súčasne.

## Tentoraz bez otvorených váh

Starší Qwen-Image vyšiel s otvorenými váhami pod licenciou Apache 2.0. Ktokoľvek si ho mohol stiahnuť, spustiť na vlastnom počítači a používať komerčne. Verzia 3.5 beží iba v cloude. Na Hugging Face nie je a Alibaba jej váhy nezverejnila.

Pre používateľov to znamená, že každý upravovaný obrázok putuje na servery Alibaby. Firma zároveň rozhoduje o cenách aj o tom, ako dlho zostane verzia dostupná.

## Aký je dobrý

V rebríčku Arena pre úpravu jedného obrázka mal model získať 1481 bodov. Znamenalo by to druhé miesto na svete a prvé medzi čínskymi modelmi. V Arene ľudia porovnávajú dva výsledky bez toho, aby vedeli, ktorý model ich vytvoril. Yahoo News Taiwan upozorňuje, že číslo pochádza zo správ médií a nie z primárneho zdroja. Takýto rebríček sa navyše mení s každým novým modelom.

## Čo to znamená pre vašu firmu

- **Overte sľub na vlastnom produkte.** Vezmite jednu fotografiu produktu, urobte 20 zmien za sebou a porovnajte posledný obrázok s prvým. Všímajte si logo, etiketu a farby.
- **Počítajte cenu hotového obrázka.** Jeden použiteľný výsledok si môže vyžiadať viac pokusov a veľa predlôh. Zarátajte ich všetky, nielen najnižšiu cenu.
- **Pozor na osobné údaje.** Fotografie zákazníkov a zamestnancov sú osobné údaje. Skôr než ich pošlete do cloudu, overte zmluvu, umiestnenie serverov a právny základ podľa GDPR.
- **Ak potrebujete lokálnu prevádzku,** možnosťou zostáva starší Qwen-Image s otvorenými váhami.
- **Nezavádzajte kupujúcich.** Fotografia produktu musí zodpovedať tomu, čo zákazník dostane, aj keď pozadie vylepšil model.

Zdroj: [Qwen](https://qwen.ai/blog?id=qwen-image-3.5), [Yahoo News Taiwan](https://tw.news.yahoo.com/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%E7%99%BC%E8%A1%A8-qwen-image-3-5-223847494.html)
