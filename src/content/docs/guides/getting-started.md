---
title: Getting started
description: Run Shasha with Docker and add your first source.
sidebar:
  order: 1
---

Shasha runs as a single Docker container. You need a machine on your home network with Docker and Docker Compose, and at least one M3U or Xtream IPTV subscription.

## Run it

From a checkout of the Shasha repository:

```sh
mkdir -p data/config data/recordings   # owned by your user (uid 1000)
docker compose up -d --build
```

Open `http://<server>:8080` and create the admin account. Then go to **Admin → Sources → Add source**.

## Volumes

| Volume | Contents |
| --- | --- |
| `/config` | `shasha.db` (SQLite: settings, users, channels, guide) and `backups/` |
| `/recordings` | DVR output |
| `/cache` | HLS segments and the live buffer. A tmpfs is fine; its size limits the buffer. |

## Environment

| Variable | Default | Meaning |
| --- | --- | --- |
| `SHASHA_LISTEN` | `:8080` | Listen address |
| `SHASHA_TRUST_PROXY` | `0` | Set to `1` behind a reverse proxy, so `X-Forwarded-For` and `X-Forwarded-Proto` are trusted |
| `SHASHA_FFMPEG` | `ffmpeg` | ffmpeg binary; `ffprobe` is expected next to it |
| `SHASHA_SCORES_URL` | ESPN's public feed | Base URL of the live score feed |
| `SHASHA_CONFIG_DIR`, `SHASHA_CACHE_DIR`, `SHASHA_RECORDINGS_DIR`, `SHASHA_WEB_DIR` | see the Dockerfile | Paths |

## Next steps

- **Pair your TV.** Install the Android TV app, then approve the code it shows at `http://<server>:8080/link`.
- **Watch from outside your home.** Put Shasha behind a TLS reverse proxy such as Caddy, Traefik or nginx, and set `SHASHA_TRUST_PROXY=1`.
- **Use another player.** See [External players](../external-players/).
