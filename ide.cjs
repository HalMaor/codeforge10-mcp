// SPDX-License-Identifier: MIT
// Copyright (c) 2026 CoreForge 10 LLC
const api = require("vscode");
const local = require("./local.cjs");
const preference = "codeforge10.executablePath";

class CodeForgeCatalog {
    changes = new api.EventEmitter();
    onDidChangeMcpServerDefinitions = this.changes.event;

    provideMcpServerDefinitions() {
        const settings = api.workspace.getConfiguration().inspect(preference);
        const spec = api.workspace.isTrusted && local(settings?.globalValue);
        if (!spec) return [];
        const definition = new api.McpStdioServerDefinition("CodeForge 10", spec.command);
        definition.args = spec.args;
        definition.version = "1.1.0";
        return [definition];
    }

    attach() {
        const subscriptions = [
            this.changes,
            api.lm.registerMcpServerDefinitionProvider("codeforge10-mcp", this),
            api.workspace.onDidChangeConfiguration(change => {
                if (change.affectsConfiguration(preference)) this.changes.fire();
            })
        ];
        if (api.workspace.onDidGrantWorkspaceTrust) {
            subscriptions.push(api.workspace.onDidGrantWorkspaceTrust(() => this.changes.fire()));
        }
        return subscriptions;
    }
}
exports.activate = host => {
    const catalog = new CodeForgeCatalog();
    host.subscriptions.push(...catalog.attach());
};
