---
title: "Microsoft: výpadok Azure Storage z 13. decembra spustil vlastný bezpečnostný sken"
description: "Predbežná správa uvádza, že interný sken odhalil skrytú chybu v Host Agente. Výpadok zasiahol niekoľko regiónov a 26 služieb Azure."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, cloud, microsoft]
date: 2026-12-21 07:47
image: /articles/microsoft-security-scan-azure-outage/share-sk.jpg
---

Microsoft uvádza, že veľký výpadok Azure, ktorý v nedeľu 13. decembra zasiahol zákazníkov v niekoľkých cloudových regiónoch a trval až do pondelka 14. decembra, spustil interný bezpečnostný sken. Podľa predbežnej správy o incidente zo stredy 16. decembra sken odhalil spiacu chybu v softvéri Host Agent, ktorý monitoruje a spravuje stav serverov Azure Storage. Microsoft nenašiel žiadne známky škodlivej činnosti ani neoprávneného prístupu.

## Čo sa pokazilo

Podľa správy, o ktorej informujú SecurityWeek a GeekWire, sa Host Agent počas skenu na niektorých úložných serveroch nečakane vypol. Tieto servery prestali vybavovať požiadavky na zákaznícke dáta. Azure ich potom automaticky odpojil. Ide o ochrannú funkciu, ktorá drží server mimo prevádzky, kým sa neoverí, že je v poriadku.

Samotný sken skončil približne hodinu po začiatku incidentu. Väčšinu ďalšieho výpadku spôsobil čas potrebný na obnovu serverov. Na každom zasiahnutom stroji bolo treba resetovať Host Agent, až potom sa server mohol vrátiť do prevádzky. Microsoft najprv vyskúšal nový postup obnovy na niekoľkých serveroch a potom ho nasadzoval po dávkach. Automatizáciu podľa GeekWire spomalili problémy s nástrojmi a oprávneniami.

„Škálovanie obnovy trvalo dlhšie, než by sme chceli“ (Scaling recovery took longer than we would like), píše Microsoft v správe.

## Priebeh a dosah

GeekWire uvádza kroky obnovy v tichomorskom čase. V nedeľu o 15:46 bola späť asi tretina zasiahnutých serverov. O 20:30 bolo znovu dostupných viac ako 99,9 percenta zasiahnutých dát, zhruba 11 hodín po začiatku problémov. Zvyšok úložiska sa obnovil v pondelok o 3:55 a celkový dosah na zákazníkov trval približne 18,5 hodiny.

Výpadok zasiahol 26 služieb Azure, ktoré závisia od úložiska, vrátane Key Vault, Azure Kubernetes Service, Azure DevOps, virtuálnych strojov a databáz. Zákazníci videli zlyhané operácie s úložiskom, spomalenie a problémy s dostupnosťou. GeekWire píše o narušení letov, školského softvéru a firemných aplikácií a s odvolaním na indické ministerstvo civilného letectva uvádza, že letecká spoločnosť IndiGo v pondelok zrušila 287 letov. Microsoft nezverejnil, koľko zákazníkov bolo zasiahnutých.

Firma zdôrazňuje, že dáta neboli ohrozené stratou. „Trvanlivosť zákazníckych dát nebola ohrozená. Incident ovplyvnil prístup k dátam,“ uvádza predbežná správa.

## Čo Microsoft mení

Nové bezpečnostné skeny, vrátane budúcich spustení skenu, ktorý spôsobil tento incident, budú odteraz prechádzať postupným procesom zmien v Azure. Začnú v obmedzenom rozsahu a budú sa rozširovať postupne, rovnako ako softvérové aktualizácie. Trvalá oprava chyby v Host Agente má byť plne nasadená v apríli 2027. Microsoft tiež hovorí, že vylepšil nástroje na obnovu po rozsiahlych zlyhaniach a že bezpečnostné skenovanie pokračuje bežným spôsobom.

Konečná správa príde po internom vyhodnotení, ktoré zvyčajne trvá asi dva týždne. GeekWire poznamenáva, že správa neuvádza, či sken využíval umelú inteligenciu, a požiadal Microsoft o podrobnosti.

Išlo o druhý veľký incident v cloude Microsoftu za približne mesiac. Dňa 12. novembra mal globálny výpadok Microsoft 365. SecurityWeek pripomína, že firma vtedy najprv vylúčila kybernetický útok, neskôr však našla phishingovú kampaň, ktorá výpadok zneužívala.

## Čo to znamená pre vašu firmu

Incident ukazuje, že výpadok môže vzniknúť aj vo vlastných ochranných nástrojoch poskytovateľa a že jeho dĺžku viac určuje čas obnovy než samotná prvotná chyba. Firmy s kritickými systémami v Azure by si mali overiť, ktoré ich služby závisia od Azure Storage, aj nepriamo, napríklad cez Key Vault. Oplatí sa skontrolovať aj to, či plán záložného riešenia počíta s problémom vo viacerých regiónoch naraz. Pri uplatňovaní kreditov podľa SLA sa hodí identifikátor incidentu YG6T-SK8.

Zdroj: [SecurityWeek](https://www.securityweek.com/microsoft-security-scan-triggered-major-azure-outage/), [GeekWire](https://geekwire.com/2026/microsoft-says-its-own-security-scan-set-off-sundays-azure-storage-outage)
