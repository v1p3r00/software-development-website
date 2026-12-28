---
title: "Roughly Here estimates where you are from network delay, without GPS or IP lookup"
description: "The website times how fast public servers answer your browser and draws the result on a 3D globe. It is also a simple way to look at where a VPN really exits."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Internal components of a wireless router"
coverCredit: "Photo: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-news, web, privacy]
date: 2026-12-28 07:21
image: /articles/roughly-here-latency-location/share.jpg
---

A website called Roughly Here estimates your location from network delay alone. It does not ask for GPS access and says that it does not look up your IP address. The page names Gage Berghoff as its author, and Tom's Hardware has covered it as a possible way to test VPN locations.

The site measures how long public servers around the world take to answer your browser. It turns those times into distances and shows the result on an interactive 3D globe, with rings and undersea cables.

## How delay becomes distance

Light travels through optical fibre at about 200,000 kilometres per second, roughly two thirds of its speed in empty space. A signal has to go to the server and come back. One millisecond of measured delay therefore means that the server can be at most about 100 kilometres away.

If a server in Vienna answers in 5 milliseconds, you are within about 500 kilometres of it. Add a second and a third server, and the circles around them overlap in a smaller area. That overlap is the estimate.

The method gives a limit and not an exact point. Cables do not run in straight lines, and routers, Wi-Fi and busy networks all add time. Extra delay makes you look farther away than you are. It can never make you look closer, because nothing travels faster than light.

## How accurate it is

The site itself promises only a rough result and gives no error figures. A similar experiment shows what to expect. In December 2025 a developer at Globalping, a network of more than 3,000 measuring points, built a tool that locates an IP address by delay.

It was "extremely accurate" at the level of continents, the developer wrote. City results were weak and pointed only to the nearest large network hub. In areas with few measuring points the method can fail completely.

## Why VPN users may care

A VPN changes your IP address, so ordinary location services believe the country that belongs to that address. Delay is harder to fake. Your data still has to travel to the VPN server and back, and that takes time.

This can reveal two things. When a VPN is on, the measured times start from the exit server, so the estimate should land near the advertised country. If it does not, the server may stand somewhere else. In the Globalping test, a NordVPN address listed as the Bahamas turned out to be in Miami. Some providers openly offer such virtual locations.

The result does not tell you whether a VPN is safe or keeps no records. It only says something about distance.

## What it means for you

The site is a good reminder that refusing the location request in your browser does not hide everything. Any page that can make your browser contact several servers can measure delay in the same way. The result is too rough to find your home, but it can be enough to guess your country or region.

You need JavaScript and WebGL switched on to try it. For the best result, use a cable connection, close large downloads and repeat the test. Try it once with your VPN and once without, and compare the two circles.

If you run a website, treat this as a curiosity. Country checks for prices, tax or content need a more reliable method, and location data about visitors falls under data protection rules in the EU.

Sources: [Roughly Here](https://roughlyhere.com/), [Globalping on DEV Community](https://dev.to/globalping/geolocate-any-ip-using-latency-28b9), [Tom's Hardware](https://www.tomshardware.com/software/maps/roughly-here-website-estimates-your-location-using-network-latency-and-the-speed-of-light-in-fiber-optic-cables-latency-between-browser-and-public-servers-provides-an-approximate-area-helps-with-vpn-location-testing)
