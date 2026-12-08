---
title: "Bírálják a felhasználók a Canonicalt egy lassú kernelbiztonsági javítás miatt"
description: "November 3-án a CVE-2026-98432 javítását tartalmazó kernelek még tesztelés alatt álltak az LTS-kiadásokhoz."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, biztonság, kernel]
date: 2026-11-05 02:15
---

A Canonicalt kritika éri az Ubuntu felhasználóitól, mert sokáig tart egy súlyos Linux-kernelhiba javításának kiadása. 2026. november 3-án az Ubuntu 22.04, 24.04 és 26.04 LTS javított kerneljei még tesztelés alatt voltak, hetekkel azután, hogy a Debian kiadta a saját javítását. A kritikáról Joey Sneddon írt az OMG! Ubuntun november 4-én.

## A hiba

A CVE-2026-98432 azonosítójú hiba egy use-after-free hiba a kernel azon kódjában, amely a bejövő IPv4-es TCP-kapcsolatokat kezeli a kézfogás során. A feltételezések szerint 2016 óta létezik. A Red Hat RHSB-2026-016 biztonsági közleménye szerint egy támadó speciálisan összeállított adatokkal összeomlaszthatja a gépet, túlterheléses támadásra használhatja a hibát, vagy root jogokkal futtathat kódot.

A kernel CVE-csapata 9,8 pontra értékeli a CVSS 3.1 skálán. Az Oracle és a SUSE 8,1-et ad, mert szerintük a gyakorlatban nehezebb kihasználni. Az OMG! Ubuntu megjegyzi, hogy az Anthropic egyik kutatása szerint egy még ki nem adott Claude modell működő exploitot írt, amely a Multipath TCP (MPTCP) segítségével root hozzáférést ad egy távoli támadónak. Maga a javítás a beszámolók szerint kétsoros változtatás.

## A kritika

A Debian hetekkel az Ubuntu előtt adott ki javított kernelt. Amikor a Canonical az X-en közölte, hogy a javított kernelek tesztelés alatt állnak, Anthony Ronning azt válaszolta, hogy semmi magyarázat nincs arra, miért aludt az Ubuntu hetekig a volánnál. Egy másik X-felhasználó, ackshaey, ugyanezt a kifejezést használta.

A chalmovsky.com oldalon megjelent WTF Ubuntu című blogbejegyzés gyorsan terjedt. A szerző bejelentette, hogy elviszi szervereit az Ubunturól, mert teljesen elvesztette a bizalmát benne mint biztonságos és megbízható platformban.

## A Canonical válasza

A Canonical szerint a kerneleket a kiadás előtt több ezer tanúsított szerveren és eszközön teszteli. Aki hamarabb szeretné a javítást, bekapcsolhatja a `-proposed` tárolórészt, és onnan telepítheti a kernelt. A Canonical elutasította, hogy az MPTCP kikapcsolása megoldás lenne, és a biztonsági frissítést nevezte az egyetlen megfelelő védekezésnek, mert a hiba nem csak ehhez a funkcióhoz kötődik. Kiadási dátumot nem adott meg.

Az OMG! Ubuntu a késést a Canonical új kernelbiztonsági ütemezésével hozza összefüggésbe, amelyet szeptemberben vezettek be a biztonsági javítások gyorsabb kiadására. E szerint a kernelek fix tesztelési időszakon mennek át, mielőtt a stabil frissítések közé kerülnek.

## Mit jelent

Az eset jól mutatja a hosszú távú támogatású disztribúciók alapdilemmáját: a széles körű hardveres tesztelés csökkenti egy hibás frissítés kockázatát, de azt is jelenti, hogy egy ismert, nyilvános hiba tovább marad nyitva. Internetre nyitott szervereknél a gyakorlati tanács az, hogy érdemes ellenőrizni a javított kernel állapotát, és megfontolni a `-proposed` tárolórészt ahelyett, hogy a rendes frissítésre várnánk.

Erről írt még a [Red Hat](https://access.redhat.com/security/vulnerabilities/RHSB-2026-016).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ubuntu-fix-tcp-bug-criticism), 2026. november 5.
