---
title: "Vyšiel X.Org Server 26.1, prvé veľké vydanie po piatich rokoch, deň po XWayland 26.1"
description: "Nový X server prechádza z Autotools na Meson, ruší podporu klientov s opačným poradím bajtov a XWayland 26.1 odstraňuje EGLStream."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, open-source, x11, wayland]
date: 2026-12-18 07:32
image: /articles/xorg-server-26-1-released/share-sk.jpg
---

Dňa 16. decembra vyšiel X.Org Server 26.1, prvé veľké vydanie klasického zobrazovacieho servera X11 po piatich rokoch, informuje Phoronix. Vydanie viedol Alan Coopersmith z Oracle, ktorý okrem iného spravuje X11 na Solarise. V ten istý deň vyšiel aj XWayland 26.1, vrstva kompatibility na spúšťanie aplikácií X11 na desktopoch s Waylandom, pre ktorú je to prvé vydanie s novými funkciami po dvoch rokoch.

## Dlhá prestávka

Vývoj X servera sa spomalil, keďže linuxové desktopy sa presúvajú k Waylandu, a päť rokov nevyšla nová veľká verzia. Kandidáti na vydanie 26.1 začali vychádzať v auguste a finálna verzia prišla v polovici decembra.

## Čo prináša X.Org Server 26.1

Podľa Phoronixu ide najmä o tieto zmeny:

- Systém zostavovania prechádza úplne na Meson a stará podpora Autoconf a Automake končí.
- Odstraňujú sa niektoré staršie funkcie vrátane podpory klientov s opačným poradím bajtov, teda klientov bežiacich na stroji s iným poradím bajtov než server.
- Ďalšie bezpečnostné spevnenie.
- Podpora udalosti DPMSInfoNotify zo špecifikácie DPMS 1.2 pre správu napájania displejov.
- Platforma DRM pre systémy BSD.
- Logy používateľov bez práv root sa predvolene ukladajú do $XDG_STATE_HOME/xorg.
- Xvfb, virtuálny framebuffer server na testovanie bez monitora, podporuje viac CRTC a až 13 tlačidiel myši.
- Lepšie pokrytie testami.

Vydanie bolo ohlásené v e-mailovej konferencii xorg-announce.

## XWayland 26.1

XWayland 26.1 ohlásil Olivier Fourdan a ide o prvé vydanie s novými funkciami od XWayland 24.1 spred dvoch rokov. Hlavné novinky:

- Most pre schránku a primárny výber, takže kopírovanie a vkladanie funguje medzi rootful XWayland a zvyškom desktopu Wayland.
- Zmeny v RandR, ktoré uprednostňujú natívne režimy až po fyzické rozlíšenie a zohľadňujú emulované režimy.
- Podpora viacerých pracovísk cez XI2, ktorá zrkadlí pracoviská Waylandu a ich zariadenia do hierarchie X Input 2.
- Podpora protokolov wl_fixes a xdg-system-bell.
- Odstránenie podpory EGLStream. Phoronix k tomu poznamenáva, že NVIDIA z tohto vlaku našťastie už vystúpila.

XWayland mení aj bezpečnostnú politiku. Bežné pády servera, chyby typu odmietnutie služby a chyby spojené s hardvérom, ktorý nedodržiava špecifikácie, už nepovažuje za bezpečnostné problémy.

## Čo to znamená pre vás

- Väčšina používateľov desktopu dostane nové vydania cez bežné aktualizácie svojej distribúcie.
- Odstránenie EGLStream by súčasným systémom s NVIDIA nemalo uškodiť, pretože podľa Phoronixu sa NVIDIA naň už nespolieha.
- Vývojári a CI systémy, ktoré používajú Xvfb, získavajú podporu viacerých CRTC, čo pomáha pri testoch s viacerými monitormi.
- Správcovia balíkov, ktorí ešte zostavovali xorg-server cez Autotools, musia prejsť na Meson.
- Kto sa spoliehal na klientov X s opačným poradím bajtov, napríklad v prostredí so zmiešanými architektúrami, by mal pred aktualizáciou testovať.

## Čo bude ďalej

Distribúcie prevezmú obe vydania v ďalších cykloch aktualizácií. Vývoj servera X11 sa naďalej sústreďuje najmä na údržbu a väčšina noviniek pre desktop vzniká na strane Waylandu.

Zdroj: [Phoronix: X.Org Server 26.1](https://www.phoronix.com/news/X.Org-Server-26.1), [Phoronix: XWayland 26.1](https://www.phoronix.com/news/XWayland-26.1-Released), [xorg-announce](https://lists.x.org/archives/xorg-announce/2026-December/003775.html)
