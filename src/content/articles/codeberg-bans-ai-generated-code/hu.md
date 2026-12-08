---
title: "Megszavazták a Codeberg tagjai a főleg AI-generált kódból álló projektek tilalmát"
description: "A július 22-én lezárult szavazáson 358 igen, 144 nem és 14 tartózkodás született."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód, AI]
date: 2026-07-24 01:15
---

A Codeberg, a szabad és nyílt forráskódú szoftverek nonprofit kódtároló platformja, nem fogad többé olyan projekteket, amelyek főleg mesterséges intelligenciával generált kódból állnak. Az OMG! Ubuntu 2026. július 23-án arról írt, hogy a platform tagjai a július 22-én lezárult szavazáson elfogadták a változást. Az indítványt 358 igen, 144 nem és 14 tartózkodás mellett, nagyjából 50 százalékos részvétellel fogadták el.

## Az új szabály

A Codeberg felhasználási feltételeinek módosítása megtiltja azokat a projekteket, amelyek főleg generatív MI-eszközökkel írt kódból állnak. Egy második, szintén elfogadott indítvány kötelezi a Codeberget, hogy soha ne tanítson MI-modelleket a felhasználók által ott tárolt kódon vagy adatokon.

A kulcsszó a „főleg”. Ez nem az MI általános tilalma. Egy emberek által vezetett projektet, amely alkalmanként elfogad egy nagy nyelvi modell segítségével írt hozzájárulást, nem érint. A Codeberg tömeges törlést sem tervez. A meglévő, aktív közösséggel vagy az LLM-ek elterjedése előtti múlttal rendelkező projekteket nem kellene törölni.

Veszélyben vannak az önálló MI-ügynökök által épített tárolók, azok a projektek, amelyek erőforrás-használata aránytalan a közreműködők számához képest, és azok, amelyek kódját soha nem írta ember.

## Miért döntött így a Codeberg

A fő ok a költség. A Codeberget egy nonprofit egyesület működteti, adományokból. Az OMG! Ubuntu szerint néhány éve egy SSD körülbelül 700 euróba került a platformnak, most darabonként nagyjából 3700 euróba. Közben a „vibe-kódolt”, főleg MI-eszközök utasítgatásával készült projektek felélik a CI/CD és a tárhely költségvetését. A Codeberg szerint a promptok kimenetének puszta megosztása nem teszi jobbá a világot.

## Hogyan működhet a betartatás

A betartatás részletei még nyitottak. Az OMG! Ubuntu nem közölt konkrét hatálybalépési dátumot, és azt sem, hogyan dönti el a Codeberg, hogy egy projekt „főleg” MI-generált-e. Ez lesz a legnehezebb rész, mert pusztán olvasással nincs megbízható módja annak, hogy megkülönböztessük az MI által írt kódot az ember által írttól. A platform valószínűleg olyan jelekre támaszkodik majd, mint az erőforrás-használat, a commitok mintázata és a bejelentések.

## Egy szélesebb trend része

A Codeberg nincs egyedül. 2026 júniusában a Flathub, a linuxos Flatpak-csomagok fő alkalmazásboltja is saját szabályt fogadott el az MI-generált kódról. A Flathub indoka nem a tárhely költsége, hanem az önkéntes ellenőrök terhelése volt. Mindkét eset azt mutatja, hogy a gyakran önkéntesek által, szűkös költségvetésből működtetett nyílt forráskódú infrastruktúra kezd fellépni az MI által generált szoftverek tömege ellen.

A Codeberg Németországban működik, és a Forgejo nevű szabad szoftveres kódkezelő platformon fut. A GitHub alternatívájaként nőtt meg azoknak a fejlesztőknek a körében, akik közösségi üzemeltetésű szolgáltatást szeretnének.

Erről írt még az [It's FOSS](https://itsfoss.com/news/codeberg-bans-ai-contributions/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/codeberg-bans-ai-generated-code), 2026. július 23.
