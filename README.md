# CodeForge 10 — Plug-and-Play AI Studio & MCP Connector (`v1.1.2`)

**CoreForge 10 LLC** · [https://codeforge10.com/#start](https://codeforge10.com/#start) · [https://coreforge10.com/codeforge/](https://coreforge10.com/codeforge/) · MIT Connector License

Zero-ceremony plug-and-play VS Code, Cursor, Windsurf, Claude, OpenAI Codex, and JetBrains AI Assistant Model Context Protocol (`MCP`) connector for **CodeForge 10** — the guided idea-to-software AI studio paired with **CoreForge 10 v3.2.0** under one shared machine key (`cf10_bundle_shared`).

---

## 1-Click Plug-and-Play Experience (No Terminal or API Keys Required)

1. **Install or Open:** Install **CodeForge 10** from [https://codeforge10.com/#start](https://codeforge10.com/#start) or install this extension directly in VS Code / Cursor / Windsurf / Claude Desktop.
2. **Click `"Accept Terms & Finish 1-Click Setup"` Once:**
   - Automatically detects (or SHA-256 + `BinarySeal` downloads and installs) **both `CodeForge 10` and `CoreForge 10 v3.2.0`** — never leaving `CodeForge 10` without its local `CoreForge 10` accelerator.
   - Automatically activates your **`$0.00` 14-day unified trial key** (no credit card or auto-renewal; set `CF10_NO_AUTO_TRIAL=1` in CI/enterprise environments to opt out; revoke anytime with `codeforge trial --revoke`).
   - Automatically loads **`$0.50` in free starter AI build credits** out of the box across **OpenAI GPT, Anthropic Claude, Google Gemini, xAI Grok, and Fola Voice**, and opens the visual Studio ready to build!
3. **Keep Building Anytime:**
   - Top up **Piggy Bank Instant Build Credits (`+$10` / `+$25` / `+$50`)** in 1 click via live Stripe Checkout (`Accurate Ventures, LLC`, authorized parent Merchant of Record for `CoreForge 10 LLC`), **or**
   - Connect your own provider API keys anytime (`1x` Direct BYOK, `$0.00` platform markup) inside the optional Advanced Developers drawer to **save 50%** on token usage.

---

## Try Your First Sample Job: Fictional Two-CSV Order Reconciliation (`"0012"` vs `"12"` + Duplicate Refund)

> **Note:** The unit tests in [`samples/order-reconciliation/`](samples/order-reconciliation/) **fail on purpose until the fix is applied**, so you can verify a real failing-then-passing test and diff.

Built for agencies inheriting an AI-generated prototype, operations staff reconciling orders, and maintainers checking diffs, tests, and rollback safety — using **zero customer files** ([`samples/order-reconciliation/`](samples/order-reconciliation/)):

- **`orders.csv`:** `4` fulfilled orders (`$169.00` gross), including leading-zero string ID `"0012"` (`$47.00`) alongside `"12"` (`$22.00`).
- **`refunds.csv`:** `RF-9001` on `"0012"` (`$12.00`) plus duplicate `RF-9002` posted twice against `"0048"` (`$15.00` × 2).
- **Inherited Buggy Prototype (`reconcile.py`):** Coerces `int(order_id)` (colliding `"0012"` into `"12"`) and double-subtracts `RF-9002`, failing `test_reconcile.py` with `3` orders and `$92.00`.

### Run It in Studio or Ask Your Connected MCP Assistant

- **In CodeForge 10 Studio (`$0.00` Local Run or `~$0.03` Live AI Fix):** Click **`▶ Run Sample & Checked Preview ($0.00 Local Test + Diff)`** at the top of Studio to watch the failing baseline turn green (`4` distinct orders, `"0012"` ≠ `"12"`, duplicate `RF-9002` `$15.00` caught once, **`$142.00` (`14200` cents) corrected net total**, unified diff, rollback check, and **`SAMPLE FIXTURE`** preview), or click **`🤖 Open Buggy Fixture for Live AI Fix`** (`~$0.03` retail on your `$0.50` starter credit; `2` models: Writer + Independent Reviewer, `$0.25` cap).
- **In VS Code, Claude Code/Desktop, OpenAI Codex, or JetBrains AI Assistant:** Copy and paste:

> First call `codeforge_status` (`$0.00` local read) and confirm setup. Then inspect `samples/order-reconciliation/` (`orders.csv`, `refunds.csv`, `reconcile.py`, `test_reconcile.py`): run the unit test first to confirm the inherited prototype fails, then fix `reconcile.py` so string `order_id` `"0012"` stays distinct from `"12"` and duplicate `refund_id` `"RF-9002"` (`$15.00`) is excluded once. Show me the unified diff, passing test output, and verified `$142.00` (`14200` cents) net total across all `4` orders. Before offering any optional 4-model comparison, state the exact provider scope (`4` external providers) and estimated cost first.

*(Scope & Cost Note: Local sample verification calls `0` external AI providers (`$0.00`). A 2-model AI fix + independent review costs ~3–4 cents retail against the one-time `$0.50` starter grant (`~1.6` cents on Direct BYOK). Optional 4-model comparison calls OpenAI, Anthropic, Google Gemini, and xAI Grok and is offered only when active balance/BYOK covers the `$0.34` worst-case hold; the `$0.50` starter grant covers this compact sample when unused, not arbitrary multi-block 4-model jobs.)*

---

## OpenAI Codex & JetBrains AI Assistant (`stdio` MCP Setup)

Full OS-by-OS setup, tool discovery, harmless read check (`codeforge_status`, `$0.00` spend), and clean removal recipes: **[`docs/CODEX-AND-JETBRAINS-MCP.md`](docs/CODEX-AND-JETBRAINS-MCP.md)** (companion `CoreForge 10` recipes: [`HalMaor/coreforge10-openai/blob/main/CODEX-AND-JETBRAINS-MCP.md`](https://github.com/HalMaor/coreforge10-openai/blob/main/CODEX-AND-JETBRAINS-MCP.md)).

- **OpenAI Codex (`~/.codex/config.toml` · [developers.openai.com/codex/mcp](https://developers.openai.com/codex/mcp/)):**
  ```toml
  [mcp_servers.codeforge10]
  command = "/Applications/CodeForge 10.app/Contents/Resources/codeforge/codeforge" # Linux: /usr/bin/codeforge | Win: C:\Users\<You>\AppData\Local\Programs\CodeForge 10\codeforge.exe
  args = ["mcp"]
  ```
  Remove anytime: `codex mcp remove codeforge10`.
- **JetBrains AI Assistant (`Settings -> Tools -> AI Assistant -> Model Context Protocol (MCP) -> + -> As JSON` · [jetbrains.com/help/ai-assistant/mcp.html](https://www.jetbrains.com/help/ai-assistant/mcp.html)):**
  ```json
  {
    "mcpServers": {
      "codeforge10": {
        "command": "/Applications/CodeForge 10.app/Contents/Resources/codeforge/codeforge",
        "args": ["mcp"]
      }
    }
  }
  ```

---

## Commands (VS Code Command Palette)

- **`CodeForge 10: Open Plug-and-Play Studio`** — Launches the visual `CodeForge 10` Studio in your browser (running 1-click setup automatically if needed).
- **`CodeForge 10: Accept Terms & Finish 1-Click Setup`** — Installs/verifies `CodeForge 10` + `CoreForge 10 v3.2.0`, pairs the 14-day trial lease, and activates `$0.50` starter AI credits.

---

## What Leaves Your Computer

Project files, diffs, and test runs are stored and executed in your local project folder (no background repo upload or cloud project hosting). Steps that use an AI model send only the prompt and code/diff context needed for that step to the AI provider(s) you choose — either directly with your own API keys (`BYOK`) or through the `CodeForge 10` credit gateway (which never trains on customer code and caches settled responses `<= 256 KiB` strictly for idempotent retry safety) — plus minimal license and credit-balance checks ([https://codeforge10.com/terms/](https://codeforge10.com/terms/)).

---

## Licensing

The plain-text connector scripts and synthetic sample fixtures in this repository (`ide.cjs`, `local.cjs`, `bootstrap.cjs`, `desktop.mjs`, `samples/`) are licensed under the [MIT License](LICENSE). Installed `CodeForge 10` and `CoreForge 10` desktop software is governed by [`CF10-TERMS-EULA-1.4`](EULA.md) and [`CODEFORGE-10-SUPPLEMENT-1.1`](CODEFORGE-10-SUPPLEMENT-1.1.md) ([https://codeforge10.com/terms/](https://codeforge10.com/terms/)).

Copyright © 2026 CoreForge 10 LLC. U.S. & International Patent Pending.
