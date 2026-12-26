---
title: "Megjelent az Intel Open Image Denoise 3 alfája, már több képkockából dolgozik"
description: "Az ingyenes könyvtár egymást követő képkockák alapján tisztítja a sugárkövetett képet, és háromszorosára is felskálázhatja. Egyelőre XMX-es Intel GPU kell hozzá."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Filmes hallgatók vágnak a munkaállomásaikon"
coverCredit: "Fotó: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-hírek, 3d-graphics, intel]
date: 2026-12-26 07:12
image: /articles/intel-open-image-denoise-3-alpha/share-hu.jpg
---

Kiadta az Open Image Denoise 3.0 első alfa verzióját az Intel. A nyílt forráskódú könyvtár AI-jal távolítja el a zajt a sugárkövetéssel készült képekről. A legfontosabb újdonság az időbeli zajszűrés, amely több képkocka adatait használja, valamint a legfeljebb háromszoros felskálázás. A kiadást az Intelnél dolgozó Attila Áfra jelentette be az X-en, a Wccftech december 24-én írt róla.

https://x.com/attila_afra/status/2135936609841238498

## Mire jó ez a könyvtár

A sugárkövetés a fény útját számolja ki egy 3D-s jelenetben. Ha a renderelő kevés sugárral dolgozik, a kép gyorsan elkészül, de szemcsés lesz. A zajszűrő megbecsüli, milyennek kellene lennie a tiszta képnek, így a grafikus sokkal hamarabb lát használható előnézetet.

Az Open Image Denoise, röviden OIDN, elsősorban olyan professzionális renderelőkhöz készül, mint amilyen a Blenderben is van.

## Mi az újdonság

A korábbi verziók közvetlenül a kész képet számolták ki. A harmadik verzió új neurális hálója szűrőmagokat jósol meg, vagyis azt, hogyan kell a szomszédos képpontokat összevonni.

Az időbeli mód az előző, már megtisztított képkockát, a jelenet mélységét és a tárgyak mozgását is figyelembe veszi. A Wccftech szerint így megmaradnak a finom részletek, és mozgás közben kevésbé villog a kép.

Az alfában két szűrő van valós idejű előnézethez:

- időbeli zajszűrés felskálázással
- térbeli zajszűrés, amely egyetlen képkockán belül dolgozik

A 2026-os Blender-konferencia előadása ugyanilyen, legfeljebb háromszoros felskálázást ígért a Blender beépített renderelőjének, a Cyclesnek az előnézetéhez.

## Az alfa korlátai

Egyelőre mindkét szűrőhöz olyan Intel grafikus chip kell, amelyben van XMX, vagyis AI-számításokra való mátrixegység. Nvidia, AMD vagy Apple grafikával még nem használhatók.

A nyilvános ütemterv szerint ezek a következő lépések:

- **2027. március 31.:** időbeli zajszűrés és felskálázás Intel, Nvidia, AMD és Apple GPU-kon, valamint AMX-FP16-ot ismerő x86-os processzorokon. Ezt most csak az Intel Xeon szerverchipjei tudják, a Granite Rapidstól kezdve.
- **2027. június 30.:** a 3.1-es verzió időbeli zajszűréssel a végső képkockákhoz, ami a kész animációknál fontos.

A Vulkan és a Direct3D 12 támogatása is tervben van. Ezek céldátumok, tehát még csúszhatnak.

## Alternatíva a DLSS és az FSR mellé

A Wccftech az OIDN 3-ban az Nvidia DLSS Ray Reconstruction és az AMD FSR Ray Regeneration lehetséges, hardvermárkától független alternatíváját látja. A lap hozzáteszi, hogy egyelőre nem tudni, képminőségben, sebességben és stabilitásban felér-e velük a játékokban.

A kód a GitHubon, az oidn3 ágban érhető el Apache 2.0 licenccel, amely az üzleti felhasználást is engedi. Az Nvidia vk_oidn projektje Vulkanos változatot kínál a zajszűrőből, a fejlesztője pedig az új kiadásra is át akarja ültetni.

## Mit jelent ez a vállalkozásodnak

Ha a stúdiód termékképeket, építészeti látványterveket vagy animációkat készít, a gyorsabb előnézettel hamarabb juthatsz el a módosítástól az ügyfél jóváhagyásáig. Mivel a könyvtár ingyenes és nyílt, külön költség nélkül kerülhet be olyan programokba, amelyeket már használsz.

Fizetős munkát ne építs az alfára. Ha van megfelelő Intel GPU-d, próbáld ki egy projekt másolatán, különben várd meg a tavaszi verziót. Új videokártya vásárlása előtt nézd meg, melyik zajszűrőt támogatja ma a renderelőd.

Forrás: [Wccftech](https://wccftech.com/intel-open-image-denoise-3-0-alpha-brings-ai-powered-ray-reconstruction-with-amd-and-nvidia-gpu-support-coming-soon/)
