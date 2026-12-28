---
title: "Jadro programu KiCad má experimentálny port do nového jazyka Blood"
description: "Tím BackplaneWorks prepísal časti KiCadu pre schémy a plošné spoje do jazyka Blood, ktorý je verejný len pár dní. Bežný KiCad si zatiaľ ponechajte."
cover: "/images/library/lib-maker-cnc/cover.webp"
coverAlt: "Malý CNC stroj frézuje dosku plošných spojov"
coverCredit: "Foto: Psychlist1972 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:CNC_PCB_Milling_Machine.jpg"
tags: [it-správy, open-source, maker]
date: 2026-12-28 07:02
image: /articles/kicad-engine-blood-port/share-sk.jpg
---

Tím s názvom BackplaneWorks zverejnil experimentálny port jadra programu KiCad, obľúbeného open-source nástroja na návrh plošných spojov. Projekt KiCad Blood sa objavil na GitHube 25. decembra, píše Notebookcheck. Časti pre schémy a dosky prenáša z C++ do programovacieho jazyka Blood, ktorého prekladač bol sprístupnený verejnosti iba tri dni predtým.

## Čo port dokáže

KiCad má viacero častí. Eeschema slúži na schémy a Pcbnew na samotnú dosku. KiCad Blood zahŕňa jadrá oboch a pridáva nový desktopový editor napísaný v jazyku Rust s rámcom GPUI.

Podľa Notebookchecku prvá verzia:

- otvára a ukladá súbory KiCadu 10, pričom prepisuje len upravené položky
- spúšťa kontrolu elektrických pravidiel (ERC) a návrhových pravidiel (DRC)
- exportuje súbory Gerber a Excellon, ktoré potrebuje výrobca dosiek
- prijíma príkazy cez programové rozhranie KiCadu IPC API
- importuje návrhy z programov Altium, Eagle, EasyEDA a Allegro

## Čo ešte nie je hotové

Kontrola DRC, interaktívny router a desktopový editor sú označené ako čiastočné. Export ODB++ program predvolene odmieta. Chýbajúci príkaz možno cez nastavenie odovzdať skutočnej inštalácii KiCadu.

Samotní autori odporúčajú nechať si nainštalovaný bežný KiCad a každý výrobný súbor porovnať s jeho výstupom. Je to rozumná rada, pretože chyba v súbore Gerber sa často ukáže až vtedy, keď príde hotová doska.

Experimentálne zostavenia sú pre Linux a Windows na x86-64 a pre počítače Mac s čipmi Apple. Desktopový editor treba skompilovať zo zdrojového kódu. Kód má licenciu GPL 3.0 alebo novšiu. Projekt nie je súčasťou KiCadu a KiCad ho ani oficiálne nepodporuje.

## Čo je Blood

Blood pochádza od firmy Anomaly, ktorá vyvíja programovacieho asistenta OpenCode. Je to systémový jazyk na podobné úlohy ako C++ a Rust. Linuxiac píše, že bezpečnosť pamäte kontroluje už pri preklade, zaobíde sa bez automatického čistenia pamäte a je dostupný s licenciou MIT.

Zatiaľ ide o verziu pre-alpha, teda veľmi skorú. Nikto nesľubuje, že dnešný kód bude fungovať s ďalšími verziami pred 1.0. Vývojársky tím tiež priznáva, že kontrola pamäte ešte prepustí niektoré nebezpečné programy, a varuje pred nasadením neauditovaného šifrovacieho kódu v ostrej prevádzke.

Projekt veľkosti KiCadu je preto skúškou aj pre samotný jazyk. Ukazuje, že Blood zvládne veľký existujúci program, no spoľahlivosť výsledku tým ešte dokázaná nie je.

## Myslí sa aj na AI agentov

Rovnaké jadro poháňa aj Backplane, pracovné prostredie, v ktorom môžu AI agenti ako Claude Code alebo Codex upravovať projekty KiCadu a strojárske CAD súbory. Backplane má licenciu MIT. Čiastočne to vysvetľuje aj motiváciu. Agent potrebuje jadro, ktoré sa dá ovládať príkazmi, bez klikania v oknách.

## Čo to znamená pre vás

Ak navrhujete dosky ako koníček alebo v práci, nemáte dôvod prechádzať. Na všetko, čo chcete dať vyrobiť, zostáva správnou voľbou bežný KiCad.

Port si môžete vyskúšať, ak vás zaujímajú nové programovacie jazyky alebo automatizácia návrhu. Pracujte s kópiou projektu, kontrolu DRC spustite aj v pôvodnom KiCade a pred objednávkou porovnajte súbory Gerber v prehliadači.

Zdroje: [Notebookcheck](https://www.notebookcheck.net/KiCad-s-PCB-and-schematic-engine-gets-an-experimental-port-to-the-new-Blood-language-with-a-Rust-desktop-editor.1488768.0.html), [Linuxiac](https://linuxiac.com/opencode-developers-unveil-blood-a-new-systems-programming-language/)
