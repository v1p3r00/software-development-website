---
title: "Microsoft opísal ShadowWraith, .NET backdoor spojený s ruskou špionážnou skupinou Turla"
description: "ShadowWraith podľa Microsoftu kompiluje a spúšťa C# kód v pamäti. Používa ho Storm-2453, pravdepodobne podskupina Secret Blizzard, známej aj ako Turla."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, malvér, microsoft]
date: 2026-12-13 07:32
image: /articles/shadowwraith-turla-backdoor/share-sk.jpg
---

Tím Microsoft Threat Intelligence zverejnil technickú analýzu ShadowWraith, zadných dvierok pre Windows, ktoré od svojich operátorov dostávajú zdrojový kód v C#, kompilujú ho a spúšťajú v pamäti napadnutého počítača. Správa zo štvrtka 11. decembra spája malvér so skupinou Storm-2453, o ktorej Microsoft „so strednou mierou istoty“ predpokladá, že je podskupinou Secret Blizzard. Tak Microsoft označuje ruskú štátom podporovanú špionážnu skupinu, ktorú iní výskumníci nazývajú Turla.

Správa sa venuje aj nástroju FrostyMorph, ktorý zakrýva kód iného malvéru Secret Blizzard. Microsoft k nemu na GitHube zverejnil bezplatný deobfuskátor.

## Ako ShadowWraith funguje

Analýza vychádza z jednej vzorky, 64-bitového spustiteľného súboru .NET. Jeho hlavnou vlastnosťou je flexibilita. Operátori môžu poslať blok kódu v C#, ktorý sa raz skompiluje a spustí, alebo nechať backdoor skompilovať ho do modulu, ktorý zostane v pamäti na opakované použitie. Keďže kód nikdy nemusí byť uložený na disk ako samostatný nástroj, sťažuje to detekciu.

Ďalšie príkazy menia interval dotazovania modulu, pridávajú alebo odoberajú riadiace servery, zastavujú beh alebo odstraňujú implantát aj jeho stopy. Konfigurácia je v XML, buď v súbore na pevne danej ceste, alebo ako šifrovaná kópia zabudovaná v programe. Microsoft uvádza, že doteraz sa používala len zabudovaná kópia, ale operátor by podľa neho mohol neskôr načítať aj súbor. Jedna konfigurácia môže obsahovať viacero riadiacich serverov.

Komunikácia je dobre chránená. Každá odchádzajúca správa sa šifruje novým 32-bajtovým kľúčom AES, ktorý sa ďalej zabalí verejným kľúčom RSA z konfigurácie. Hash správy je podpísaný, aby server mohol overiť implantát. Pred odoslaním v požiadavke HTTP POST sa pridáva ešte druhá, konfigurovateľná vrstva obfuskácie, v analyzovaných vzorkách XOR.

## Kto za tým stojí a na koho mieri

„Ruský štátny aktér Secret Blizzard vo veľkom využíva sofistikované vlastné špionážne rámce založené na .NET,“ píše Microsoft. Americká agentúra CISA v máji 2023 pripísala malvér Snake tejto skupiny jednotke v rámci 16. centra ruskej FSB.

Storm-2453 sa podľa Microsoftu zameriava najmä na siete v Ázii a na Blízkom východe. Druhá podskupina, spojená s backdoorom Kazuar, sa sústreďuje na Európu, Áziu a Južnú Ameriku. Obe aktívne útočia na Ukrajinu, kde sa sústreďuje veľká časť súčasnej činnosti Secret Blizzard. Typickými cieľmi skupiny sú ministerstvá zahraničných vecí, veľvyslanectvá, vládne úrady, ministerstvá obrany a zbrojárske firmy. Kradnuté dáta zahŕňajú dokumenty, súbory PDF a e-maily.

Podskupina Kazuar používa rámec, ktorý Microsoft nazýva FrostyStash a ktorý Google v júni zverejnil pod menom STOCKSTAY. FrostyMorph, u Google K1MORPHER, skrýva reťazce a konštanty vo FrostyStash a Kazuar a dešifrovací kľúč odvodzuje z GUID uloženého v metadátach zostavy .NET. Deobfuskátor od Microsoftu vyžaduje .NET 10 SDK a podľa návodu by sa mal spúšťať len v izolovanom prostredí.

Správy neuvádzajú, kedy bol ShadowWraith prvýkrát zachytený, ako sa dostáva do počítačov ani koľko organizácií zasiahol.

## Čo to znamená pre vašu firmu

Správa nemenuje žiadnu softvérovú zraniteľnosť, takže nie je čo záplatovať. Odpoveďou je detekcia a sprísnenie ochrany. Väčšina firiem nepatrí medzi ciele Secret Blizzard, organizácie spolupracujúce s vládou, diplomaciou či obranným sektorom vrátane dodávateľov by však mali spozornieť.

- Overte, či Microsoft Defender zachytáva Backdoor:Win64/ShadowWraith.A!dha a Backdoor:MSIL/ShadowWraith.B!dha, a sledujte upozornenie Defender for Endpoint „Secret Blizzard actor activity detected“.
- Microsoft odporúča zapnúť ochranu siete, ochranu proti neoprávneným zmenám, EDR v režime blokovania, cloudovú ochranu a ochranu v reálnom čase, ako aj pravidlá na zníženie útočnej plochy.
- Pravidlom firewallu obmedzte odchádzajúce RDP spojenia do verejných sietí.
- Hľadajte nezvyčajnú kompiláciu .NET v pamäti na počítačoch, kde by nemali bežať vývojárske nástroje.

Zdroj: [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/), [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html)
