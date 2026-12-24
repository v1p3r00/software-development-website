---
title: "A Claude Opus 5.6 alapból 30 napig őrzi az adatokat, enélkül hibát adhat a kérés"
description: "Ha a cégednek adatmegőrzés nélküli szerződése van, ellenőrizd, jár-e kivétel. A fejlesztők az AI-előtanítási kutatások korlátozását is bírálják."
cover: "/images/library/lib-business-office/cover.webp"
coverAlt: "Egyterű iroda, emberek az asztaluknál"
coverCredit: "Fotó: VeronicaTherese / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:OpenPlanRedBalloon1.jpg"
tags: [it-hírek, ai, privacy]
date: 2026-12-24 07:40
image: /articles/claude-opus-5-6-data-retention/share-hu.jpg
---

Az Anthropic Claude Opus 5.6 modellje alapértelmezés szerint megköveteli az adatmegőrzést, írja a cég a december 21-i változásnaplójában. A dokumentáció szerint a modellnek küldött kéréseket 30 napig tárolják. Ha egy cég adatmegőrzés nélküli (ZDR) megállapodással rendelkezik, és ennél a modellnél nem jogosult rá, hibaüzenetet kap, amíg be nem kapcsolja a megőrzést.

## Kiket érint

A szabály akkor is érvényes, ha közvetlenül az Anthropictól, és akkor is, ha felhőszolgáltatón keresztül használod a modellt. Ha a céged alapbeállításokkal használja a Claude API-t, már most is megfelel a feltételnek, és nincs teendője.

A változás főleg azoknak fontos, akik megállapodtak az Anthropickal, hogy a kéréseiket nem tárolják. Az érzékeny adatokkal dolgozó területeken ez gyakori igény. Nekik az átállás egy régebbi modellről többet jelent annál, hogy a kódban átírnak egy nevet.

A dokumentáció az Opus 5.6-ot a külön szabály alá eső modellek közé sorolja, a Claude Fable és a Claude Mythos család mellé. Az ugyanaznap megjelent Sonnet 5.6 nincs a listán.

## Mi történik az adatokkal

Az Anthropic azt ígéri, hogy a megőrzött adatokat az ügyfél kifejezett engedélye nélkül soha nem használja modellek tanítására. Az Amazon Bedrockon és a Google Cloud Agent Platformján az adatok a felhőszolgáltató környezetében maradnak.

A megjelölt tartalmakra külön szabály vonatkozik. Azokat a beszélgetéseket vagy munkameneteket, amelyeket a biztonsági rendszer kiszűr, akár két évig is megőrizhetik, még az adatmegőrzés nélküli ügyfeleknél is.

## Három út a modellhez

- Bekapcsolod a 30 napos megőrzést egy munkaterületen. Ez ott minden modellre érvényes lesz, a többi munkaterület viszont megmarad tárolás nélkül.
- Megerősítést kérsz az Anthropictól, hogy az Opus 5.6-ot tárolás nélkül is használhatod. Ha a modellt a saját ügyfeleidnek szánt termékbe építed, külön feltételeket is el kell fogadnod.
- Ha nincs kijelölt kapcsolattartód, a Verification Portalon jelentkezhetsz. A jóváhagyás nem biztos, és a kivétel csak utána lép életbe.

Megfelelő beállítás nélkül az API 400-as hibát ad vissza azzal az üzenettel, hogy be kell kapcsolni az adatmegőrzést.

## Bírálják a kutatási korlátot

Egy másik korlátozás hangosabb kritikát kapott. Az Opus 5.6 a nagy nyelvi modellek előtanításával kapcsolatos munkát a régebbi Opus 5.5-nek adja át. Ide tartoznak a tanítóadatokról, a modellfelépítésről és a skálázásról szóló kérdések. Az Anthropic szerint ez a munkamenetek kevesebb mint 0,1 százalékát érinti, a finomhangolást és a hagyományos gépi tanulást pedig nem kellene kiszűrnie.

Clément Delangue, a Hugging Face vezérigazgatója nagyon rossz döntésnek nevezte, amely szerinte sokkal kevésbé biztonságossá teszi a világot, írja a SiliconANGLE. Sok fejlesztő versenyellenesnek tartja a lépést, és többen felhívták a figyelmet arra, hogy az Anthropic saját kutatóira nem vonatkozik.

Simon Willison fejlesztő szerint a cég talán felhúzza maga után a létrát. Willison arról is ír, hogy egy, az Anthropicot kizáró szoftverlicenc már körülbelül 11 ezer kódtárban megjelent.

Az Anthropic elismerte a bírálatokat, de továbbra is helyesnek tartja a korlátozást. A cég azoktól a módszerektől tart, amelyekkel ugyanakkora számítási kapacitásból erősebb modell készíthető. Arra is hivatkozik, hogy a saját következő nagy előtanítását legalább hat héttel elhalasztotta.

## Ami még nem világos

A változásnapló nem magyarázza meg, miért kell az adatmegőrzés ehhez a modellhez, ha a Sonnet 5.6-hoz nem. A jóváhagyás feltételeinek teljes listáját a dokumentáció sem közli, ezért a cégeknek rá kell kérdezniük.

## Mit jelent ez a vállalkozásodnak

Mielőtt átállsz az Opus 5.6-ra, nézd meg, milyen megőrzési beállítása van a szervezetednek. Ezt a Claude Console adatmegőrzési oldalán találod. Próbálj ki egy kérést egy külön munkaterületen, hogy egy hiba ne állítson le éles szolgáltatást.

Ha személyes adatokat kezelsz, ellenőrizd, hogy az adatkezelési tájékoztatód vagy az ügyfélszerződéseid nem ígérik-e, hogy az AI-szolgáltató semmit sem tárol. Ha igen, maradj olyan modellnél, amely tárolás nélkül is működik, vagy előbb módosítsd a dokumentumokat. Ha Claude-ra épülő terméket használsz, kérdezd meg a készítőjét, melyik modell fut benne, és meddig őrzik a kéréseket.

Források: [Claude changelog](https://claude.com/changelog/claude-opus-5-6-data-retention), [Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/zero-data-retention), [SiliconANGLE](https://siliconangle.com/2026/12/21/anthropic-ships-claude-opus-5-6-and-sonnet-5-6-amid-backlash-over-its-pretraining-block/), [Simon Willison](https://simonwillison.net/2026/Dec/21/claude-5-6/)
