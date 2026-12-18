---
title: "Útočníci zneužívajú kritickú chybu FortiWeb na tajné admin účty, ktoré prežijú aj aktualizáciu"
description: "Cez CVE-2026-142383 so skóre 9.8 útočníci zakladajú admin účty a kradnú konfiguráciu. Aktualizácia už vytvorené účty neodstráni."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, fortinet, waf]
date: 2026-12-18 07:44
image: /articles/fortiweb-flaw-backdoor-admins/share-sk.jpg
---

Útočníci zneužívajú kritickú chybu obídenia autentifikácie vo webovom aplikačnom firewalle Fortinet FortiWeb na zakladanie neoprávnených administrátorských účtov. Tieto účty zostávajú funkčné aj po nasadení záplaty. Výskumníci z Lava Security zaznamenali prvé útoky 15. decembra 2026, necelý týždeň po vydaní opráv, informujú BleepingComputer a The Hacker News.

## Chyba

Zraniteľnosť CVE-2026-142383 má skóre CVSS 9.8. Bulletin Fortinetu ju označuje ako chybu typu path traversal (CWE-22) v správcovskom rozhraní, ktorá môže vzdialenému neautentifikovanému útočníkovi umožniť obísť prihlásenie a vykonávať požiadavky ako administrátor. V praxi útočník pošle upravené HTTP požiadavky na interný endpoint FortiWeb a vykonáva administrátorské operácie bez prihlásenia.

Podľa BleepingComputer chybu objavil výskumník produktovej bezpečnosti Fortinetu Gwendal Guegniaud s pomocou modelu AI Claude Mythos. Fortinet ju zverejnil a opravil 9. decembra. Bulletin vtedy aktívne zneužívanie neuvádzal.

## Zasiahnuté a opravené verzie

- FortiWeb 8.0.2 až 8.0.5: aktualizácia na 8.0.6 alebo novšiu
- FortiWeb 7.6.5 až 7.6.9: aktualizácia na 7.6.10 alebo novšiu
- FortiWeb 7.4.10 až 7.4.13: aktualizácia na 7.4.14 alebo novšiu
- FortiWeb 7.2.12: aktualizácia na 7.2.13 alebo novšiu

## Čo útočníci robili

Podľa Lava sa verejný exploit objavil okolo 13. decembra. Návnadový systém (honeypot) firmy sa spustil 15. decembra a prvý pokus o zneužitie prišiel do dvoch hodín. Pokusy prichádzali z ôsmich zdrojov. Útočníci cez chybu zakladali admin účty slúžiace ako zadné vrátka, napríklad s menami "test_admin", "wafadmin" a "sys_admin".

Výskumníci Lava Michael Katchinskiy a Shaul Rachmani podrobne opisujú jeden prienik. O deň neskôr sa útočník prihlásil cez takýto účet. Približne do dvoch hodín stiahol kompletnú zálohu konfigurácie s hashmi administrátorských hesiel, prihlasovacími údajmi k iným službám a súkromnými TLS kľúčmi chránených webov. Potom zmenil nastavenie WAF tak, aby sprístupnil interné webové aplikácie, ktoré predtým neboli dostupné, a do jednej z nich sa prihlásil údajmi z ukradnutej konfigurácie. Relácia trvala viac ako dve a pol hodiny. Pokus preniknúť na interný aplikačný server vrátane viac ako 120 pokusov o heslo do jeho administrácie zlyhal.

## Samotná záplata nestačí

Aktualizácia uzavrie dieru, ale admin účty, ktoré už útočníci vytvorili, neodstráni. Tie fungujú aj na opravených zariadeniach. Lava zverejnila indikátory kompromitácie vrátane IP adries a mien účtov.

Americká agentúra pre kybernetickú bezpečnosť CISA zaradila chybu do katalógu aktívne zneužívaných zraniteľností a federálne civilné úrady ju musia opraviť do 19. decembra 2026, uvádza The Hacker News.

## Čo to znamená pre vašu firmu

- FortiWeb treba okamžite aktualizovať na opravenú verziu a správcovské rozhranie stiahnuť z internetu alebo ho obmedziť na dôveryhodné siete.
- Po aktualizácii prejdite všetky administrátorské účty a odstráňte tie, ktoré nepoznáte. Porovnajte ich so zverejnenými indikátormi.
- Ak nájdete stopy kompromitácie, počítajte s tým, že konfigurácia bola ukradnutá. Vymeňte všetky prihlasovacie údaje uložené v zariadení a znovu vydajte certifikáty, ktorých súkromné kľúče na ňom boli.
- Skontrolujte aj interné aplikácie za WAF, či sa do nich niekto neprihlasoval z neočakávaných adries, pretože útočník v honeypote sa na ne rýchlo presunul.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/), [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html)
