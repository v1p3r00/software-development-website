---
title: "Kritikus, 9.8-as hibára figyelmeztet az Apache a nyugdíjazott Submarine-ban, javítás nem lesz"
description: "A CVE-2026-129817 az Apache Submarine minden verziójában lehetővé teszi az API-jogosultságok megkerülését. A projekt megszűnt, javítást nem terveznek."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, nyílt forráskód, gépi tanulás]
date: 2026-12-08 07:06
---

Az Apache Software Foundation kritikus hitelesítési hibára figyelmezteti az Apache Submarine felhasználóit. A gépi tanulási platform minden verziója érintett, és a hibát soha nem fogják javítani. A CVE-2026-129817 azonosítójú sebezhetőség 9.8-as CVSS pontszámot kapott. A CVE-bejegyzés 2026. november 27-én jelent meg, a The Hacker News december 7-én írt a figyelmeztetésről.

Az Apache tanácsa egyértelmű: mivel a projekt megszűnt, a karbantartók nem terveznek olyan kiadást, amely javítaná a hibát. A felhasználóknak korlátozniuk kell a hozzáférést, vagy át kell állniuk egy másik platformra.

## Mi az a Submarine

Az Apache Submarine egy teljes körű gépi tanulási platform, amellyel ML-feladatokat lehet fejleszteni, tanítani, kezelni és üzembe helyezni Kubernetesen és Apache Hadoop YARN-on. Többek között a TensorFlow, a PyTorch és az MXNet keretrendszereket támogatta.

A The Hacker News szerint a projektet 2024 júliusában nyugdíjazták, és átkerült az Apache Atticba. Ide kerülnek azok a projektek, amelyek mögött már nincs aktív közösség. A kód elérhető marad, de senki nem tartja karban.

## A sebezhetőség

A hiba a nem megfelelő hitelesítés (CWE-287) kategóriába tartozik. A közlemény összefoglalója szerint az API jogosultsági szabályai megkerülhetők, így egy támadó olyan műveleteket is végrehajthat, amelyekhez nem lenne joga.

A CISA Vulnrichment programján keresztül megadott CVSS 3.1 vektor hálózati, alacsony bonyolultságú támadást ír le, amelyhez nem kell jogosultság és felhasználói közreműködés sem, a hatás pedig a bizalmasságra, a sértetlenségre és a rendelkezésre állásra egyaránt magas. Az OpenCVE szerint az érintett csomag a Mavenen elérhető org.apache.submarine:server-core, az első kiadástól kezdve. A CVE-bejegyzést „unsupported when assigned” jelöléssel látták el, amelyet a már nem támogatott termékeknél használnak.

A hibát Gjoko Krstic biztonsági kutató találta meg, az Apache őt nevezte meg. A közlemény november 27-én jelent meg az Apache levelezőlistáján és az oss-security listán. A SecurityOnline legutóbbi ellenőrzésekor nem volt megerősített támadás.

## Mit javasol az Apache

Mivel javítás nem érkezik, a The Hacker News szerint az Apache a következőket javasolja:

- A nyilvánosan elérhető Submarine-példányokhoz csak megbízható felhasználók férjenek hozzá.
- Az API-naplókat át kell vizsgálni gyanús tevékenység után kutatva.
- Érdemes alternatívát keresni, például a Kubeflow, az MLflow, a Ray vagy a KServe lehet megoldás.

## Sűrű hét az Apache-hibák terén

A Submarine-figyelmeztetés több más kritikus Apache-hibával együtt érkezett, amelyekről a The Hacker News beszámolt. Az Apache HTTP Server mod_http2 moduljában egy versenyhelyzet (CVE-2026-119618), szintén 9.8-as pontszámmal, hitelesítés nélküli távoli kódfuttatást tehet lehetővé olyan szervereken, ahol a HTTP/2 be van kapcsolva. Erre már van javítás. A lap szerint két további 9.8-as hibát, az Apache Axis CVE-2026-90436 és az Apache Roller CVE-2026-129448 jelű sebezhetőségét aktívan ki is használják.

## Mit jelent ez a vállalkozásodnak

Az elhagyott nyílt forráskódú szoftverek gyakran ott maradnak az adattudományi környezetekben. Egy pilotprojekthez telepített ML-platform még sokáig futhat egy Kubernetes-fürtön azután is, hogy a csapat továbblépett, sokszor hozzáféréssel tanítóadatokhoz, modellfájlokhoz és felhős hitelesítő adatokhoz.

Teendők:

- Érdemes átnézni a fürtöket és a Hadoop-környezeteket Submarine szerverkomponensek után. Leggyakrabban konténerképekben és Helm chartokban bújik meg.
- Ha megtaláltad és még szükség van rá, vedd le a nyilvános internetről, és korlátozd az API elérését egy szűk, megbízható hálózatra.
- Nézd át az API-naplókat váratlan hívások után, mert egy jogosultság-megkerülés nem hagy sikertelen bejelentkezési nyomot.
- Tervezd meg az átállást egy karbantartott platformra. Az Apache maga a Kubeflow-t, az MLflow-t, a Ray-t és a KServe-t említi.
- Az Apache Atticba került projekteket a szoftverleltárban kezeld életciklusuk végén járó termékként, hogy a következő javítatlan hiba ne érjen meglepetésként.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html), [OpenCVE](https://app.opencve.io/cve/CVE-2026-129817), [SecurityOnline](https://securityonline.info/cve-watchtower/cve-2026-129817/)
