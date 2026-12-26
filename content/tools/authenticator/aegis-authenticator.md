---
title: "Aegis Authenticator"
description: "Android authenticator with optional vault encryption. Turning encryption off disables automatic backups."
date: 2026-05-04T00:00:00-07:00
draft: false
image: "/images/tools/aegis-authenticator-logo.png"
linkToTool: "https://getaegis.app/"
recommendationLabel: "Best Android TOTP pick"
weight: 20
---
Aegis is a free, open-source Android authenticator for TOTP and HOTP codes. Vault encryption is optional. **Choose an encrypted vault** during setup.

Why it is included:

- Strong Android pick for local-first TOTP code storage
- Open source, with active development on [GitHub](https://github.com/beemdevelopment/aegis)
- Vault encryption with password and biometric unlock options
- Encrypted exports and automatic backups to a location you choose when vault encryption is on
- Available through Google Play and F-Droid

Tradeoffs:

- Android only, so iPhone users should use a different authenticator
- [Aegis 3.4.3 warns](https://github.com/beemdevelopment/Aegis/blob/v3.4.3/app/src/main/res/values/strings.xml#L273) that turning off vault encryption also disables automatic backups. Keep an encrypted copy off your phone and check that you can restore it.
- Cloud sync is not the default model, which is good for privacy but less convenient across multiple devices
- Like any authenticator app, it should be protected with a strong device lock and a secure vault password

Verdict:

Use Aegis when you want a trustworthy, open-source Android authenticator with encrypted local storage, portable backups, and no mandatory cloud account.

Sources:

- https://getaegis.app/
- https://github.com/beemdevelopment/aegis
