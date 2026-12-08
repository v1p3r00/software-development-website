---
title: "systemd 263-rc2 prináša zmenu pre zariadenia Thunderbolt a USB4"
description: "Cyklus 263 pridáva aj prvé programy v Ruste, sprostredkovateľa pseudo TTY a nástroj systemd-manifest."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, open source]
date: 2026-12-05 06:15
---

Druhý kandidát na vydanie systemd 263, zverejnený 4. decembra 2026, prináša zmenu, vďaka ktorej zariadenia Thunderbolt a USB4 fungujú už skôr počas štartu systému. Phoronix o vydaní informoval v ten istý deň v článku s podpisom Michael Larabel. Prvý kandidát vyšiel koncom novembra.

## Zariadenia Thunderbolt v initrd

Zariadenia Thunderbolt a USB4 môžu priamo pristupovať k systémovej pamäti, preto Linux dlho vyžaduje ich autorizáciu pred použitím, ako ochranu pred útokmi cez škodlivé periférie. Na väčšine desktopov to zabezpečuje démon boltd. Problémom je načasovanie: boltd sa spustí až po štarte celého systému. V initrd, malom prostredí raného štartu, nemusí klávesnica alebo disk za dokom Thunderbolt fungovať.

systemd 263-rc2 pridáva predvolené pravidlo, ktoré zariadenia Thunderbolt automaticky autorizuje, keď má systém aktívnu hardvérovú ochranu IOMMU DMA. IOMMU obmedzuje, ku ktorej pamäti sa zariadenie dostane, takže automatická autorizácia sa v tomto prípade považuje za bezpečnú. Pravidlo zodpovedá vlastnému správaniu automatickej autorizácie v boltd.

V praxi tak možno klávesnicou pripojenou cez dok zadať heslo k šifrovaniu disku pri štarte a úložisko pripojené cez USB4 je použiteľné ešte pred spustením hlavného systému.

## Ďalšie zmeny v rc2

Kandidát pridáva Uapi16Manifest do spoločnej databázy MIME. systemd-stub si v hlavičke PE vyhradzuje viac miesta, takže jeden zjednotený obraz jadra (UKI) môže niesť device trees pre viac systémov ARM64 bez prestavby stubu. Automatické rozpoznanie zariadenia TPM2 teraz rešpektuje premennú prostredia $SYSTEMD_TPM2_DEVICE. systemd-vmspawn, nástroj na spúšťanie virtuálnych strojov, nastavuje rodinu produktu na systemd-vmspawn, čo sa zobrazí v /sys/class/dmi/id/product_family.

## Čo prinesie systemd 263

Prvý kandidát priniesol väčšie zmeny cyklu: počiatočnú podporu programov v Ruste, nový experimentálny sprostredkovateľ pseudoterminálov a nový nástroj systemd-manifest. Zavedenie Rustu nadväzuje na širší trend v základnom softvéri Linuxu, kde sa pre nový kód čoraz viac používajú jazyky bezpečné z hľadiska pamäte.

systemd 263 vyjde po skončení fázy kandidátov. Distribúcie ho potom prevezmú podľa vlastných harmonogramov, zvyčajne ako prvé priebežné vydania ako Arch Linux a vývojová vetva Fedory. Stiahnutie a úplný zoznam zmien sú na stránke projektu na GitHube.

Zdroj: [Phoronix](https://www.phoronix.com/news/systemd-263-rc2), 4. decembra 2026
