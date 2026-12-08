---
title: "GL.iNet priznal, že otváral reverse shell na routroch zákazníkov"
description: "Firma to robila pri riešení novembrového útoku z IP adresy, ktorú výskumníci označili za podozrivú."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, siete]
date: 2026-12-05 17:15
---

GL.iNet priznal, že časť reverse shellov nájdených na routeroch zákazníkov po minulomesačnom prieniku do jeho služby GoodCloud otvorila samotná firma v rámci vlastného vyšetrovania a nápravy. Vyhlásenie je v časovej osi, ktorú výrobca routerov zverejnil 4. decembra 2026, a BleepingComputer o ňom písal 5. decembra.

## Čo GL.iNet teraz tvrdí

Podľa časovej osi pripojenia z routerov zákazníkov na adresu 170.39.226[.]219 vrátane reverse shellov medzi 20. novembrom 19:13 UTC a 21. novembrom 12:57 UTC boli súčasťou vyšetrovania a nápravy zo strany GL.iNet. Firma sa za zmätok ospravedlnila a priznala, že to mala povedať skôr. Port 5088 slúžil na opravu zariadení a podľa GL.iNet mohli tieto pripojenia spustiť bezpečnostné upozornenia.

Vyhlásenie nevysvetľuje, ako boli shelly otvorené, aké príkazy sa spúšťali, koľko zariadení zasiahli ani či s prístupom majitelia súhlasili.

## Ako prienik prebiehal

Podľa GL.iNet útočníci zneužili chybu oprávnení v správovej službe GoodCloud a dostali cez ňu malvér na niektoré routery a zariadenia KVM. Prvé podozrivé záznamy sú z 19. novembra, chyba v cloude bola uzavretá 20. novembra. Opravený firmvér vyšiel medzi 22. a 24. novembrom, pre ďalších desať modelov routerov 1. decembra. Firma uvádza, že informovala americké orgány a je v kontakte s CISA.

Majitelia celé dni považovali tieto pripojenia za útok. The Hacker News v novembri informoval, že RemoteToHome Consulting, nezávislý obchodný partner GL.iNet, overil na routeri GL-AXT1800 reverse shell s právami root na tú istú adresu.

## Otvorené otázky

Podľa RemoteToHome shelly GL.iNet využili tú istú chybu ako útočníci: príkazy prišli v správe GoodCloud a spustili sa ako root. GL.iNet to nepotvrdil. Pri laboratórnom teste firma zistila, že shell dával root prístup bez šifrovania každému, kto na druhej strane odpovedal, hoci nenašla znak, že by ho niekto uniesol. Podľa nej potvrdenie nepokrýva štyri príkazy z 19. novembra, druhý server ani shelly aktívne po uvedenom časovom okne.

Spoluzakladateľ a prevádzkový riaditeľ Alfie Zhao v príspevku na fóre 27. novembra priznal, že posledný prienik nezvládli tak dobre, ako mali. Sľúbil externé forenzné vyšetrovanie a bezpečnostný audit. Majitelia by mali nainštalovať opravený firmvér a uložené heslá a kľúče považovať za vyzradené.

Písali o tom aj [Pasquale Pillitteri](https://pasqualepillitteri.it/en/news/39724/glinet-confirms-reverse-shells-customer-routers) a [The Hacker News](https://thehackernews.com/2026/11/hackers-exploited-glinet-cloud-flaw-to.html).

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/glinet-admits-using-reverse-shells-on-routers-during-breach-response/), 5. decembra 2026
