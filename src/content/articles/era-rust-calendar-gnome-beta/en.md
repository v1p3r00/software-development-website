---
title: "Era, a Rust calendar app for GNOME, enters beta"
description: "The app can be installed from Flathub."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, desktop]
date: 2026-09-26 06:15
---

Era, a new calendar app for the GNOME desktop written in Rust, has reached beta and is available on Flathub. The project describes the app as "beautiful and performant," and it uses a GTK4 and libadwaita interface that adapts to different window sizes. OMG! Ubuntu reported on the beta on 26 September 2026.

## What Era can do

Era covers the main tasks of a desktop calendar. Users can browse dates, add, edit and search events, and sync with online providers. It offers Year, Month and Agenda views, plus a sidebar for managing several calendars. The event editor handles the name, time and duration of an event, whether it repeats or happens once, and a location or video conference link.

OMG! Ubuntu calls the interface "very clean, highly adaptive." Because it uses libadwaita, Era follows GNOME's design guidelines and adapts its layout to narrow windows, which also makes it usable on Linux phones running GNOME-based environments.

## How it stores events

Era does not talk to calendar services directly. It uses Evolution Data Server (EDS), the same backend that GNOME Calendar and other GNOME apps use, through a middle layer called Clepsydre. This layer is meant to allow other backends to be swapped in later. Events can be stored locally, imported from .ics files or synced with providers that EDS supports.

## Who is behind it

The project is hosted on GNOME's GitLab under the account TitouanReal. The beta can be installed from Flathub under the app ID org.gnome.gitlab.TitouanReal.Era.

## Why it matters

GNOME already has its own Calendar app, and several other calendar clients exist for Linux. Era is part of a wave of new GNOME apps written in Rust, a language that has become popular in the GNOME community for its memory safety and good GTK bindings. As a beta, it may still have bugs, but it gives GNOME users another option for a clean, fast calendar that fits the desktop's current design.

Also reported by: [Flathub](https://flathub.org/en/apps/org.gnome.gitlab.TitouanReal.Era)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/era-rust-calendar-gnome-beta), 26 September 2026
