# CodeForge 10 MCP & VS Code Connector (`v1.1.0`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-halmaor-codeforge10-mcp-6f66c496/badge.svg)](https://www.tensorblock.co/mcp/servers/github-halmaor-codeforge10-mcp-6f66c496)

**CoreForge 10 LLC** · [https://codeforge10.com/](https://codeforge10.com/) · [https://coreforge10.com/codeforge/](https://coreforge10.com/codeforge/) · MIT Connector License

Thin, zero-engine MIT stdio Model Context Protocol (`MCP`) and VS Code connector for **CodeForge 10 v1.1.0** — the local 1–4 model consensus software development, live GUI preview, and sandboxed verification studio paired with **CoreForge 10 v3.2.0** and **CF-10 DB-Stream v1.0.2** under one shared machine license (`cf10_bundle_shared`).

---

## Included in the Unified Twin-Engine Bundle (Zero Second License Key)

- **$0.00 14-Day (`336`-Hour) Full-Bundle Trial:** Unlocks **CodeForge 10 v1.1.0** + **CoreForge 10 v3.2.0** + **CF-10 DB-Stream v1.0.2** on one workstation with no credit card required (`CF10_NO_AUTO_TRIAL=1` or `CODEFORGE_NO_AUTO_TRIAL=1` opts out of automatic trial start; `cf10 trial --revoke` revokes anytime).
- **Dual-Rail AI Token Onboarding:**
  - **Out-of-the-Box `2x` Piggy Bank Instant Build Credits** (`+$10` / `+$25` / `+$50`, commercial checkout active January 1, 2027) — run Anthropic Claude, OpenAI GPT, Google Gemini, xAI Grok, and Nano Banana 3 without opening four separate developer API consoles; **or**
  - **Save 50% Anytime with Direct BYOK (`1x` wholesale provider rate, `$0.00` platform markup)** stored locally in `~/.codeforge/key_vault.json` (`0600`).
- **Workstation Bundle (`$29/mo` or `$290/yr`)** & **Team / Bare-Metal `/dev/kvm` Forge Bundle (`$149/mo` or `$1,490/yr`)** — commercial checkout opens January 1, 2027 at [codeforge10.com](https://codeforge10.com/) and [coreforge10.com](https://coreforge10.com/).

---

## Quick Connect (`10` Local CodeForge 10 MCP Tools)

This repository contains **only** the plain-text MIT stdio connector (`desktop.mjs`, `ide.cjs`, `local.cjs`) — zero proprietary engine binaries, keys, or activation data.

1. **Install & Verify the Desktop Engine:**
   Download the signed **CodeForge 10 v1.1.0** package for your OS from [https://codeforge10.com/](https://codeforge10.com/) ([SHA256SUMS](https://codeforge10.com/SHA256SUMS) · OpenPGP `72A08B86214F78EB37F5E293CF63BD40DEB65A55`), and verify the binary seal locally:
   ```bash
   codeforge verify-seal --require-compiled
   ```
2. **Connect Your AI Client or IDE:**
   - **Claude Desktop / Cursor / MCPB Clients (Node >= 18):** Download [`codeforge10-mcp-1.1.0.mcpb`](https://github.com/HalMaor/codeforge10-mcp/releases/download/v1.1.0/codeforge10-mcp-1.1.0.mcpb) (`SHA-256: 2c745569e7ed3472aa7cc3295d01129b5717a92b41e0f0f5b3b4c0e246b5340e`), import it, and select your verified local `codeforge` (or `codeforge.exe`) path.
   - **VS Code (`1.102+`) / Cursor / Windsurf:** Install **CodeForge 10 MCP** (`coreforge10.codeforge10-mcp`) or [`codeforge10-vscode-1.1.0.vsix`](https://github.com/HalMaor/codeforge10-mcp/releases/download/v1.1.0/codeforge10-vscode-1.1.0.vsix) (`SHA-256: 711e9a73bc8f10339563982082f73e25c57c8a32849c4f249bb23228cd0f00db`), set `codeforge10.executablePath` in User Settings, and run **MCP: List Servers -> CodeForge 10**.
   - **Claude Code / Codex / Gemini CLI / Antigravity / Grok (`stdio` JSON-RPC 2.0):**
     ```json
     {
       "mcpServers": {
         "codeforge10": {
           "command": "/usr/local/bin/codeforge",
           "args": ["mcp"]
         }
       }
     }
     ```

---

## Controlled Head-to-Head A/B Benchmark Summary

Measured on a controlled `n=1` end-to-end replay of a 12,000-character multi-entity double-entry SQLite WAL accounting application blueprint (Claude Sonnet writer + GPT-4.1 cross-family reviewer on the same bare-metal Ubuntu Linux `/dev/kvm` host; full methodology at [codeforge10.com/benchmarks/](https://codeforge10.com/benchmarks/)):

| Metric | Unpaired Baseline | Paired `CodeForge 10 v1.1.0 + CoreForge 10 v3.2.0` | Verified Delta |
|---|---|---|---|
| Local `CF10` Project Scan (`18–19` files) | `8,662.9 ms` (cold CLI x 2) | `38.8 ms` warm daemon / `0.43 ms` RAM cache | **`223x – 20,146x` faster** |
| Final-Block Prompt Payload Compression | `72.0%` (`4/17` files inline) | `88.9%` (`0/22` unchanged inline; `11` AST+SQL skeletons) | **`+16.9 pts` leaner** |
| Total Output Tokens (`meter.sqlite`) | `168,441` | `89,031` | **`-47.1%`** |
| Settled BYOK LLM API Spend | `$3.0362` | `$1.7492` | **`-42.4%` (`$0.00` markup)** |
| Context-Ceiling Truncations / Holds | `6` truncations + `1` hold | `0` truncations · `0` holds | **`100%` eliminated** |
| End-to-End Hands-Free Build Time | `~59.5 min` (manual split) | `12.4 min` (`742.5s`, `45/45` `/dev/kvm` tests pass) | **`4.8x` faster** |

*(Small 1–2 file edits see little or no coprocessor compression gain; results vary by repository size, language, and chosen models.)*

---

## Verified Release Digests (`v1.1.0`)

- `codeforge10-mcp-1.1.0.mcpb`: `2c745569e7ed3472aa7cc3295d01129b5717a92b41e0f0f5b3b4c0e246b5340e`
- `codeforge10-vscode-1.1.0.vsix`: `711e9a73bc8f10339563982082f73e25c57c8a32849c4f249bb23228cd0f00db`
- Full 3-OS checksum manifest (`SHA256SUMS` + OpenPGP `.asc`): [https://codeforge10.com/SHA256SUMS](https://codeforge10.com/SHA256SUMS)

## Licensing

The plain-text connector scripts in this repository are licensed under the [MIT License](LICENSE). Installed `CodeForge 10` and `CoreForge 10` desktop software is governed by [`CF10-TERMS-EULA-1.3`](EULA.md) and [`CODEFORGE-10-SUPPLEMENT-1.0`](CODEFORGE-10-SUPPLEMENT-1.0.md) ([https://codeforge10.com/terms/](https://codeforge10.com/terms/)).

Copyright © 2026 CoreForge 10 LLC. U.S. & International Patent Pending.
