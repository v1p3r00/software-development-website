---
title: "Netdata: malé modely s otvorenými váhami nájdu príčinu výpadkov, ak dostanú údaje o anomáliách"
description: "V testoch Netdata na 50 scenároch výpadkov sa modely bežiace na jednej či dvoch pracovných GPU vyrovnali veľkým LLM, detaily si však môžu vymyslieť."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, ai, devops]
date: 2026-12-20 07:31
image: /articles/netdata-open-models-diagnose-outages/share-sk.jpg
---

Spoločnosť Netdata, ktorá sa zaoberá monitorovaním infraštruktúry, tvrdí, že malé jazykové modely s otvorenými váhami dokážu určiť príčinu výpadkov približne rovnako spoľahlivo ako veľké špičkové modely, ak hneď na začiatku dostanú správne údaje. The Register o výsledkoch informoval 18. decembra 2026. Pochádzajú z vlastných testov Netdata, ktoré preverili 10 modelov na 50 scenároch výpadkov. Firma zároveň upozorňuje, že konkrétne detaily v odpovediach modelov sú stále náchylné na halucinácie.

## Model dostáva iné údaje

Za výsledkami je zmena v tom, čím Netdata svoju AI kŕmi. Jej MCP doplnky z roku 2025 nechávali model, aby si údaje z monitorovania sám vyťahoval cez nástroje. Podľa The Register však modely v praxi často spúšťali len úzke vyhľadávania v logoch namiesto toho, aby údaje prečítali celé.

Generálny riaditeľ a zakladateľ Costa Tsaousis to pre The Register vysvetľuje slovami: „The problem that it has is that Claude will never get 250 kilobytes of text from a tool and read it.“ Teda že Claude nikdy neprečíta 250 kilobajtov textu, ktoré dostane od nástroja.

Nový prístup úlohu obracia. Detekcia anomálií v Netdata, postavená na strojovom učení, najprv vyberie metriky, ktoré sa počas incidentu správali neobvykle, a tieto údaje vloží priamo do kontextu modelu. Model môže naďalej volať nástroje, jeho úlohou je však vysvetliť anomálie, ktoré dostal, a nie skúmať výpadok od nuly.

Tsaousis tiež hovorí, že postupy a vopred pripravené zručnosti pomôžu len do určitej miery, pretože väčšina veľkých výpadkov sa nedala predvídať.

## Výsledky testov

Podľa údajov Netdata, ktoré publikoval The Register, takmer všetky testované modely určili príčinu správne. GLM-5.3-Flash bežiaci na dvojici pracovných grafík Nvidia RTX Pro 6000 údajne našiel príčinu v každom scenári. Dobre si viedli aj Qwen3.8-Flash-Next a menšia verzia GLM-5.3 Flash, ktoré sa zmestia na jednu alebo dve takéto GPU. GLM-5.3 raz zlyhal a Qwen3.7-Plus je podľa správy jediným modelom, ktorý úplne neuspel. Počty parametrov neboli zverejnené.

Ide o vlastné merania Netdata, ktoré nikto nezávisle neoveril.

## Halucinácie zostávajú

Aj keď model ukázal na správnu príčinu, detaily jeho vysvetlenia mohli byť vymyslené. Netdata preto svoju funkciu „Ask AI“ predstavuje ako východisko pre vyšetrovanie, nie ako jeho náhradu. Podľa The Register Tsaousis hovorí, že prístup „requires an experienced eye“, teda vyžaduje skúsené oko.

## Ceny a nasadenie

Funkcia je súčasťou existujúceho cenníka Netdata za uzol, bez príplatku. Zákazníci, ktorí z regulačných alebo iných dôvodov nemôžu posielať údaje na API Netdata, môžu pripojiť vlastný koncový bod s modelom. Práve tu majú výsledky otvorených modelov najväčší význam: firma môže analýzu spúšťať na vlastnom hardvéri.

## Čo to znamená pre vašu firmu

Pre prevádzkové tímy je hlavné poučenie skôr o príprave údajov než o výbere modelu. Menší model, ktorý dostane prefiltrované anomálie, sa môže priblížiť drahému špičkovému modelu, ktorý sa musí sám prehrabávať surovými logmi. To umožňuje prevádzkovať analýzu incidentov s pomocou AI vo vlastnej infraštruktúre, čo pomôže organizáciám, ktoré nesmú posielať telemetriu externej službe. Varovanie pred halucináciami však platí ďalej. Výstup AI treba brať ako stopu, ktorú treba overiť v skutočných metrikách a logoch, a príčinu by mal pred akýmkoľvek zásahom potvrdiť inžinier.

Zdroj: [The Register](https://www.theregister.com/ai-and-ml/2026/12/18/open-weight-models-as-good-as-frontier-llms-for-diagnosing-outages/5317820)
