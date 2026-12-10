---
title: "Otrávené kanály notifikácií zmenili pluginy ExtendThemes pre WordPress na cestu pre falošné administrátorské účty"
description: "Útočníci upravili kanály dodávateľa za ôsmimi pluginmi ExtendThemes s približne 225 000 inštaláciami. Samotný kód pluginov sa nezmenil."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, wordpress]
date: 2026-12-10 07:31
---

Útočníci využili notifikačný systém dodávateľa pluginov pre WordPress na to, aby na weboch vytvorili skryté administrátorské účty, a to bez zmeny jediného riadku kódu pluginov. Útok na dodávateľský reťazec zverejnila bezpečnostná firma Wordfence. Týka sa ôsmich pluginov od ExtendThemes s celkovo približne 225 000 inštaláciami. Wordfence sa o ňom dozvedela 6. decembra 2026 po upozornení od Théophile Bellintani z oblasti bezpečnostného výskumu.

Pluginy pravidelne sťahujú propagačné oznámenia zo serverov dodávateľa a zobrazujú ich na nástenke WordPressu. Niekto získal kontrolu nad týmto obsahom. "The attackers did not modify plugin source code on WordPress.org," uviedla podľa The Hacker News firma Wordfence, teda útočníci zdrojový kód pluginov na WordPress.org neupravili.

## Ako útok funguje

Postihnuté pluginy majú spoločnú chybu typu cross-site scripting: neescapujú pole "message" v stiahnutých oznámeniach. "An attacker who can alter a vendor notification feed can inject arbitrary web scripts into wp-admin pages," uvádza sa v texte, ktorého autorom je Alex Thomas z Wordfence, teda kto vie upraviť kanál notifikácií dodávateľa, môže do stránok wp-admin vložiť ľubovoľný skript.

Presne to sa stalo. Kubio AI Page Builder, SiteLeads a dva pluginy iConvert sťahujú oznámenia z kubiobuilder[.]com, kým Colibri Page Builder, Mesmerize Companion, Materialis Companion a One Page Express Companion používajú extendthemes[.]com. Štyri staršie pluginy sťahujú kanál cez nešifrované HTTP, takže oznámenie by mohol podstrčiť aj útočník na sieťovej trase. Doteraz potvrdené škodlivé oznámenie sa spúšťa iba v Kubio.

Otrávené oznámenie obsahuje neviditeľný, zámerne poškodený obrázok. Jeho obsluha chyby načíta JavaScript z riadiaceho servera kiingxross[.]com, ktorý sa potom spustí v prehliadači každého prihláseného administrátora, ktorý oznámenie uvidí. Skript overí, či je web už infikovaný, a ak nie, spustí súčasne dva reťazce:

- Vytvorí viditeľný administrátorský účet so 16-znakovým heslom a údaje pošle útočníkovi.
- Nainštaluje falošný neaktívny plugin "WP Object Cache Extension", vytvorí druhého administrátora s menom, ktoré sa tvári ako "support" alebo "backup", a zapíše must-use plugin do `wp-content/mu-plugins/`. Tento súbor skryje druhý účet zo zoznamov používateľov, zníži zobrazovaný počet používateľov o jeden a odstráni účet zo zoznamu administrátorov, ktorý si ukladá Wordfence.

"The initial delivery required no change to the affected plugin's files and no plugin update," stojí v analýze Wordfence, teda prvotné doručenie si nevyžadovalo zmenu súborov pluginu ani jeho aktualizáciu. Podľa Wordfence škodlivé záznamy v kanáli ukazujú, že útočník obsah ovládal, nie však to, ako kontrolu získal.

## Doterajšia reakcia

Wordfence 6. decembra upozornila ExtendThemes aj tím pluginov WordPress.org. Správy sa líšia v rozsahu stiahnutia: podľa BleepingComputer boli z katalógu WordPress.org odstránené všetkých osem pluginov, podľa The Hacker News bolo sťahovanie šiestich z nich dočasne pozastavené do preverenia. ExtendThemes vydala Kubio 2.9.5.1 s opravou vzdialených notifikácií, aktuálna verzia Kubio je 2.9.6. V čase správy BleepingComputer sa dodávateľ verejne nevyjadril a nepotvrdil odstránenie škodlivých oznámení.

Postihnuté sú verzie Kubio AI Page Builder 2.9.5 a staršie, Colibri Page Builder 1.0.392 a staršie, Mesmerize Companion 1.6.179 a staršie, One Page Express Companion 1.6.55 a staršie, Materialis Companion 1.3.61 a staršie, SiteLeads 1.3.0 a staršie, iConvert Email Marketer 1.2.1 a staršie a iConvert Promoter 1.3.0 a staršie.

## Čo to znamená pre vašu firmu

Tento útok obchádza ochranu, na ktorú sa spolieha veľa majiteľov webov. Podľa Wordfence by ho samotné sledovanie integrity súborov pluginu nezachytilo, pretože sa v plugine nič nezmenilo. Rovnaké riziko nesie každý plugin, ktorý v administrácii zobrazuje vzdialený obsah bez escapovania.

Ak váš web používa niektorý z ôsmich pluginov, skontrolujte ho hneď:

- Hľadajte administrátorské účty, ktoré nepoznáte, vrátane účtov s menami typu "support" alebo "backup".
- Vyhľadajte plugin "WP Object Cache Extension" a súbory v `wp-content/mu-plugins/` s názvom `class-wp-query-filter`, `wp-session-handler`, `class-wp-cache` alebo `wp-core-utils`, za ktorým nasleduje šesť hexadecimálnych znakov.
- V prístupových logoch skontrolujte požiadavky s chybou 404 na `/wp-admin/x`, ktoré vytvára poškodený obrázok.
- Odstráňte všetko škodlivé, zmeňte všetky administrátorské heslá, ukončite aktívne relácie a aktualizujte na opravené verzie pluginov.

Keďže skrytý účet zmizne aj zo zoznamu administrátorov vo Wordfence, oplatí sa používateľov skontrolovať nielen na nástenke, ale aj priamo v databáze.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/extendthemes-supply-chain-attack-creates-rogue-wordpress-admins/), [The Hacker News](https://thehackernews.com/2026/12/hackers-poison-wordpress-plugin.html)
