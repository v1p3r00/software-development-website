---
title: "Mesa 26.3.3 prináša takmer 300 opráv, možno ide o najväčšie stabilné vydanie projektu"
description: "Aktualizácia linuxových grafických ovládačov opravuje chyby v Counter-Strike 2, ARC Raiders aj Crimson Desert. Ďalšia verzia má vyjsť 30. decembra."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, linux, graphics]
date: 2026-12-23 07:19
image: /articles/mesa-26-3-3-released/share-sk.jpg
---

Mesa 26.3.3 vyšla 22. decembra s takmer 300 opravami otvorených grafických ovládačov pre Linux. Podľa Dylana Bakera, ktorý má vydanie na starosti, môže ísť o najväčšie stabilné vydanie v histórii projektu. Je to opravná verzia, veľké nové funkcie teda nečakajte.

Mesa obsahuje ovládače, ktoré väčšina linuxových počítačov používa pre grafiku AMD a Intel, ale aj ovládače pre Apple, Raspberry Pi a ďalší hardvér. Opravné vydania zvyčajne vychádzajú každé dva týždne.

## Aké veľké je vydanie

V oznámení, ktoré cituje GamingOnLinux, Baker uvádza, že do takmer 300 opráv nie sú zahrnuté technické zmeny súvisiace s údržbou stabilnej vetvy. Na porovnanie, predchádzajúca verzia 26.3.2 obsahovala podľa Phoronixu desiatky opráv ovládačov. Žiadny ovládač podľa Bakera tento rok neostal bez opráv.

## Hry, ktoré by mali fungovať lepšie

Viaceré z uvedených opráv sa týkajú grafiky Intel:

- **Crimson Desert:** na čipoch Lunar Lake sa zobrazovali iba jednofarebné obdĺžniky.
- **ARC Raiders:** na čipoch Meteor Lake sa od verzie Mesa 26.3.1 objavovali žlté chyby obrazu.
- **Counter-Strike 2:** na systémoch Tiger Lake mohol zamrznúť grafický čip.
- **Dune: Awakening:** na novšej grafike Intel, napríklad Arc B570, sa chybne zobrazoval terén.

Hráčov Minecraftu s modom Sodium alebo Embeddium sa môže týkať oprava pamäťového problému v ovládači Direct3D 12. Pri kompaktnom formáte vrcholov, ktorý tieto mody používajú, spotreba pamäte rýchlo rástla.

## Opravy mimo hier

V zozname je kreslenie čiar v Blenderi na kartách AMD, prehrávanie videa v mpv a FFmpeg na hardvéri Apple a chyba obrazu pri kódovaní H.264 cez Vulkan. Opravy sa dostali aj do ovládačov pre Raspberry Pi 5, do softvérového vykresľovania a do Rusticl, čo je implementácia OpenCL v Mese.

Phoronix upozorňuje aj na množstvo zmien v NIR. Ide o spoločnú vrstvu, ktorá pripravuje kód shaderov pre ovládače, takže jedna oprava môže pomôcť viacerým ovládačom naraz.

Desať uzavretých hlásení je označených ako dôverné a ich obsah nie je verejný. Jeden z čitateľských komentárov na GamingOnLinux sa pýta, či nejde o bezpečnostné chyby. Článok na to neodpovedá.

## Čo bude nasledovať

Mesa 26.3.4 je naplánovaná na 30. decembra a bude posledným vydaním tohto roka. Séria 26.3 potrvá do 24. februára 2027, keď má vyjsť posledná verzia 26.3.8. Prvý kandidát na vydanie Mesa 27.0 má prísť 27. januára a hotová verzia v druhej polovici februára, ak testovanie pôjde dobre.

## Čo to znamená pre vás

Ak používate priebežne aktualizovanú distribúciu, napríklad Arch Linux, nová verzia zvyčajne príde s bežnými aktualizáciami systému. Distribúcie s pevnými vydaniami často zostávajú na staršej Mese, preto si overte ich ponuku skôr, než pridáte ďalší zdroj balíkov.

Najviac získate, ak hráte niektorú z uvedených hier na grafike Intel alebo ak po nedávnej aktualizácii vidíte chyby obrazu. Ak všetko funguje, nemusíte sa ponáhľať. Aplikácie vo formáte Flatpak vrátane tejto verzie Steamu používajú vlastnú kópiu Mesy, ktorú treba aktualizovať osobitne. Uzavretý ovládač NVIDIA nie je súčasťou Mesy.

Zdroje: [Phoronix](https://www.phoronix.com/news/Mesa-26.3.3-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/mesa-26-3-3-linux-graphics-drivers-out-now-as-possibly-the-largest-mesa-stable-release-ever/)
