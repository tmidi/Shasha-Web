---
title: Overview
description: What Shasha is, who it is for, how it works and what sets it apart.
---

Shasha is a self-hosted IPTV hub that runs as a single Docker container on your home network. It merges M3U and Xtream sources with XMLTV guide data, proxies and records streams, and stores every user's profile on the server, so any web or Android client can pick up where that user left off.

The name comes from Arabic: **شاشة** (shasha) means "screen" or "TV". The logo is a screen holding three dots. They are the three dots of the letter ش, turned on their side so that they also form a play button.

## Who it is for

Households with one or more IPTV subscriptions who want a single place to watch them from every screen in the house. Shasha suits people who already run a home server or a NAS with Docker and want to own their setup instead of relying on a provider's app.

## The problem it solves

IPTV providers limit how many streams you can open at once, and their playlists change without warning. Channel names shift, stream IDs change, and favorites set up in a player app break. Every device keeps its own settings, so the TV in the living room knows nothing about what you watched on your laptop.

Shasha sits between your providers and your devices:

- **It shares connections.** Every viewer of a channel shares one upstream, so the household stays within the provider's limit.
- **It keeps channels stable.** Each logical channel has a stable identity, so favorites survive renames and duplicates from several providers merge into one channel with failover.
- **It keeps profiles on the server.** Favorites, hidden channels, history and resume positions follow the account to any device.

## What sets it apart

Compared with Dispatcharr, Threadfin, xTeVe, TVHeadend and Channels DVR, Shasha focuses on two things:

- **Per-user profiles live on the server.** Favorites, hides, history and subscriptions follow the account to any device, and a new device is paired with a short code.
- **A "new episodes" home feed,** built from VOD series subscriptions and DVR output (on the [roadmap](../milestones/)).

Shasha is built from scratch in Go rather than forked from an existing project.

## How it works

Shasha is a single Go binary. It stores its data in SQLite, runs FFmpeg as a child process, and serves both the API and the web app.

```
              ┌────────────── shasha (one container) ─────────────────┐
 M3U/Xtream ─►│ Source manager ─┐                                     │
 XMLTV      ─►│ EPG ingester ───┼─► SQLite (/config/shasha.db)        │
              │ Stream proxy ◄──┘    ▲                                │
 provider   ◄─┤  ├ upstream pool (per-source connection limit)        │
 streams      │  ├ fan-out broadcaster (1 upstream → N clients)       │◄── web (React)
              │  ├ HLS remux (ffmpeg -c:v copy) → /cache/hls          │◄── Android TV
              │  └ failover across streams of the same channel        │◄── VLC and other players
              │ DVR ─► /recordings                                    │
              │ API: REST + SSE, auth, profiles, device pairing       │
              └───────────────────────────────────────────────────────┘
```

| Part | Built with |
| --- | --- |
| Server | Go, SQLite (no CGO), FFmpeg |
| Web app | React, Vite, TypeScript, hls.js |
| Android TV app | Kotlin, Compose for TV, Media3 |
| Packaging | One Docker image for `linux/amd64` and `linux/arm64` |

## Project status

Shasha is in **milestone 2 (DVR)**. The core, one-off recordings, Xtream movies and series, pause live TV, catch-up and the Android TV app are done. Series recording rules, VOD subscriptions and the Android phone app are next. See [Milestones](../milestones/) for the full roadmap.
