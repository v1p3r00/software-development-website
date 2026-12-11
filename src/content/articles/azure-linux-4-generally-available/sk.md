---
title: "Azure Linux 4.0 je všeobecne dostupný na základoch Fedory, aktualizácia Azure Linux 3.0 opravuje najmenej 247 CVE"
description: "Cloudová distribúcia Microsoftu prechádza vo verzii 4 na Linux 6.18 LTS, OpenSSL 3.5 a DNF5, údržbové vydanie 3.0.20261207 prináša veľkú dávku opráv."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, microsoft]
date: 2026-12-11 07:08
image: /articles/azure-linux-4-generally-available/share-sk.jpg
---

Microsoft má dve novinky pre Azure Linux, vlastnú linuxovú distribúciu pre cloudové úlohy. Azure Linux 4.0 sa stal všeobecne dostupným 17. novembra bez väčšej pozornosti a 9. decembra firma vydala Azure Linux 3.0.20261207, údržbové vydanie predchádzajúcej generácie, ktoré podľa portálu Phoronix opravuje najmenej 247 zraniteľností CVE. Phoronix o oboch informoval vo štvrtok 10. decembra.

Azure Linux vznikol ako interná distribúcia, predtým pod názvom CBL-Mariner, a už teraz poháňa časť infraštruktúry Microsoftu aj službu Azure Kubernetes Service. Verzia 4 je prvým vydaním, ktoré Microsoft ponúka ako univerzálny serverový operačný systém pre virtuálne stroje zákazníkov.

## Čo sa mení v Azure Linux 4

Najväčšia zmena je pod kapotou. Podľa oznámenia na blogu Microsoft Tech Community prechádza Azure Linux 4 na „stack založený na Fedore“ (Fedora-based stack). Používa jadro Linux 6.18 LTS, ktoré podľa Microsoftu prináša nové ovládače hardvéru, lepšiu integráciu s Hyper-V a podporu GPU a AI akcelerátorov.

Balíky sú aktuálne. OpenSSL 3.5 pridáva postkvantovú kryptografiu a lepšiu podporu QUIC. Správa balíkov prechádza na DNF5, ktorý podľa Microsoftu rýchlejšie rieši závislosti a spotrebuje menej pamäte. Súčasťou vydania sú aj systemd 258, glibc 2.42, RPM 6.0 a Python 3.14 s JIT kompilátorom. SELinux je predvolene zapnutý, ovládače sú podpísané a k dispozícii je voliteľná integrácia s Microsoft Defender, Azure Monitor a Trusted Launch. Podporované sú containerd a Podman a vývojári ho môžu spúšťať aj vo WSL.

„Azure Linux 4 je teraz pripravený na produkčné nasadenie v Azure Virtual Machines a Virtual Machine Scale Sets“ (Azure Linux 4 is now ready for production on Azure Virtual Machines and Virtual Machine Scale Sets), uvádza oznámenie. Systém je v Azure Marketplace, kontajnerové obrazy vo variantoch Core, Runtime a Distroless sú v Microsoft Artifact Registry a Microsoft uvádza, že za operačný systém sa neplatí žiadny dodatočný licenčný poplatok. Ako partneri sú uvedení okrem iných Palo Alto Networks, Aqua Security, Qualys, Upwind, Wiz a NVIDIA. Microsoft zároveň jasne vymedzuje určenie: „Azure Linux nie je navrhnutý na desktopové použitie ani na grafické aplikácie“ (Azure Linux is not designed for desktop use or GUI applications).

Oznámenie neuvádza dĺžku podpory a neobsahuje ani návod na prechod z verzie 3.

## Aktualizácia 3.0.20261207

Azure Linux 3.0 je naďalej podporovaný a dostáva mesačné údržbové vydania. Nové vydanie má na GitHube značku 3.0.20261207-3.0. Phoronix ho opisuje ako vydanie bez zaujímavých funkcií, no s množstvom opráv naprieč celým systémom, od jadra až po komponenty X.Org.

Štandardné jadro zostáva na rade Linux 6.6 LTS, teraz vo verzii 6.6.163.2, voliteľné jadro s rozšírenou podporou hardvéru sa posúva na 6.18.66.1. Medzi aktualizovanými balíkmi v poznámkach k vydaniu sú PostgreSQL 16.16, MariaDB 10.11.20, Valkey 8.0.13, Node.js 24.23.0, PHP 8.3.37, Ruby 3.3.14, nginx 1.30.8, containerd 2.3.8, runc 1.4.4, etcd 3.5.36, ClamAV 1.5.5, GnuTLS 3.8.14 a NVIDIA container toolkit 1.20.1. Samotná aktualizácia PostgreSQL pokrýva desiatky identifikátorov CVE.

Článok portálu Phoronix nebol vo verziách úplne konzistentný. Jeden odsek spomína „Azure Linux 7.0“, ktorý sa mal v novembri stať všeobecne dostupným, čo je podľa zvyšku textu aj oznámenia Microsoftu zjavný preklep namiesto 4.0.

## Čo to znamená pre vašu firmu

Ak prevádzkujete úlohy v Azure, Azure Linux 4 je teraz podporovanou alternatívou ku komerčným distribúciám pre virtuálne stroje bez licenčného poplatku, s moderným jadrom a OpenSSL pripraveným na postkvantovú kryptografiu. Základ na Fedore znamená, že názvy balíkov a nástroje budú známe správcom Red Hatu a Fedory, no pred prechodom z verzie 3 je nutné testovanie. Tímy, ktoré zostávajú na 3.0, by mali decembrovú aktualizáciu nasadiť čo najskôr, pretože uzatvára veľké množstvo známych zraniteľností v často vystavených službách, ako sú nginx, PostgreSQL a kontajnerové runtime prostredia.

Zdroj: [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/linuxandopensourceblog/azure-linux-4-is-generally-available/4573381), [poznámky k vydaniu na GitHube](https://github.com/microsoft/azurelinux/releases/tag/3.0.20261207-3.0), [Phoronix](https://www.phoronix.com/news/Azure-Linux-3.0.20261207)
