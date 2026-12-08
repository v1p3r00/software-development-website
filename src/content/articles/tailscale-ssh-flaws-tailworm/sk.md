---
title: "Tailscale opravil chyby v SSH, ktoré umožňovali pohyb v rámci tailnetu"
description: "Útočník s prístupom k jednému zariadeniu mohol získať vyššie oprávnenia na iných strojoch v tej istej sieti."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti, siete]
date: 2026-10-28 15:15
---

Tailscale opravil štyri zraniteľnosti vo funkcii SSH, cez ktoré mohol útočník, ktorý už ovláda jedno zariadenie v súkromnej sieti, získať práva root na iných počítačoch v tej istej sieti. Opravy obsahuje Tailscale v1.104.4 vydaný koncom októbra 2026. Help Net Security o nich informoval 28. októbra.

## Správa Tailworm

Cyberdione Labs zverejnilo zistenia 23. októbra 2026 pod názvom Tailworm, výskum pochádza od Eriky Windisch. Tailscale vytvára súkromné siete, takzvané tailnety, nad protokolom WireGuard. Funkcia SSH umožňuje prihlasovať sa na počítače v tailnete pomocou identity Tailscale namiesto samostatných kľúčov SSH.

Podľa správy môže útočník, ktorý ovládne jedno schválené zariadenie, získať práva root na iných serveroch, ale iba na tých, ku ktorým má zariadenie prístup podľa pravidiel tailnetu. Útočník môže ukradnúť aj registračné kľúče a pridať nimi do siete cudzí počítač, ktorý vyzerá legitímne. Podľa správy sa prístup v laboratórnych testoch dokázal šíriť zo zariadenia na zariadenie automaticky, odtiaľ názov červ.

## Tailscale s označením červ nesúhlasí

Podľa Mika Shavera (vedenie inžinierstva Tailscale) ide o pohyb v sieti obmedzený na spojenia, ktoré povoľuje súbor pravidiel tailnetu. Na základe vlastného vyšetrovania firma uvádza, že útočník mohol dosiahnuť iba počítače, na ktoré pravidlá už predtým povoľovali spojenie SSH.

Firma vydala štyri bezpečnostné bulletiny TS-2026-014 až TS-2026-017 a blogový príspevok s vysvetlením.

## Ďalšie problémy

Správa sa venuje aj chybe v Conn25, novej generácii funkcie na pripájanie aplikácií, ktorá je ešte vo vývoji. Tailscale ju podľa vlastných slov opraví pred vydaním. Ďalšia časť opisuje chyby typu odopretie služby, cez ktoré mohol ktokoľvek z internetu zhodiť vlastnými silami prevádzkované riadiace servery Tailscale alebo zabrániť pripájaniu nových zariadení. Článok Help Net Security neuvádza, či boli opravené.

## Čo majú správcovia urobiť

- aktualizovať všetky zariadenia aspoň na Tailscale v1.104.4
- skontrolovať pravidlá Tailscale SSH, aby prístup mali iba používatelia a zariadenia, ktoré ho potrebujú
- na citlivých systémoch zapnúť režim Check, ktorý pred spustením relácie SSH vyžaduje ďalšie overenie

Prípad ukazuje bežné riziko sietí typu mesh: jeden napadnutý notebook je východiskový bod a súbor pravidiel rozhoduje, ako ďaleko sa útočník odtiaľ dostane.

Písali o tom aj: [The Hacker News](https://thehackernews.com/2026/10/tailscale-patches-ssh-flaws-that-could.html)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/tailscale-fixes-tailworm-ssh-flaws/), 28. októbra 2026
