---
title: "Nvidia spustila Model Risk Bench na kontrolu bezpečnostných rizík modelov"
description: "Súbor spoločných definícií rizík a testov vznikol s Microsoftom."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [ai-news, ai-safety]
date: 2026-12-18 02:00
---

Nvidia 1. decembra predstavila Model Risk Bench, otvorený balík nástrojov, s ktorým môžu vývojári a firmy skúmať modely AI z hľadiska bezpečnostných rizík a overiť, či opravy naozaj fungujú. Kód je na GitHube v repozitári NVIDIA/model-risk-bench.

## Čo kontroluje

Model Risk Bench stavia na spoločnej taxonómii rizík a návode na hodnotenie, ktoré Nvidia napísala s Microsoftom. Taxonómia pokrýva päť oblastí: kybernetickú bezpečnosť, ochranu dát, škodlivý obsah, vzťah človeka a AI a zaujatosť. Balík má pokryť celý cyklus, od hľadania slabých miest modelu po meranie toho, ako veľmi pomáha oprava. Nvidia zverejnila aj samotný návod na riadenie podnikových rizík v samostatnom repozitári na GitHube.

Nezávislá firma Artificial Analysis použila časť taxonómie na index bezpečnosti, ktorý porovnáva modely s otvorenými váhami a uzavreté modely, najprv v oblasti kybernetickej bezpečnosti a škodlivého obsahu. Firmám poskytuje verejné výsledky a tvorcom modelov súkromné hodnotenia. Index testuje škodlivé aj legitímne požiadavky, takže model, ktorý jednoducho všetko odmietne, nedostane dobré skóre.

## Kto prispel

Nvidia uvádza dlhý zoznam partnerov. Pri hodnotení pridal Scale AI testy DistressBench a FORTRESS, Gray Swan asi tucet testov a sledovač hrozieb, Hugging Face test INTIMA pre emocionálne a spoločenské rozhovory a Fleet AI testy škodlivých volaní nástrojov a únikov z izolovaného prostredia. ALICE prispela siedmimi otvorenými súbormi útočných dát.

Ďalší partneri pracovali na oprave modelov. AfterQuery znížil podlízavé odpovede v modeli Nemotron 3.5 Super VL, Inflection AI dotrénoval Nemotron 3 Super a vydal otvorený bezpečnostný dátový súbor a Straiker postavil 50 prostredí pre agentov s testami pred a po. Pri odhaľovaní prispelo Cisco nástrojmi na bezpečnosť kódu a ochranu osobných údajov a Goodfire monitormi, ktoré z vnútorných aktivácií modelu rozpoznajú škodlivý úmysel.

## Obmedzenia

Oznámenie neuvádza číselné výsledky dotrénovaných modelov. Inflection hlási lepšie bezpečnostné skóre vo verejných testoch, ale bez čísel, a blog neuvádza ani licenčné podmienky. Dotrénované modely sa dajú nasadiť ako mikroslužby Nvidia NIM.

## Prečo je to dôležité

Firmy, ktoré nasadzujú otvorené modely, nesú riziko samy a často nemajú spoločný spôsob, ako ho merať. Spoločná taxonómia s podporou Nvidie a Microsoftu sa môže stať referenčným bodom pre tieto kontroly aj pre regulátorov, ktorí sa pýtajú, ako bol model testovaný.

Zdroj: [Nvidia](https://blogs.nvidia.com/blog/open-model-risk-management-framework/), 1. decembra 2026
