---
title: "Javítatlan Zimbra-hiba miatt a támadók jelszócsere után is a postafiókban maradhatnak"
description: "A Rapid7 kilenc Zimbra-hibát hozott nyilvánosságra, ötre nincs javítás. Az egyik rejtett loginAs jogosultságot hagy, amely túléli a jelszócserét."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, biztonság, e-mail]
date: 2026-12-08 07:17
---

A Rapid7 biztonsági cég kilenc sebezhetőséget hozott nyilvánosságra a Zimbra Collaboration Suite levelezőplatformban, ezek közül ötre nincs nyilvános javítás. A legaggasztóbb hiba lehetővé teszi, hogy egy már betört támadó akkor is hozzáférjen a postafiókhoz, ha az áldozat jelszavát lecserélték és minden munkamenetet megszüntettek. A Rapid7 december 2-án tette közzé az eredményeket, a The Hacker News 2026. december 4-én számolt be róluk.

A jelentés napján kiadott Zimbra 10.1.22 mindkét forrás szerint csak az NGINX proxy komponens öt hibáját javítja, a kilenc új problémát nem.

## A tartós hozzáférést biztosító hiba

A CVE-2026-137843 azonosítójú hiba 8.1-es CVSS pontszámot kapott. A Zimbra delegálási funkcióját érinti, amellyel egy fiók egy másik nevében járhat el a loginAs nevű jogosultság révén.

A Zimbra a 2026. július 20-án kiadott 10.1.20-as verzióban már lezárta e jogosultság kiosztásának fő útvonalát, egy korábbi hiba, a CVE-2026-50054 javításaként. A Hive Security összefoglalója szerint a Rapid7 azt találta, hogy egy régi, örökölt kéréskezelő, a GrantPermissionRequest ugyanilyen ellenőrzés nélkül még mindig elfogadja a loginAs jogot.

A gyakorlatban egy támadó, aki már irányítja a postafiókot, például egy cross-site scripting hibán keresztül, az áldozat webmail-munkamenetében futtatott szkripttel loginAs jogot adhat egy saját, ugyanazon a szerveren lévő fióknak. Ez a fiók ezután a saját adataival jelentkezik be. Mivel a jogosultság a címtárban tárolódik, és nem függ az áldozat jelszavától, a jelszócsere és a munkamenetek megszüntetése nem törli. A Rapid7 tesztjében a jogosultság a Classic webes kliens Delegates nézetében sem jelent meg.

A The Hacker News által idézett jelentés szerint „a jelszócsere és a munkamenetek visszavonása önmagában nem szünteti meg ezt a hozzáférést”.

## A másik nyolc hiba

A Rapid7 csomagjában négy tárolt cross-site scripting hiba is szerepel a Classic és a Modern webes kliensben, mindegyik 9.3-as pontszámmal. Hármat a szeptember 24-i Zimbra 10.1.21 javított. A negyedik, a Classic Scheduler CVE-2026-93648 jelű hibája javítatlan. Akkor aktiválódik, amikor egy Group Calendar funkciót használó címzett az új időpont javaslása (Propose New Time) lehetőséget választja, és a 10.1.0-tól 10.1.22-ig terjedő verziókat érinti.

Három naptárhamisítási hiba (CVE-2026-93627, CVE-2026-93628 és CVE-2026-93629), egyenként 5.3-as pontszámmal, lehetővé teszi, hogy egy kívülálló hamis iCalendar-üzenetekkel megbeszéléseket mondjon le vagy módosítson, visszajelzéseket hamisítson, vagy nem létező megbeszéléseket szúrjon be. Ehhez nem kell fiók és felhasználói közreműködés sem, és egyikre sincs javítás.

## Idővonal és háttér

A Rapid7 szerint április óta több mint 80 sebezhetőséget jelentett a Zimbrának. Az első részt október 14-én tette közzé, további kettő december 9-én és 16-án várható. Mind a kilenc hibához nyilvános a koncepcióbizonyító kód a kutatók GitHub-oldalán. Ezeknek a hibáknak a kihasználásáról eddig nincs hír, és a CISA október 28-i értékelése sem rögzített ismert támadást a fő naptárhibánál.

## Mit jelent ez a vállalkozásodnak

Egy feltört postafióknál a szokásos lépés a jelszócsere és a munkamenetek leállítása. Zimbrán ez már nem elég.

- Frissíts a legújabb Zimbra-verzióra, még ha az nem is javítja ezeket a hibákat, hogy a már javított problémák lezáruljanak.
- Keresd meg a loginAs jogosultságokat az összes fióknál. A Hive Security a zimbra felhasználóként futtatott `zmprov -l sa '(zimbraACE=*loginAs)'` lekérdezést javasolja, majd minden találat átnézését, és azoknak a jogosultságoknak a törlését, amelyeket senki nem adott ki szándékosan.
- Nézd át a postafiók-naplókat GrantRightsRequest és GrantPermissionRequest műveletek után.
- Tedd a webmailt VPN vagy engedélyezőlista mögé, kényszeríts ki MFA-t, és fontold meg a naptármeghívók automatikus beszúrásának kikapcsolását.
- Ha egy postafiókot feltörtek, ne csak a jelszavát, hanem a jogosultságait is kezeld gyanúsként.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html), [Hive Security](https://hivesecurity.gitlab.io/blog/zimbra-loginas-persistence-password-reset-2026/)
