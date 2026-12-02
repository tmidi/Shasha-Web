---
title: Android TV app
description: Install the Shasha Android TV app and pair it with your server.
sidebar:
  order: 3
---

The Android TV app covers most of what the web app does: live TV, the guide, movies and series, recordings, sports, profiles and the admin screens.

## Install

Each Shasha release on GitHub includes a `shasha-tv-X.Y.Z.apk`. Sideload it on your TV, or build and install it from a checkout of the repository with Docker:

1. On the TV, open **Settings → About** and press OK on **Build** seven times to unlock Developer options.
2. In Developer options, turn on **USB debugging** (on older TVs, **Network debugging**) and note the TV's IP address.
3. Run `make android && make android-install TV=<tv-ip>`, then accept the "Allow debugging?" prompt on the TV.

Newer Google TV devices offer only **Wireless debugging**. Pair once with `make android-pair TV=<ip>:<pairing-port> CODE=<code>`, then install with `make android-install TV=<ip>:<port>`.

## Pair

Enter your server's address. The TV shows a code: approve it at `http://<server>:8080/link`, or sign in with a password. Then pick who is watching.

:::tip[Type with your phone]
When a text box has focus, scan the QR code in the corner. What you type on your phone appears on the TV.
:::
