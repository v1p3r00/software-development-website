---
title: "MI-ügynökkel tört be Apereo CAS szerverekre egy támadó, mintegy 9000 MFA-titkot lopott el"
description: "A CrowdStrike szerint egyetlen támadó LLM-ügynök segítségével jutott be három céghez októberben, és TOTP-kulcsokat, aláírókulcsokat vitt el."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, ai]
date: 2026-12-08 07:31
---

Egyetlen támadó egy MI-ügynök segítségével öt nap alatt három cég egyszeri bejelentkezést (SSO) kezelő szervereire tört be októberben, és mintegy 9000 többfaktoros hitelesítési titkot, valamint a bejelentkezéseket aláíró kulcsokat lopta el. Ezt a CrowdStrike közölte december 7-én, hétfőn. A támadások az Apereo CAS nevű nyílt forráskódú hitelesítési szervert érintették, és 2026. október 4. és 9. között zajlottak.

Az áldozatok egy amerikai logisztikai cég, egy multinacionális biztosító és egy amerikai biztosító voltak. A CrowdStrike Counter Adversary Operations csapata „ember által irányított ügynökalapú támadásnak” nevezte az esetet, és így foglalta össze: „Három behatolás. Öt nap. Mindegyik gyorsabb és technikailag bonyolultabb, mint az előző.”

## Hogyan jutott be a támadó

Az első betörést a CrowdStrike közvetlenül nem látta, de a nyomok az Apereo CAS egy Spring Expression Language (SpEL) injekciós hibájára utalnak. A The Hacker News szerint a hiba bejelentkezés nélkül tesz lehetővé parancsfuttatást egy speciálisan összeállított téma-fejléccel, amelyet a nyilvános bejelentkezési végpontra küldenek. A CrowdStrike azt viszont látta, hogy a támadó ugyanezen a hibán keresztül újra bejutott az egyik CAS-példányba.

A hibát 2026 szeptemberében javították, CVE-azonosítót nem kapott. A Rescana szerint az Apereo a CAS 7.3.x ágat sorolja az érintettek közé, a javítást tartalmazó 7.3.8.3-as verzió szeptember 8-án jelent meg. Az Apereo fejlesztői akkor egy blogbejegyzésben arra figyelmeztettek, hogy a hiba nem kötődik egy konkrét funkcióhoz vagy kiegészítőhöz, és az is érintett, aki „egyszerűen csak CAS-t futtat”.

A jelentés szerint a támadó minden parancsa a Java alapú CAS-folyamat gyermekfolyamataként futott.

## Mit vittek el

A legsúlyosabb a második behatolás volt a multinacionális biztosítónál. A támadó egy MFA-ra használt Oracle-adatbázisból mintegy 9000 TOTP-kulcsot töltött le, emellett Kerberos keytab fájlokat, SAML-aláírókulcsokat és OAuth/JWT aláíróanyagot. A CrowdStrike szerint ezek minden olyan anyagot jelentenek, amely ahhoz kell, hogy hitelesítési tokeneket hamisítsanak és megkerüljék az MFA-t minden olyan rendszerben, amely a CAS-ra támaszkodik.

A Rescana szerint a logisztikai cégnél a támadó kimentette az LDAP-címtárat, négy fiók jelszavát felülírta, és hat további alkalmazáshoz generált SSO-jegyet. Az amerikai biztosítónál, amely háromcsomópontos, terheléselosztós CAS-fürtöt üzemeltetett, a támadó átjutott az Active Directoryba, hat szolgáltatásfiókot Kerberoast-támadással vett célba, kinyert egy LAPS-jelszót, és megszerzett egy wildcard TLS privát kulcsot.

A támadó reverse shellt nyitott, egyedi Java eszközkészletet használt hitelesítő adatok gyűjtésére, „root@blackfyre” nevű SSH-kulcsot helyezett el, fordított alagutat épített, majd eltakarította a nyomokat. A CVE-2026-52910 hibával megkísérelt jogosultságemelés és konténerből való kitörés nem sikerült.

## Az MI szerepe

A CrowdStrike közepes bizonyossággal úgy értékeli, hogy a parancsok többségét egy egyedi vagy továbbtanított, kiberképességekkel bíró modell állította elő. A tevékenységi hullámok közötti 8-21 perces szünetek arra utaltak, hogy egy ember irányította az ügynököt. A harmadik behatolásnál a támadó nagyjából hat perc alatt visszafejtett egy saját fejlesztésű titkosító osztályt, kizárólag a gépen már meglévő eszközökkel.

A kutatók szerint a támadó valószínűleg olyan keretrendszert használt, amely behatolásról behatolásra tanult. A parancsok összetettsége és az elutasítások hiánya alapján a MiMo-V2.6-Flash egy cenzúrázatlan változatát vagy a Zhipu AI GLM-5.3 modelljét tartják lehetségesnek, de egy nagy, általános modell használatát sem zárják ki.

A CrowdStrike azt írta: „A támadó valós időben alkalmazkodott minden környezethez, és gépi sebességgel dolgozott.” A cég szerint az ilyen támadásokhoz szükséges szakértelem küszöbe gyakorlatilag eltűnt.

Az akciót nem kötik ismert csoporthoz. Bizonyos nyelvi nyomok török anyanyelvű támadóra utalnak, de a The Hacker News szerint a tevékenység a török munkaidőn kívül zajlott.

## Mit jelent ez a vállalkozásodnak

Egy SSO-szerver az összes mögötte álló alkalmazás kulcsait őrzi. Az ellopott TOTP-kulcsokkal és aláírókulcsokkal a támadó érvényes bejelentkezéseket gyárthat és átjuthat az MFA-n anélkül, hogy a felhasználók telefonjához hozzányúlna. Egy betörést tehát a frissítés önmagában nem tesz semmissé.

A CrowdStrike és más elemzők javaslatai:

- Frissíteni kell az Apereo CAS-t legalább a 7.3.8.3-as verzióra. Az Apereo december 4-én további javításokat adott ki a 7.3.9-es és a 8.0.5-ös verzióban, a 7.3.x ág támogatása pedig 2026. december 31-én megszűnik.
- Az interneten elérhető, javítatlan 7.3.x-et futtató CAS-szervereket potenciálisan feltörtnek kell tekinteni és ki kell vizsgálni.
- Korlátozni kell a CAS-szerverek kimenő forgalmát, és riasztást kell beállítani a CAS Java-folyamat váratlan gyermekfolyamataira.
- Ahol nincs rájuk szükség, a JShellt és a Pythont el kell távolítani a CAS-gépekről.
- Gyanú esetén le kell cserélni az aláírókulcsokat, a keytab fájlokat és a tárolt hitelesítő adatokat, a felhasználókat pedig újra regisztrálni kell a TOTP-hez.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html), [CrowdStrike](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/), [Rescana](https://rescana.com/post/apereo-cas-flaw-exploited-to-steal-sso-signing-keys-patch-and-rotate-now), [Cybersecurity News Report](https://cybersecuritynewsreport.com/2026-12-07-apereo-cas-ai-guided-intrusions-what-to-hunt-for.html)
