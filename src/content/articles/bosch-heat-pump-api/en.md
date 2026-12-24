---
title: "Bosch opens its heat pumps to home automation with official local and web APIs"
description: "Bosch lists two official APIs for heat pump owners, one local and read-only, one over the internet with control. The web version is due in early 2027."
cover: "/images/library/lib-energy-solar/cover.webp"
coverAlt: "Ground-mounted solar panels"
coverCredit: "Photo: Grendelkhan / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Ground_mounted_solar_panels.gk.jpg"
tags: [it-news, smart-home, energy]
date: 2026-12-24 07:04
image: /articles/bosch-heat-pump-api/share.jpg
---

Bosch Home Comfort is giving heat pump owners official ways to connect their system to their own software. Its developer portal lists two programming interfaces for private users, the Open Local API and the Open Web API. The local one only reads data. The web version can also change settings, and Bosch's interface overview gives early 2027 for its availability.

## Two interfaces for owners

**Open Local API.** It reads system data over the home network and works without the internet. Bosch lists it for heat generators with a K40 RF or K21 gateway or the EasyControl CT200 controller. It has no ongoing costs, and the documentation is on GitHub.

**Open Web API.** It works over the internet as a REST API, with both read and write access. Bosch names Home Assistant as an example of where it can be used. It covers Bosch heat pumps with the K40 RF gateway and is free for end users.

The portal limits the web version to non-commercial use and 1,000 calls per day. That is about one call every minute and a half around the clock. It is enough for a dashboard or for scheduled control, but not for readings every few seconds.

Support for the web API runs through community discussions on GitHub, so do not expect a classic helpdesk.

## Other options

EEBus is also on the list for end customers. It is an energy management protocol that can limit a heat pump's power draw, report its consumption and help it use more of a home's own solar power. In the overview, power limiting is tied to the German rules in section 14a of the energy act.

Matter support is narrower than the name suggests. The overview lists three air purifiers and the Climate 7000i air conditioner, and no heat pumps.

## Professional versions

Installers and platform operators get separate interfaces:

- **Partner Web API** for managing customers' heat pumps and boilers remotely, with ongoing costs and annual fees
- **Partner Local API** for energy management without the public internet, with no ongoing costs
- **KNX** for building automation, available from September 2026 with an extra module
- **Modbus RTU** for links to solar systems and dynamic tariffs, planned from April 2027, also with a module

## Why this matters

Home Assistant users have already built their own integrations for Bosch and Buderus heating, and several are discussed on the project's community forum. An official interface has documentation and a stated scope, so an owner depends less on unofficial solutions.

There is a clear limit, though. The local interface that works without the internet cannot control anything. Anyone who wants to change settings through the open APIs needs the web version, and with it a working connection and Bosch's servers.

## What it means for you

If you own a Bosch heat pump, first find out which gateway it has. K40 RF gives you the most options. Then use the compatibility list on the developer portal to check your exact model.

If you only want to see temperatures and consumption, the local API is the simpler choice. If you want to move heating to cheaper hours or to times with solar power, wait for the web API, and keep a safe fallback setting for when the internet is down.

If you are buying a new heat pump, ask for the gateway type and the supported interfaces in writing.

Sources: [Bosch Home Comfort Developer Portal](https://developer.bosch-homecomfortgroup.com/), [Bosch Home Comfort interfaces](https://www.bosch-homecomfort.com/global/en/interfaces/)
