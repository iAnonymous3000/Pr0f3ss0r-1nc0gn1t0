---
title: "Confer"
description: "Open-source AI assistant with TEE inference and verifiable remote attestation"
date: 2026-06-09T00:00:00-07:00
draft: false
image: "/images/tools/confer-logo.png"
linkToTool: "https://confer.to"
statusLabels:
  - "TEE hardware trust model"
---
Confer is a private AI assistant created by Moxie Marlinspike, founder of Signal, and publicly introduced in December 2025. Key points include:

- Chat history is encrypted with passkey-derived keys that Confer says never leave your devices.
- Inference runs inside a Trusted Execution Environment, with prompts encrypted from the device into the TEE using Noise.
- The client verifies remote attestation before sending prompts.
- Measurements cover the root filesystem with dm-verity.
- The proxy and image builds use nix and mkosi for reproducible outputs.
- Signed releases are published to a public Sigstore transparency log.
- Confer publishes public repositories for the confidential-computing image and proxy.

[Confer describes processing prompts in a confidential virtual machine](https://confer.to/blog/2026/01/private-inference/). The model needs the prompt in readable form inside that environment. Privacy depends on the hardware, the software running there and the client's ability to verify the environment.

The current primary docs do not publish a formal third-party security audit. Confer's attestation and reproducible-build path is continuous verifiability, not the same thing as an audit. The current docs also do not claim anonymous paid signup or anonymous payment, so treat the paid tier as identifying until Confer documents otherwise.

Use Confer when the prompts themselves are sensitive and you still need cloud inference. Use Ensu when local-only inference is a better fit, and use Proton Lumo when Proton ecosystem integration matters more than inference-time confidentiality.

Read about [passkey encryption](https://confer.to/blog/2025/12/passkey-encryption/) and [ConferLabs on GitHub](https://github.com/conferlabs/).
