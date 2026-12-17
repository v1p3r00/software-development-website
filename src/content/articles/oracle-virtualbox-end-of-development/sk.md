---
title: "Vývoj Oracle VirtualBox sa zrejme končí"
description: "Kľúčoví vývojári odišli z Oracle, od septembra pribúdajú len údržbové commity a dlhoročný vývojár hovorí, že tím stratil prístup k repozitáru."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, virtualizácia]
date: 2026-12-17 07:41
image: /articles/oracle-virtualbox-end-of-development/share-sk.jpg
---

Oracle VirtualBox, jeden z najznámejších bezplatných nástrojov na desktopovú virtualizáciu, sa možno blíži ku koncu aktívneho vývoja. Phoronix v pondelok 14. decembra informoval, že kľúčoví vývojári odišli z Oracle, aktivita v kóde od konca septembra prudko klesla a dlhoročný člen tímu hovorí, že ľudia, ktorí projekt udržiavali, už nemôžu aktualizovať jeho oficiálny repozitár. Oracle o budúcnosti produktu nič oficiálne neoznámil.

VirtualBox spúšťa virtuálne stroje na hostiteľoch s Windows, macOS a Linuxom a používa ho množstvo vývojárov, študentov a menších IT tímov. Verzia 7.2 je momentálne na opravnom vydaní 7.2.22.

## Čo ukazujú dôkazy

Najjasnejší signál prišiel v [pull requeste na Flathube](https://github.com/flathub/flathub/pull/6985), ktorý sa týka balíčkovania VirtualBoxu pre Linux. Dlhoročný vývojár Klaus Espenlaub tam píše, že nikto z oslovených ľudí už nemôže aktualizovať oficiálny repozitár VirtualBoxu.

Novo vytvorený účet na GitHube v tom istom vlákne tvrdí, že Oracle prepustil celý vývojový tím a projekt opustil. Toto tvrdenie pochádza od anonymného používateľa a nepotvrdil ho Phoronix ani Oracle.

Spomalenie potvrdzuje aj [verejná Git história](https://github.com/VirtualBox/virtualbox/commits/main) projektu. Po konci septembra, teda po skončení tretieho štvrťroka Oracle, počet commitov prudko klesol. Odvtedy ide prevažne o údržbu, napríklad aktualizácie pribalených knižníc, väčšinou od jedného človeka.

## Kľúčoví ľudia sú preč

Phoronix sa odvoláva aj na profily na LinkedIne. Knut St. Osmundsen, vlastník a architekt VirtualBoxu od roku 2002, ešte z čias firmy InnoTek, podľa svojho profilu ukončil pôsobenie v Oracle v októbri po približne 24 rokoch a teraz pracuje v bezpečnostnej firme. Vadim G., ktorý mal na starosti jadrové moduly VirtualBoxu so zameraním na Linux, Oracle opustil v novembri po viac ako piatich rokoch. Viacerí ďalší vývojári VirtualBoxu v Oracle majú na profile status „open to work“.

## Pozície stráca už roky

VirtualBox je pod tlakom už dlhšie. Na Linuxe sa hlavnou virtualizačnou voľbou stalo KVM a lepšia open source podpora GPU zmazala časť výhod, ktoré VirtualBox kedysi mal. Autor Phoronixu Michael Larabel píše, že vyhliadky nie sú ružové. Podľa Larabela môže Oracle produkt buď ukončiť, alebo ho nechať v režime dlhodobej údržby pre firemných zákazníkov, ako to urobil so Solarisom. Ide o odhad, nie o vyjadrenie Oracle.

Základný balík VirtualBoxu je open source pod licenciou GPL, takže samotný kód nezmizne. Či ho prevezme komunitný fork, je zatiaľ otvorené.

## Čo to znamená pre vašu firmu

- Spíšte si, kde VirtualBox používate: na vývojárskych notebookoch, v školiacich učebniach, vo Vagrant prostrediach, testovacích prostrediach a pri starších virtuálnych appliance.
- Netreba panikáriť. Existujúce inštalácie budú fungovať ďalej, no počítajte s menším počtom opráv, pomalšou podporou nových hostiteľských systémov a možnými bezpečnostnými medzerami.
- Otestujte alternatívy už teraz. Na Linuxe je prirodzenou voľbou KVM s virt-manager alebo GNOME Boxes, na Windows je vstavaný Hyper-V. Ďalšími možnosťami sú VMware Workstation a na Macu Parallels.
- Ak máte s Oracle zmluvu o podpore, ktorá zahŕňa VirtualBox, spýtajte sa priamo na plány a termíny podpory.

Zdroj: [Phoronix](https://www.phoronix.com/news/Oracle-VirtualBox-Apparent-End), [Flathub na GitHube](https://github.com/flathub/flathub/pull/6985#issuecomment-7242161088)
