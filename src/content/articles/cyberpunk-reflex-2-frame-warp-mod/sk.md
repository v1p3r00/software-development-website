---
title: "Mód pre Cyberpunk 2077 pridáva Nvidia Reflex 2 Frame Warp a kombinuje ho s generovaním snímok"
description: "ReShade doplnok od moddera chasmlol prináša Reflex 2 Frame Warp do Cyberpunku 2077 pomocou runtime z The Finals, s experimentálnou podporou DLSS Frame Generation."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Dva monitory, klávesnica a myš na stole v hernej izbe"
coverCredit: "Foto: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-správy, modding, cyberpunk-2077, nvidia]
date: 2026-12-13 07:22
image: /articles/cyberpunk-reflex-2-frame-warp-mod/share-sk.jpg
---

Modder vystupujúci pod menom chasmlol vydal doplnok pre ReShade, ktorý prináša technológiu Nvidia Reflex 2 Frame Warp do hry Cyberpunk 2077, hoci ju hra oficiálne nepodporuje. Mód zverejnený na GitHube používa rovnaký runtime Frame Warp, aký je súčasťou strieľačky The Finals. Portál DSOGaming o vydaní informoval vo štvrtok 11. decembra a Wccftech v sobotu opísal ukážku, v ktorej Frame Warp funguje spolu so šesťnásobným DLSS Frame Generation.

Načasovanie je zaujímavé. Podľa Wccftech Nvidia sprístupnila Reflex 2 v The Finals len zhruba dva dni pred objavením módu.

## Čo robí Frame Warp

Reflex 2 je technológia Nvidie na znižovanie latencie, ktorá podľa firmy dokáže znížiť latenciu PC až o 75 percent. Jej kľúčová časť, Frame Warp, sa zameriava na oneskorenie medzi pohybom myši a otočením kamery na obrazovke. Tesne pred zobrazením posunie snímku podľa najnovšej polohy myši, takže obraz reaguje rýchlejšie, než by umožnilo celé vykresľovanie. Všetko oneskorenie vstupu však neodstraňuje.

V móde pre Cyberpunk zostáva rozhranie hry na mieste a zbraň s rukami hráča sa dajú z efektu vylúčiť. K dispozícii je aj niekoľko ďalších možností:

- Draw Ahead pred každou snímkou pootočí kameru o niečo ďalej, čím sa zníži potrebná deformácia obrazu a môže sa obmedziť rozmazanie na okrajoch.
- Voľba oneskorenia vstupu sleduje, kam myš mierila pred niekoľkými milisekundami, a za cenu o niečo pomalšej odozvy znižuje chyby na okrajoch.
- Dajú sa vložiť extra snímky, ktoré existujúci obraz posúvajú podľa novších pozícií myši pre plynulejšie otáčanie kamery. Nové pohľady na svet nevykresľujú a predvolene sú vypnuté.
- Počítadlo FPS ukazuje snímkovú frekvenciu hry aj počet snímok módu.
- Voľba pohybu umožňuje, aby Frame Warp sledoval aj pohyb hráča, nielen otáčanie myšou. Podľa DSOGaming je prínos malý a funguje len v Cyberpunku.

## Frame Warp s generovaním snímok

Najneobvyklejšou funkciou je experimentálna podpora DLSS Frame Generation. Nvidia uvádza, že Frame Warp nie je s Frame Generation kompatibilný, mód ho však aplikuje aj na generované snímky. Podľa Wccftech sa každá generovaná snímka prispôsobí najnovšej polohe myši.

DSOGaming píše, že s testovanými hernými súbormi sa na RTX 5090 dá dosiahnuť až šesťnásobné Frame Generation, výsledky sa však môžu líšiť a niektoré prvky rozhrania môžu mať slabý dvojitý obraz.

Mód v akcii predviedol používateľ Redditu goodive123. Pri maximálnych nastaveniach s path tracingom bola základná snímková frekvencia okolo 60 FPS a so šesťnásobným Frame Generation približne 360 FPS. Prekrytie zobrazovalo „Latency 0 ms“, Wccftech však upozorňuje, že to neznamená skutočne nulovú celkovú latenciu vstupu. Používateľ opisuje zážitok ako „mimoriadne svižný“, nezávislé meranie latencie však zverejnené nebolo. Nvidia oficiálne odporúča Reflex 2 pri snímkovej frekvencii okolo 70 FPS pre najlepšiu kvalitu obrazu.

## Obmedzenia módu

Doplnok funguje len s kamerou z pohľadu prvej osoby ovládanou myšou. Mierenie ovládačom nepodporuje, v menu nebeží a nefunguje ani tam, kde sa ďalšia poloha kamery nedá predpovedať. DSOGaming uvádza, že Reflex 2 funguje na všetkých grafikách GeForce RTX.

## Čo to znamená pre vás

Ak hráte Cyberpunk 2077 s myšou na karte GeForce RTX, mód je bezplatný spôsob, ako vyskúšať Reflex 2 skôr, než ho Nvidia prinesie do ďalších hier. Režim s generovaním snímok berte ako experimentálny, rátajte s občasnými chybami obrazu a zálohujte si nastavenia ReShade. DSOGaming očakáva, že podobné módy s Reflex 2 sa objavia aj pre ďalšie hry.

Zdroj: [DSOGaming](https://www.dsogaming.com/mods/nvidia-reflex-2-mod-released-for-cyberpunk-2077/), [Wccftech](https://wccftech.com/modder-combines-nvidia-reflex-2-frame-wrap-with-6x-frame-generation-in-cyberpunk-2077/)
