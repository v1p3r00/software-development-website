---
title: "Sürgősen javított a GitHub egy hibát, amely Actions-folyamatokat veszélyeztetett"
description: "A december 30-i gyorsjavítás órákra lelassította az automatikus feladatokat. A GitHub szerint nincs teendő, a hiba részleteit még nem közölte."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, security, programming]
date: 2027-01-01 07:45
image: /articles/github-actions-flaw-rushed-fix/share-hu.jpg
---

A GitHub 2026. december 30-án közölte, hogy sürgősen kijavított egy biztonsági hibát, amellyel támadók feltörhettek volna bizonyos Actions-folyamatokat. A javítás miatt a GitHub Actions nehezebben volt elérhető, és az automatikus feladatok órákon át késve indultak. A cég szerint a javítás kész, és a szolgáltatás ismét rendesen működik.

A GitHub nem árulta el, mi volt a hiba. Azt írja, hogy az ügyfeleknek nincs teendőjük.

[Vladimir Fedorov, a GitHub technológiai igazgatójának közleménye az X-en](https://x.com/Vlad_GitHub/status/2138433630821396500)

## Mit közölt a GitHub

Vladimir Fedorov technológiai igazgató egy X-bejegyzésben írta le a történteket. Eszerint a GitHub az előző éjjel szerzett tudomást a problémáról, és azonnal lépett az ügyfelek védelmében. A hiba a vezérlési rétegben volt, vagyis abban a részben, amely a feladatokat szervezi és kiosztja.

Fedorov elnézést kért a fennakadásért. Szerinte ilyen helyzetben az a legbiztonságosabb, ha azonnal elszigetelik a problémát és telepítik a javítást, akkor is, ha ez zavart okoz.

Részletes jelentést is ígértek, de időpontot nem adtak meg. Ha a munka elhúzódik, a GitHub előbb részleges tájékoztatót tehet közzé.

## Órákig tartó késések

A GitHub állapotoldala két eseményt sorol fel december 30-ra. A hosszabbiknál az Actions-feladatok indultak késve. Az időpontok UTC szerintiek, a magyar idő egy órával több:

- **20:05:** a GitHub jelzi, hogy teljesítménycsökkenést vizsgál.
- **20:53:** a cég szerint a saját üzemeltetésű és a nagyobb futtatók után már a normál futtatók is késnek. Az okot a futtatók feltorlódott frissítési eseményei jelentik.
- **21:27:** megtalálták az okot, és megkezdték az enyhítő megoldás telepítését.
- **23:38:** a sor rövidül, a feladatok gyorsabban indulnak.
- **December 31., 00:19:** az eseményt lezárták.

Az állapotoldal szerint egy korábbi enyhítő lépés megnövelte az események számát, és a rendszer nem tudta elég gyorsan feldolgozni őket. A többletesemények forrását 19:36-kor kapcsolták ki. Az oldal a kiváltó ok elemzését is ígéri.

## Miért kényes célpont az Actions

A GitHub Actions automatikusan futtat feladatokat, amikor egy kódtárolóban történik valami. Tesztelhet egy módosítást, összeállíthat egy alkalmazást, és közzé is teheti egy szerveren. Ehhez a folyamatok gyakran hozzáférési kulcsokat tárolnak felhőfiókokhoz, csomagtárakhoz és éles rendszerekhez.

Ez vonzó a támadóknak. Aki átveszi az irányítást egy folyamat felett, ellophatja ezeket a kulcsokat, vagy kódot csempészhet olyan szoftverbe, amelyet később mások telepítenek. A szakemberek ezt ellátásilánc-támadásnak hívják.

## Amit még nem tudni

Több fontos részlet hiányzik. A GitHub nem közölte:

- kihasználta-e valaki a hibát a javítás előtt
- hány folyamat vagy ügyfél lehetett érintett
- ki találta meg a problémát
- milyen típusú folyamat volt veszélyben

A megjelent hírekben CVE-azonosító és súlyossági besorolás sem szerepel. A teljes jelentésig az okról szóló állítások csak találgatások.

## Mit jelent ez a vállalkozásodnak

Ha a weboldaladat vagy alkalmazásodat fejlesztő vagy ügynökség készíti, jó eséllyel a GitHub Actionst vagy hasonló szolgáltatást használnak. A GitHub nem kér tőled semmit, de az eset jó alkalom egy rövid ellenőrzésre.

- **Nézd meg a december 30-i futásokat.** Ellenőrizd, hogy meghiúsult-e vagy elmaradt-e egy élesítés, és ha kell, ismételd meg.
- **Nézd át a titkos kulcsokat.** Töröld, amit egyik folyamat sem használ. A hosszú életű kulcsokat cseréld rövid életűekre, ha a felhőszolgáltatód támogatja.
- **Szűkítsd a jogosultságokat.** Egy csak tesztelő folyamatnak nem kell írási jog a kódtárolóhoz.
- **Rögzítsd a külső actionök verzióját.** Pontos commitra hivatkozz, így senki sem cserélheti ki észrevétlenül a tartalmukat.
- **Legyen kézi megoldásod.** Írd le, hogyan lehet sürgős javítást kitenni, amikor az automatizálás nem működik.

A GitHub jelentését is figyeld. Ha konkrét folyamatokat vagy kockázatos időszakot nevez meg, vesd össze a saját naplóiddal, és cseréld le az esetleg kiszivárgott kulcsokat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/github-rushes-to-fix-flaw-that-could.html), [GitHub Status](https://www.githubstatus.com/incidents/7tc25rmr251l)
