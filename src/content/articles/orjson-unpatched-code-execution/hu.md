---
title: "Javítatlan kódfuttatási hibák a havi 238 milliós letöltésű Python orjson könyvtárban, a kutatók váltást javasolnak"
description: "A Trail of Bits és az OpenAI nyilvánosságra hozta az orjson javítatlan hibáit, miután a karbantartó nem válaszolt. A Python json modulját, a pydantic_core-t vagy egy forkot ajánlanak."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, programozás, python, orjson]
date: 2026-12-12 07:27
image: /articles/orjson-unpatched-code-execution/share-hu.jpg
---

A Trail of Bits biztonsági cég és az OpenAI több javítatlan sérülékenységet hozott nyilvánosságra az orjsonban, egy gyors Python JSON-könyvtárban, amelyet az elmúlt hónapban nagyjából 238 milliószor töltöttek le. A hibák összeomlaszthatják az alkalmazásokat, korábbi kérések adatait szivárogtathatják ki, megfelelő heap-elrendezés mellett pedig kódfuttatást is lehetővé tehetnek. A Trail of Bits december 10-én, csütörtökön tette közzé a részleteket, miután hónapokig hiába próbálta elérni a projekt karbantartóját. Javított verzió nincs, a kutatók ezért azt tanácsolják a fejlesztőknek, hogy térjenek át más könyvtárakra.

„Az orjsonnak nincs javított upstream kiadása” (There is no patched upstream release of orjson), írta a Trail of Bits a közleményében. A cég hozzátette: „Ezeket a sérülékenységeket súlyos kockázatnak tartjuk” (We consider these vulnerabilities to be a severe risk).

## Mit találtak a kutatók

A hibák az orjson 3.13.0-s verzióját és a korábbiakat érintik, a 3.13.0 október 7. óta az aktuális kiadás. A The Hacker News szerint két csoportba sorolhatók.

Az első egy feldolgozási hiba, a CVE-2026-111182, amely a 2.0.10-től a 3.13.0-ig terjedő verziókat érinti. Az orjson gyenge hash-re épülő kulcsgyorsítótárat használ, amely műveleteken át megmarad. Egy speciálisan összeállított kérés felülírhatja a gyorsítótárban tárolt kulcsokat, így egy későbbi kérést, akár egy másik felhasználóét, hibásan olvas be a könyvtár. Az egyik bemutatóban egy érvényesen aláírt JSON Web Tokent az orjson adminisztrátori tokenként, a Python beépített json modulja pedig nem adminisztrátoriként értelmezett.

A második csoport a szerializáló memóriabiztonsági hibái. Ide tartozik egy heap-túlcsordulás egymásba ágyazott tömbök szerializálásakor, egy heap-túlcsordulás a NumPy-szerializálásban, egy vegyes tömböket érintő túlcsordulás (CVE-2026-111186) a 3.12.0 és 3.13.0 verzióban, valamint egy memoryview objektumokat érintő use-after-free olvasás (CVE-2026-111189) a 3.5.0 és 3.13.0 közötti verziókban. Az amerikai CERT Koordinációs Központ VU#691395 számon adott ki közleményt a tömbös és a NumPy-túlcsordulásról, és azt írta, hogy a bejelentő „a távoli kódfuttatás lehetőségét is bemutatta” (has also demonstrated the potential for remote code execution).

A Trail of Bits szerint nagyjából 3000 csomag függ közvetlenül az orjsontól, közvetve pedig körülbelül 17 000. A 238 milliós szám a PyPI letöltési statisztikáiból származik, amely letöltési eseményeket számol, nem egyedi telepítéseket.

## A karbantartó elhallgatott

Az idővonal megmagyarázza, miért nincsenek még javítva a hibák. A Trail of Bits július 25-én találta meg az első problémát, és augusztus 6-án írt a karbantartónak. Az OpenAI augusztus 19-én tőle függetlenül talált hibákat, és bevonta Seth Larsont a Python Software Foundationtől a koordinációba. A karbantartó egyszer, augusztus 26-án válaszolt, de nem erősítette meg a problémákat.

A 3.12.0 és a 3.13.0 augusztusban és októberben javítás nélkül jelent meg. A CERT/CC október 19-én próbálta elérni a karbantartót, válasz nélkül. A november 17-i nyilvánosságra hozatali határidő is csendben telt el. A projekt nem fogad nyilvános hibajegyeket és pull requesteket, így külső fejlesztők nem is tudtak javítást beküldeni.

A Trail of Bits azért lépett a nyilvánosság elé, mert „a karbantartóval való együttműködési kísérleteink nem jártak sikerrel” (because our attempts to collaborate with the maintainer were unsuccessful). Sem a kutatók, sem a CERT/CC nem tud a hibák valós támadásokban való kihasználásáról.

## Átmeneti megoldás: meteorjson

Hogy a felhasználóknak legyen mire támaszkodniuk az átállás alatt, a Trail of Bits kiadta a meteorjsont, egy ideiglenes forkot, amely megtartja az orjson 3.13 API-ját, és csak a bejelentett hibák javításához szükséges részeken változtat. A cég 2027. május 31-ig ígér biztonsági javításokat, ezen túl azonban sem további támogatást, sem új karbantartóknak való átadást nem garantál.

A kutatók arra is figyelmeztetnek, hogy az orjson visszaléptetése régebbi verzióra nem megoldás, mert a régebbi kiadások is érintettek lehetnek.

## Mit jelent ez a vállalkozásodnak

Az orjson népszerű webes backendekben és API-szolgáltatásokban, mert jóval gyorsabb a standard könyvtárnál, és sok csapat úgy használja, hogy nem is tud róla, keretrendszereken és más függőségeken keresztül. Minden olyan szolgáltatás veszélyben van, amely vele dolgoz fel vagy szerializál nem megbízható JSON-adatot.

Először derítsd ki, hol szerepel az orjson a függőségi fádban. A Trail of Bits erre például az `uv tree --frozen --invert --package orjson` vagy a `pip show orjson` parancsot javasolja. Ahol lehet, a nem megbízható JSON-adatok kezelését vidd át a Python beépített json moduljára vagy a pydantic_core-ra. Ha nem tudsz gyorsan váltani, a meteorjson közvetlen, átmeneti helyettesítő. A CERT/CC ezen felül az orjson.dumps()-nak átadott adatok szigorú ellenőrzését, a 200 szint alatti beágyazási mélységet, a NumPy-tömbök szerializálás előtti vizsgálatát és minimális jogosultságú futtatást javasol. Ezek csak a szerializáló hibái ellen védenek. A feldolgozási hiba ellen a források szerint egyedül a könyvtárváltás segít.

Forrás: [Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/), [The Hacker News](https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html), [CERT/CC VU#691395](https://kb.cert.org/vuls/id/691395)
