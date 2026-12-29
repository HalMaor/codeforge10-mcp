// SPDX-License-Identifier: MIT
// Copyright (c) 2026 CoreForge 10 LLC
// Return a local launch specification or null. Never discover commands on PATH.
const paths = require("node:path");
module.exports = function resolveLocal(candidate) {
    if (typeof candidate !== "string" || /[\x00-\x1f]/.test(candidate)) return null;
    const parsed = paths.parse(candidate);
    const match = process.platform === "win32"
        ? /^[A-Za-z]:[\\/]$/.test(parsed.root) && /^codeforge[.]exe$/i.test(parsed.base)
        : parsed.root === "/" && parsed.base === "codeforge";
    if (!match || /[\\/]$/.test(candidate)) return null;
    return { command: candidate, args: ["mcp"] };
};
