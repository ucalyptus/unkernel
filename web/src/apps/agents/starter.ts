// SPDX-License-Identifier: MIT
// Copyright (C) 2026 ucalyptus
// Herdr starter: runs the repository's starter/Starterfile with
// STARTER_OMP=0, which installs Python support and Herdr into ~/.local/bin
// (OMP is skipped on the page). Debian only, like the Starterfile. boot.ts
// launches it by itself once the guest is up when ~/.local/bin/herdr is
// missing (autoStarter()); the launcher runs it again on demand. Its
// terminal stays afterwards, as a login shell whose ~/.profile puts
// ~/.local/bin on PATH, so `herdr` runs there.
import type { TerminalApp } from "../types.ts";

export default {
	id: "starter",
	title: "Herdr starter",
	desc: "Runs starter/Starterfile: Python support and Herdr in ~/.local/bin (no OMP)",
	icon: "🐑",
	colors: ["#65a30d", "#1a2e05"],
	needs: { net: true },
	// The Starterfile runs apt-get itself; Debian only.
	packages: { debian: [] },
	terminal: "window",
	// Loaded at launch, not imported statically: keeps the script's text out of the page's main chunk (types.ts `files`).
	files: async () => ({ Starterfile: { content: (await import("../../../../starter/Starterfile?raw")).default, mode: 0o755 } }),
	commands: ["STARTER_OMP=0 sh ./Starterfile"],
} satisfies TerminalApp;
