---
title: "usb-rea vyrobí z nahratej USB komunikácie kostru ovládača"
description: "Nástroj Emira Mrkaljevića nahráva USB prenos s označenými akciami a vytvorí report, kostru ovládača v Pythone a disektor pre Wireshark."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo, open source]
date: 2026-11-15 17:15
---

Nový open-source nástroj pre príkazový riadok usb-rea má uľahčiť spätnú analýzu USB zariadení: zo zachytenej prevádzky vytvára správy, kostry ovládačov v Pythone a dissektory pre Wireshark. O nástroji informoval Hackaday 15. novembra 2026 v článku s podpisom Elliot Williams.

## Aký problém rieši

Mnohé USB zariadenia, napríklad RGB ovládače, chladiče procesorov a herné myši, majú len aplikáciu výrobcu pre Windows alebo macOS. Aby fungovali aj na Linuxe, niekto musí zistiť, čo aplikácia zariadeniu posiela. To zvyčajne znamená zachytávať USB prevádzku, prezerať hexadecimálne výpisy a hádať, ktorý bajt čo robí.

## Ako funguje

usb-rea, ktorého autorom je Emir Mrkaljević, zaznamenáva USB prevádzku cez linuxový modul usbmon. Používateľ spustí záznam, napríklad príkazom `usb-rea capture start -o lamp.pcapng`, a potom bežne používa aplikáciu výrobcu. Pritom príkazom `usb-rea mark` pridáva poznámky, napríklad "zmena farby na červenú", aby neskoršia analýza vedela, ktoré pakety patria ku ktorej akcii.

Zo záznamu vie nástroj vytvoriť tri veci: súhrnnú správu v Markdowne, kostru ovládača v Pythone na začiatok náhradného ovládača a dissektor v Lua pre Wireshark, aby bola prevádzka v ňom čitateľná. Vyhľadávací príkaz overí, či sú identifikátory výrobcu a produktu zariadenia už v jeho databáze. Väčšinu záznamov zatiaľ tvoria chladiče procesorov, RGB ovládače a ďalšie periférie. Nástroj obsahuje aj súbor MCP, takže prácu možno odovzdať AI asistentom.

## Obmedzenia

Hackaday jasne píše, že usb-rea nie je zázračný liek na oživenie opustených periférií. Softvér výrobcu musí počas záznamu bežať, takže zariadenie, ktorého aplikácia už nefunguje, sa takto analyzovať nedá. Podľa komentára autora nástroja v diskusii je podpora zbernice CAN zaujímavá, chýba však potrebný hardvér a testovacie záznamy.

## Prečo na tom záleží

Lepšie nástroje znižujú bariéru pre ľudí, ktorí chcú udržať hardvér funkčný aj potom, čo oň výrobca stratí záujem. Štruktúrovaný postup od záznamu po kostru ovládača môže pomôcť ďalším zariadeniam získať komunitnú podporu v Linuxe.

Písali o tom aj [usb-rea na GitHube](https://github.com/emirmrkaljevic/usb-rea/tree/main).

Zdroj: [Hackaday](https://hackaday.com/2026/11/15/reverse-engineer-that-usb-device-in-style/), 15. novembra 2026
