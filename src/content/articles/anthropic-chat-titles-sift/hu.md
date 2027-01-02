---
title: "Az Anthropic két és fél évig tévesen továbbította a Claude-csevegések címét egy csalásszűrő cégnek"
description: "A Sift 2024 júniusától 2026 decemberéig kapta meg a csevegések, projektek és artifactok címét. Az Anthropic szerint teljes beszélgetések nem kerültek át."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, ai, privacy]
date: 2027-01-02 07:47
image: /articles/anthropic-chat-titles-sift/share-hu.jpg
---

Az Anthropic közölte, hogy tévedésből átadta a Claude-csevegések, a projektek és az artifactok címét a Siftnek. Ezt a külső céget a hamis fiókok és a csalások kiszűrésére használja. A webes felületen és a Claude Desktopban ez 2024 júniusától 2026 decemberéig tartott, és minden előfizetési csomagot érintett. A The Hacker News 2027. január 1-jén számolt be a bejelentésről.

[Az Anthropic bejegyzése az X-en](https://x.com/anthropicai/status/2138823724597948788)

„A Siftnek nincs szüksége ennyi adatra, és nem lett volna szabad elküldenünk” - írja a cég. Az Anthropic szerint teljes beszélgetéseket nem osztottak meg, a Sift pedig azt közölte, hogy a címekkel nem tanítja a modelljeit.

## Milyen adatok mentek át

A Claude a legtöbb csevegésnek magától ad címet, egy rövid összefoglalót. Ez is sokat elárulhat, mert szó szerint átvehet részeket abból, amit beírtál, és a címet te magad is átírhatod.

Az Anthropic súgóoldala még két adattípust említ:

- **Oldalcímek.** Ha valaki előre kitöltött kérdést tartalmazó linkről nyitotta meg a Claude-ot, a webcímben benne lehetett a kérdés. A Claude Console-nál keresett szöveg, használati szűrő vagy egy megosztott Playground-link kérdésének eleje is szerepelhetett benne.
- **Helyadat.** Korlátozott számú esetben a Sift a telefon helyzetét is megkaphatta. Ez a 2025 szeptembere és 2026 júliusa között kiadott mobilappokra vonatkozik, és csak azokra, akik engedélyezték a helymeghatározást.

## Mely termékek érintettek

A címeknél ezeket az időszakokat sorolja fel a súgóoldal:

- Claude a weben és Claude Desktop: 2024 júniusától 2026 decemberéig
- Claude Code a weben: 2026 januárjától májusáig
- Claude Code a Claude Desktopban: 2026 januárjától decemberéig
- Claude Duet a weben és a Claude Desktopban: 2026 szeptemberétől decemberéig

Nem kerültek át címek a Claude API-ból, az Amazon Bedrockból, a Google Vertex AI-ból, a Microsoft Foundryból, a terminálban futó Claude Code-ból, a külső szolgáltatós módban használt Claude Desktopból és a Claude for Governmentből.

## Hogyan derült ki

A The Hacker News szerint David Bellamy AI-kutató talált rá egy külső csalásszűrő követőkódra a Claude-ban. Ez a fiókazonosítót, hardveradatokat, a csevegések webcímét és olvasható formában a címüket is elküldte a Siftnek.

A bejelentés néhány nappal egy másik adatvédelmi vita után érkezett. Az Anthropic akkor eltávolított a Claude Desktopból [egy eszközellenőrzést](/hu/articles/claude-desktop-device-check/), amelyet külső fejlesztők fedeztek fel. Rahul Patil technológiai vezető a LinkedInen mindkét esetért bocsánatot kért. Azt írta, hogy a cég adatvédelmi elveket tesz közzé, és átvizsgálja, milyen adatokat gyűjt.

## Mi nem világos még

Az Anthropic szerint a hibát minden felhasználónál javítják, a Sift pedig velük együttműködve mielőbb törli az adatokat. A cég azt is átnézi, mit oszt meg a többi beszállítójával. A vizsgálat még tart, és a súgóoldalt frissítik, ha további adatátadást találnak.

Az általunk olvasott forrásokból nem derül ki, hány felhasználót érint az ügy, és mikorra fejezik be a törlést.

## Mit jelent ez a vállalkozásodnak

Egy ügyfél neve vagy egy szerződés tárgya a címben akkor is bizalmas lehet, ha maga a beszélgetés nem került ki. Ha a csapatod a weben vagy az asztali appban használja a Claude-ot, ezeket érdemes megtenni:

- Frissítsd az iOS- vagy androidos appot legalább az 1.260709-es verzióra.
- Töltsd újra a böngészőben nyitva hagyott Claude-lapokat, és indítsd újra a Claude Desktopot.
- Nézd át a régi csevegések és projektek címét, szerepel-e bennük ügyfél vagy magánszemély neve. Ha személyes adatot találsz, kérdezd meg a cég adatvédelmi felelősét, kell-e dokumentálni az esetet.
- A jövőben egyik online eszközben se írj bizalmas nevet a címekbe.

Ha csak az API-n vagy a felsorolt felhőszolgáltatókon keresztül éred el a Claude-ot, az Anthropic szerint a te címeid nem érintettek.

Forrás: [Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider), [The Hacker News](https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html)
