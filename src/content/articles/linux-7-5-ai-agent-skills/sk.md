---
title: "Do Linuxu 7.5 prišli zručnosti pre AI agentov na vývoj jadra"
description: "Sasha Levin žiada Linusa Torvaldsa o začlenenie nového adresára agents/ s piatimi zručnosťami, ktoré AI asistentom pomáhajú s tagmi Fixes, stabilnými backportmi a testami KUnit."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, linux-kernel, ai]
date: 2026-12-12 07:37
image: /articles/linux-7-5-ai-agent-skills/share-sk.jpg
---

Inžinier spoločnosti NVIDIA a dlhoročný vývojár jadra Sasha Levin poslal Linusovi Torvaldsovi pull request, ktorý by do zdrojového stromu Linuxu vo verzii 7.5 pridal zručnosti (skills) pre AI agentov. Požiadavka z piatka 11. decembra navrhuje nový adresár `agents/` na najvyššej úrovni s piatimi zručnosťami, ktoré AI asistentom na programovanie dávajú návod na bežné úlohy pri vývoji jadra. Podľa portálu Phoronix, ktorý o tom informoval, rozhodne Torvalds, keď sa koncom mesiaca otvorí merge window pre Linux 7.5. Torvalds kvôli sviatkom požiadal správcov, aby v tomto cykle posielali pull requesty skôr.

Pull request opisuje svoj cieľ jednou vetou: „Pridať agents/ ako domov pre zručnosti asistentov na programovanie“ (Add agents/ as a home for skills for coding assistants).

## Čo robí päť zručností

Zručnosti používajú formát Agent Skills: každá má vlastný adresár a vstupným bodom je súbor `SKILL.md`. Každá odkazuje na existujúcu procesnú dokumentáciu jadra a dopĺňa len to, čo asistenti zvyčajne robia zle. Podľa Phoronixu ide o tieto:

- **find-fixes** určí tag `Fixes:` pre opravu chyby. Ak sa pôvod chyby nedá zistiť, tag nevráti.
- **stable-tag** rozhodne, či má oprava ísť do stabilných jadier a do ktorých vydaní.
- **find-siblings** hľadá rovnakú chybu na iných miestach stromu, ak je dostupný, tak pomocou nástroja Coccinelle, a nahlási nájdené miesta.
- **commit-message** píše alebo kontroluje commit správy, sprievodné listy a texty pull requestov a drží ich stručné.
- **writing-kunit-tests** od správcu ext4 Teda Ts'o pomáha navrhovať, písať, overovať a revidovať testy KUnit.

Prvé štyri sú zapojené do postupu opravy chýb opísaného v dokumente `coding-assistants.rst`. Zámerne len čítajú: podľa pull requestu „nemenia súbory, nevytvárajú commity ani tagy a neposielajú poštu“ (do not change files, create commits or tags, or send mail).

## Odkiaľ nápad prišiel

O návrhu sa diskutuje od jesene. It's FOSS v októbri informoval, že Levin, spolusprávca stabilných a dlhodobo podporovaných stromov jadra, poslal sériu dvoch patchov do mailing listov workflows a ksummit. Prvá verzia pridávala adresár `agents/`, záznam v MAINTAINERS a iba zručnosť find-fixes.

Spúšťačom bol praktický problém pri práci so stabilnými jadrami. Podľa It's FOSS otvoril Ted Ts'o tému nesprávnych tagov `Fixes:` po rozhovore s Hannesom Reineckeom, ktorý odhaduje, že 15 až 20 percent týchto tagov je chybných. Zlé tagy sú problém, pretože stabilný tím podľa nich rozhoduje, ktoré opravy preniesť do starších jadier. Asistent, ktorý pred návrhom tagu preverí históriu v Gite a bez dôkazov nehádá, rieši presne toto.

## Spor o adresár

Nie všetkým sa usporiadanie páči. Niektorí vývojári jadra nesúhlasia s novým adresárom na najvyššej úrovni a tvrdia, že súbory patria do `Documentation/`. Levin to uznáva a dodáva, že zručnosti sú napísané v Markdowne so štruktúrou, ktorá sa líši od bežnej dokumentácie jadra. Greg Kroah-Hartman v októbri otvoril samostatnú otázku, či nástroje ignorujú pokyny jadra pre chýbajúci súbor `AGENTS.md`. Podľa Levina to rieši iný patch.

Michael Larabel z Phoronixu očakáva, že zručnosti budú začlenené, keďže Torvalds sa o AI nástroje zaujíma. Ide však o predpoveď, nie o rozhodnutie.

## Čo to znamená pre vašu firmu

Pre firmy, ktoré prispievajú do jadra alebo udržiavajú vlastné forky, je to signál, že práca na patchoch s pomocou AI sa mení z osobného zvyku na proces schválený projektom. Ak zručnosti prejdú, asistenti vašich inžinierov dostanú oficiálnu referenciu, ako jadro chce narábať s tagmi Fixes, stable a commit správami, čo môže skrátiť kolá revízií. Návrh, v ktorom agenti iba čítajú, sa oplatí prevziať aj interne: nech agent skúma a navrhuje, commity a e-maily nech zostanú v rukách ľudí. Tímy, ktoré píšu vlastné agent skills pre interné kódy, môžu po uzavretí merge window pre 7.5 použiť sadu z jadra ako konkrétnu a dôkladne preverenú šablónu.

Zdroj: [Phoronix](https://www.phoronix.com/news/AI-Agent-Skills-For-Linux-7.5), [It's FOSS](https://itsfoss.com/news/linux-ai-agent-skills-directory-proposal/)
