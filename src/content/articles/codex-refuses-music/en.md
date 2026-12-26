---
title: "Codex refused to write original music after OpenAI's Sound launch, users now report it works again"
description: "From December 24, Codex and ChatGPT turned down requests for MIDI files and sheet music. OpenAI has not explained why, and it has not confirmed a fix."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Faders of an audio mixing console"
coverCredit: "Photo: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-news, ai, openai]
date: 2026-12-26 07:35
image: /articles/codex-refuses-music/share.jpg
---

OpenAI's programming assistant Codex stopped composing original music for many users on December 24, shortly after the company launched its new Sound feature. Requests for MIDI files, sheet music or program code that plays a melody were turned down. By December 25 several users reported that composing worked again. In the sources we checked, OpenAI has given no public explanation.

## What changed

OpenAI announced Sound in its developer forum on December 24. It is a separate model that turns text into sound effects, background noise, instrumental music and speech. It is available on the web and on desktop in all paid ChatGPT plans.

The finished result is an audio recording. MIDI is something different: a file that contains the notes, their length and the instruments. Musicians and game developers can open it in their own software and change every note. Before Sound, Codex and ChatGPT were able to write such files.

On the same day, a user opened a report on Codex's GitHub page. "The new Sound integration has broken original music composition in ChatGPT and Codex," it says. The user asked OpenAI to bring back direct composing and to let people switch Sound off without losing anything.

## What users saw

The report collected dozens of comments. One user quotes this answer from the assistant: "The current music-generation rules limit me to generating original music through the Sound tool".

Most of those who tried to switch off Sound say it did not help, though one user reports that it did in the desktop app. The refusals were described with several models, including GPT-6.3 Astra and Sol 6.2. One commenter got a multitrack MIDI file from the same Astra model through OpenAI's developer playground. That suggests the limit was in the products and not in the model itself.

Those affected include people who make game soundtracks, test electronic instruments or build their own music programs. According to one comment, Codex could still edit an existing project but would not start a new one.

## What OpenAI has and has not said

The announcement of Sound does not mention any limit on MIDI or sheet music. The report on GitHub was still open when we checked our sources, and it had no visible answer from OpenAI staff. A commenter claimed that an employee had confirmed on X that the behavior was intentional. We could not verify that.

The author of the forum announcement, who says they do not work for OpenAI, wrote on December 25 that music composition and MIDI generation "appear to be working again". They had generated a file to check. Two other users reported the same on GitHub.

The website Ground Truth, which went through the reports, stresses that no source confirms a fix for everyone. It is also unclear whether Sound caused the refusals at all, because a similar complaint from one user is older than the new feature. Some users suspect a connection with music licensing, but there is no evidence for that.

## Why it matters for your business

If you use Codex or ChatGPT to create music files, try a short request before promising a deadline. Save finished MIDI files and the scripts that produced them on your own computer.

The case is useful beyond music. A cloud AI service can change overnight without notice, and a task that worked yesterday may be refused today. For work your business depends on, keep a second tool ready and write down the model and version that produced a good result.

Sources: [GitHub, openai/codex](https://github.com/openai/codex/issues/70477), [OpenAI Developer Community](https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015), [Ground Truth](https://groundtruth.day/news/symbolic-music-refusal-reports-sound-tool.html)
