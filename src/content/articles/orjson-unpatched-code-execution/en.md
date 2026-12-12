---
title: "Unpatched code execution flaws hit Python's orjson, a library with 238 million monthly downloads, and researchers advise switching"
description: "Trail of Bits and OpenAI disclosed unpatched orjson flaws after the maintainer stopped responding. They recommend Python's json module, pydantic_core or a temporary fork."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, programming, python, orjson]
date: 2026-12-12 07:27
image: /articles/orjson-unpatched-code-execution/share.jpg
---

Security firm Trail of Bits and OpenAI have publicly disclosed several unpatched vulnerabilities in orjson, a fast JSON library for Python that recorded about 238 million downloads in the past month. The flaws can crash applications, leak data from earlier requests and, under the right heap conditions, allow code execution. Trail of Bits published the details on Thursday, 10 December, after months of failed attempts to reach the project's maintainer. No fixed version exists, and the researchers are telling developers to move to other libraries.

"There is no patched upstream release of orjson," Trail of Bits wrote in its disclosure. The firm added: "We consider these vulnerabilities to be a severe risk."

## What the researchers found

The issues affect orjson up to and including 3.13.0, the current release since 7 October. According to The Hacker News, they fall into two groups.

The first is a parsing problem tracked as CVE-2026-111182, which affects versions 2.0.10 through 3.13.0. orjson keeps a key cache based on a weak hash, and that cache persists across operations. A crafted request can overwrite cached keys so that a later request, possibly from another user, is read incorrectly. In one demonstration, a validly signed JSON Web Token was read as an admin token by orjson but as a non-admin token by Python's built-in json module.

The second group are memory safety bugs in the serializer. They include a heap overflow when serializing nested arrays, a heap overflow in NumPy serialization, a mixed-array overflow tracked as CVE-2026-111186 in versions 3.12.0 and 3.13.0, and a use-after-free read involving memoryview objects, CVE-2026-111189, in versions 3.5.0 through 3.13.0. The US CERT Coordination Center published vulnerability note VU#691395 covering the nested-array and NumPy overflows and wrote that the reporter "has also demonstrated the potential for remote code execution."

Trail of Bits says about 3,000 packages depend on orjson directly and about 17,000 indirectly. The 238 million figure comes from PyPI download statistics, which count download events rather than unique installations.

## A maintainer who stopped answering

The disclosure timeline explains why the bugs are still open. Trail of Bits found the first issue on 25 July and emailed the maintainer on 6 August. OpenAI independently found problems on 19 August and brought in Seth Larson of the Python Software Foundation to coordinate. The maintainer replied once, on 26 August, without confirming the issues.

Versions 3.12.0 and 3.13.0 shipped in August and October without fixes. CERT/CC tried to reach the maintainer on 19 October and got no reply. A disclosure deadline of 17 November passed in silence. The project does not accept public issues or pull requests, which left outside contributors no route to submit patches.

Trail of Bits said it went public "because our attempts to collaborate with the maintainer were unsuccessful." Neither the researchers nor CERT/CC report any attacks using the flaws in the wild.

## The meteorjson stopgap

To give users an option while they migrate, Trail of Bits released meteorjson, a temporary fork that keeps the orjson 3.13 API and changes only what is needed to fix the reported flaws. The firm promises security fixes until 31 May 2027 but does not guarantee support beyond that or a handoff to new maintainers.

The researchers warn that downgrading orjson is not a workaround, because older releases may also be affected.

## Why it matters for your business

orjson is popular in web backends and API services because it is much faster than the standard library, and many teams pull it in without knowing it, through frameworks and other dependencies. Any service that parses or serializes untrusted JSON with it is exposed.

Start by finding where orjson sits in your dependency tree. Trail of Bits suggests commands such as `uv tree --frozen --invert --package orjson` or `pip show orjson`. Where possible, move untrusted JSON handling to Python's built-in json module or to pydantic_core. If you cannot switch quickly, meteorjson is a drop-in stopgap. CERT/CC also recommends strict validation of data passed to orjson.dumps(), keeping nesting depth below 200 levels, checking NumPy arrays before serializing and running the code with minimal privileges. Those steps target the serializer bugs only. For the parsing flaw, changing libraries is the only defense the sources offer.

Source: [Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/), [The Hacker News](https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html), [CERT/CC VU#691395](https://kb.cert.org/vuls/id/691395)
