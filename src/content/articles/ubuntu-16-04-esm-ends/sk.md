---
title: "Bezpečnostná podpora Ubuntu 16.04 LTS skončila, ostáva iba platená"
description: "Rozšírená bezpečnostná údržba sa skončila v apríli 2026."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, bezpečnosť]
date: 2026-04-28 18:15
---

Ubuntu 16.04 LTS s kódovým názvom Xenial Xerus už nedostáva bezpečnostné aktualizácie, pokiaľ si jej používatelia nezaplatia doplnok. Rozšírená bezpečnostná údržba (ESM) pre toto vydanie skončila v apríli 2026, desať rokov po jeho vydaní. OMG! Ubuntu o zmene informoval 28. apríla 2026.

## Čo sa skončilo

Vydania Ubuntu LTS dostávajú päť rokov štandardnej podpory a ESM cez Ubuntu Pro pridáva ďalších päť. Pre 16.04 sa týchto desať rokov skončilo. Podľa OMG! Ubuntu systém 16.04 bez ďalšieho krytia už nedostáva bezpečnostné aktualizácie.

## Platený doplnok Legacy

Canonical ponúka cez Ubuntu Pro doplnok Legacy pre organizácie, ktoré zatiaľ nemôžu prejsť na nové vydanie. Pridáva ďalších päť rokov bezpečnostných aktualizácií pre binárne balíky z repozitárov main a universe a kritické opravy pre rozšírené balíky ako MySQL a NGINX. Podpora trvá do apríla 2031, takže 16.04 dostane celkovo 15 rokov podpory.

Doplnok je spoplatnený. Nie je dostupný pre domácich používateľov na osobných zariadeniach a súčasní predplatitelia Ubuntu Pro naň nemajú automaticky nárok. Správcovia si stav overia príkazom `sudo pro status --all` a na oprávnených počítačoch doplnky zapnú príkazom `sudo pro enable esm-infra-legacy esm-apps-legacy`.

## Aktualizácia v niekoľkých krokoch

Odporúčaným riešením je prechod na podporované vydanie LTS, z 16.04 však nevedie priama cesta na najnovšiu verziu. Systém musí prejsť postupne každým LTS: zo 16.04 na 18.04, potom na 20.04, 22.04 a nakoniec 24.04. Ubuntu 26.04 LTS bude ako aktualizácia z 24.04 dostupné v auguste 2026, po prvom opravnom vydaní.

Každý krok znamená stiahnuť a nainštalovať celú aktualizáciu vydania, takže skok zo 16.04 na 24.04 vyžaduje štyri aktualizácie. Pri serveroch s vlastným softvérom môže byť jednoduchšia čistá inštalácia aktuálneho vydania a presun dát a nastavení.

## Aké je to vážne

Pre firmy je prevádzka neopraveného serverového systému skutočným rizikom, pretože nové zraniteľnosti v jadre a základných balíkoch už nikto neopraví. Pre domácich používateľov je to podľa OMG! Ubuntu skôr vec, na ktorú treba pamätať, než dôvod na bezsenné noci. Kto však 16.04 stále používa na počítači pripojenom na internet, mal by si naplánovať aktualizáciu.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-1604-lts-enters-legacy-support), 28. apríla 2026
