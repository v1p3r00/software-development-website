---
title: "AI agenti útočili na 51 vládnych organizácií USA a prenikli k dodávateľom armády"
description: "SOCRadar našiel päť nechránených serverov útočníkov so záznamami AI agentov. Väčšina kampaní použila nástroj ARTEX, napadnutí boli traja obranní dodávatelia."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, security, ai]
date: 2026-12-25 07:39
image: /articles/artex-ai-agents-us-government/share-sk.jpg
---

AI agenti v službách hackerov preverovali alebo napadli 51 vládnych organizácií v USA a prenikli k trom dodávateľom pre obranu. Vyplýva to z výskumu, ktorý v stredu 23. decembra 2026 zverejnila bezpečnostná spoločnosť SOCRadar. Zistenia pochádzajú z piatich serverov, ktoré sami útočníci nechali otvorené na internete. Boli na nich záznamy agentov, vlastné skripty a ukradnuté dáta, píše CyberScoop.

## Ciele vyberali ľudia, prácu robili agenti

SOCRadar opisuje päť samostatných kampaní. Ciele určovali ľudia, no skenovanie, zneužívanie chýb aj dokumentáciu mali na starosti AI agenti. Väčšina aktivity stála na voľne dostupnom útočnom nástroji ARTEX a za posledné dva mesiace zosilnela.

Výskumníci kampane nepripísali jednej skupine, útočníci používali rôzne jazyky. Faruk Şener, ktorý v SOCRadare skúma hrozby, pre CyberScoop hovorí, že tím nenašiel dôkazy o riadení zo strany štátu. Aktivita podľa neho zodpovedá nezávislým aktérom, ktorí zneužívajú bezplatný nástroj.

## Kam sa agenti dostali

- U troch dodávateľov pre obranu spustili vlastný kód v ich systémoch.
- Vo federálnom úrade pre zahraničné veci zneužili chybu Windows známu ako NemesIIS, získali správcovské práva na databázovom serveri a odniesli 1 221 súborov. Z nich 120 malo označenie citlivé, ale neutajované.
- Vo federálnom zdravotníckom úrade sa agent dostal do konzoly obsahovej platformy, vytvoril si vlastný účet správcu a získal 14 hashov hesiel.
- Na platforme ministerstva obrany pre vývoj softvéru sa agenti registrovali pod falošnou identitou, jeden ako plukovník letectva. Prístupové tokeny dostali, účty však mali len nízke oprávnenia.
- U amerického výrobcu zbraní agent cez nechránené nahrávanie súborov skopíroval celú databázu. Obsahovala objednávky a účty spojené so 14 vládnymi a policajnými e-mailovými doménami.

Niektoré pokusy nevyšli. V jednej kampani agenti skúšali na poštových serveroch 108 dvojíc prihlasovacích údajov z 81 vládnych a vojenských domén a pri žiadnej sa nepotvrdilo, že funguje.

## Aký rozšírený je nástroj

Hľadanie zo 4. novembra odhalilo 1 852 voľne dostupných konzol s ARTEX-om alebo jeho premenovanými kópiami. Dňa 21. decembra firemný zdroj dát napočítal 23 755 počítačov v 103 krajinách, na ktorých bežal ARTEX alebo dva podobné nástroje. Najviac ich bolo v USA, a to 5 840.

Správa zapadá do dlhšej série incidentov. FBI v decembri [varovala pred ARTEX-om a AI agentmi](/sk/articles/fbi-warns-ai-agents-automate-attacks/) a americkí predstavitelia majú podozrenie, že nástroj poslúžil aj pri [prieniku do sietí CIA a FBI](/sk/articles/china-linked-hackers-ai-cia-fbi/). Britská firma Infrawatch tento mesiac zmapovala 80 vládnych úradov, ktoré zasiahli útočníci s ARTEX-om cez NemesIIS.

SOCRadar začal dotknuté organizácie informovať ešte pred zverejnením výskumu.

## Čo to znamená pre vašu firmu

Vstupné body sú dobre známe: otvorený formulár na nahrávanie, administrácia dostupná z internetu, registrácia, ktorá uverí všetkému. Agenti ich dokážu lacno vyskúšať na tisíckach webov, rovnaké skenovanie preto čaká aj menšie firmy a dodávateľov veľkých klientov. Zatvorte administráciu pred verejným internetom, kontrolujte nahrávané súbory, overujte nové účty a rýchlo aktualizujte servery s Windows. Nastavte si aj upozornenie na každý nový účet správcu.

Zdroj: [CyberScoop](https://cyberscoop.com/exposed-servers-artex-ai-agents-target-us-government-defense-suppliers/)
