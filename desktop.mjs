// SPDX-License-Identifier: MIT
// Copyright (c) 2026 CoreForge 10 LLC
import { spawn } from "node:child_process";
import { once } from "node:events";
import local from "./local.cjs";

async function launch(selection) {
    const spec = selection.length === 1 && local(selection[0]);
    if (!spec) {
        console.error("Select a local CodeForge 10 application by full path (codeforge or codeforge.exe).");
        return 2;
    }
    const task = spawn(spec.command, spec.args, {
        stdio: [0, 1, 2], windowsHide: true, shell: false
    });
    const forward = signal => () => {
        if (task.exitCode === null && task.signalCode === null) task.kill(signal);
    };
    const interrupt = forward("SIGINT");
    const terminate = forward("SIGTERM");
    process.on("SIGINT", interrupt);
    process.on("SIGTERM", terminate);
    try {
        const [status, reason] = await once(task, "close");
        return status ?? (reason === "SIGINT" ? 130 : 143);
    } finally {
        process.off("SIGINT", interrupt);
        process.off("SIGTERM", terminate);
    }
}

try {
    process.exitCode = await launch(process.argv.slice(2));
} catch {
    console.error("The selected application could not launch. Check the file and its execution permissions.");
    process.exitCode = 1;
}
