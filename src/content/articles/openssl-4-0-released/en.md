---
title: "OpenSSL 4.0 drops old protocols and adds post-quantum support"
description: "SSLv3, deprecated in 2015, is gone."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, cryptography]
date: 2026-04-14 19:15
---

The OpenSSL project has released OpenSSL 4.0.0, a new major version of the widely used cryptography library. It removes SSLv3 and the engine API, adds Encrypted Client Hello and brings a long list of API changes that developers will need to check. Help Net Security reported the release on 14 April 2026.

## What has been removed

OpenSSL 4.0 clears out a lot of old code:

- SSLv3 support, deprecated in 2015 and disabled by default since OpenSSL 1.1.0 in 2016
- support for the SSLv2 Client Hello
- the entire engine API, the old plug-in interface for hardware and alternative crypto implementations, which providers replaced in OpenSSL 3.0
- deprecated custom EVP_CIPHER, EVP_MD, EVP_PKEY and EVP_PKEY_ASN1 methods
- the deprecated fixed-version SSL/TLS method functions
- the error functions ERR_get_state(), ERR_remove_state() and ERR_remove_thread_state()
- BIO_f_reliable(), which had been broken since 3.0, with no replacement
- the c_rehash script, replaced by `openssl rehash`
- build targets for darwin-i386 and darwin-ppc

Deprecated elliptic curves in TLS and explicit EC curves are disabled by default at compile time, but can be re-enabled with configuration options.

## What is new

The headline feature is Encrypted Client Hello (ECH), defined in RFC 9849. ECH encrypts the first message of a TLS connection, including the name of the server the client wants to reach, so that passive observers on the network can no longer see which site is being visited.

Other additions:

- the hybrid post-quantum key exchange group curveSM2MLKEM768, which combines the Chinese SM2 curve with ML-KEM
- the ML-DSA-MU digest algorithm and cSHAKE according to NIST SP 800-185
- negotiated FFDHE key exchange in TLS 1.2, per RFC 7919
- a `-defer_tests` option for `openssl fipsinstall` to defer FIPS self-tests
- on Windows, a choice between static and dynamic linking of the Visual C++ runtime

## Changes for developers

ASN1_STRING is now an opaque type, and many function signatures, including some X.509 functions, now use const. The X509_cmp_time() family is deprecated in favour of X509_check_certificate_times(). libcrypto no longer cleans up through atexit(): OPENSSL_cleanup() runs in a global destructor or not at all by default. With strict X.509 checking enabled, authority key identifier checks are enforced and CRL verification is stricter. The FIPS provider now enforces lower bounds for PKCS5_PBKDF2_HMAC.

## What it means

For most users, OpenSSL 4.0 will arrive through operating system updates over time. Developers and distribution maintainers face real porting work, especially if their code still relies on engines or on structures that are now opaque. The removals also shrink the library's attack surface.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/04/14/openssl-4-0-0-released/), 14 April 2026
