---
title: Milestones
description: The Shasha roadmap, what has shipped and what comes next.
---

Shasha is currently in **milestone 2 (DVR)**, with parts of milestones 3 and 4 already shipped.

| Milestone | Status |
| --- | --- |
| 1. Core | ✅ Done |
| 2. DVR | 🚧 In progress: one-off recordings done, series rules next |
| 3. VOD and Android | 🚧 In progress: VOD playback and Android TV app done |
| 4. Polish | 🚧 Started: pause live TV done |

## 1. Core ✅

The foundation of Shasha.

- ✅ M3U and Xtream live sources
- ✅ TV guide (XMLTV)
- ✅ Stream proxy with HLS remux and failover
- ✅ Web client
- ✅ Accounts, profiles and device pairing
- ✅ Favorites, hidden channels and filter rules

## 2. DVR 🚧

Recording live TV.

- ✅ One-off recordings that share the channel's upstream with live viewers
- ✅ Crash-safe MPEG-TS capture, remuxed to MP4 for the browser
- ✅ Recorders rejoin a lost upstream, and interrupted recordings are marked as failed after a restart
- 📅 Series rules, by title or guide ID
- 📅 Pre- and post-roll padding
- 📅 Warnings when overlapping recordings and viewers would exceed a source's connection limit
- 📅 Retention: keep the last N, delete after X days, or a disk quota
- 📅 Optional background re-encode to HEVC or AV1

## 3. VOD and Android 🚧

Movies, series and native apps.

- ✅ Xtream movies and series: browsing and playback
- ✅ Android TV app
- 📅 Series subscriptions that track new episodes
- 📅 Best-effort episode detection for M3U VOD
- 📅 "New episodes" home feed
- 📅 Android phone app, sharing the TV app's core modules

## 4. Polish 🚧

- ✅ Pause live TV (timeshift) and catch-up
- 📅 Hardware transcoding profiles (VAAPI, QSV or NVENC)
- 📅 HDHomeRun emulation for Plex and Jellyfin
- 📅 Built-in TLS and remote access hardening
