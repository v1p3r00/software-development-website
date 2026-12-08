---
title: "Testre szabható szerveroldali ablakdíszítést hoz a Mir 2.32"
description: "A Canonical Wayland-shellek építésére szolgáló könyvtára csütörtökön jelent meg."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, asztali környezet]
date: 2026-12-04 17:45
---

A Canonical 2026. december 3-án kiadta a Mir 2.32.0-s verzióját. A Mir egy könyvtár, amelyre Wayland kompozitorokat lehet építeni. A fő újdonság, hogy a shellek újra tudják formázni a Mir által szerveroldalon rajzolt ablakkereteket anélkül, hogy újra kellene építeni őket. A kiadás emellett egy OpenGL nélküli szoftveres renderelési utat is hoz.

## Keretek átformázása helyben

A Mir maga is meg tudja rajzolni a címsorokat és kereteket, így az alkalmazásoknak nem kell. Eddig a kinézet megváltoztatása a keretek felületeinek újralétrehozásával járt. A Mir 2.32 új `Decoration::restyle()` hívása lehetővé teszi, hogy a kompozitor helyben változtassa meg a meglévő keretek színét és elrendezését. A Linux Compatible szerint így eltűnik a keretek villanása a nem fókuszban lévő ablakokon. A változtatást Alan Griffiths készítette.

A címsor gombjai mostantól a címsor színét veszik át, ha a külön beállítást eltávolítják. A hosszú ablakcímek közepét három pont rövidíti, így nem lógnak az ablakvezérlő gombok alá. A lekerekített sarkok legfeljebb a keretvastagság felét érhetik el, és csak a normál méretű ablakokon jelennek meg.

## Renderelés OpenGL nélkül

A másik nagy újdonság egy renderelő, amely OpenGL helyett hardveres blittinget használ. Ha a Mir nem tudja létrehozni a blittert, induláskor nem áll le, hanem a megszokott GL kompozitálásra vált. A Linux Compatible szerint ez egy lépés afelé, hogy a Mir kevésbé függjön egyetlen renderelési háttértől.

A miroil könyvtárban, amelyre más projektek shelleket építenek, a `dispatch_input_event()` mostantól billentyűzeteseményeket is továbbít. Az új `BasicTextInputHub` révén a kompozitorok közvetlenül elérik a beviteli módszereket.

## Kisebb javítások

A felugró ablakok az alkalmazás területén belül maradnak, a mintaterminál pedig mostantól a ptyxis. A beágyazott Wayland munkamenetek újrapróbálják a megszakított rendszerhívásokat. Javítottak egy billentyűzet LED hibát és egy hibajelentési hibát is.

A kiadás 210 commitot tartalmaz 20 közreműködőtől a november 4-i 2.31.0 óta. A Canonical szerint nincs benne visszafelé nem kompatibilis változás, és semmit nem jelöltek elavultnak. A Linux Compatible megjegyzi, hogy ezúttal nem jelent meg ABI összefoglaló, ezért a csomagkészítőknek a forráskódban kell ellenőrizniük a könyvtárverziók változását.

A Mir fut az Ubuntu Frame-ben és más kioszk és beágyazott rendszerekben, és több asztali shell is erre épül. A szeptemberi Mir 2.30 óta a Rust kötelező fordítási függőség.

Erről írt még a [Linux Compatible](https://www.linuxcompatible.org/story/mir-2320-releases-software-blitter-rendering-and-customizable-window-decorations/).

Forrás: [Phoronix](https://www.phoronix.com/news/Mir-2.32-Released), 2026. december 4.
