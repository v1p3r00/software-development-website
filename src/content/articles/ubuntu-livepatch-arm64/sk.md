---
title: "Ubuntu Livepatch prichádza na Arm64"
description: "Ubuntu 26.04 LTS a Ubuntu Core 26 na Arm64 dostanú bezpečnostné opravy jadra bez reštartu."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, jadro, distribúcie]
date: 2026-06-25 01:15
---

Canonical prvýkrát priniesol na Arm64 službu Livepatch, ktorá umožňuje inštalovať bezpečnostné opravy jadra bez reštartu. OMG! Ubuntu 24. júna 2026 informoval, že služba už funguje na Ubuntu 26.04 LTS a Ubuntu Core 26 na hardvéri Arm64.

## Čo Livepatch robí

Livepatch opravuje bežiace linuxové jadro priamo v pamäti. Keď sa opraví vážna chyba v jadre, systémy so zapnutým Livepatchom dostanú opravu hneď a nemusia čakať na okno údržby s reštartom. Doteraz to bolo možné len na strojoch x86. Verziu pre Arm64 Canonical smeruje na servery s procesormi Arm, cloudové inštancie a zariadenia v nepretržitej prevádzke.

Podľa Canonicalu (Rajan Patel, v oznámení) toto vylepšenie posilní bezpečnosť systémov, ktoré nie sú udržiavané denne ani týždenne. Prirodzeným cieľom sú okrajové zariadenia a prístroje, ku ktorým sa správca dostane len zriedka.

## Podporované jadrá

Livepatch podporuje určený zoznam variantov jadra. Na arm64 sú to aws, azure, fips, gcp, generic, gke, ibm, lowlatency a oracle. Zoznam pokrýva hlavné verejné cloudy aj všeobecné jadro Ubuntu.

Jedna medzera je výrazná. Ubuntu 26.04 LTS pre Raspberry Pi podporované nie je, pretože jeho jadro `linux-raspi` nie je na zozname Livepatchu. Majitelia najpopulárnejšej dosky Arm tak budú pri opravách jadra naďalej reštartovať.

## Ako ho získať

Livepatch vyžaduje účet Ubuntu Pro. Ubuntu Pro je na osobné použitie zadarmo až na piatich strojoch, väčšie nasadenia firmy platia. Na Ubuntu 26.04 LTS sa služba zapína na desktope v aplikácii Security Center, na serveroch, systémoch bez monitora a v cloudových inštanciách z príkazového riadka.

## Čo nenahrádza

Livepatch pokrýva len jadro. Iný softvér, napríklad OpenSSL, treba ďalej aktualizovať bežným príkazom `apt upgrade` a služby, ktoré používajú aktualizovanú knižnicu, treba reštartovať. Canonical tiež odporúča systémy z času na čas reštartovať, pretože nie každú zmenu jadra možno nasadiť naživo a opravy sa časom hromadia.

Viac podrobností je v [oznámení](https://ubuntu.com/blog/canonical-announces-live-kernel-patching-for-arm64) Canonicalu a na [stránke Livepatch](https://ubuntu.com/security/livepatch).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/ubuntu-livepatch-arm64), 25. júna 2026
