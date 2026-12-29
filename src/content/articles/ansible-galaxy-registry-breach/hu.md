---
title: "Leállt az Ansible Galaxy egy biztonsági incidens miatt: nézd át, mit töltöttél le december 7. óta"
description: "Az Ansible csapata megerősítette az incidenst a nyilvános tárolójánál. Módosított csomagot eddig nem azonosítottak, de a vizsgálat még tart."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, security, supply-chain, ansible]
date: 2026-12-29 07:49
image: /articles/ansible-galaxy-registry-breach/share-hu.jpg
---

Biztonsági incidens miatt 2026. december 26. óta nem érhető el az Ansible Galaxy, az Ansible automatizálási csomagjainak nyilvános tárolója. Az incidenst az Ansible közösségi csapata december 28-án erősítette meg a fórumán. A Lava biztonsági cég azt állítja, hogy egy támadó már december 7-én bejutott a tároló éles rendszereibe egy addig ismeretlen hibán keresztül.

A december 28-i beszámolókig senki sem mutatta ki, hogy egy nyilvánosan használt csomagot módosítottak volna. Kizárni sem zárta ki senki, és a visszatérés időpontja sem ismert.

Az Ansible szervereket állít be és kezel automatikusan, a fejlesztője a Red Hat. A Galaxyról kész építőelemeket, úgynevezett kollekciókat és szerepköröket lehet letölteni. Ezek gyakran rendszergazdai joggal futnak, ezért egy meghamisított darab komoly kárt okozhat.

## Ami biztos

A hivatalos tájékoztatás rövid. A fórumbejegyzés szerint az Ansible közösség vezetése tud egy biztonsági incidensről, amely a Galaxyt érinti. A bejegyzés december 26-án még karbantartásról szólt, és december 28-án, 14:20 UTC-kor frissítették.

A csapat lekapcsolta az oldalt, lecserélte a belépési adatokat, és minden Galaxy-munkamenetet érvénytelenített. Az oldal a vizsgálat idejére offline marad. Egy december 27-i hozzászólás szerint nincs becslés a visszatérésre.

Az általunk olvasott frissítések nem írják le, hogyan jutott be a támadó, mihez fért hozzá, és változott-e bármilyen tartalom. A felhasználóknak sem adnak teendőket.

## Mit állítanak a biztonsági cégek

A **Lava** közlése szerint december 26-án fedezte fel a betörést, és még aznap szólt a Red Hatnek. A cég szerint a Red Hat visszaigazolta a jelentést, és vizsgálódik. A technikai részleteket a Lava egyelőre visszatartja. Azt írja, még nem tudni, hogy módosítottak-e bármelyik kollekciót.

A **StepSecurity** saját elemzést végzett. Egy nyilvános tükörszerveren 14 olyan feltöltést talált, amely december 7-én 11 percen belül érkezett egyetlen Galaxy-névtérből. Értelmezése szerint a feltöltött kód a Galaxy importáló rendszerében futott le, és felhős kulcsokat, a rendszergazdai jelszó hash-ét, valamint a felhasználók GitHub-belépési tokenjeit kereste. Azt nem tudja megállapítani, hogy a névtér tulajdonosa tette-e ezt, vagy valaki, aki átvette a fiókot.

A StepSecurity nyilvános beszámolókra hivatkozva azt is írja, hogy a támadó Amazon-felhőkulcsokat és rendszergazdai belépési adatokat szerzett. Az Ansible bejegyzése erről nem szól. A StepSecurity magyarázatát a kiváltó okra a Red Hat nem erősítette meg.

## Találtak-e kártékony verziót

A StepSecurity 318 kollekció 1026, december 7. és 26. között megjelent verzióját szerezte vissza. Közlése szerint egyetlen olyan kollekcióban sem talált rosszindulatú módosítást, amelyet egy felhasználó telepítene.

