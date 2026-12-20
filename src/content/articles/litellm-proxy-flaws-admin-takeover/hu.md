---
title: "LiteLLM-hibák: bármely érvényes API-kulccsal átvehető a proxy, és kiolvashatók a szolgáltatói kulcsok"
description: "Öt LiteLLM-figyelmeztetés, köztük egy 9,9-es CVSS-értékű: bármely virtuális kulccsal admin jog és mesterkulcs szerezhető. Javítás már van."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, biztonság, mi, litellm]
date: 2026-12-20 07:40
image: /articles/litellm-proxy-flaws-admin-takeover/share-hu.jpg
---

A LiteLLM fejlesztői december 18-án öt biztonsági figyelmeztetést tettek közzé. A LiteLLM népszerű, nyílt forráskódú átjáró, amellyel a cégek az OpenAI, az Anthropic és más MI-szolgáltatók felé irányítják a kéréseiket. A legsúlyosabb hibák miatt bárki, akinek érvényes virtuális kulcsa van, akár csak egyetlen modellre korlátozva is, adminisztrátori irányítást szerezhet a proxy felett, és kiolvashatja a beállított szolgáltatói API-kulcsokat és a mesterkulcsot. A javított verziók: 1.108.33, 1.112.9, 1.113.7 és 1.114.1.

Egyik figyelmeztetéshez sem tartozik CVE-azonosító. A The Hacker News szerint négy közülük kéthetes embargó alatt állt, ezalatt a javítások csak a projekt privát csomagtárában voltak elérhetők.

## A kritikus hiba: vegyes betűs fejléc

A legsúlyosabb, GHSA-6g5v-v6mm-qqfv azonosítójú hiba kritikus besorolású, CVSS-értéke 9,9. A GitHub-figyelmeztetés szerint a proxy kétszer olvassa be a kérés törzsét: egyszer a hitelesítéskor, egyszer pedig a végpont kezelőjében. Ha a kliens vegyes kis- és nagybetűkkel írt form Content-Type fejlécet küld, a hitelesítés üresnek látja a törzset, a kezelő viszont JSON-ként értelmezi. Így azok az ellenőrzések, amelyek megtiltanák bizonyos mezők beállítását, a valódi tartalom helyett semmin futnak le.

Ennek következtében bármely virtuális kulccsal elérhető, hogy a proxy a hívó által választott címre küldjön kérést, akár belső gépekre is, a beállított szolgáltatói API-kulccsal együtt. A hívó a proxy környezeti változóit is kiolvashatja, köztük a mesterkulcsot, az adatbázis címét és a felhős hitelesítő adatokat. A The Hacker News által idézett figyelmeztetés szerint a mesterkulccsal a hívó teljes adminisztrátori hozzáférést kap a proxyhoz. A hibát egy jakored1 nevű kutató jelentette.

A Vero Security működő támadási mintát is közzétett, és azt írja, hogy október 7-én jelezte a problémát a fejlesztőknek. Tesztkörnyezetükben a kutatók megszerezték a szolgáltatói és a mesterkulcsot, majd a naplózási és guardrail funkciókkal lemásolták az átjáró forgalmát, és a modell válaszait eszközhívásokká írták át. A bemutatón egy becsempészett parancs egy számológépet nyit meg egy Claude Code munkamenetben egy tesztgépen.

## Jogosultság-emelési lánc és további három hiba

A második, GHSA-w3rf-r5cc-8jcg azonosítójú, 8,8-as értékű figyelmeztetés egy olyan láncot ír le, amely a költségnaplókban indul. Adatbázissal és alapértelmezett naplózással a kérés egyes mezői típusellenőrzés nélkül kerülnek a naplóba, így egy preparált érték megváltoztathatja az adatbázis-lekérdezést. Bármilyen kulcs birtokosa létrehozhat egy proxy_admin felhasználót, majd hozzáadhat egy custom_code guardrailt, amelynek kódja kitör a homokozóból, és a proxy folyamataként futtat parancsokat. A kapcsolódó GHSA-pr9m-xfj5-j534 ugyanezt a lépést egy sikertelen hitelesítésű kérésből éri el. A projekt szerint ez nem külön sebezhetőség.

A maradék kettő a költségek hamisítására (CVSS 8,2) vonatkozik, amely beállított költségkeret esetén minden kulcsot letilthat, a mesterkulcsot is, illetve az MCP OAuth felderítésre (CVSS 7,5), ahol a proxy ellenőrzés nélkül elfogadja a szerver felderítési dokumentumában megadott végpontokat, és belső szolgáltatások vagy a felhős metaadat-cím felé terelhető.

A figyelmeztetések nem említik, hogy bármelyik hibát kihasználták volna. A The Hacker News emlékeztet, hogy egy korábbi LiteLLM SQL-injekciós hibát, a CVE-2026-42208-at áprilisban a nyilvánosságra hozatal után nagyjából 36 órával már kihasználták.

## Átmeneti megoldások és ellenőrzés

Azoknak, akik nem tudnak azonnal frissíteni, a fejlesztők átmeneti megoldásokat javasolnak, mindegyiknek ára van. Egy fordított proxy vagy terheléselosztó elutasíthatja azokat a kéréseket, amelyek Content-Type fejléce nem csupa kisbetűs. A disable_spend_logs és disable_error_logs beállítása true értékre, valamint a custom_code guardrail mellőzése megszakítja a láncot, de a sikertelen kérések így nem kerülnek naplóba. Az OAuth MCP-szerverek végpontjait kézzel kell megadni. A frissítés nem szünteti meg a támadó által már megszerzett hozzáférést, például egy új adminfiókot.

## Mit jelent ez a vállalkozásodnak

A LiteLLM gyakran a belső alkalmazások, a kódoló ágensek és a fizetős MI-fiókok között ül, és mindegyikhez nála vannak a kulcsok. Egy támadás kiszivárogtathatja a szolgáltatói kulcsokat, megnövelheti a számlát, felfedheti a promptokat, és lehetővé teheti a modellválaszok átírását. Akik ilyen proxyt üzemeltetnek, frissítsenek most javított verzióra, nézzék át a peremnaplókat és a költségnaplókat váratlan api_base vagy call_type bejegyzések után kutatva, ellenőrizzék, nincs-e ismeretlen adminfelhasználó, és kétség esetén cseréljék le a mesterkulcsot és a szolgáltatói kulcsokat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html), [GitHub Security Advisory](https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv)
