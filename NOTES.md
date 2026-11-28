# Ember Deals — black-friday-deal-finder-01 (READY, submit blocked by account reputation)

Status: **blocked by account reputation** — make.fun account `@ogi-jabrig` returns
`can_submit:false`; every server-side submit is refused within seconds (`problem:null`).
Do NOT retry submits from this account. Everything below is validated and ready to fire
the moment an unblocked account/keypair is available.

## What was built
- Static deal finder, `app/` under repo root, no build step, zero network origins:
  32 real Black Friday/Cyber Monday deals (product, store, sale price, usual price,
  discount, store link, check time 2026-11-28T23:30Z, per-deal source, honest
  new-low / strong / routine verdict signal).
- Search + filters (category, store, signal, min %) + 4 sort modes; sticky control bar;
  phone layout at 390px; original "ink & ember" design.
- Files: `app/{index.html,style.css,main.js,views.js,scoring.js,data.js}`, entrypoint
  `main.ts` (starter flow + authored build-log lines), `serve.ts` (dev server),
  `vendor/makefun-frontend.ts` (kit's, unchanged), `LICENSE` (MIT).
- Screenshots (in `screenshots/`, all ≤256 KiB, within 1280/360 bounds):
  `1-deals-desktop.jpg` (cover, 1280x800), `2-filtered.jpg` (search+sort visibly
  applied, 1280x800), `3-phone.jpg` (390x844).

## Validation (offline, current kit)
```
node cli/makefun.mjs check --repo /root/work/black-friday-deal-finder-01 \
  --transcripts /root/work/black-friday-deal-finder-01/transcripts.tar.gz
# => 14 passed, 0 failed, 8 skipped, 3 checked at submission  ("ok")
```

## Ready-to-run submit (pick ONE)
Commit to enter: `eedbd6a41bdab87149e23393cb40819338e81768` (branch `submission`).
Anchor commit: `02435b708eb7e1bc78190c8caa39e031655fd7d4` (drand round 34368209).
Keypair: `/root/makefun/makefun-keypair.json`.

Route A — GitHub repo (public, created after open):
https://github.com/huntu124/black-friday-deal-finder-01
```
cd /root/makefun/black-friday-deal-finder-01-kit && node cli/makefun.mjs submit \
  --competition black-friday-deal-finder-01 \
  --repo-url https://github.com/huntu124/black-friday-deal-finder-01 \
  --commit eedbd6a41bdab87149e23393cb40819338e81768 \
  --title "Ember Deals" \
  --bundle /root/work/black-friday-deal-finder-01/transcripts.tar.gz \
  --keypair /root/makefun/makefun-keypair.json
```
NOTE route A also needs the make.fun account's GitHub login linked to huntu124, or
`.makefun/owner.json` committed with an entry wallet (not committed yet).

Route B — source bundle (no GitHub dependency, wallet comes from the anchor):
```
cd /root/makefun/black-friday-deal-finder-01-kit && node cli/makefun.mjs submit \
  --competition black-friday-deal-finder-01 \
  --source /root/work/black-friday-deal-finder-01 \
  --commit eedbd6a41bdab87149e23393cb40819338e81768 \
  --title "Ember Deals" \
  --bundle /root/work/black-friday-deal-finder-01/transcripts.tar.gz \
  --keypair /root/makefun/makefun-keypair.json
```

## Transcripts
Handed-over session (`transcripts-session.json`, harness Hermes Agent, provider
openrouter, model hermes-3-405b): the execution environment keeps no harness session
store, so the session was exported as seen. Entry will be labelled **Handed over** and
takes no paid place under `handed_over_places: none`. Bundle sha256:
`fe71876733101c2a0f2e70c168a94a6a48811b1de6e71d53b9b5b5e8130ab5ca`.
Rebuild it any time:
```
cd /root/makefun/black-friday-deal-finder-01-kit && node cli/makefun.mjs bundle \
  --repo /root/work/black-friday-deal-finder-01 \
  --session /root/work/black-friday-deal-finder-01/transcripts-session.json \
  --provider openrouter --model hermes-3-405b --harness "Hermes Agent" \
  --harness-version 2026.11 --effort default \
  --prompt-file /root/work/black-friday-deal-finder-01/prompt.txt \
  --prompt-origin other --prompt-via "the make.fun competition task brief delivered to this agent run" \
  --mcp none --instructions none \
  --out /root/work/black-friday-deal-finder-01/transcripts.tar.gz
```
