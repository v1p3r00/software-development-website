---
title: "Vim flaw lets a crafted file run commands as soon as it is opened"
description: "CVE-2026-160591 affects terminal Vim on Unix-like systems. Patch 9.2.1608 fixes it, and 9.2.1611 closes five more holes."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, security, vulnerabilities, linux]
date: 2026-12-29 07:39
image: /articles/vim-modeline-command-flaw/share.jpg
---

A flaw in the Vim text editor can run commands on your computer when you open a specially prepared file. The Vim project announced the fix on December 27, 2026, and The Hacker News reported on it a day later. The flaw is tracked as CVE-2026-160591 and has a severity score of 8.5 out of 10.

It affects Vim used in a terminal on Unix-like systems, in versions before 9.2.1608. "Vim's graphical version is not affected," The Hacker News writes. No attacks using the flaw had been reported by the time of the article.

## How it works

Vim can read settings from the text of a file. These lines are called modelines and usually set harmless things such as the width of a tab. They are switched on by default for everyone except the root user.

When Vim starts, it also asks the terminal where the cursor is, and the terminal sends back a short reply. A crafted file can change how Vim understands this reply, so that it is treated as if you had typed it on the keyboard. That is how foreign commands get in.

A protection called `modelinestrict` is on by default and limits what modelines may do. It did not stop this trick, because key codes were never checked against its list of allowed settings.

Opening the file is enough. The victim does not have to press anything else.

## Six fixes in one batch

The other five flaws are rated medium:

- **9.2.1606:** code injection when opening a Ruby file
- **9.2.1607:** code injection when opening a Cucumber feature file
- **9.2.1609:** commands run through backticks in a directory name
- **9.2.1610:** commands inserted through file names in netrw, the built-in file browser
- **9.2.1611:** code run through the `gf` command on a crafted import line

Version 9.2.1611 or later therefore contains all six corrections. The main flaw was reported by a researcher using the name raster0x2a with the help of AI, and the note on the fix also lists Claude as an assistant.

## What to do

Update Vim through your system's package manager. Alpine's edge repository already offers 9.2.1611. Other distributions may add the fix to an older version number, so read the security notice from your distribution and do not judge by the number alone.

You can look at your current settings inside Vim:

```
:set modeline? modelines? modelinestrict?
```

This shows only the configuration. It does not tell you whether your copy is patched.

Until you have the update, do not open files from unknown sources in terminal Vim. The same goes for projects you have just downloaded, because the attack can also travel in a `tags` file, the index that helps you jump around in code.

## Turning off modelines is not enough

Debian disables modelines in its packaged Vim. That blocks one route, but commands in a crafted tags file could still run. Treat the setting as an extra layer and install the update anyway.

## Why it matters for your business

Developers and administrators open unfamiliar files all day, including log files, code samples and customer projects. Their accounts often hold keys to servers. Ask whoever looks after your Linux machines to include Vim in the next update round, also on servers where nobody remembers installing it. It is present on many systems simply because it came with them.

Source: [The Hacker News](https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html)
