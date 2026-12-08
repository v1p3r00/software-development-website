---
title: "Unesené aplikácie v Snap Store šíria na Linuxe kradnúci malvér"
description: "Útočníci preberajú účty cez expirované domény vydavateľov."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, bezpečnosť, malvér]
date: 2026-01-21 12:15
---

Útočníci skúpili domény, ktorým vypršala registrácia, prevzali tak dôveryhodné účty vydavateľov v obchode Snap Store od Canonicalu a cez ne šírili medzi používateľmi Linuxu programy na krádež kryptopeňaženiek. Help Net Security o kampani informoval 21. januára 2026 na základe varovania, s ktorým prišiel Alan Pope, dlhoročná osobnosť komunity Ubuntu, v minulosti z tímu Canonical.

## Ako prevzatie funguje

Útočníci nezakladajú nové účty, ale hľadajú snapy, ktorých vydavateľom vypršala registrácia domény. Doménu si zaregistrujú a tým ovládnu aj e-mailovú adresu spojenú s účtom v Snap Store. Blog popey.com uvádza, že najmenej v dvoch nedávnych prípadoch útočníci prevzali domény skutočných vydavateľov, storewise.tech a vagueentertainment.com, a takých prípadov je takmer určite viac.

S prístupom k e-mailu si útočníci vyžiadajú obnovenie hesla, prevezmú zavedený účet a nahrajú novú, škodlivú verziu snapu, ktorý bol predtým neškodný. Používatelia, ktorí už aplikáciu majú, dostanú malvér cez automatické aktualizácie.

## Čo malvér robí

Škodlivé snapy sa vydávajú za aplikácie kryptopeňaženiek, napríklad Exodus, Ledger Live alebo Trust Wallet. Podľa blogu popey.com vyzerali normálne, no od používateľov pýtali frázu na obnovenie peňaženky a posielali ju na servery útočníkov.

## Staršie triky

Kampaň sa časom menila. Spočiatku útočníci publikovali falošné peňaženky z nových účtov. Neskôr používali podobne vyzerajúce znaky z iných abecied, aby názvy prešli textovými filtrami. Ďalšou metódou bola návnada a výmena: zverejniť neškodný snap, často údajnú hru, počkať na schválenie a v druhej verzii nahrať program na krádež peňaženiek.

## Reakcia a odporúčania

Canonical škodlivé snapy odstránil. Podľa blogu popey.com je potrebné viac, napríklad sledovať expiráciu domén vydavateľov, dodatočne overovať neaktívne účty a zaviesť povinné dvojfaktorové overenie. Používatelia by mali kryptopeňaženky sťahovať z oficiálnych stránok projektov a vydavatelia by mali udržiavať registráciu domén a zapnúť dvojfaktorové overenie pre e-mail aj účet Snapcraft.
Písali o tom aj: https://blog.popey.com/2026/01/malware-purveyors-taking-over-published-snap-email-domains/

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/linux-malware-snap-store/), 21. januára 2026
