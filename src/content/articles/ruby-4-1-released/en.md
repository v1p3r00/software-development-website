---
title: "Ruby 4.1 arrives on Christmas Day with a new compiler ready for production"
description: "The ZJIT compiler leaves its test phase, parallel Ractors run much faster and memory use falls. Some older code will need changes before upgrading."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, programming, ruby]
date: 2026-12-26 07:34
image: /articles/ruby-4-1-released/share.jpg
---

Ruby 4.1.0 was released on December 25, keeping the language's tradition of a Christmas release. The developers say the new ZJIT compiler is "ready for production use in Ruby 4.1". Parallel processing is also much faster in their test, and one Rails benchmark needs less memory.

## A new compiler, not yet faster everywhere

ZJIT translates frequently used parts of a program into machine code while it runs. It is the newer alternative to YJIT, which Ruby already had.

According to the release announcement, ZJIT beat YJIT on 30 of 49 benchmarks on December 22. On the 16 tests closest to real applications it was still about 3 percent slower on average. The blog Code With Rails adds that it also needs longer to reach full speed: 35-45 minutes on Shopify's Storefront Renderer, compared with 5-10 minutes for YJIT.

ZJIT has to be switched on with the `--zjit` option. In a Rails application, YJIT should be turned off and ZJIT enabled in an initializer.

## Ractors and memory

Ractors are Ruby's way of running code in parallel on several processor cores. Each one now cleans up its own memory, so they no longer have to wait for each other as much. In the official test with 16 workers, the time fell from 8.27 to 0.96 seconds, which is 8.6 times faster. Ractors remain experimental, even though the warning about this is no longer shown.

On the railsbench test Ruby 4.1 uses 96 MB of memory, 16 percent less than version 4.0.

## Small additions to the language

- `AbstractMethodError` is a new error for methods that a subclass has to define
- `Module#descendants` lists all classes and modules below a given one
- `autoload_relative` loads a file relative to the current one when it is needed
- a trailing comma is allowed in a method's parameter list
- `ENV.fetch_values` reads several environment variables and reports an error if one is missing

## What can break

- `Symbol#to_s` now returns a frozen string, so code that modifies the result will fail
- all regular expression objects are frozen
- `ObjectSpace._id2ref` has been removed
- `prism`, `tsort` and `win32-registry` must be listed in the Gemfile if you use Bundler
- `net-ftp` and `net-pop` no longer come with Ruby and have to be installed separately

Code With Rails points out a less visible change. Some environment variables for tuning memory management have been renamed, such as `RUBY_GC_HEAP_INIT_SLOTS`, and the old names are silently ignored.

## Why it matters for your business

If your website or internal system runs on Ruby on Rails, there is no need to upgrade during the holidays. Plan it for January and check first that the gems you use support 4.1.

Code With Rails recommends running the tests on your current version with `RUBYOPT="-W:deprecated"`, fixing the warnings, checking the memory settings, and only then moving to 4.1. Keep your present compiler at first and try ZJIT as a separate step. That way you know which change caused a difference in speed or memory use.

Sources: [ruby-lang.org](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/), [Code With Rails](https://codewithrails.com/blog/ruby-4-1-whats-new/), [Nithin Bekal](https://nithinbekal.com/posts/ruby-4-1/)
