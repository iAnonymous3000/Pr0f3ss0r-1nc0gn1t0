---
title: "Vizor Wallet"
description: "Self-custody Zcash wallet for shielded payments. Sapling migrations reveal the amount and time on the blockchain."
date: 2026-10-04T00:00:00-07:00
draft: false
image: "/images/tools/vizor-wallet-logo.png"
linkToTool: "https://vizor.cash/"
statusLabels:
  - "⚠ Check Sapling balances"
---

Vizor is an [open-source Zcash wallet](https://github.com/chainapsis/vizor-wallet) for mobile and desktop. It supports shielded payments, multiple accounts, and hardware wallets including Keystone and Ledger. You can view shielded and transparent balances side by side.

**Moving funds from the older Sapling pool to Ironwood makes the amount and timing public on the blockchain.** The [Vizor desktop 0.0.73 release notes](https://github.com/chainapsis/vizor-wallet/releases/tag/release%2Fv0.0.73) also say that Keystone and Ledger accounts cannot move Sapling funds in that version.

**A zero total can be misleading.** Desktop 0.0.73 shows Sapling funds separately and excludes them from the total and spendable balances. Check the balance for each pool and the release notes for your platform and version before assuming funds are missing.

[Network providers](https://vizor.cash/privacy-policy.html) may see your IP address and request timing even when you use shielded payments. Vizor [says a third-party audit is planned](https://vizor.cash/blog/is-vizor-safe/). Keep your recovery phrase private. A local app password alone cannot restore the wallet.

Logo from Vizor's [app icon](https://vizor.cash/icon.png).
