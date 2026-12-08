---
title: "Rspamd 4.0 adds a new scan protocol and needs a migration step"
description: "The spam filter also cuts memory use."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, email]
date: 2026-03-31 13:15
---

Rspamd 4.0.0, a new major version of the open-source spam filtering system, has been released. It brings a new scanning protocol, a built-in Fasttext engine that saves memory, richer fuzzy hashes and native HTTPS, but also several breaking changes that administrators need to handle before upgrading. Help Net Security reported the release on 31 March 2026.

## A new scan protocol

A new `/checkv3` endpoint replaces the HTTP headers of the old protocol with structured metadata in JSON or msgpack. Requests use `multipart/form-data` and responses use `multipart/mixed`. The protocol supports zstd compression per part, an optional body part for rewritten messages and zero-copy output. It is enabled with `rspamc --protocol-v3` or `rspamc --msgpack`. The old protocol remains available.

## Less memory for Fasttext

Rspamd no longer depends on the external libfasttext library. A built-in, mmap-based layer loads the language model into shared memory that all worker processes use. The project estimates savings of 500 MB to 7 GB of RAM in deployments with many workers, depending on model size. Existing `.bin` and `.ftz` models keep working.

## Better phishing detection

A single fuzzy hash digest can now carry up to eight flags. A new `HTML_FUZZY_PHISHING` symbol fires when an HTML template matches a known phishing template but the domains inside it differ, a common trick in phishing campaigns. The fuzzy wire protocol moves to epoch 12 and stays backward compatible.

## Other new features

- Workers can serve HTTPS directly, without a reverse proxy. SSL is detected from the bind socket settings.
- Configuration files can use Jinja2-style templates, processed by the Lupa engine before parsing. Environment variables that start with `RSPAMD_` are available in an `env` table, and validators stop startup on invalid input.
- Each scan task gets a UUID v7, linked to the `Log-Tag` header and ClickHouse columns.
- The Bayesian classifier supports multiclass learning, and the web interface has been updated to match.

## Breaking changes

- Sharded Bayes on Redis now uses Ring Hash instead of Jump Hash. Without migration, per-user data ends up on the wrong shards, so operators must run `rspamadm statistics_dump migrate` before upgrading. Single-server setups are not affected.
- The `ssl = true` worker option is removed. The `ssl` suffix goes on the bind line instead.
- Proxy upstreams use token bucket load balancing by default instead of round-robin.
- SenderScore RBLs are disabled by default because they now require a MyValidity account.
- Packagers must drop the `ENABLE_FASTTEXT` build option and the libfasttext dependency.

## Security fixes

The release fixes PDF parsing evasions, aligns DKIM handling of broken keys with the RFC, closes a memory leak in RSA signing and a SHA-1 policy bypass on RHEL and CentOS 10, and fixes use-after-free bugs and a CPU busy loop in the fuzzy components.

Rspamd is available for free on [GitHub](https://github.com/rspamd/rspamd).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/rspamd-4-0-0-released/), 31 March 2026
