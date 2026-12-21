---
title: "Beta SDL 3.6 pridáva WebGPU a OpenXR do GPU API a letterbox na Waylande"
description: "SDL 3.5.2, ukážka SDL 3.6, prináša podporu WebGPU a OpenXR, systémové upozornenia, nové ovládače a zmeny pre Wayland v linuxových hrách."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Profesionálny herný ovládač spredu"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-správy, linux, gaming, programovanie]
date: 2026-12-21 07:16
image: /articles/sdl-3-6-beta/share-sk.jpg
---

Vývojári knižnice SDL, teda Simple DirectMedia Layer, vydali v sobotu 19. decembra verziu SDL 3.5.2. Ide o beta ukážku pripravovaného SDL 3.6, ktorá prináša nové funkcie GPU, rozhranie pre systémové upozornenia, podporu ďalších ovládačov a viacero zmien pre linuxové pracovné plochy so systémom Wayland. Phoronix o vydaní informoval v ten istý deň.

SDL je multiplatformová knižnica, ktorá hrám a iným aplikáciám poskytuje jednotné rozhranie pre grafiku, vstup, zvuk a okná vo Windows, macOS, Linuxe, mobilných systémoch aj na konzolách. Pre hranie na Linuxe je veľmi dôležitá, pretože na nej stojí Steam Runtime aj mnoho multiplatformových hier. Na GitHube je vydanie označené ako predbežné pod značkou `preview-3.5.2`.

## GPU a vykresľovanie

Najväčšie novinky sú v GPU API knižnice. Podľa poznámok k vydaniu pribúda podpora WebGPU so samostatnými funkciami na vytváranie a rušenie povrchov WebGPU a podpora OpenXR pre virtuálnu a zmiešanú realitu vrátane funkcií pre relácie a swapchain. Starý videoovládač OpenVR bol odstránený.

GPU API získava aj dotazy na zakrytie a časové značky, zápis do úložiska vo vertex a fragment shaderoch, funkcie na kopírovanie medzi GPU buffermi a textúrami a 10-bitový formát prvku vertexu. 2D renderer už načíta textúry zo súborov BMP, PNG alebo JPEG, podporuje viac formátov YUV a pridáva nastavenia rezervy pre HDR. Pre integráciu s Metalom pribúda asi 13 nových vlastností a pre Vulkan 8.

## Pracovná plocha, vstup a nové platformy

SDL 3.6 pridáva rozhranie pre systémové upozornenia, viacero vylepšení ikon v oblasti oznámení, prepúšťanie myši cez okná a 14 nových systémových kurzorov. Pri vstupe poznámky uvádzajú podporu HIDAPI pre ovládače GameSir, podľa Phoronixu modely G7 Pro, G7 Pro 8K a Tarantula 8K, a päť nových typov gamepadov pre ovládače v štýle NES, SNES, N64, Wii a Sega Genesis.

Na Linuxe sa predvolená hodnota nastavenia škálovania režimu na Waylande mení na letterbox, takže hra v nižšom rozlíšení si zachová pomer strán a neroztiahne sa na celú obrazovku. Nové vlastnosti pre Wayland umožňujú aplikáciám ukladať a obnovovať stav okien medzi reláciami, dávať hlavným oknám stabilné identifikátory a nastavovať vlastné okraje. Udalosti gesta podržania prichádzajú na Waylande aj v X11.

Vo Windows je podpora joystickov cez Microsoft GameInput na desktope predvolene zapnutá a za behu vyžaduje distribučný balík GameInput v4.x. Ovládače raw input a Windows Gaming Input boli odstránené. Medzi novými platformami je OpenHarmony, distribuovaný rámec operačného systému od OpenAtom Foundation, ktorý pôvodne založil Huawei, a SDL získava aj detekčné funkcie pre Ubuntu Touch a Google Play Games na PC.

## Čo to znamená pre vás

- Vývojári hier by mali svoje projekty otestovať s betou už teraz. Odstránené ovládače vo Windows a nové predvolené škálovanie na Waylande môžu zmeniť správanie hry.
- Hráči na Linuxe zmeny pocítia najmä nepriamo, keď hry a Steam Runtime v nasledujúcich mesiacoch prejdú na SDL 3.6.
- WebGPU a OpenXR v GPU API robia z SDL úplnejšiu voľbu pre projekty v prehliadači a pre VR, ktoré nechcú písať samostatné grafické back-endy.

Zdroj: [Phoronix](https://www.phoronix.com/news/SDL-3.6-Beta), [Poznámky k vydaniu SDL na GitHube](https://github.com/libsdl-org/SDL/releases/tag/preview-3.5.2)
