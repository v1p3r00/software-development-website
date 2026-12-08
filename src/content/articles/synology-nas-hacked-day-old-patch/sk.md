---
title: "Útočník ovládol Synology NAS cez chybu s deň starou opravou, majiteľ po pár minútach vytiahol káble"
description: "Útočník zneužil chybu CVE-2026-120382 v Synology DSM a bez prihlásenia ovládol NAS. Majiteľa varovali e-maily z DSM."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2,5-palcový disk SSD SATA"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-správy, bezpečnosť, nas]
date: 2026-12-08 07:28
---

Majiteľ zariadenia Synology NAS prišiel o kontrolu nad ním cez kritickú chybu v operačnom systéme DiskStation Manager (DSM) len deň po tom, ako bola k dispozícii oprava. Informoval o tom web Tom's Hardware 7. decembra. Majiteľ incident opísal na subreddite r/synology a uviedol, že pár minút po začiatku útoku vytiahol sieťové káble, keď mu e-mailové upozornenia z DSM prezradili, čo sa deje.

Ide o chybu CVE-2026-120382 v rozhraní OAuth API systému DSM s hodnotením CVSS 3.1 na úrovni 9.8.

## Zraniteľnosť

Synology zverejnil bezpečnostné upozornenie Synology-SA-26:21 19. novembra 2026. Podľa neho OAuth API v DSM nesprávne spracúva oddeľovače argumentov v príkazoch (CWE-88), takže vzdialený útočník môže čítať a zapisovať ľubovoľné súbory a spôsobiť odmietnutie služby. Vektor CVSS opisuje sieťový útok s nízkou zložitosťou, bez potreby oprávnení a bez interakcie používateľa.

Podľa Tom's Hardware mohol ktokoľvek, kto sa dostal k správcovskému rozhraniu DSM, získať prístup na úrovni systému bez prihlásenia. Kým oprava neexistovala, jediné odporúčanie Synology bolo úplne vypnúť balík OAuth Service. Oprava sa objavila až niekoľko dní po nahlásení chyby.

Opravené verzie podľa upozornenia:

- DSM 7.4: 7.4.1-90080-2 alebo novšia
- DSM 7.3: 7.3.2-86009-6 alebo novšia
- DSM 7.2.2 a 7.2.1: 7.2.2-72806-11, resp. 7.2.1-69057-14 alebo novšia, Synology však odporúča prejsť na 7.3.2-86009-6
- DSM 7.1: 7.1.1-42962-10 alebo novšia
- BeeStation OS 1.5: 1.5.6-68000 alebo novšia

Podľa histórie revízií prichádzali opravy postupne. Vetvy 7.3 a 7.4 boli označené ako opravené 20. novembra, vetvy 7.1, 7.2.1 a 7.2.2 24. novembra a BeeStation OS 26. novembra. DSM Enterprise 1.0, SRM ani APM zasiahnuté nie sú. Web ComputingForGeeks upozornil, že DSM 6.2, ktorý od októbra 2024 nedostáva bezpečnostné aktualizácie, v tabuľke chýba a treba ho považovať za zraniteľný.

## Čo urobil útočník

Opis majiteľa, ako ho zhrnul Tom's Hardware, ukazuje, ako rýchlo útok prebiehal. Útočník najprv cez chybu zmenil heslo správcu, potom sa prihlásil ako admin a vytvoril druhý účet.

Tento druhý účet nastavil skript, ktorý sa spúšťa pri štarte a znovu nainštaluje zadné vrátka. Tie sa pripájajú smerom von na server útočníka, takže samotné zablokovanie prichádzajúcej komunikácie by ich nezastavilo.

Majiteľ dostal dva e-maily z DSM, jeden o zmene hesla a druhý o novom účte, a v priebehu minút odpojil NAS od siete.

## Prečo nestačila aktualizácia

Tom's Hardware pripomína, že automatické aktualizácie sú predvolene zapnuté len na zariadeniach s DSM približne od roku 2025 a kontrola aktualizácií sa dá nastaviť na denný alebo týždenný interval. Ak sa vlna útokov spustí do jedného dňa od vydania opravy, časť zariadení zostane zraniteľná ešte predtým, než vôbec aktualizáciu vyhľadá. Článok neuvádza, či NAS tohto majiteľa už mal opravu nainštalovanú.

Majiteľ teraz odporúča schovať NAS za VPN, napríklad Tailscale, alebo za reverzný proxy server s autentifikáciou a nevystavovať rozhranie DSM priamo na internet.

## Čo to znamená pre vašu firmu

Malé kancelárie často používajú zariadenia Synology na zdieľanie súborov a zálohy a mnohé sprístupňujú DSM na internete kvôli vzdialenému prístupu. Tento prípad ukazuje, aké krátke môže byť okno medzi opravou a útokom.

- Porovnajte nainštalovanú verziu DSM so zoznamom v upozornení a hneď aktualizujte.
- Ak balík OAuth Service nepotrebujete, vypnite ho.
- Nevystavujte prihlasovaciu stránku DSM na internet. Použite VPN alebo reverzný proxy s autentifikáciou.
- Nechajte zapnuté e-mailové upozornenia DSM. Práve tie dali majiteľovi čas reagovať.
- Ak sa zmenilo heslo správcu alebo sa objavil neznámy účet, považujte zariadenie za napadnuté, skontrolujte štartovacie skripty a obnovte ho z čistej zálohy.

Zdroj: [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/synology-nas-unit-gets-hacked-via-an-exploit-whose-fix-was-only-one-day-old-owner-forced-to-yank-out-network-cables-a-few-minutes-after-intrusion), [Synology-SA-26:21](https://www.synology.com/security/advisory/Synology_SA_26_21), [ComputingForGeeks](https://computingforgeeks.com/synology-dsm-cve-2026-120382/)
