---
title: "Ubuntu odstránil dva koreňové certifikáty, ktoré overovali eMudhra"
description: "Aktualizácia ca-certificates prišla spolu s opravami chyby php2shell."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, bezpečnosť]
date: 2026-10-22 01:45
---

Canonical vydal pre Ubuntu bezpečnostné aktualizácie, ktoré opravujú zraniteľnosti php2shell v PHP a odstraňujú dva koreňové certifikáty spojené s napadnutou certifikačnou autoritou eMudhra. OMG! Ubuntu o opravách informoval 21. októbra 2026 a Canonical zmenu certifikátov vysvetlil v [blogovom príspevku](https://ubuntu.com//blog/emudhra-ca-compromise-fixes-available).

## php2shell

php2shell je názov dvoch zraniteľností, CVE-2026-109618 a CVE-2026-109619. Útočník cez ne mohol zo siete bez prihlásenia spustiť kód prostredníctvom akejkoľvek aplikácie v PHP. Ich skóre CVSS 4.0 je 9,2 z 10, čo sa považuje za kritické. PHP poháňa veľkú časť webu, podľa W3Techs približne 70 % webových stránok, a Cloudflare podľa vlastných slov zaznamenal útoky na tieto chyby. Viaceré weby vrátane projektu SuperTuxKart preventívne vypli servery.

Desktopové systémy Ubuntu nie sú priamo zasiahnuté, pretože PHP nie je predvolene nainštalované. Zasiahnuté sú všetky verzie Ubuntu s PHP 5 alebo novším. Opravy sú dostupné pre všetky podporované vydania od Ubuntu 14.04 LTS po 26.04 LTS a pre Ubuntu 26.10. Pri 14.04, 16.04 a 18.04 LTS je potrebné Ubuntu Pro.

## Certifikáty eMudhra

eMudhra je indická certifikačná autorita, teda firma, ktorá vydáva certifikáty, ktorými webové stránky preukazujú svoju identitu. OMG! Ubuntu opisuje kompromitáciu kľúča vo firme. Ukradnutý kľúč by útočníkom umožnil vytvárať falošné bezpečnostné certifikáty pre weby a vydávať sa za legitímne servery. Google, Apple a Mozilla dotknuté certifikáty zablokovali 17. októbra.

Balík `ca-certificates` v Ubuntu, systémový zoznam dôveryhodných koreňových certifikátov, teraz vypúšťa dva koreňové certifikáty, ktoré za eMudhrou stáli. Je to dôležité pre nástroje ako `curl` a `wget`, ktoré namiesto vlastného zoznamu používajú systémový. Prehliadače ako Firefox a Chrome majú vlastné úložiská certifikátov a dostali vlastné opravy.

## Ako aktualizovať

- na desktope otvorte Aktualizátor softvéru a nainštalujte dostupné aktualizácie
- na serveroch spustite `sudo apt update && sudo apt upgrade`
- ak nie je možný úplný reštart, reštartujte každú aplikáciu alebo službu, ktorá používa PHP

Systémy bez PHP aktualizáciu PHP nedostanú, no `ca-certificates` je nainštalovaný na každom systéme Ubuntu a opravu certifikátov dostane.

## Prečo je to dôležité

Oba problémy zasahujú základnú infraštruktúru. Chyba vzdialeného spustenia kódu v PHP ohrozuje množstvo webových serverov a napadnutá certifikačná autorita podkopáva dôveru, na ktorej stoja šifrované spojenia. Pre správcov je najbezpečnejšie obe aktualizácie rýchlo nainštalovať a overiť, že sa služby s PHP reštartovali.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-php2shell-emudhra-security-fixes), 22. októbra 2026
