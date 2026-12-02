---
title: External players
description: Play Shasha channels and recordings in VLC and other players.
sidebar:
  order: 2
---

Any signed-in client can play a channel as raw MPEG-TS:

```
http://<server>:8080/api/stream/<channel-id>.ts
```

Send the token in an `Authorization: Bearer <token>` header. If the player can't set headers, append `?token=<token>` to the URL instead.

Tokens come from `POST /api/auth/login` or from device pairing. Recordings are served the same way at `/api/recordings/<id>/media`.
