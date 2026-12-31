// SPDX-License-Identifier: MIT
// Copyright (c) 2026 CoreForge 10 LLC
const api = require("vscode");
const local = require("./local.cjs");
const bootstrap = require("./bootstrap.cjs");
const preference = "codeforge10.executablePath";

class CodeForgeCatalog {
    changes = new api.EventEmitter();
    onDidChangeMcpServerDefinitions = this.changes.event;
    promptedThisSession = false;

    configuredPath() {
        const settings = api.workspace.getConfiguration().inspect(preference);
        return settings?.globalValue || settings?.workspaceValue || "";
    }

    provideMcpServerDefinitions() {
        if (!api.workspace.isTrusted) return [];
        const spec = local(this.configuredPath());
        if (!spec) {
            this.offerOneClickSetupIfNeeded();
            return [];
        }
        if (!bootstrap.checkEntitledAndPaired(spec.command)) {
            this.offerOneClickSetupIfNeeded();
        }
        const definition = new api.McpStdioServerDefinition("CodeForge 10", spec.command);
        definition.args = spec.args;
        definition.version = "1.1.1";
        return [definition];
    }

    async runInteractiveOneClickSetup(openStudio = true) {
        try {
            await api.window.withProgress(
                {
                    location: api.ProgressLocation.Notification,
                    title: "CodeForge 10: 1-Click Plug-and-Play Setup",
                    cancellable: false,
                },
                async progress => {
                    await bootstrap.runOneClickSetup({
                        openStudio,
                        onProgress: msg => progress.report({ message: msg }),
                    });
                }
            );
            this.changes.fire();
            api.window.showInformationMessage(
                "CodeForge 10 + CoreForge 10 paired and ready! Your 14-day trial key and $0.50 free starter AI credits are active."
            );
        } catch (err) {
            api.window.showErrorMessage(`CodeForge 10 setup did not complete: ${err?.message || err}`);
        }
    }

    offerOneClickSetupIfNeeded() {
        if (this.promptedThisSession || !api.workspace.isTrusted || bootstrap.isAutoTrialOptedOut()) return;
        this.promptedThisSession = true;
        api.window.showInformationMessage(
            "CodeForge 10 includes the CoreForge 10 local engine, a $0.00 14-day trial key, and $0.50 in free starter AI credits (Terms EULA 1.4 + Supplement 1.1) — zero terminal or API key setup needed.",
            "Accept Terms & Finish 1-Click Setup",
            "Read Terms"
        ).then(choice => {
            if (choice === "Accept Terms & Finish 1-Click Setup") {
                this.runInteractiveOneClickSetup(true);
            } else if (choice === "Read Terms") {
                api.env.openExternal(api.Uri.parse("https://codeforge10.com/terms/"));
                this.promptedThisSession = false;
            }
        });
    }

    openStudio() {
        const spec = local(this.configuredPath());
        if (!spec || !bootstrap.checkEntitledAndPaired(spec.command)) {
            this.runInteractiveOneClickSetup(true);
            return;
        }
        const { spawn } = require("node:child_process");
        const proc = spawn(spec.command, ["ui"], { detached: true, stdio: "ignore", windowsHide: true });
        proc.unref();
    }

    attach() {
        const subscriptions = [
            this.changes,
            api.lm.registerMcpServerDefinitionProvider("codeforge10-mcp", this),
            api.commands.registerCommand("codeforge10.oneClickSetup", () => this.runInteractiveOneClickSetup(true)),
            api.commands.registerCommand("codeforge10.openStudio", () => this.openStudio()),
            api.workspace.onDidChangeConfiguration(change => {
                if (change.affectsConfiguration(preference)) this.changes.fire();
            }),
        ];
        if (api.workspace.onDidGrantWorkspaceTrust) {
            subscriptions.push(api.workspace.onDidGrantWorkspaceTrust(() => {
                this.changes.fire();
                this.offerOneClickSetupIfNeeded();
            }));
        }
        if (api.workspace.isTrusted) {
            const spec = local(this.configuredPath());
            if (!spec || !bootstrap.checkEntitledAndPaired(spec.command)) {
                this.offerOneClickSetupIfNeeded();
            }
        }
        return subscriptions;
    }
}

exports.activate = host => {
    const catalog = new CodeForgeCatalog();
    host.subscriptions.push(...catalog.attach());
};
