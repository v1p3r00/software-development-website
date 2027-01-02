---
title: "A toy phone bought on Amazon contains a hidden program that could send texts, a hobbyist finds"
description: "The code would report a SIM card's ID to a server and text numbers the server chooses. The toy has no SIM slot or antenna, and there is no sign it sent anything."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Electronics workbench with a soldering station"
coverCredit: "Photo: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-news, reverse-engineering, gadgets]
date: 2027-01-02 07:31
image: /articles/toy-phone-hidden-texting-program/share.jpg
---

A children's toy phone bought on Amazon contains a hidden program written to contact a server and send text messages on its orders, according to a report that Aaddrick Williams published on the aaddrick.com blog on December 31, 2026. The toy itself has no SIM card slot and no antenna, and the author found no evidence that it ever connected to a network or sent anything.

These are the findings of one person, made with the help of the AI model Claude. No other lab has confirmed them so far, and the author says the companies involved were not contacted before publication.

## What the program would do

The toy is sold as "Kids Toys Smartphone", model PH05. It plays 24 games and apps and some children's songs. Inside is a MediaTek MT2503C, a chip made for simple mobile phones. The software on it also comes from the phone world.

Williams copied the full 16 MB of firmware by modifying one of the games so that it wrote the memory to a card. In the code there were two scrambled server names and a program with these steps:

- wait until the device has been switched on for 20 days in total
- if a SIM card is present, contact the server every 10 hours
- report the SIM's ID number, the network and the software version
- accept orders, including a text message with a number and wording chosen by the server

"It's written to report the SIM card's ID number to a server and send text messages the server asks for," the author writes. The counter in this toy stood at about nine days, so the waiting period had not passed.

## How solid the evidence is

The behaviour was observed in an emulator, a simulation of the phone on a computer. The SIM card and the network were replaced by substitutes. Without a simulated SIM the program made no attempt to connect during 60 simulated days.

Text orders worked in the emulator, but the wording came out blank because of a suspected bug. The program has no order to install software or change the firmware.

The author does not know who wrote the code or who put it there. The report contains no evidence that Amazon, the KOKODI and UCIDCI shop brands or the phone makers knew about it. One possible explanation is that the toy maker reused ready-made phone software, but this has not been proven.

## Similar code in real phones

The more serious part concerns devices that do have a SIM slot. Williams searched 32 firmware files from a public archive of simple phones and found both server names in six of them. These cover five models: BLU Z213, Symphony B69, GoTech S631, GoTech C3310 and a counterfeit "Nokia 2660 Flip".

The BLU, Symphony and GoTech versions ran the program in the emulator. In the fake Nokia the sending function is empty. Some versions also contain rules for hiding or reading incoming texts, including the short codes used for logging in.

The files came from an archive and were not checked with the manufacturers. The sample was picked by hand, so six out of 32 says nothing about how common the code is.

The author registered one of the domains, singcong.com, to keep others from taking it over, and left it without a server. Cloudflare's data showed an estimated 36,500 lookups of its server name in the first 17 hours. That suggests some devices may still be looking for it, but it does not show how many.

## What it means for you

If you have this toy at home, the report gives no reason to panic. Without a SIM slot and an antenna it cannot send a text. Williams is letting the child keep it.

If you or an older relative use one of the listed phones, check the bill for premium text messages. Ask the operator to block premium texts, and do not use the phone to receive login codes.

Importers and shops can also take a lesson from this case. Cheap electronics often run software that the seller has never examined. Ask the supplier where the firmware comes from before you put your own brand on the box.

Source: [aaddrick.com](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home)
