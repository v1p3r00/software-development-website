---
title: "Any name ending in .localhost already points to your own computer, no hosts file needed"
description: "A short blog post reminded developers of a handy trick for testing several sites at once. It works in most browsers, with exceptions worth knowing."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, programming, web-development]
date: 2027-01-02 07:09
image: /articles/localhost-automatic-subdomains/share.jpg
---

Web developers can use addresses such as `anything.localhost` on their own computer without setting anything up. Developer Michal Charemza described this in a short blog post on January 1, 2027, and it drew wide interest on Hacker News. The names lead to `127.0.0.1`, the computer's own address, and so do longer ones such as `many.nested.subdomains.localhost`.

The feature is not new, but many developers still edit the `/etc/hosts` file by hand to get the same result.

## What it is good for

Many projects consist of more than one website. A shop may have a public page, an admin area and an API, each on its own domain. If all of them run on plain `localhost`, they differ only by port number, and that does not match the real setup.

With subdomains you can use clear names during development:

```
http://shop.localhost:3000
http://admin.localhost:3000
http://api.localhost:8080
```

The port still has to be there unless your server listens on the standard one. The name only leads to your computer. Your web server or reverse proxy decides which project answers to which name.

## Browsers treat it as secure

Some browser functions work only on secure pages, which normally means HTTPS. Charemza points out that browsers also treat `.localhost` addresses as secure when they use plain HTTP. You can therefore test such functions without creating a certificate.

The name is safe to use in the long run as well. Microsoft's documentation for ASP.NET Core explains that `.localhost` is reserved in the standards RFC 2606 and RFC 6761 for local use. Nobody can register it as a public domain, which has been a problem with invented endings that later became real ones.

## Where it can fail

The blog post lists no limits, but there are some:

- **Safari on older macOS.** Microsoft's documentation says Safari does not support these names. The WebKit bug report is more precise: a developer confirmed that they work on macOS 26, while macOS 15.7 still fails.
- **Programs other than browsers.** Microsoft warns that some treat `shop.localhost` as an ordinary domain and ask the DNS server about it. If the server does not know the answer, the connection fails.

The second point can be confusing. The address opens in Chrome, while a script, a database tool or a mobile app on the same computer reports that the host does not exist. In that case use `localhost`, or add the name to the hosts file after all.

Containers need attention too. Inside a Docker container, `localhost` means the container itself and not your computer. A service in one container will not find another one this way, so use the service names of the container network.

Your development server may also refuse an unknown host name for security reasons. Look for a setting with a list of allowed hosts.

## Frameworks are adding support

ASP.NET Core has supported these names since .NET 10. A new project can be created with the `--localhost-tld` option and then runs on an address such as `myapp.dev.localhost`. The extra `dev` part has a reason. Microsoft's development certificate covers `*.dev.localhost`, because a wildcard certificate directly for a top-level name is not valid.

## Why it matters for your business

If you have a website or an application built, this small habit can prevent errors that appear only after launch. Cookies, sign-in and links between subdomains behave more like the live site when the test environment also uses subdomains.

A new colleague will have an easier start as well, because there is one less file to edit on each computer. Write the chosen names into the project's README, together with the ports and the exceptions for older Macs and command-line tools.

Do not use `.localhost` for anything that other people need to open. On their computer, the same address leads to their own machine.

Source: [Michal Charemza](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/), [Microsoft Learn](https://learn.microsoft.com/aspnet/core/test/localhost-tld), [WebKit Bugzilla](https://bugs.webkit.org/show_bug.cgi?id=160504)
