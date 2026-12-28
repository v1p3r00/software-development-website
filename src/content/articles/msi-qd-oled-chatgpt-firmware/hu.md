---
title: "ChatGPT-vel készült nem hivatalos firmware hoz rejtett módokat az MSI MPG 322URX OLED monitorra"
description: "Az S23 három villódzáscsökkentő szintet és fényesebb SDR-csúcsokat ad. Egyetlen monitoron próbálták ki, és nincs ellenőrzött visszaút, ha a telepítés elromlik."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gamer monitor tesztábrával"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-hírek, hardware, modding]
date: 2026-12-28 07:19
image: /articles/msi-qd-oled-chatgpt-firmware/share-hu.jpg
---

Az MSI MPG 322URX játékmonitor egyik tulajdonosa nem hivatalos firmware-t készített a kijelzőhöz a ChatGPT és az OpenAI Codex segítségével. Az S23 nevű változat villódzáscsökkentést és jóval fényesebb csúcsfényű SDR-módokat ad. A Wccftech december 27-én írt róla, a bufaritza-pixel néven ismert szerző pedig a GitHubon tette közzé a projektet.

A 322URX 32 hüvelykes, 4K-s, 240 Hz-es QD-OLED monitor, és 2024 decembere óta kapható. Az S23 az MSI saját FW.024-es firmware-ének módosított változata.

## Kevesebb villódzás változó képfrissítésnél

Az OLED monitorok láthatóan villódzhatnak, ha be van kapcsolva a változó képfrissítés (VRR), és ugrál a képkockaszám. Ez főleg sötét jelenetekben zavaró. Az S23 megemeli azt a legkisebb frissítési értéket, amelyet a monitor DisplayPorton elfogad:

- Kikapcsolva: 48-240 Hz
- 1. szint: 60-240 Hz
- 2. szint: 100-240 Hz
- 3. szint: 120-240 Hz

Ha a játék a határ alá esik, a videokártya képkockákat ismételhet, hogy a tartományon belül maradjon. A szerző ezért megjegyzi, hogy a magasabb szint nem mindig jobb. A villódzás csökkenését szemre állapította meg, műszerrel nem mérte.

## Fényesebb csúcsok SDR-ben

A két új mód, a Dynamic és a Dynamic High olyan panelparancsokat használ, amelyeket az MSI rendesen a HDR-nek tart fenn. A szerző egy telefon fényérzékelőjével mért. Ha a képernyő 5%-a volt fehér, az alapmód 603, a Dynamic High 1833 luxot adott, vagyis nagyjából a háromszorosát. Teljesen fehér képnél gyakorlatilag nem volt különbség.

Ezek egyetlen példányról származó, viszonyító értékek. A nitben mért fényerőt nem mutatják meg, és ezt a szerző is jelzi.

Az S23 ezen kívül finomabb szín- és gammabeállításokat, több joystick-gyorsparancsot és egy kísérleti módot is ad, amely egyenletesebbé teszi a sarkok fényerejét.

## Mit végzett az AI

A ChatGPT és a Codex a firmware visszafejtésében, a módosítások megírásában és a gépen kívüli tesztelésben segített. A szerző szerint a képfeldolgozó kód nagy része már benne volt az MSI firmware-ében, csak a felhasználók nem érték el. Új rész főleg a menü, a DisplayPort-profilok, a gyorsparancsok és a beállítások mentése. Az első valódi telepítés előtt 61 tesztcsomag futott le.

Néhány napon belül ez a második ilyen eset. December 26-án [egy Gigabyte OLED monitorról](/hu/articles/gigabyte-oled-ai-firmware/) írtunk, amelynek tulajdonosa egy másik AI-modellel tett elérhetővé egy letiltott fényerő-kapcsolót.

## A kockázatok

A projekt oldala nyíltan ír róluk. Figyelmeztet, hogy egy sikertelen telepítés után a monitor használhatatlan lehet, és közli, hogy a visszaállítást és az USB-s helyreállítást a szerző nem próbálta ki.

- A firmware-t egy monitoron, csak DisplayPorton tesztelték. A HDMI és az USB-C működése nincs ellenőrizve.
- Nem tudni, hogyan hatnak a kísérleti módok a panel kopására és a beégésre.
- Az MSI nem hagyta jóvá, és a garanciát is érintheti.
- Kizárólag az MPG 322URX QD-OLED modellhez való. Hasonló típusra, például a 321URX-re nem szabad telepíteni.

## Mit jelent ez neked

Ha zavar a VRR villódzása, kezdd a veszélytelen megoldásokkal. Korlátozd a képkockaszámot egy stabil értékre, állíts be szűkebb VRR-tartományt a videokártya driverében, ha engedi, vagy kapcsold ki a VRR-t azokban a játékokban, ahol villódzást látsz. Nézd meg azt is, van-e újabb hivatalos firmware az MSI-től.

Az S23 telepítése csak annak való, aki el tudja fogadni, hogy a monitor tönkremehet. A többieknek az a hasznosabb hír, hogy a hardver többre képes, mint amennyit a menüje mutat. Érdemes az MSI-től hivatalos változatot kérni ezekből a beállításokból.

Források: [Wccftech](https://wccftech.com/modder-uses-chatgpt-codex-to-unlock-hidden-msi-qd-oled-monitor-features-tripling-sdr-highlight-brightness-reducing-vrr-flicker/), [MPG-322URX-S23 a GitHubon](https://github.com/bufaritza-pixel/MPG-322URX-S23)
