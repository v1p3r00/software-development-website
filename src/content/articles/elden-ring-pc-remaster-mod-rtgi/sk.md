---
title: "Mód Elden Ring PC Remaster pridáva ray-traced globálne osvetlenie a odrazy, no len pre hru offline"
description: "DirectX 12 mód od fromsoftserve prestavuje osvetlenie Elden Ring s RTGI, ray-traced odrazmi a tieňmi. Easy Anti-Cheat treba vypnúť."
cover: "/images/library/lib-modding-case/cover.webp"
coverAlt: "Dvaja moderi stavajú vlastnú skriňu PC na výstave"
coverCredit: "Foto: D-Kuru / Wikimedia Commons, CC BY-SA 3.0 at"
coverSource: "https://commons.wikimedia.org/wiki/File:Case_modding-case_modders_-_gamescom_2009_PNr%C2%B00146.JPG"
tags: [it-správy, modding, hry]
date: 2026-12-10 07:10
---

Nový mód pre PC verziu Elden Ring mení osvetlenie hry pomocou ray-traced globálneho osvetlenia, ray-traced odrazov a ďalších vylepšení vykresľovania. Mód Elden Ring PC Remaster pochádza od fromsoftserve. Rovnaká prezývka stojí aj za projektom remasteru Bloodborne. Na Nexus Mods pribudol 8. decembra vo verzii 0.25 a weby DSOGaming a TweakTown o ňom informovali v ten istý deň.

## Čo mód mení

Elden Ring už má vlastnú možnosť ray tracingu od FromSoftware, no podľa TweakTown ju väčšina hráčov pre náročnosť na výkon nechávala vypnutú. Mód od fromsoftserve ide inou cestou. Funguje ako samostatný DirectX 12 mód, ktorý upravuje shadery hry, a jeho stránka uvádza: "No ReShade, no Mod Engine, and no regulation.bin edits required." Netreba teda ReShade, Mod Engine ani úpravy súboru regulation.bin.

Voliteľné funkcie ray tracingu vyžadujú GPU s podporou DirectX Raytracing 1.1 alebo novšou a zapnuté nastavenie Ray Tracing priamo v hre. Patria k nim:

- Ray-traced ambient occlusion v plnom rozlíšení namiesto pôvodnej verzie v polovičnom rozlíšení, s odšumovačom, ktorý zohľadňuje pohyb kamery a znižuje duchovanie.
- Ray-traced globálne osvetlenie s viacnásobnými odrazmi nepriameho difúzneho svetla.
- Ray-traced odrazy na lesklých povrchoch a vode.
- Ray-traced tiene od slnka, ktoré sa dajú zapínať a vypínať za behu, s návratom k rastrovým tieňom.

Hráči bez hardvéru pre ray tracing dostanú iné vylepšenia. Patrí k nim hybridné globálne osvetlenie na báze obrazového priestoru a mriežky sond, shader ambient occlusion so širším polomerom namiesto pôvodného SSAO, tiene lokálnych svetiel vo vyššom rozlíšení a odstránenie obmedzenia, ktoré tlmilo odlesky, takže brnenia a kovy pôsobia ostrejšie. Parallax occlusion mapping dodáva hĺbku tehlám a kameňu, s 33 vopred vyladenými povrchmi a Material Studiom priamo v hre. Patcher pracujúci v pamäti znižuje dočítavanie textúr a predlžuje dohľadnosť bez zásahu do súborov hry. TweakTown uvádza aj opravy vektorov pohybu pre kývajúcu sa trávu, stromy, nepriateľov a NPC.

Na kartách NVIDIA RTX mód ponúka DLSS a DLAA, predvolene vypnuté. Nastavenia sa menia za behu v menu, ktoré otvára kláves Home. Podľa TweakTown mód "works flawlessly out of the box on AMD, Intel, and NVIDIA silicon", teda funguje hneď a bez problémov na hardvéri všetkých troch výrobcov. Stránka módu uvádza ako minimum GPU AMD RX 500, Intel Arc či Xe alebo NVIDIA GTX 10. Údaje o výkone neuvádza ani stránka módu, ani články.

## Len offline

Hlavným obmedzením je hra online. Mód používa vlastné proxy DLL pre DirectX 12 a jeho stránka veľkými písmenami upozorňuje, že je určený na "OFFLINE USE ONLY", teda len na použitie offline. Easy Anti-Cheat treba vypnúť offline spúšťačom, takže mód nemožno používať v kooperácii ani PvP. Existujúci ReShade či iné proxy d3d12.dll alebo dxgi.dll treba najprv odstrániť.

Stránka na Nexus Mods je označená ako vytvorená s pomocou AI. V popise sa uvádza, že sa o samotné úpravy shaderov postaral Claude, zatiaľ čo výber efektov a ich implementácia sú vlastnou prácou fromsoftserve. Povolenia módu zakazujú opätovné nahrávanie aj prevod na iné hry bez súhlasu.

## Čo to znamená pre vás

Ak hráte Elden Ring na PC najmä sami, tento mód mení vzhľad hry hlbšie než predvoľba ReShade a bez funkcií ray tracingu môže bežať na širokej škále GPU. Daňou je, že kým je nainštalovaný, prichádzate o online funkcie, pretože Easy Anti-Cheat musí zostať vypnutý. Verzia 0.25 je skoré vydanie, takže počítajte so zmenami. Pred zapnutím ray tracingu si výkon otestujte na vlastnom počítači, keďže žiadne merania zatiaľ neboli zverejnené.

Zdroj: [DSOGaming](https://www.dsogaming.com/mods/elden-ring-just-got-a-pc-remaster-mod-featuring-rtgi-and-ray-traced-reflections/), [Nexus Mods](https://www.nexusmods.com/eldenring/mods/11906), [TweakTown](https://www.tweaktown.com/news/115172/elden-ring-gets-a-proper-ray-tracing-overhaul-with-a-new-community-made-graphics-mod/index.html)
