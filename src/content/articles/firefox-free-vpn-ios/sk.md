---
title: "Bezplatná VPN zabudovaná vo Firefoxe prichádza na iPhone a iPad, s 5 GB mesačne a bez účtu"
description: "Mozilla začala zavádzať VPN v prehliadači pre iOS. Chráni len prehliadanie vo Firefoxe a pre obmedzenia WebKitu vypína niekoľko webových funkcií."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, softvér, súkromie]
date: 2026-12-10 07:12
---

Mozilla začala sprístupňovať bezplatnú VPN zabudovanú v prehliadači Firefox aj používateľom iPhonov a iPadov. Verzia pre iOS ponúka 5 GB chráneného prehliadania mesačne a na rozdiel od Firefoxu na počítačoch a Androide nevyžaduje účet Mozilla. O zavádzaní informoval 9. decembra web 9to5Mac. Funkcia prichádza postupne k používateľom v krajinách, kde je služba podporovaná.

## Čím sa verzia pre iOS líši

VPN pokrýva prehliadanie v aplikácii Firefox. Skrýva IP adresu používateľa pred navštívenými stránkami, čo Mozilla prezentuje ako najužitočnejšie na verejnej Wi-Fi. Prevádzku ostatných aplikácií v telefóne nesmeruje. Ochrana celého zariadenia zostáva súčasťou samostatného plateného predplatného Mozilla VPN.

Firefox pridal zabudovanú VPN na počítačoch v marci a na Androide v júli. Pri štarte bola dostupná v štyroch krajinách s mesačným limitom 50 GB a viazaná na účet Mozilla. Odvtedy ju Mozilla rozšírila do desiatok krajín a pridala výber polohy servera. Help Net Security v novembri informoval, že Mozilla na počítačoch a Androide dočasne zrušila limit 50 GB do 31. januára.

Na iOS je ponuka jednoduchšia, ale menšia. Prihlásenie nie je potrebné a limit je 5 GB mesačne. Podľa 9to5Mac Mozilla v nasledujúcich mesiacoch pridá voliteľné prihlásenie, ktoré odomkne vyšší objem dát. Neuviedla, či dosiahne 50 GB dostupných na ostatných platformách.

Mozilla o rozsahu bezplatnej služby hovorí otvorene. Keď začiatkom roka predstavovala mobilnú verziu, opísala ju ako "a limited amount of browser-level protection for free", teda obmedzenú bezplatnú ochranu na úrovni prehliadača. Tých, ktorí chcú chrániť všetky aplikácie v zariadení, odkázala na platenú Mozilla VPN. Vydanie pre iOS toto rozdelenie zachováva: zabudovaná VPN je funkciou prehliadača a ochrana celého zariadenia zostáva doménou plateného produktu. Kto chce len príležitostne skryť IP adresu pri prehliadaní na verejnej sieti, tomu môže zabudovaná verzia stačiť.

## WebKit obmedzuje Firefox

Firefox pre iOS je postavený na jadre WebKit od Apple, čo ovplyvňuje fungovanie VPN. Kým je VPN zapnutá, Firefox vypína viacero funkcií:

- WebRTC, takže videohovory a zdieľanie obrazovky v prehliadači nemusia fungovať.
- WebTransport, ktorý využívajú niektoré hry pre viacerých hráčov a priebežne aktualizované stránky.
- Predbežné načítanie DNS, takže niektoré stránky sa môžu načítavať o niečo pomalšie.
- Prihlasovanie cez passkey naprieč stránkami na dotknutých weboch.

Mozilla uvádza, že bude priebežne aktualizovať dokumentáciu podpory a obmedzenia sa môžu zmeniť, keď "Apple addresses the underlying WebKit limitations", teda keď Apple vyrieši obmedzenia samotného WebKitu. Termín neuviedla.

Spustením na iOS je funkcia do roka dostupná na všetkých hlavných platformách Firefoxu. Mozilla argumentuje tým, že tejto VPN možno dôverovať viac než mnohým bezplatným VPN aplikáciám, pretože Firefox nepredáva údaje o prehliadaní a nevkladá do prevádzky reklamy. Firma to zdôrazňovala už pri prvom uvedení funkcie.

## Čo to znamená pre vašu firmu

Pre firmy je táto funkcia najmä otázkou pravidiel. Zamestnanci, ktorí na firemných iPhonoch používajú Firefox, si teraz môžu jedným ťuknutím a bez účtu zapnúť VPN, čím sa zmení IP adresa, ktorú vidia weby aj interné služby. To môže narušiť zoznamy povolených IP adries, kontroly polohy a monitorovanie siete, a funguje to nezávisle od firemnej VPN či profilu správy mobilných zariadení. IT tímy, ktoré spravujú zariadenia s iOS, by mali overiť, či ich pravidlá pokrývajú aj VPN na úrovni prehliadača. Malým firmám bez vlastnej VPN ponúka bezplatná úroveň základnú ochranu pri prehliadaní na hotelovej či kaviarenskej Wi-Fi, no limit 5 GB a vypnuté WebRTC ju robia nevhodnou na videohovory alebo intenzívne každodenné používanie.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/08/firefox-expands-its-free-built-in-vpn-to-ios-no-account-required/), [Mozilla Support](https://support.mozilla.org/en-US/kb/mobile-ios-vpn), [Help Net Security](https://helpnetsecurity.com/2026/11/10/firefox-free-vpn-data)
