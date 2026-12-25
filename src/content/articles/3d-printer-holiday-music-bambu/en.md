---
title: "Script makes a Bambu Lab P2S 3D printer play Carol of the Bells with its motors"
description: "The Mostly Automated project plays the carol after a print finishes, using only G-code. It works on one printer model and has strict safety limits."
cover: "/images/library/lib-3dp-printer/cover.webp"
coverAlt: "3D printer at work at a hacker congress"
coverCredit: "Photo: Leonhard Lenz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:3D_printer_at_35c3_01.jpg"
tags: [it-news, maker, 3d-printing]
date: 2026-12-25 07:02
image: /articles/3d-printer-holiday-music-bambu/share.jpg
---

The maker behind the YouTube channel Mostly Automated has turned a Bambu Lab P2S 3D printer into a musical instrument. A free script makes the printer play Carol of the Bells by moving its print head, and the sound comes from the motors. Hackaday featured the project on December 24.

No change to the printer's firmware is needed. The whole trick is G-code, the list of movement commands that every 3D printer follows.

https://www.youtube.com/watch?v=W9RoavRJZ70

## How the head makes a note

A stepper motor hums at a pitch that depends on its speed. "Each note is one move of the print head while the speed sets the pitch," Hackaday explains. The faster the head moves, the higher the note.

The project's documentation gives the formula: 0.2 millimeters per second for every hertz. The A at 440 Hz therefore needs a move at 88 millimeters per second. The value is calculated from the parts of the drive and has not been measured on a real P2S.

High and low notes also needed different acceleration, according to Hackaday. For the video, the recorded sound was cleaned up and mixed to be easier on the ear, so a printer on your desk will sound rougher.

## The song starts after the print

The music is added to the end of a normal print job. It begins only after Bambu's own closing commands have cut the filament, turned off the heaters and lowered the bed.

- The melody alone takes 84 seconds
- A four-part version, played one voice after another, takes 5 minutes and 45 seconds plus positioning
- Four taps open each run, and the music follows 2.4 seconds after the first one
- The script describes 16 voices in total

Carol of the Bells, written by Leontovych in 1916, is in the public domain. It is the only song included, and there is no option to import your own.

## Strict limits for safety

The script supports only the P2S with a 0.4 mm nozzle. The head stays in a small area and never moves faster than 200 millimeters per second. If the printed object is taller than 20 millimeters, the song is skipped.

The program also checks its own output and refuses to continue if it does not recognize Bambu's closing commands. It cannot see objects left on the bed, however, or notice that the head has lost its position. The author asks users to stay in the room, keep their hands away and be ready to stop the machine.

Testing is limited. All 16 voices were played on one printer by a different method, and the melody has been played once from the end of a print, on December 21. The project is not connected to Bambu Lab and comes without a warranty.

## An old hobby

Playing music on printers is not new. In 2020 Hackaday wrote about a hackathon project that connected several 3D printers and controlled them with MIDI. Each printer could play up to three notes at once, one for each axis, so more machines meant richer chords.

## What it means for you

If you own a P2S and know your way around Bambu Studio, you can try it for the holidays. Create a separate printer profile for the song, so your normal settings stay untouched, and run the project's check command on the finished file before every print. You can also have the script create a sound file on your computer and listen to the tune without a printer.

Owners of other models should not run the file, because the positions are set for the P2S only.

Sources: [Hackaday](https://hackaday.com/2026/12/24/3d-printer-music-just-in-time-for-the-holidays/), [GitHub](https://github.com/Mostly-Automated/printer-music), [Hackaday](https://hackaday.com/2020/01/19/play-that-funky-3d-printer/)
