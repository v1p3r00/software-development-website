---
title: "Patche jadra prinesú natívne rozlíšenie na 4K a 5K iMacoch s Linuxom"
description: "Navrhované úpravy pridávajú podporu dlaždicových displejov iMacov."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, jadro, hardvér]
date: 2026-11-27 07:15
---

Majitelia 4K a 5K iMacov od Apple s Linuxom môžu čoskoro dostať plné natívne rozlíšenie displeja. Nové záplaty pre ovládač jadra AMDGPU pridávajú podporu takzvaných dlaždicových (tiled) displejov v týchto počítačoch. O práci informoval web OMG! Ubuntu 27. novembra 2026 v článku s podpisom Joey Sneddon.

## Prečo sú displeje rozdelené

27-palcové 5K Retina iMacy predávané v rokoch 2014 až 2019 a 21,5-palcové 4K iMacy z rokov 2017 a 2019 majú panel rozdelený na dve časti, z ktorých každú poháňa vlastný prúd DisplayPort. Firmvér EFI od Apple pri štarte spustí len jeden prúd, takže druhá dlaždica zostane neaktívna. Riadiaci obvod panelu potom poháňa celý displej v nižšom rozlíšení. macOS vie druhý prúd zapnúť, Linux nie.

Ovládač AMDGPU na týchto Macoch preto druhú dlaždicu nerozpozná a nenastaví a nastavenia displeja končia na 3840 x 2160. Zapnutie druhého prúdu odomkne pri 4K modeloch natívnych 4096 x 2304 a rovnaký mechanizmus platí aj pre 5K panely. Parametrom jadra sa dá vyšší režim vynútiť už dnes, no podľa článku je obraz rozmazanejší ako pri nižšom rozlíšení, takže nejde o skutočnú opravu.

## Záplaty

Do ovládača AMDGPU prišla od Richarda Lanea séria s názvom "Enable 2x1 tiled display support on Apple Retina iMacs". Alex Deucher (správca ovládača) posúdil dve z troch záplat a k tretej má otázky. Práca zatiaľ nie je zlúčená a článok neuvádza, ktoré vydanie jadra ju môže obsahovať. Pokus zostaviť staršiu verziu z GitHubu pre mainline jadrá Ubuntu podľa článku neuspel.

## Viac pomoci pre rozdelené displeje

Samostatný merge request pre kompozitor GNOME Mutter rieši trhanie obrazu na dlaždicových displejoch. To by pomohlo aj iným takým monitorom, nielen od Apple. LG UltraFine 5K, ktorý sa tiež používa s Macmi, si rozdelenie rieši sám a tento problém nemá.

## Prečo na tom záleží

Veľa starších iMacov už nedostáva nové verzie macOS a Linux je bežný spôsob, ako ich udržať v používaní. Ostrý displej v nižšom rozlíšení prichádza o svoju hlavnú prednosť, takže táto oprava by z týchto Macov urobila citeľne lepšie linuxové počítače.

Písali o tom aj [vlákno záplat v mailing liste jadra](https://lore-kernel.gnuweeb.org/lkml/d34513d6-8f84-4456-9b69-67643f4eab85%40gmail.com/T/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-imac-tiled-display-support-coming), 27. novembra 2026
