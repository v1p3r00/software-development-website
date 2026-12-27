---
title: "AWS účtuje nové zväzky EBS podľa uložených dát, iné kopíruje do dvoch zón"
description: "Pri zväzkoch gp3a a io2a platíte za uložené dáta, nie za nastavenú veľkosť. Zväzky Multi-AZ držia súbežnú kópiu, obe funkcie sa však nedajú spojiť."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-správy, cloud, aws, storage]
date: 2026-12-27 07:16
image: /articles/aws-ebs-adaptive-multi-az-volumes/share-sk.jpg
---

Amazon Web Services pridal dve novinky do služby Elastic Block Store (EBS), ktorá poskytuje virtuálne disky pre cloudové servery. Zväzky Adaptive Volumes sa účtujú podľa skutočne uložených dát. Zväzky Multi-AZ uchovávajú druhú kópiu v inej zóne. AWS obe možnosti oznámil koncom novembra a InfoQ 26. decembra zhrnul podrobnosti aj prvé reakcie.

## Platíte za dáta, nie za veľkosť disku

Pri bežnom zväzku EBS si zvolíte veľkosť a platíte za celú, aj keď je väčšina disku prázdna. Mnohé tímy si pre istotu vyberú väčší disk, a tak platia za miesto, ktoré nevyužívajú.

Nové zväzky majú dva typy, gp3a a io2a. Výkon si zachovávajú z typov gp3 a io2, poplatok za úložisko však závisí od uložených dát. AWS sľubuje takéto úspory:

- až 50 % pri gp3a oproti gp3, na zväzkoch väčších ako 250 GB
- až 25 % pri io2a oproti io2

Využité miesto ukazuje nová metrika `VolumeConsumedBytes` v službe CloudWatch.

## Pozor na zmazané súbory

Zmazaním súboru sa účet sám nezníži. Operačný systém musí úložisku oznámiť, že miesto je voľné. Slúži na to príkaz TRIM, nazývaný aj discard. Na nových zväzkoch je TRIM zapnutý. Existujúce treba raz odpojiť a znova pripojiť.

Svoju časť musí urobiť aj operačný systém. V Linuxe to môže znamenať pravidelné spúšťanie nástroja `fstrim`.

## Druhá kópia v inej zóne

Zväzky Multi-AZ zapisujú dáta naraz do dvoch zón dostupnosti. Ak jedna vypadne, druhá už má všetko, takže podľa AWS sa pri prepnutí žiadne dáta nestratia.

Funguje to iba s typmi gp3 a io2 a s funkciou Adaptive Volumes sa to nedá spojiť. Pri každom zväzku si teda vyberáte medzi lacnejším úložiskom a druhou kópiou.

## Prvé reakcie

Prvé ohlasy sú podľa InfoQ opatrne pozitívne. Podľa výpočtu z diskusie na Reddite sa nový typ vyrovná gp3 približne pri 250 GB a jasne konkurencieschopný je od 500 GB. Ide o odhad jednotlivca, nie o údaj AWS.

Zaznela aj kritika, že AWS vysvetľuje náklady nejasne. Komentátori upozorňujú, že po novom treba sledovať rast dát. Súbor s logmi, ktorý sa vymkne kontrole, doteraz zaplnil disk s pevnou cenou. Tu zvýši účet.

## Čo to znamená pre vašu firmu

Najprv si zistite, ako sú vaše zväzky zaplnené. Pre gp3a sa najviac hodia veľké a prevažne prázdne disky. Pri malých alebo takmer plných môže byť úspora nízka či nulová, preto si ju vopred prepočítajte s cenami pre váš región.

Pred prechodom overte, či na serveri funguje TRIM, a nastavte si upozornenie na novú metriku. Pri databázach, kde je výpadok drahý, stojí za vyskúšanie Multi-AZ. Chráni pred výpadkom zóny, súbežná kópia však prevezme aj neúmyselné zmazanie, takže zálohy potrebujete naďalej.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/aws-ebs-adaptive-volumes/)
