---
title: "Tessera turns inexpensive ESP32 touch screens into Home Assistant control panels"
description: "The open source project lets you design smart home panels by dragging tiles. It runs on screens from 2.8 to 10.1 inches and needs neither YAML nor MQTT."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 single-board computer"
coverCredit: "Photo: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-news, maker, home-assistant, esp32]
date: 2026-12-27 07:01
image: /articles/home-assistant-esp-touch-screens/share.jpg
---

Tessera is an open source project that turns ESP32 touch screens into wall or desk panels for Home Assistant, the popular smart home platform. Developed by Max Gramser, it supports displays from 2.8 to 10.1 inches. You arrange the controls in a visual editor, without writing YAML configuration files or setting up an MQTT server.

CNX Software described the project in detail on November 23. The code is on GitHub under the AGPL-3.0 license.

## How it works

Tessera has two parts. One is the firmware that runs on the screen. It is built on ESPHome, the common system for connecting small devices to Home Assistant, and draws its interface with the LVGL graphics library.

The other is Tessera Screen Manager, which runs inside Home Assistant. There you create pages, choose the grid, and set the size, icon and color of each tile. Changes are sent to the screen over Wi-Fi, without installing the firmware again.

## What the panels can show

- switches and other controls for your devices
- sensor readings, energy use and history graphs
- camera pictures and doorbell images, with live video on more powerful boards
- information from online services, such as air quality, waste collection and public transport

Boards with a microphone and speaker can also work with Home Assistant's voice control. The interface has been translated into 10 languages, including Hungarian. Slovak is not on the list.

## Choosing a screen

The list of supported boards is long, but many entries are marked as experimental or new. Six models are described as established. The project puts their success rate at close to 90 percent, so even with these there is some chance of trouble.

Three are recommended:

- **Guition 4 inch:** 480 x 480 pixels, tested by more than 3,000 users according to the project
- **Guition 10.1 inch:** 1280 x 800 pixels, with live camera view
- **reTerminal D1001, 8 inch:** 1280 x 800 pixels, with a speaker and live camera view

The 2.8-inch board known as CYD is the smallest option, with a resolution of 320 x 240 pixels.

## Installation

You add the project's repository to Home Assistant, because Tessera is not in the standard app store. Then you connect the screen by USB, select the model in a wizard and give it a name. After installation it joins your Wi-Fi network and appears in the editor.

Some models have 3D-printable stands.

## What it means for you

A dedicated panel is handy for family members who do not want to open an app to turn off a light. It is also a cheaper route to try than placing a tablet on every wall, though you should compare current prices.

Buy one of the established models first and check the exact version number, since similar boards can contain different parts. Think about where you mount it as well. Anyone who can touch the screen can operate what is on it, so leave door locks and alarms off a panel in a hallway or near an entrance.

Sources: [GitHub](https://github.com/MaxGramser/homeassistant_espscreen), [CNX Software](https://www.cnx-software.com/2026/11/23/tessera-open-source-dashboard-for-home-assistant-runs-on-esp32-touchscreen-devkits/)
