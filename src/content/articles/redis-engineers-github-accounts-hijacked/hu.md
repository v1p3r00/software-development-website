---
title: "Két Redis-mérnök feltört GitHub-fiókja a csomagaláíró kulcsig jutott"
description: "Egy támadó december 14-én 26 titkokat kiolvasó workflow-t töltött fel kilenc Redis-tárolóba. Az egyik a Linux-csomagok aláírókulcsát is elérhette."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, biztonság, ellátási lánc]
date: 2026-12-17 07:39
image: /articles/redis-engineers-github-accounts-hijacked/share-hu.jpg
---

Egy támadó két Redis-mérnök GitHub-fiókjával december 14-én, hétfőn titkokat kiolvasó GitHub Actions workflow-kat töltött fel a cég kilenc kódtárolójába. Kettő közülük elérte a buildrendszer azon részét, ahol a Redis Linux-csomagjait aláíró kulcs van. Az esetet a StepSecurity és az Aikido Security biztonsági cég hozta nyilvánosságra. A Redis szerdáig nem adott ki közleményt.

## 27 commit negyedóra alatt

A StepSecurity idővonala szerint az első fiók 18:45 és 19:00 UTC között 27 commitot küldött. Egy ártalmatlan próba volt, a másik 26 pedig olyan workflow, amely minden titkot kiolvasott, amit a futó job látott. Ezeket vagy a nyilvános buildnaplóba írták ki hexadecimálisan kódolva, hogy a GitHub elrejtési funkciója ne fogja meg őket, vagy magába a tárolóba mentették. Külső szerverre egyik sem küldött adatot.

Az érintett tárolók között van a RediSearch, a RedisJSON, a RedisTimeSeries, a jsonpath_rs könyvtár, a redis/docs és a memtier_benchmark terheléses tesztelő eszköz. Hogy a támadó hogyan jutott be a két fiókba, nem ismert.

A második fiók a Redis Cloud Terraform-providerében háromszor létrehozott és törölt egy ágat, majd feltolt egy taget, ami elindította a 2.21.0-s verzió kiadását. A StepSecurity szerint a kiadás változásai rutinszerűek. Azt nem tudni, ki tolta fel a taget.

## Hogyan került veszélybe az aláírókulcs

A gyenge pont a memtier_benchmark volt. A december 8-i kiadása egy „Build” nevű GitHub-környezetben futtatott aláíró jobot, amely betöltötte a packages.redis.io APT-aláírókulcsát. A Debian és Ubuntu felhasználóinak ebben a kulcsban kell megbízniuk. A környezetben nem volt ágszabály és kötelező jóváhagyó, így egy eldobható ágon futó job is használhatta.

A The Hacker News szerint a kulcs puszta másolatával még nem lehet hamis csomagokat terjeszteni, ehhez írási jog is kellene a tároló mögötti tárhelyhez. A StepSecurity nem talált visszaélésre utaló jelet, és december 8-nál újabb APT-indexfájlt sem.

Az Aikido további veszélyeztetett titkokat is felsorol: AWS-kulcsokat, két GitHub App privát kulcsot, a jsonpath_rs publikálási tokenjét, valamint OpenAI- és Claude Code-tokeneket. A cég úgy látja, hogy a workflow-k valószínűleg lefutottak és a titkok valószínűleg a támadóhoz kerültek, de nem talált nyomot arra, hogy elhagyták volna a GitHubot. Négy korábbi futást töröltek. Manipulált kiadást eddig nem találtak.

Ez a hónap harmadik nagy támadása egy szoftvercég GitHub-rendszere ellen a HashiCorp december 5-i esete és a bex elleni támadás után, amely szinte azonos workflow-sablont használt.

## Mit jelent ez a vállalkozásodnak

- Állítsd le az automatikus frissítéseket, és rögzítsd a Redis-csomagokat, konténerképeket és a Terraform-providert a december 14. előtt kiadott verziókra. Nézd át, mi települt azóta.
- Rögzítsd a csomagok ellenőrzőösszegét és a Docker-képeket digest alapján, vagy használj saját tükröt. A verziószám nem véd az azonos nevű, kicserélt fájl ellen.
- Figyeld a Redis aláírókulcs ujjlenyomatát (5431 8FA4 052D 1E61 A6B6 F7BB 5F43 49D6 BF53 AA0C). Ha változik, az új kulcsot független csatornán ellenőrizd.
- Nézd át a saját pipeline-jaidat is: a publikálási titkok védett, ágszabályos és jóváhagyást kérő környezetbe kerüljenek, védd a release tageket, és exportáld a GitHub auditnaplóit, mert a Git-eseményeket csak nagyjából hét napig őrzik.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html), [StepSecurity](https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline)
