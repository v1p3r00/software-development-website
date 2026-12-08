---
title: "Kitiltja az AI-val írt kódot tartalmazó alkalmazásokat a Flathub"
description: "Az érett, jól karbantartott projektekre az új szabály nem vonatkozik."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, AI]
date: 2026-06-01 20:15
---

A Flathub, a Linuxos Flatpak-alkalmazások fő áruháza, betiltotta az MI által generált kóddal készült új alkalmazásokat és az MI-vel automatizált beküldéseket. Az OMG! Ubuntu 2026. június 1-jén arról írt, hogy az új szabályzat szerint nem engedélyezettek az MI által generált vagy MI segítségével készült kódot, dokumentációt vagy egyéb tartalmat tartalmazó alkalmazások.

## Mire vonatkozik

Az alkalmazásokat GitHubon, pull requestekkel küldik be a Flathubra. Az új szabályzat szerint e folyamat egyetlen része sem automatizálható MI-vel. Ez kiterjed az alkalmazás építését leíró manifestre, a metaadatokra, a javításokra, a build-szkriptekre és magára a pull requestre is.

Vannak kivételek. Az érett, jól karbantartott projektek tartalmazhatnak MI által generált kódot, és használhatnak MI-eszközöket a beküldések előkészítéséhez és kezeléséhez. A szabály nem visszamenőleges, így a Flathubon már elérhető, MI segítségével írt alkalmazásokat nem érinti.

## Miért döntött így a Flathub

A szabályzatot a Flathub részéről Bart Piotrowski jelentette be, aki egy Mastodon-bejegyzésben magyarázta el az okokat. Piotrowski a követelőző beküldőkkel szerzett rossz tapasztalatokra hivatkozott. Az OMG! Ubuntu szerint a szabály célja, hogy megállítsa az önkéntes ellenőrök sorát eldugaszoló, kis ráfordítással készült „slopot”, csökkentse a tárhelyköltségeket, és segítsen a felhasználóknak minőségi szoftvert találni. A Flathub GitHubon már számos pull requestet lezárt „AI Slop” címkével.

Piotrowski azt is elismerte, hogy vannak fenntartásai a szabállyal kapcsolatban, és megjegyezte, hogy a nagy nyelvi modellek elkerülhetetlenek.

## A kivételek kérdése

A kulcskérdés, hogyan kezelik a kivételeket. Piotrowski szerint az olyan jelek, mint a közösségi részvétel, a rendszeres kiadási ütem és a folyamatos integráció mutatják, hogy egy projekt nem egy MI-eszközzel összedobott, egyszeri szoftver. Az OMG! Ubuntu szerzője, aki szkeptikus az úgynevezett vibe-coded alkalmazásokkal szemben, megjegyzi, hogy a kivétel megadásának folyamata még nem világos.

## Mit jelent

A Flathub sok Linux-disztribúcióban az asztali alkalmazások alapértelmezett forrása lett, így szabályainak súlya van. A nagyrészt MI-vel készült alkalmazások fejlesztői más csatornákon, például a Snap Store-ban vagy saját weboldalukon továbbra is terjeszthetik programjaikat. A lépés a nyílt forrású világ tágabb vitájához is kapcsolódik arról, hogyan kezeljék az MI által generált hozzájárulások növekvő számát, amelyek túlterhelhetik az azokat ellenőrző önkénteseket.

Piotrowski [Mastodon-bejegyzése](https://social.treehouse.systems/@barthalion/116657011366876079) ismerteti az indokokat.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/flathub-bans-ai-coded-apps), 2026. június 1.
