---
title: "LVFS už dodáva viac ako tri milióny aktualizácií firmvéru pre Linux mesačne, uvádza Richard Hughes v koncoročnom prehľade"
description: "Linux Vendor Firmware Service a fwupd ďalej rastú: pribúdajú výrobcovia hardvéru aj sponzori, služba sa bráni prevádzke AI botov a plánuje rozšíriť tím."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux]
date: 2026-12-11 07:00
image: /articles/lvfs-three-million-updates-a-month/share-sk.jpg
---

Linux Vendor Firmware Service (LVFS) a jej klientsky nástroj fwupd dnes doručujú používateľom Linuxu viac ako tri milióny aktualizácií firmvéru mesačne. Údaj uviedol Richard Hughes, inžinier Red Hatu, ktorý oba projekty vedie, v koncoročnom príspevku v oznamovacej e-mailovej konferencii LVFS. Portál Phoronix o ňom informoval v stredu 9. decembra.

LVFS je služba, cez ktorú výrobcovia hardvéru zverejňujú firmvér pre notebooky, dokovacie stanice, SSD disky, periférie a ďalšie zariadenia, aby si ho používatelia Linuxu mohli nainštalovať cez fwupd, zvyčajne z centra softvéru alebo z príkazového riadka, bez spúšťania Windowsu či nástroja výrobcu. Hughesov blog roky sleduje rast projektu: v roku 2020 písal o 20 miliónoch stiahnutí, neskôr o celkovo 100 miliónoch dodaných aktualizácií. Tri milióny mesačne predstavujú súčasné tempo.

## Viac výrobcov, viac sponzorov

Podľa portálu Phoronix prehľad konštatuje, že mnohí výrobcovia hardvéru boli dlho pomalí alebo zdržanliví pri podpore aktualizácií firmvéru v Linuxe, no čoraz viac nezávislých výrobcov hardvéru začína vydávať aktualizácie cez fwupd a LVFS. Príspevok v konferencii zároveň uvádza, že službu sponzoruje viac výrobcov a projekt plánuje zapojiť ďalších ľudí.

Snaha o sponzoring nadväzuje na plán udržateľnosti, ktorý Hughes zverejnil v auguste 2025 a ktorý určil, ako majú výrobcovia využívajúci LVFS prispievať na jej náklady. Odvtedy sa pridalo niekoľko veľkých mien. V máji 2026 Hughes oznámil, že HP „súhlasilo, že bude prémiovým sponzorom služby Linux Vendor Firmware Service (LVFS)“ (agreed to be premier sponsor for the Linux Vendor Firmware Service), a pridalo sa tak k doterajším podporovateľom, medzi ktorými uviedol Lenovo, Dell, Framework, OSFF, Linux Foundation a Red Hat. V auguste sa prémiovým sponzorom stala aj NVIDIA.

Plán udržateľnosti obsahuje míľnik aj pre tento mesiac: od decembra 2026 chce LVFS obmedziť počet overených automatizovaných nahrávaní robotmi pre výrobcov pod úrovňou sponzorstva Startup.

## Boty a útoky s pomocou AI

Podobne ako mnohé iné open source infraštruktúrne projekty musela aj LVFS riešiť veľkú prevádzku AI a LLM crawlerov. Phoronix uvádza, že služba nedávno zaviedla zmeny na zvládnutie botov, ktoré preťažovali jej infraštruktúru. Prehľad tiež hovorí, že projekt sa pripravuje na pokusy o útoky s pomocou AI a autonómnych agentov, zhrnutie portálu Phoronix však opatrenia nepribližuje.

Pri takejto službe je bezpečnosť zásadná, pretože firmvér beží pod operačným systémom a kompromitovaný kanál aktualizácií by bol vážnym problémom. AI sa uplatňuje aj na strane obrany: Phoronix skôr informoval, že fwupd 2.0.21 priniesol opravy viac ako 250 potenciálnych bezpečnostných problémov nájdených s pomocou AI nástrojov.

Článok portálu Phoronix neuvádza počty zariadení, výšku financovania ani počet zapojených výrobcov. Celý prehľad je v oznamovacej konferencii LVFS.

## Čo to znamená pre vašu firmu

Ak vaša firma používa notebooky alebo pracovné stanice s Linuxom, cez LVFS sa na ne bez ručnej práce dostáva firmvér pre BIOS, dokovacie stanice Thunderbolt, SSD disky a periférie. Čím viac výrobcov sa zapojí, tým menej zariadení potrebuje na bezpečnostné opravy nástroje len pre Windows. Pri nákupe hardvéru pre linuxové počítače sa oplatí overiť, či výrobca zverejňuje firmvér na LVFS. Výrobcovia hardvéru, ktorí na službu spoliehajú, by mali počítať s tým, že podľa pravidiel udržateľnosti platných od tohto mesiaca sa pri intenzívnom automatizovanom využívaní očakáva sponzorstvo.

Zdroj: [Phoronix](https://www.phoronix.com/news/LVFS-EOY2026), [blog Richarda Hughesa](https://blogs.gnome.org/hughsie/)
