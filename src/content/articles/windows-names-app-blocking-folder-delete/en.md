---
title: "Windows 11 will finally tell you which app is blocking a folder deletion"
description: "A new Insider build makes File Explorer name the program that keeps a folder open, ending years of guessing, Task Manager hunts and reboots."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, software, windows]
date: 2026-12-08 07:24
---

Microsoft is changing one of the most irritating error messages in Windows. In a new experimental Windows Insider build, File Explorer now shows the name of the app that is preventing a folder from being moved, renamed or deleted. The change appears in the release notes for Windows 11 build 26340.10147, and was reported by PC Gamer and Windows Latest on December 7.

## The old problem

Anyone who has used Windows for long knows the scene. You try to delete a folder, and File Explorer refuses with a generic "Folder In Use" message saying the folder or a file in it is open in another program. It does not say which program.

Users have had to guess. Windows Latest described the usual routine: open Task Manager, close apps one by one, or simply restart the computer. PC Gamer noted that ending tasks blindly in Task Manager can even crash the system.

The block itself has a good reason. Deleting files that an app is still using can corrupt data, PC Gamer explained. The storage blocks could be marked as free and reused while the original app is still writing to them, and whichever write comes last wins.

## What changes

According to Microsoft's release notes, when an action on a folder cannot be completed because it is in use, "File Explorer now shows the app's name whenever possible." The new dialog covers moves, renames and deletions.

The words "whenever possible" matter. Windows Latest explained why naming the app has been hard for so long. In a 2012 blog post, Microsoft veteran Raymond Chen wrote that Windows did not track which process held a file open: "there's nobody keeping track of which processes own how many references." References can also come from kernel drivers or from processes that no longer exist.

Windows does have two tools for this. An interface called IFileIsInUse, dating back to Windows Vista, lets apps report that they are using a file. The Restart Manager tracks which processes hold files. Windows tries IFileIsInUse first and then falls back to the Restart Manager. Not every app supports IFileIsInUse, and the Restart Manager does not always return a useful name, so some dialogs may still come up without one.

## When will it arrive

The feature is in an experimental build, so there is no firm date. Windows Latest expects it to reach all Windows 11 users in February or March 2027. Microsoft has not said which release it will ship in.

## What it means for you

For everyday users, it saves time and frustration. Instead of closing every app or rebooting, you can close the one program named in the dialog and try again.

For IT support teams, it could mean fewer tickets about folders that "won't delete." Until the feature arrives, the usual workarounds remain: checking which process holds the file with system tools, or restarting. Once it ships, some help desk instructions can be simplified, though the "whenever possible" limit means not every case will be solved.

Source: [PC Gamer](https://www.pcgamer.com/hardware/windows-will-finally-point-the-finger-at-which-apps-getting-in-the-way-of-your-dead-folder-deleting-frenzy/), [Windows Latest](https://www.windowslatest.com/2026/12/07/every-time-file-explorer-refused-to-delete-a-folder-because-it-was-open-in-another-program-you-had-to-guess-which-one-or-reboot-and-windows-11-will-soon-name-the-app/)
