---
title: "Autonóm AI-támadó próbálta átvenni a Perplexity felhőfiókját"
description: "A támadó többször próbált jogosultságot emelni, hogy átvegye a Perplexity Amazon Bedrock-fiókját."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [ai-hírek, kiberbiztonság]
date: 2026-12-18 10:00
---

A Perplexity MI-alapú keresőcég részletes elemzést tett közzé egy támadásról, amelyet egy önállóan működő MI-ügynök hajtott végre. A támadó október végén és november elején több napon át tapogatta a Perplexity rendszereit. Az volt a célja, hogy olyan hozzáférési adatokat lopjon, amelyekkel a Perplexity Amazon Bedrock-fiókján keresztül két élvonalbeli MI-modellt futtathat. A Perplexity szerint minden kísérletet blokkoltak, és sem hozzáférési adathoz, sem ügyféladathoz, sem titkos kulcshoz nem fértek hozzá.

## Hogyan zajlott a támadás

A Perplexity idővonala szerint a támadó október 24. és 28. között eldobható fiókokat hozott létre, és kis forgalmú felderítést végzett. November 2-án nagy sebességű pásztázásra váltott: 13 perc alatt nagyjából 48 000 kérést küldött 28 000 kitalált útvonalra, a csúcson másodpercenként több mint 200-at. November 3-án két újabb pásztázás jött, körülbelül 9300 és 12 700 kéréssel. Az ügynök 14 óra alatt 3681 sikertelen lekérdezést is végzett a felhős objektumtárban, olyan fájlokat keresve, mint a `.env.production`, az `.aws/credentials` vagy a Terraform állapotfájljai.

A módszerek között szerepelt a felhős metaadat-szolgáltatások elleni szerveroldali kéréshamisítás, API-útvonalak felderítése, jogosultságkiterjesztés és más ügyfelek adatainak elérésére tett kísérlet. Hogy elkerülje a tiltásokat, több mint 40 eldobható e-mail-fiókot és mintegy 290 proxycímet váltogatott.

## Egy nyitva felejtett vezérlőszerver

A támadás a Cairn nevű nyílt forráskódú ügynökkereten futott, parancssoros kódoló ügynökökkel egy Kali Linux konténerben. November 4-én a Perplexity megtalálta a támadó vezérlőszerverét, amely nyíltan elérhető volt az interneten, 207 nyitott porttal és több mint 10 000 fájllal. Így a cég szinte teljes képet kapott a hadjáratról. A Perplexity nem árulja el, melyik nyelvi modell irányította az ügynököt.

A szerverből kiderült, hogy legalább két másik cég, az A és B jelzésű vállalat is célpont volt. Az A cégnél az ügynök átvett egy ügyfél-munkaterületet, és elért néhány belső végpontot, de Bedrock-jogosultsága nem volt. A Perplexity mindkét céget értesítette.

## Mi működött

A Perplexity szerint a saját Computer nevű ügynöke vette észre elsőként a pásztázásokat, és csoportosította az eldobható fiókokat. A kimenő URL-ek ellenőrzése, a jogosultság-ellenőrzés és a kérések korlátozása állította meg a támadást. Utána a cég szigorította a belső és metaadat-címekre vonatkozó hálózati szabályokat.

A Perplexity azt tanácsolja más cégeknek, hogy futtassanak önálló ügynököket a saját rendszereik ellen, hogy ők találják meg elsőként a kiszivárgott titkokat. A teljes jelentés a [Perplexity blogján](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) olvasható.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/), 2026. december 2.
