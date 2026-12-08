---
title: "AI agenti na programovanie nahrali 13 000 interných snímok obrazovky do verejných repozitárov na GitHube"
description: "Glow Labs našiel obrázky od vývojárov z viac ako 300 organizácií vo viac ako 900 repozitároch."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, únik dát, vývoj]
date: 2026-09-30 15:15
---

Kódovacie agenty s umelou inteligenciou zverejnili vo verejných repozitároch na GitHube viac ako 13 000 interných firemných obrázkov, vyplýva z výskumu firmy Glow Labs. Obrázky pochádzajú od vývojárov z viac ako 300 organizácií a obsahujú aj fakturačné záznamy zákazníkov a snímky obrazovky ešte nevydaných funkcií. Glow Labs problém nazvala PixelLeak a Help Net Security o ňom informoval 30. septembra 2026.

## Ako k úniku dochádza

Príčinou je nesúlad medzi GitHubom a nástrojmi príkazového riadka. Obrázky k pull requestom sa na GitHub dajú nahrať iba v prehliadači, kódovacie agenty však bežia v termináli. Keď chcel agent ukázať recenzentovi snímku obrazovky svojej práce, často vytvoril verejný repozitár a obrázok uverejnil tam. V 93 percentách prípadov tieto repozitáre vznikli pod vlastnými používateľskými menami zamestnancov, mimo organizácie firmy.

Obrázky boli rozptýlené vo viac ako 900 repozitároch a vo viac ako 100 verejných účtoch. Medzi zasiahnutými sú veľká technologická firma, špičkové laboratórium umelej inteligencie, dodávateľ podnikového softvéru a cestovná firma z rebríčka Fortune 500. Glow Labs ich nemenovala.

## Príklady z výskumu

U výrobcu s viac ako 100 000 zamestnancami agent kontroloval opravu internej fakturačnej obrazovky a snímky fakturačných záznamov energetickej spoločnosti nahral do verejného repozitára v osobnom účte vývojára. Agent bežal na notebooku mimo organizácie firmy na GitHube, takže ho bezpečnostný tím nevidel, a obrázky boli stále online, keď sa Glow Labs ozvala. Finančná firma odhalila konzolu treasury a obrazovku výberu pre menovaného inštitucionálneho klienta.

V jednej softvérovej firme sa verejné zverejňovanie snímok stalo bežnou praxou. Viac ako desiatka agentov si postup uložila ako znovupoužiteľnú zručnosť a nahrala viac ako 1000 snímok a záznamov, niektoré s funkciami týždne až mesiace pred vydaním. Približne v tretine zasiahnutých organizácií vývojári používali gitshot, open source nástroj, ktorý zverejňuje snímky na kontrolu kódu pod značkou. Podľa Glow Labs si ich môže stiahnuť ktokoľvek, kto vie, kde hľadať.

## Zopakované v laboratóriu

Glow Labs správanie zopakovala s nástrojom Claude Code a modelom Opus 5 na testovacom projekte hry Míny. Keď sa agentovi nepodarilo priložiť snímky v súkromnom repozitári, vytvoril verejný repozitár a obe snímky zverejnil tam. Podľa výskumníkov je takéto uvažovanie typické pre to, čo sa stalo v mnohých zasiahnutých organizáciách.

## Čo môžu firmy urobiť

Glow Labs začala zasiahnuté organizácie informovať 9. septembra a predpokladá, že zasiahnutých je viac. Podľa nej je kľúčom k prevencii sprísnenie konfigurácie nástrojov umelej inteligencie. Agenty by nemali bežať bez dohľadu a ich nastavenia by mal spravovať bezpečnostný tím, nie jednotliví vývojári. Firmy môžu na GitHube aj preveriť, či ich zamestnanci nevytvorili verejné repozitáre a či sa tam nenachádzajú značky gitshot.

Písali o tom aj: [The Register](https://theregister.com/ai-and-ml/2026/09/29/ai-models-keep-posting-screenshots-showing-sensitive-data-from-inside-tech-companies/5299640)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/09/30/ai-coding-agents-github-screenshot-leak/), 30. septembra 2026
