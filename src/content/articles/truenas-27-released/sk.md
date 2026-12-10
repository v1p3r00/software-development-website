---
title: "Vyšiel TrueNAS 27 s Linuxom 6.18 LTS, OpenZFS 2.4 a vstavaným objektovým úložiskom S3"
description: "Prvé ročné vydanie NAS systému prináša natívne S3 buckety, special vdev v RAIDZ a podporu MCP pre AI agentov v predbežnom prístupe."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, úložiská]
date: 2026-12-10 07:16
---

TrueNAS 27, najnovšia verzia operačného systému pre sieťové úložiská (NAS) postaveného na Linuxe, vyšla 8. decembra ako stabilné vydanie. Prechádza na jadro Linux 6.18 LTS a OpenZFS 2.4 a pridáva natívne objektové úložisko kompatibilné s S3, nové možnosti kombinovania flash pamätí a diskov v jednom poole a rozhranie pre AI agentov v predbežnom prístupe. Phoronix o vydaní informoval v ten istý deň, podrobnosti sú v oznámení TrueNAS.

## Nové číslovanie a ročný cyklus

TrueNAS označuje verziu 27 za prvé vydanie v ročnom cykle. Počas vývoja sa testovala pod názvom TrueNAS 26 a premenovaná bola vo fáze RC.1. Podporovaná cesta aktualizácie vedie z TrueNAS 25.10 po nainštalovaní jeho poslednej servisnej verzie. Aktualizáciu funkcií poolu, ktorá sprístupní nové možnosti ZFS, nie je možné vrátiť, preto ju správcovia majú spustiť až vtedy, keď sú si istí, že sa nebudú vracať.

Nové jadro prináša ovládače pre tri-mode HBA od Broadcomu, prepínanie PCIe Gen5 a novšie GPU od NVIDIA. OpenZFS 2.4 zrýchľuje deduplikovaný zápis až o 25 percent, urýchľuje šifrovanie na novších procesoroch, pridáva predvolené kvóty pre používateľov, skupiny a projekty a umožňuje obmedziť scrub na zvolené časové okno.

## Objektové úložisko, vrstvenie na flash a AI agenti

Najväčšou novinkou je TrueNAS Object Storage, ktoré firma opisuje ako "a native, S3-compatible object storage service built into TrueNAS 27", teda natívnu službu objektového úložiska kompatibilnú s S3 zabudovanú priamo do systému. Každý bucket je dataset ZFS, takže snapshoty, kvóty, replikácia, šifrovanie a kontrolné súčty platia pre objekty rovnako ako pre súbory. Podporované sú viacdielne nahrávanie, značkovanie objektov a ACL na úrovni bucketov aj objektov. Verzovanie založené na snapshotoch je dostupné vo všetkých edíciách bez obmedzenia kapacity. Object Versioning a Object Lock vyžadujú úroveň Connect Plus alebo vyššiu a auditovanie S3 je vyhradené pre Enterprise.

Fusion Pools 2.0 teraz povoľuje special vdev v konfigurácii RAIDZ1 a RAIDZ2, a to aj viac ako jeden v poole. Special vdev môže prevziať aj synchrónne zápisy, ak chýba samostatné log zariadenie. Zákazníci Enterprise dostávajú Live Dataset Tiering, ktorý na pozadí presúva vybrané datasety medzi flash a diskami. TrueNAS upozorňuje, že strata special vdev znamená stratu celého poolu a že rozloženie RAIDZ special vdev je trvalé.

Nová funkcia MCP v predbežnom prístupe umožňuje AI agentovi cez Model Context Protocol vyhľadávať, prehliadať, čítať, sťahovať a vytvárať súbory. Koná ako prihlásený používateľ a nemôže súbory mazať, premenovávať, presúvať ani prepisovať. TrueNAS neobsahuje vlastný jazykový model, takže zaobchádzanie s dátami závisí od agenta a modelu, ktorý zákazník pripojí.

Pribudol aj TrueSearch, ktorý indexuje názvy súborov a metadáta a cez Spotlight umožňuje vyhľadávať v zdieľaných priečinkoch z Findera v macOS. Ďalej WebShare na prístup z prehliadača a mobilu, plná podpora kontajnerov LXC, úložný plugin pre Proxmox VE, ovládač OpenStack Cinder a provider pre Terraform. Na systémoch Enterprise s vysokou dostupnosťou drží transparentný SMB failover stav otvorených súborov na záložnom radiči, takže klienti sa po prepnutí pripoja bez opätovného prihlásenia. Firma zdôrazňuje, že nejde o SMB3 Continuous Availability a funkcia nie je určená pre Hyper-V cez SMB.

## Čo to znamená pre vašu firmu

Malá kancelária s bezplatnou Community Edition dostane väčšinu základných vylepšení bez nákladov. Objektové úložisko na tom istom zariadení znamená, že zálohovací softvér, vývojárske nástroje a aplikácie, ktoré očakávajú S3, môžu namiesto cloudového bucketu používať lokálny NAS so snapshotmi ZFS. Special vdev v RAIDZ zjednodušuje zrýchlenie diskového poolu pomocou flash bez nákupu množstva SSD na zrkadlenie. Viaceré funkcie vrátane TrueSearch, WebShare, Object Lock a verzovania závisia od platených úrovní Connect, preto sa oplatí pred plánovaním pozrieť tabuľku edícií. Rozhranie MCP je v predbežnom prístupe a číta súbory s právami prihláseného používateľa. Skôr než niekto pripojí agenta k firemným dátam, treba premyslieť prístupové práva aj výber externého AI modelu.

Zdroj: [Phoronix](https://www.phoronix.com/news/TrueNAS-27-Released), [TrueNAS blog](https://www.truenas.com/blog/truenas-27-make-your-storage-do-more/), [StorageReview](https://www.storagereview.com/news/truenas-27-rc1-native-s3-truesearch-openzfs-2-4)
