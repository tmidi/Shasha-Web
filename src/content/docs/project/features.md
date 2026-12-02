---
title: Features
description: Everything Shasha does today, from shared streams and the TV guide to DVR, VOD, live scores and the Android TV app.
---

Everything on this page works today. Planned work is on the [Milestones](../milestones/) page.

## Sources and channels

- **M3U and Xtream sources,** refreshed on a schedule. For Xtream, the provider's connection limit is detected automatically.
- **Filter rules.** Server-wide include and exclude rules per source, matched by category or channel name with globs or `/regex/`. Per-category toggles survive refreshes, and a setting decides whether new categories appear automatically.
- **Stable channel identity.** Favorites survive provider renames and stream ID changes. Duplicates from several providers merge into one channel with automatic failover.
- **Re-linking.** A screen lists channels that disappeared, suggests the likely replacement in one click, and removes channels the provider dropped for good.

## TV guide

- A streaming XMLTV importer that handles gzip.
- Guide sources set up automatically for Xtream and for M3U `url-tvg`.
- Channels mapped automatically by tvg-id, then by name, with a mapping screen for the rest.

## Stream proxy

- **One upstream connection per channel,** shared by every viewer.
- Per-source connection limits, with idle sessions preempted when you switch channels.
- Failover between sources.
- HLS remux for browsers (video copied, audio converted to AAC) and raw MPEG-TS for VLC and other native players.

## Accounts and profiles

- Users with a profile per household member, optional PINs and a parental lock.
- **Device pairing with a code:** the TV shows `ABC-123` and you approve it at `/link`.

## Movies and series

- Xtream movies and series are imported with each refresh and browsed by category, with search and sorting.
- Plot, cast and episodes are fetched when a title is opened.
- Files are remuxed to fragmented MP4 on the fly, so MKV and AC-3 releases play in the browser.
- Each title remembers where you stopped, and series play the next episode automatically.

## Recordings (DVR)

- Record what is on now from the player, any programme in the guide, or a channel between any two times.
- A recorder shares the upstream with live viewers, so recording a channel someone is watching needs no extra provider connection.
- Recordings are written as MPEG-TS while they run, which survives a crash or restart, then remuxed to MP4 so they play and seek in the browser.
- Watch, stop early, cancel, delete and download from the Recordings page.

## Pause live TV and catch-up

- **Live buffer.** Shasha keeps the last minutes of every channel someone is watching (10 by default), so you can pause, rewind and jump back to live.
- **Catch-up.** Xtream providers that archive channels can replay past programmes, up to 7 days back. The live player offers **Start over** for what is on now.

## Resume on any device

- Positions in movies, episodes and recordings are stored on the server per profile.
- "Continue watching" on one device shows what you started on another, and updates while the other one plays.

## Live scores and sports

- Off by default. When on, Shasha fetches the day's fixtures and scores for football (soccer), NFL, NBA and NHL and matches them to guide listings.
- A **Live sports** row on Home and score chips on channels, the guide and the player.
- A **Sports** page with every match of the day. Each profile can follow teams and leagues and gets a notice 15 minutes before a followed match starts.
- Scores can be hidden per device to avoid spoilers.

## Stream health

- Shasha remembers which streams played and which failed. Failing streams are tried last, and channels whose streams all fail are listed as "Not working".
- Optional background checks test favourite or recently watched channels, using only connections nobody needs.

## VPN

- A built-in **WireGuard client** for provider traffic: paste or upload a `.conf` from your VPN provider and turn it on.
- Playlists, guides, streams, movies and recordings all go through the tunnel. Your devices and the rest of the host keep their normal connection.
- Runs in userspace, so it needs no extra container, no `NET_ADMIN` and no `/dev/net/tun`.
- **Kill switch:** while the VPN is on but not connected, provider connections fail instead of using your real address.

## Backup and restore

- Nightly backups (7 kept by default) and a backup before every database upgrade.
- Back up, download, restore and delete from the admin screens, in the web app and on the TV.

## Web app

- Two interfaces, chosen per browser. The new one is built for the big screen as much as the desk: a home screen with "continue watching", poster grids, a three-pane channel browser, a full-screen player, arrow-key navigation and a phone layout. The classic interface stays available.
- Live view with now and next, a guide grid, favorites (including whole categories), recently watched and hiding.
- **Stats for nerds:** codecs, resolution, buffer health, connection speed and measured loudness.
- **Level volume** evens out loud and quiet channels and remembers each channel's level.

## Android TV app

- Live TV, the guide, movies and series, recordings, sports, settings and admin screens, all on a D-pad.
- The same v2 design as the web app, with a Home screen showing Continue watching, Live sports, Up next and Following.
- Pairs with a code shown on the TV, then asks which profile is watching.
- Live playback copies the stream straight from the server, with an HLS mode for audio the TV cannot decode.
- **Type with your phone.** When a text box has focus, a QR code appears. Scan it and what you type on your phone appears on the TV.
- Level volume on the TV, with a look-ahead limiter.

## External players

Any signed-in client can play `http://<server>:8080/api/stream/<channel-id>.ts` with a bearer token, so VLC and other players work alongside the Shasha apps.
