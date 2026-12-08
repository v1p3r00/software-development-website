---
title: "Ubuntu tests Myna, a local speech-to-text tool"
description: "The experimental dictation tool ships as Snaps for the engine and models plus a settings app from a PPA."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros, ai]
date: 2026-09-24 06:45
---

Canonical is testing Myna, an experimental speech-to-text tool for Ubuntu that runs AI models entirely on the user's computer. Dictation is opt-in, and recorded audio never leaves the device. OMG! Ubuntu tried the tool and published installation steps on 24 September 2026.

## What Myna does

Myna lets users dictate text into applications using a hotkey. A wake word such as "hey myna" is not supported yet. On Ubuntu 26.10, a preinstalled GNOME Shell extension shows a small on-screen display while dictating, with "Default" and "Vumeter" styles. On Ubuntu 24.04 LTS and 26.04 LTS, desktop notifications show the status instead. The first version targets GNOME on Wayland, but Myna is being developed as a desktop-independent technology.

According to OMG! Ubuntu, the models "run entirely locally, on your device," and "recorded clips never leave your device nor get stored on it."

## Three models to choose from

Three speech recognition models are available on the Snap Store: OpenAI's Whisper, Nvidia's Parakeet and Alibaba's FunASR. In OMG! Ubuntu's test, Parakeet was more accurate, while Whisper "seemed faster, if prone to homophone errors." Parakeet supports 25 languages. Each model needs 1 to 2 GB of free disk space. Smaller variants run faster on modest hardware, while larger ones are more accurate.

## How to try it

Myna is distributed through a PPA from the Canonical Desktop Team and the Snap Store's edge channel. The steps are to add `ppa:canonical-desktop-team/myna` and install `myna-config`, enable experimental user daemons with `sudo snap set system experimental.user-daemons=true`, install the client with `sudo snap install myna --edge` and then install a model, for example `sudo snap install myna-parakeet --edge`.

OMG! Ubuntu warns: "Keep in mind that Myna is not yet stable so, if opting-in to try it, don't expect things to work flawlessly." One known issue is that dictation can be lost if focus leaves the text field.

## Why it matters

Dictation has long been a gap on the Linux desktop compared with Windows and macOS, which have built-in speech input. Running the models locally addresses privacy concerns that come with cloud dictation services. If Myna matures, it could also improve accessibility for people who cannot type easily.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-myna-ai-install), 24 September 2026
