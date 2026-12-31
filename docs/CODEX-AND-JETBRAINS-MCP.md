# OpenAI Codex & JetBrains AI Assistant — Local `stdio` MCP Setup (`CodeForge 10`)

Tested minimal local `stdio` Model Context Protocol (`MCP`) setup, tool discovery, harmless read verification (`$0.00` AI spend), runnable sample check, and clean removal for **OpenAI Codex** and **JetBrains AI Assistant**.

---

## Prerequisites & Pinned Binary Paths

Install **CodeForge 10** (which includes and pairs **CoreForge 10 v3.2.0** automatically) from [https://codeforge10.com/#start](https://codeforge10.com/#start).

Pinned executable paths by OS:
- **macOS:** `/Applications/CodeForge 10.app/Contents/Resources/codeforge/codeforge` *(or `~/.local/bin/codeforge`)*
- **Linux:** `/usr/bin/codeforge` *(Debian/Ubuntu `.deb`)* or `~/.local/bin/codeforge`
- **Windows 10/11 x64:** `%LOCALAPPDATA%\Programs\CodeForge 10\codeforge.exe` *(e.g. `C:\Users\<You>\AppData\Local\Programs\CodeForge 10\codeforge.exe`)*

> **Trial & Opt-Out Notice:** On first consented setup (`codeforge pair-cf10 --accept-terms` or clicking `"Accept Terms & Start Building"` in `codeforge ui`), CodeForge 10 activates a machine-bound `$0.00` 14-day unified trial key (`CF10-TERMS-EULA-1.4` + `CODEFORGE-10-SUPPLEMENT-1.1`, no card or auto-renewal) and loads `$0.50` in one-time starter AI credits. Set `CF10_NO_AUTO_TRIAL=1` (or `CODEFORGE_NO_AUTO_TRIAL=1`) in your environment to opt out of automatic trial registration; revoke anytime with `codeforge trial --revoke`.

---

## 1. OpenAI Codex CLI & Desktop (`stdio` MCP)

Official documentation: [https://developers.openai.com/codex/mcp/](https://developers.openai.com/codex/mcp/)

*(Note: Configuring a local `stdio` MCP server in `~/.codex/config.toml` connects your local Codex installation on your machine; local configuration does not establish or imply third-party OpenAI directory allowlisting under [desktop-only deployment rules](https://developers.openai.com/plugins/deploy/desktop-only).)*

### A. Minimal Configuration (`~/.codex/config.toml` or project `.codex/config.toml`)

**macOS (`.pkg` / Homebrew install):**
```toml
[mcp_servers.codeforge10]
command = "/Applications/CodeForge 10.app/Contents/Resources/codeforge/codeforge"
args = ["mcp"]
```

**Linux (`.deb` install):**
```toml
[mcp_servers.codeforge10]
command = "/usr/bin/codeforge"
args = ["mcp"]
```

**Windows 10/11 x64 (`Setup-x64.exe` install — replace `<You>` with your Windows username):**
```toml
[mcp_servers.codeforge10]
command = 'C:\Users\<You>\AppData\Local\Programs\CodeForge 10\codeforge.exe'
args = ["mcp"]
```

*(Or register via the Codex CLI in one line, e.g. on macOS:)*
```sh
codex mcp add codeforge10 -- "/Applications/CodeForge 10.app/Contents/Resources/codeforge/codeforge" mcp
```

### B. Tool Discovery & Harmless Read Check (`$0.00` Spend)

Start a new Codex session and send this read-only verification prompt:

> List the MCP tools exposed by `codeforge10`, then call `codeforge_status` (read-only, `$0.00` AI spend) and report the local execution mode, `CoreForge 10` companion lease status, and active credit / BYOK provider status. Do not start any paid model call yet.

Expected tool discovery (`8` software-engineering tools on `v1.1.x`; companion pairing and visual asset generation stay inside the 1-click installer & local `127.0.0.1` Studio UI): `codeforge_status`, `codeforge_agent_manifest`, `codeforge_list_projects`, `codeforge_create_project`, `codeforge_plan_consensus`, `codeforge_chop_step`, `codeforge_adjudicate`, `codeforge_cut_release`.

### C. Clean Removal

```sh
codex mcp remove codeforge10
```
*(Or delete the `[mcp_servers.codeforge10]` block from `~/.codex/config.toml` and restart Codex.)*

---

## 2. JetBrains AI Assistant (`stdio` MCP — IntelliJ IDEA, PyCharm, WebStorm, GoLand, Rider, CLion, RustRover)

Official documentation: [https://www.jetbrains.com/help/ai-assistant/mcp.html](https://www.jetbrains.com/help/ai-assistant/mcp.html)

Works across JetBrains IDEs out of the box via built-in MCP `stdio` support — no custom Java/Kotlin IDE plugin required.

### A. Minimal JSON Setup

1. Open your JetBrains IDE -> **Settings** (**Preferences** on macOS) -> **Tools** -> **AI Assistant** -> **Model Context Protocol (MCP)**.
2. Click **`+` (Add)** -> **As JSON**, paste the snippet for your OS, and click **OK / Apply**:

**macOS:**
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

**Linux:**
```json
{
  "mcpServers": {
    "codeforge10": {
      "command": "/usr/bin/codeforge",
      "args": ["mcp"]
    }
  }
}
```

**Windows 10/11 x64 (replace `<You>` with your Windows username):**
```json
{
  "mcpServers": {
    "codeforge10": {
      "command": "C:\\Users\\<You>\\AppData\\Local\\Programs\\CodeForge 10\\codeforge.exe",
      "args": ["mcp"]
    }
  }
}
```

### B. Tool Discovery & Harmless Read Check (`$0.00` Spend)

1. Confirm `codeforge10` shows a green connected status in **Tools -> AI Assistant -> Model Context Protocol (MCP)**.
2. In the JetBrains AI Assistant chat tool window, run:

> Call `codeforge_status` on `codeforge10` and show me the local engine health, `CoreForge 10` companion lease status, and active credit / BYOK provider status (`$0.00` spend).

### C. Clean Removal

Open **Settings / Preferences** -> **Tools** -> **AI Assistant** -> **Model Context Protocol (MCP)**, select **`codeforge10`**, click **`-` (Remove)**, and click **Apply**.

---

## 3. Companion `CoreForge 10` (`cf10`) Desktop Compute MCP Recipes

To expose direct `CoreForge 10` multi-core SIMD/GPU batch tools (`cf10_multicore_status`, `cf10_multicore_batch`) alongside `CodeForge 10` in OpenAI Codex or JetBrains AI Assistant, see the tested companion recipes in [`HalMaor/coreforge10-openai`](https://github.com/HalMaor/coreforge10-openai) and [`HalMaor/coreforge10-plugins`](https://github.com/HalMaor/coreforge10-plugins).
