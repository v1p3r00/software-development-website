---
title: "Ubuntu's App Center can now manage Deb packages"
description: "Users can view and remove installed packages from the Ubuntu repositories, not only snaps."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros]
date: 2026-03-26 17:45
---

Ubuntu's App Center can now list and manage installed Deb packages alongside snaps. OMG! Ubuntu reported the change on 26 March 2026. It is aimed at Ubuntu 26.04 LTS, due in April, and may also reach earlier Ubuntu versions because App Center is delivered as a snap.

## What changes

Until now, the Manage section of App Center only showed installed snaps. Apps installed as Deb packages from the Ubuntu repositories were missing from that list. With the update, they appear next to snaps under the "Installed apps" heading.

A new "Package type" dropdown lets users show only snaps, only Debs or both, with both as the default. Deb packages can be sorted by most or least recently updated, by size or by install date.

On the technical side, the feature uses PackageKit and AppStream, two standard Linux components for handling packages and app metadata. The work is pull request 2046 in the App Center repository.

## Closing a long standing gap

App Center arrived in Ubuntu 23.10 as the replacement for the older Ubuntu Software, a fork of GNOME Software. From the start it could search for and install Deb apps. Removing them through the graphical interface, however, meant going to each app's own page, because there was no list of installed Debs to work from. The new view fixes that.

## Snap changes too

The same update brings smaller changes for snaps. Installed snaps get an "open" button on their listing page and a "revert" option in the dropdown, which rolls a snap back to its previous version. A separate proposal, pull request 2057, would delete an app's data when a snap is uninstalled, but it had not been merged at the time.

## Room for improvement

OMG! Ubuntu's Joey Sneddon welcomed the feature but criticised App Center's design. The app is built with Flutter and Dart rather than GTK, which leads to visual differences from the rest of the GNOME desktop, and it does not resize well when snapped to half the screen. Flatpak support is not part of the change.

## Why it matters

Most Ubuntu users have a mix of snaps and Debs on their systems. Being able to see and remove both in one place makes the default store a more complete tool and reduces the need to use the terminal for simple tasks.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-app-center-deb-management), 26 March 2026
