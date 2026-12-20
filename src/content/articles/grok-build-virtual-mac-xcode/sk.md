---
title: "Grok Build dáva cloudovým programovacím agentom virtuálne Macy s Xcode na tvorbu aplikácií pre iPhone"
description: "Grok Build od SpaceX, predtým Cursor, spúšťa cloudových agentov na virtuálnych Macoch s Xcode a iOS simulátorom, v bete bez príplatku."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Stolový počítač Apple Mac mini"
coverCredit: "Foto: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-správy, ai, vývojárske nástroje, grok-build]
date: 2026-12-20 07:33
image: /articles/grok-build-virtual-mac-xcode/share-sk.jpg
---

Grok Build, nástroj na programovanie s pomocou AI, ktorý SpaceX v novembri premenoval z pôvodného názvu Cursor, teraz umožňuje svojim cloudovým agentom pracovať na vlastných virtuálnych Macoch. Firma 17. decembra 2026 oznámila, že Cloud Agents môžu v beta verzii bežať na macOS. Každý agent dostane vlastný virtuálny stroj s macOS a predinštalovaným Xcode a iOS simulátorom. Agenti tak môžu zostavovať, spúšťať a testovať aplikácie pre iPhone bez toho, aby musel byť zapnutý vlastný Mac vývojára, informuje 9to5Mac.

## Ako agenti na macOS fungujú

Podľa 9to5Mac dostane každý agent virtuálny Mac so systémom macOS Tahoe na čipe Apple. Agent urobí zmenu, spustí aplikáciu v iOS simulátore a overí, či oprava funguje. Keď otvorí pull request, priloží snímky obrazovky a záznam obrazovky, takže recenzent vidí výsledok bez lokálneho zostavenia aplikácie.

Oznámenie Groku uvádza, že spustenie v simulátore nevyžaduje Apple účet ani podpisovanie kódu. To isté prostredie pokrýva aj vývoj pre iPadOS a watchOS a 9to5Mac dopĺňa, že podporované sú aj natívne aplikácie pre Mac.

9to5Mac uvádza jednoduchý príklad. Ak v aplikácii klávesnica na obrazovke zakrýva tlačidlo Uložiť, vývojár môže Grok Build požiadať o opravu aj z iPhonu, zatiaľ čo Mac doma zostane vypnutý. Cez vzdialenú plochu môže vývojár prevziať kontrolu nad virtuálnym Macom, aplikáciu ručne otestovať a potom ju vrátiť agentovi na ďalšie kolo.

## Android a ďalšie spôsoby spustenia

Aktualizácia sa netýka len platforiem Apple. Grok uvádza, že linuxoví Cloud Agents teraz môžu spúšťať plnohodnotné emulátory Androidu cez vnorenú virtualizáciu s hardvérovou akceleráciou. Tá istá vnorená virtualizácia podporuje aj QEMU, mikro VM Firecracker a Kata Containers.

Prácu možno spustiť viacerými spôsobmi: z projektu v telefóne, zmienkou @Build vo vlákne na Slacku alebo v úlohe v Lineari, prípadne z issue na GitHube. Pri vývoji pre iOS stačí v okne agenta zvoliť macOS, pre Android treba v linuxovom prostredí zapnúť vnorenú virtualizáciu.

## Cena a dostupnosť

Podľa firmy je mobilný vývoj v Grok Build od dnes dostupný všetkým používateľom v beta verzii. 9to5Mac cituje SpaceX, podľa ktorého je macOS počas bety bez príplatku v plánoch, ktoré zahŕňajú Cloud Agents. Stránka Groku spomína návod na mobilný vývoj s obmedzeniami bety, tie však nevymenúva a verzia Xcode ani podrobnosti o hardvéri zverejnené neboli.

## Čo to znamená pre vašu firmu

Zostavovanie a testovanie aplikácií pre iOS vždy vyžadovalo hardvér od Apple, preto bolo ťažké nasadiť cloudových AI agentov na mobilný vývoj. Pre tímy, ktoré používajú Grok Build, tento krok odpadá vďaka hosťovaným Macom s Xcode a snímky a záznamy pri pull requestoch uľahčujú kontrolu práce agentov. Firmy by si aj tak mali overiť, ako tieto virtuálne stroje narábajú so zdrojovým kódom a prístupovými údajmi, ponechať ľudskú kontrolu zmien od agentov a sledovať ceny po skončení bety. Oznámenie nespomína podpísané zostavy pre TestFlight ani App Store, takže procesy vydávania aplikácií zatiaľ pravdepodobne zostanú bez zmeny.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/19/grok-build-virtual-mac-iphone-apps/), [Grok](https://grok.com/news/grok-build-adds-mac-vms)
