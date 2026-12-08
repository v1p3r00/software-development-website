---
title: "Zverejnili exploit na kritickú chybu v AD CS umožňujúcu prevzatie domény"
description: "CVE-2026-54121 je chyba zvýšenia oprávnení v Active Directory Certificate Services."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti]
date: 2026-07-27 15:15
---

Zverejnený bol proof-of-concept exploit pre Certighost, zraniteľnosť v certifikačných službách Microsoft Active Directory (AD CS), ktorá môže ľubovoľnému používateľovi domény umožniť prevziať celú doménu Windows. Help Net Security 27. júla 2026 informoval, že kód pre CVE-2026-54121 je už na GitHube. Microsoft chybu opravil 14. júla 2026 v júlových aktualizáciách.

## Chyba

CVE-2026-54121 je chyba nesprávnej autorizácie so skóre CVSS 8,8. Týka sa viacerých verzií Windows 10 a Windows Server s AD CS, teda služby Windows, ktorá v rámci organizácie vydáva digitálne certifikáty. Podľa Microsoftu môže overená útočná strana zmanipulovať atribúty v žiadosti o certifikát a získať od AD CS certifikát, ktorý jej nepatrí.

Chybu našli Aniq Fakhrul a Muhammad Ali a v máji 2026 ju nahlásili Microsoftu. Proof of concept je zverejnený v repozitári aniqfakhrul/CVE-2026-54121 na GitHube.

## Ako útok funguje

Útočná strana potrebuje prístup k sieti a bežný doménový účet. Útok zneužíva záložné vyhľadávanie v procese registrácie certifikačnej autority, takzvaný „chase“. Toto vyhľadávanie riadia dva atribúty žiadosti, cdc (klientsky radič domény) a rmd (vzdialená doména). Útočná strana nasmeruje certifikačnú autoritu na počítač pod vlastnou kontrolou.

Ten prejde kontrolami, pretože predvolene môže každý používateľ domény vytvoriť až desať počítačových účtov (nastavenie ms-DS-MachineAccountQuota) a takýto účet je platným objektom domény. Útočná strana potom dostane certifikát, ktorým sa môže overiť ako radič domény. S ním cez PKINIT získa poverenia Kerberos a pomocou DCSync vytiahne tajomstvo účtu krbtgt. To dáva úplnú kontrolu nad doménou.

## Aké je to vážne

Microsoft pri vydaní opravy hodnotil zneužitie ako „menej pravdepodobné“. Pri verejne dostupnom proof of concept sa toto hodnotenie môže zmeniť. Help Net Security zatiaľ neinformoval o známych útokoch v praxi. AD CS bol v posledných rokoch častým terčom útočníkov aj penetračných testerov, pretože chyby a zlé nastavenia v ňom často vedú priamo k právam správcu domény.

## Čo robiť

- Nainštalovať júlovú aktualizáciu Microsoftu z roku 2026. Tá pred vyhľadávaním overí cieľ chase.
- Ak aktualizáciu nemožno nainštalovať hneď, zraniteľnú cestu možno vypnúť. Podľa autorov výskumu je cdc chase voliteľná záložná funkcia. Príkaz je `certutil -setreg policy\EditFlags -EDITF_ENABLECHASECLIENTDC` a potom `Restart-Service CertSvc -Force`.
- Zvážiť zníženie ms-DS-MachineAccountQuota na nulu, aby bežní používatelia nemohli vytvárať počítačové účty.

Písali o tom aj [BleepingComputer](https://www.bleepingcomputer.com/news/security/new-certighost-poc-exploit-lets-attackers-hijack-windows-domains/amp/).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/07/27/certighost-cve-2026-54121-poc-exploit-released/), 27. júla 2026
