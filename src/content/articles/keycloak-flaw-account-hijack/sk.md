---
title: "Kritická chyba Keycloaku s hodnotením 9,6 je podozrivá z únosov účtov, opravuje ju verzia 26.8.3"
description: "CVE-2026-127227 umožní útočníkovi s externým účtom vstúpiť do cudzieho účtu, aj do administrátorského. Zneužitie zatiaľ nie je oficiálne potvrdené."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, security, keycloak, open-source]
date: 2026-12-22 07:43
image: /articles/keycloak-flaw-account-hijack/share-sk.jpg
---

Odborníci na riešenie incidentov vyšetrujú útoky, pri ktorých mohla narušiteľom otvoriť cestu kritická chyba v Keycloaku, rozšírenom prihlasovacom serveri s otvoreným zdrojovým kódom. Podľa súhrnu bezpečnostnej firmy Rescana o tom 20. decembra informoval web BleepingComputer. Chyba CVE-2026-127227 má závažnosť 9,6 z 10 a opravuje ju Keycloak 26.8.3 z 15. decembra.

## Ako chyba funguje

Do Keycloaku sa dá prihlásiť aj účtom od iného poskytovateľa, napríklad cez prihlasovací systém partnerskej firmy. Hovorí sa tomu sprostredkovanie identity. Po takom prihlásení môže Keycloak vyžadovať ďalšie kroky. Zraniteľné verzie si zaznamenajú, že kroky prebehli, ale nie to, ktorý používateľ ich dokončil.

Útočník s platným účtom u prepojeného poskytovateľa sa tak môže prihlásiť ako iný miestny používateľ vrátane administrátora. Nepotrebuje heslo obete ani jej druhý overovací faktor. Red Hat, ktorý vyvíja komerčnú verziu Keycloaku, uvádza: „Problém sa týka nasadení, kde je nakonfigurované externé sprostredkovanie identity.“

## Čo sa vie o zneužívaní

Dôkazy sú neúplné. Keycloak zaznamenáva udalosti len obmedzene, a preto sa ťažko preukazuje, že vstupným bodom bola práve táto chyba. Príspevok na Hacker News zo 17. decembra tvrdil bez dôkazov, že sa chyba aktívne zneužíva, a jeho názov sa neskôr zmenil.

Podľa článku Rescany, aktualizovaného 21. decembra, útoky nepotvrdili Red Hat, projekt Keycloak, holandské centrum kybernetickej bezpečnosti NCSC-NL ani americká agentúra CISA. NCSC-NL však uvádza, že je verejne dostupná ukážka zneužitia, čo prípravu útokov uľahčuje.

## Ktoré verzie sú opravené

- **Keycloak:** 26.8.3. Verzia 26.8.2 je potvrdene zraniteľná, pri starších sa to predpokladá.
- **Red Hat build of Keycloak 26.4:** 26.4.19
- **Red Hat build of Keycloak 26.6:** 26.6.10
- **Red Hat Single Sign-On 7.6:** 7.6.15

Red Hat nezverejnil náhradné riešenie, pomôže teda len aktualizácia. To isté vydanie Keycloaku rieši spolu 37 bezpečnostných chýb, z toho 14 aktualizáciou závislostí. Patrí k nim CVE-2026-114461 s hodnotením 8,1, pri ktorej môže útočník počas prihlásenia bez hesla prejsť na identitu obete. Kryptografia prístupových kľúčov prelomená nebola, chyba bola v logike servera.

Hlavnú chybu dostal Red Hat nahlásenú 12. novembra. Objav sa pripisuje dvojici Eldar Zeynalli z GMO Flatt Security a Gokulnath Rajendran.

## Čo to znamená pre vašu firmu

Prihlasovací server otvára dvere do všetkých pripojených aplikácií, takže jediný unesený administrátorský účet môže ohroziť každú z nich. Opýtajte sa svojho vývojára alebo poskytovateľa hostingu, či niektorý z vašich systémov Keycloak používa. Často býva súčasťou iných produktov a zákazníckych portálov.

Ak ho prevádzkujete, aktualizujte hneď a potom ukončite všetky relácie, pretože aktualizácia už otvorené nezatvorí. Skontrolujte administrátorské prihlásenia od novembra, najmä tie cez externého poskytovateľa. Ak nemôžete aktualizovať okamžite, Rescana odporúča vypnúť nepotrebných externých poskytovateľov a obmedziť prístup ku Keycloaku z nedôveryhodných sietí. Zapnite aj zaznamenávanie udalostí, aby ste neskôr vedeli zistiť, čo sa stalo.

Zdroj: [Rescana](https://www.rescana.com/post/keycloak-cve-2026-127227-identity-brokering-account-takeover-upgrade-now), [Security Boulevard](https://securityboulevard.com/2026/12/keycloak-flaws-let-a-brokered-login-become-a-realm-admin/)
