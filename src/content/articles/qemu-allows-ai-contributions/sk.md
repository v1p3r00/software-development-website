---
title: "QEMU ruší zákaz kódu písaného s pomocou AI a zužuje, čo považuje za bezpečnostnú chybu"
description: "Open source emulátor po novom prijíma obmedzenú a označenú pomoc LLM. Pre záplavu hlásení chýb zároveň vyraďuje viaceré časti z bezpečnostnej hranice."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, open source, umelá inteligencia]
date: 2026-12-10 07:17
---

QEMU, open source emulátor a virtualizačný nástroj, na ktorom stojí veľká časť virtualizácie v Linuxe, zmiernil zákaz príspevkov s obsahom generovaným umelou inteligenciou. Commit správcu Paola Bonziniho, ktorý posúdili Eric Blake a Peter Maydell, nahrádza plošný zákaz pravidlami, ktoré povoľujú obmedzené a označené používanie veľkých jazykových modelov. Phoronix o zmene informoval 7. decembra spolu s ďalším rozhodnutím, ktoré zužuje okruh chýb, ktoré projekt považuje za bezpečnostné zraniteľnosti.

## Od plošného zákazu k zásade "lepšie, nie rýchlejšie"

QEMU v polovici roka 2025 zaviedol pravidlo o pôvode kódu, ktoré odmietalo každý príspevok, pri ktorom sa predpokladalo, že obsahuje obsah generovaný AI alebo z neho vychádza. Bonzini prvýkrát navrhol zmiernenie koncom mája 2026 a finálna verzia bola teraz začlenená. Podľa správy commitu sa plošný zákaz ľahko udržiaval, kým výstup LLM bol sám osebe len zriedka použiteľný. So zlepšovaním nástrojov sa však čoraz ťažšie zdôvodňoval aj presadzoval. Text tiež pripomína, že iné projekty zvolili prístupy od úplného zákazu po obmedzené použitie, napríklad GCC, a nové pravidlá QEMU idú o niečo ďalej než tie v GCC.

Hlavná zásada nového textu znie: "LLMs are allowed as a tool to write *better*, not *faster*." Teda LLM môžu slúžiť na to, aby kód bol lepší, nie aby vznikol rýchlejšie. V praxi to znamená:

- Pomoc v pozadí, napríklad dopĺňanie kódu, revízia alebo vysvetľovanie, nemusí byť označená.
- Malé opravy chýb s pomocou LLM, zhruba do 10 riadkov, sú povolené s označením.
- Testy, šablónový kód, prevzatý kód a nástroje na mechanické zmeny sú v rámci väčších patchov spravidla v poriadku. Netriviálne funkčné zmeny treba označiť.
- Veľké príspevky, v ktorých LLM píše značnú časť funkčného kódu, zatiaľ prijímané nie sú. Rozhodnutie o nich bolo odložené.

Označuje sa novým riadkom "AI-used-for:" pred Signed-off-by s hodnotami ako code, tests alebo docs. Prispievatelia nesmú uvádzať model ani nástroj, neprikladajú prompty a nesmú používať riadky Assisted-by, Co-authored-by či Generated-by. Skript checkpatch.pl projektu teraz upozorní na iné spôsoby, ako pripísať zásluhy AI agentovi.

Niektoré oblasti zostávajú výhradne ľudské. Sprievodné listy, správy commitov, odpovede recenzentom a popisy chýb musia písať ľudia, ľahká jazyková úprava s AI je povolená. Zakázané je používať LLM na takzvanú clean-room reimplementáciu kódu pod licenciou nezlučiteľnou s GPLv2 alebo novšou. Pravidlá zdôrazňujú aj to, že používanie AI nič nemení na požiadavkách Developer Certificate of Origin. Signed-off-by znamená, že autor preberá zodpovednosť za celý obsah patchu. Aktualizovaný bol aj súbor AGENTS.md v repozitári, aby programovací agenti pripomínali ľuďom povinnosť označenia a sami pridávali príslušný riadok.

## Užšia bezpečnostná hranica

Druhá zmena reaguje na rastúcu záplavu hlásení chýb. Podľa Phoronixu projekt len ťažko drží krok, článok ukázal aj graf rastúceho počtu chýb. Nové pravidlá pre príspevky dodávajú, že hlásenia z fuzzerov alebo z hľadania chýb s pomocou LLM musí pred odoslaním skontrolovať človek a s maintainermi musí komunikovať tiež človek.

QEMU navyše prestane považovať každý pád, zlyhanie assertion či pretečenie bufferu za bezpečnostnú zraniteľnosť. Chyba musí byť pri virtualizácii zneužiteľná tak, aby prelomila izoláciu hosťa. Podľa príspevku vývojára Red Hatu Daniela P. Berrangého sú teraz mimo bezpečnostnej hranice emulátor TCG, akcelerátor MSHV a niektoré ďalšie akcelerátory, celý kód VirtIO GPU a USB radiče okrem XHCI. K VirtIO GPU Berrangé uviedol, že 3D podpora vo VirtIO je zatiaľ príliš zložitá na to, aby mal projekt v jej bezpečnosť dostatočnú dôveru.

## Čo to znamená pre vašu firmu

Firmy, ktoré v produkcii prevádzkujú QEMU a KVM priamo alebo cez nástroje ako libvirt a Proxmox, by si mali svoje konfigurácie porovnať s novou hranicou. Chyby vo vyradených komponentoch sa môžu naďalej opravovať, no nebudú sa riešiť ako bezpečnostné zraniteľnosti. Hosťa s VirtIO GPU alebo starším USB radičom je preto vhodné považovať za menej izolovaného. Tímy, ktoré do QEMU prispievajú, musia prejsť na riadok AI-used-for a veľké patche napísané AI zatiaľ neposielať.

Zdroj: [Phoronix](https://www.phoronix.com/news/QEMU-AI-Changes), [QEMU commit na GitHube](https://github.com/qemu/qemu/commit/d16faf691ce428691e691dd700be0bb1f8980b17), [Patchew](https://patchew.org/QEMU/20260528073412.551117-1-pbonzini@redhat.com/)