- 374 verzió megegyezett a szerzője által közzétett forráskóddal.
- 652 verziót az előzővel vetettek össze, ezek közül 648-ban szokásos karbantartás látszott.
- A maradék négyből három egy magát biztonsági kutatásnak nevező névtérből származott.
- A negyedik az `os_migrate.vmware_migration_kit` 2.4.0. Olyan lefordított programokat tartalmaz, amelyeket a csapat nem tudott a forráskódig visszavezetni. Ez nyitott kérdés, a hamisítást nem bizonyítja.

Az ellenőrzésnek vannak korlátai. Kilenc lecserélt archívumot nem sikerült visszaszerezni, és a szerepköröket nem lehetett ugyanígy megvizsgálni. Kívülről az sem látszik, hogy a Galaxy adott-e más fájlokat egyes felhasználóknak.

## Mit tegyél most

1. **Írd össze, mit töltöttél le a Galaxyról december 7. óta.** Számítsd bele az automatikus buildeket, a konténerképeket, a tükröket és gyorsítótárakat, valamint az újra letöltött régebbi verziókat.
2. **Őrizd meg a nyomokat.** Ne törölj naplót, archívumot vagy gyorsítótárat, és egyelőre ne szinkronizáld újra a tükrödet.
3. **Hasonlítsd össze a fájlokat a szerző Git-tárolójával** a megfelelő kiadásnál. Az `ansible-galaxy collection verify` offline módja kevés, mert egy meghamisított csomag a saját, hozzá illő ellenőrző összegeit is magával hozhatja.
4. **Vond vissza az Ansible Galaxy alkalmazást a GitHub beállításaidban,** ha valaha GitHub-fiókkal léptél be a Galaxyra. Ha publikálsz, cseréld le a Galaxy API-tokenjeidet is.
5. **Ha valami eltér, és nem találsz rá magyarázatot,** tekints minden olyan gépet feltörtnek, amelyhez az automatizálás hozzáért, és cseréld le az onnan elérhető jelszavakat és kulcsokat.
6. **Amikor a Galaxy visszatér,** várd meg a Red Hat eredményeit, mielőtt mindent újra letöltesz.

A verziószám rögzítése itt nem véd meg, mert a szám nem bizonyítja, hogy a mögötte lévő fájl változatlan.

Ha saját Galaxy-szervert vagy privát Automation Hubot futtatsz, olvasd el a StepSecurity tanácsát az importálás egyik lépésének kikapcsolásáról. A cég szerint a Red Hat december 27-i kódmódosítása is ezt a lépést érinti. Azt a Red Hat nem közölte, hogy az általa üzemeltetett Automation Hub érintett volt-e.

## Mi nem érintett

A PyPI-n lévő `ansible` csomag legutóbb december 1-jén jelent meg, a jelentett támadás előtt, az `ansible-core` pedig nem a Galaxyból épül, írja a StepSecurity. Az Ansible 15.2.0 és a community.general 14.2.0 kiadása a tároló visszatéréséig várat magára.

## Mit jelent ez a vállalkozásodnak

Lehet, hogy tudtodon kívül is Ansible működik nálad, mert a tárhelycégek és az informatikai alvállalkozók ezzel kezelik az ügyfeleik szervereit. Kérdezz tőlük két dolgot: töltöttek-e le bármit a Galaxyról december 7. óta, és hogyan ellenőrizték. Jó válasz az, amelyik megnevezi a kollekciókat és az összehasonlítás módját.

Ha a Galaxy leállása miatt a saját telepítéseid is megakadtak, használd a már meglévő másolataidat, miután ellenőrizted őket. Hosszabb távon tartsd a jóváhagyott verziókat saját tárolóban, hogy egy máshol történt leállás vagy betörés ne érje el közvetlenül a szervereidet.

Források: [Ansible fórum](https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041), [Lava](https://lava.security/blog/ansible-galaxy-compromise), [StepSecurity](https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure)
