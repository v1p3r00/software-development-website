---
title: "Servo 0.9 prináša 585 commitov, dokáže načítať Google Docs a pridáva popovery bez JavaScriptu"
description: "Vydanie 0.9 prehliadačového enginu Servo v Ruste pridáva popovery bez JavaScriptu, s experimentálnym prepínačom načíta Google Docs a v Speedometer 3.1 je o 55 percent lepšie."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, open-source, servo, rust]
date: 2026-12-12 07:24
image: /articles/servo-0-9-google-docs/share-sk.jpg
---

Projekt Servo vydal v piatok 11. decembra verziu 0.9.0 svojho prehliadačového enginu napísaného v Ruste. Vydanie obsahuje 585 commitov od 67 prispievateľov od verzie 0.8.0, ktorá vyšla o mesiac skôr. Najviditeľnejším míľnikom je, že Servo teraz dokáže načítať Google Docs, ak sú zapnuté experimentálne funkcie webovej platformy. Phoronix to označil za „veľký krok vpred v použiteľnosti Serva“ (a big step forward in usability for Servo).

Servo vzniklo v Mozille ako výskumný engine v jazyku Rust a dnes je nezávislým open source projektom. Vydáva nové verzie mesačne a ponúka API na vkladanie, vďaka ktorému ho môžu iné aplikácie používať na zobrazovanie webového obsahu.

## Popovery, dialógy a formuláre

Hlavnou novinkou podľa príspevku k vydaniu je podpora HTML atribútu popover. „Servo teraz podporuje atribút popover, takže môžete vytvárať napríklad menu alebo tooltipy bez JavaScriptu“ (Servo now supports the popover attribute, so you can build things like menus or tooltips without JavaScript), píše projekt. Popovery sa zatvoria po kliknutí mimo nich alebo stlačení Esc. Modálne dialógy teraz blokujú zvyšok stránky a oba prvky sa vykresľujú v najvyššej vrstve s podporou pseudoelementu ::backdrop.

Zlepšila sa aj práca s formulármi. Servo pridáva pseudotriedy :user-valid, :user-invalid, :required, :optional, :in-range, :out-of-range a :default, ako aj :focus-visible a :focus-within. Podporovaná je metóda showPicker() a rozbaľovacie zoznamy sa teraz otvárajú pri stlačení tlačidla myši, rovnako ako v iných prehliadačoch.

V oblasti CSS pribudlo align-content pre blokové kontajnery a bunky tabuliek, text-underline-offset, nová funkcia random(), čiastočná podpora dominant-baseline a animované hodnoty @property. Rozloženia sprava doľava dostali opravy počiatočnej pozície posúvania a odsadenia zoznamov.

## Skutočné weby a rýchlosť

Okrem Google Docs fungujú s rovnakým experimentálnym prepínačom aj ukážky WebGPU. Dialógy súhlasu Cookiebot sú rýchlejšie a zobrazuje sa aj overovací widget Cloudflare, hoci samotné overenie zatiaľ neprejde.

Najsilnejšou časťou vydania sú čísla o výkone. Skóre Serva v Speedometer 3.1 stúplo z 7,66 vo verzii 0.6.0 na 11,84, čo je zlepšenie o 55 percent. Priemerná spotreba pamäte klesla z 2 833 MB na 1 063 MB a maximálna z 4 883 MB na 1 255 MB. Tvarovanie textu teraz predvolene používa HarfRust a DOM metódy matches(), closest() a querySelector() profitujú z vyrovnávacej pamäte spracovaných selektorov.

## Vkladanie a rozpracované funkcie

Pre vývojárov, ktorí Servo vkladajú do svojich aplikácií, teraz zostavenia pre Android spravujú klávesnicu na obrazovke a poskytujú spätné volania pri načítaní stránky. C API umožňuje aplikáciám riadiť časovanie snímok, WebDriver čaká na načítanie stránok a nové okná a vkladatelia môžu dodať vlastného poskytovateľa TLS kryptografie.

Viacero funkcií je stále za prepínačmi, napríklad vertikálne režimy písania, vylepšenia WebGL 2, navigácia pre čítačky obrazovky, nahrávanie priečinkov, trvalá HTTP cache a WebXR vo Windows s OpenXR headsetmi, ako je Meta Quest 3.

## Financovanie

Projekt v tomto vydaní uvádza 11 nových prispievateľov. Pravidelné dary dosahujú 7 854 dolárov mesačne, o 3 percentá menej ako v októbri, a 39 používateľov GitHubu, ktorí sú na Serve závislí, ho podporuje cez thanks.dev.

## Čo bude ďalej

Servo zatiaľ nenahrádza bežný prehliadač a podpora Google Docs a WebGPU je stále za experimentálnym prepínačom. Kombinácia lepšej kompatibility s webmi, nižšej spotreby pamäte a rastúceho API na vkladanie ho však robí praktickejším pre projekty, ktoré hľadajú malý, pamäťovo bezpečný vykresľovací engine. Pri mesačnom tempe vydávania sa oplatí sledovať funkcie, ktoré sú teraz za prepínačmi.

Zdroj: [Servo blog](https://servo.org/blog/2026/12/11/servo-0.9.0-release/), [Phoronix](https://www.phoronix.com/news/Servo-0.9-Released)
