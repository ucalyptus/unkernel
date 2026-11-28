// SPDX-License-Identifier: MIT
// Copyright (C) 2026 ucalyptus
// Request methods (a Nitro middleware on every route, vite.config.ts): the
// page is static, so GET and HEAD go on to it; OPTIONS gets 204 with Allow
// (no CORS: the page offers nothing cross-origin) and any other method 405,
// instead of the SPA fallback answering them with the page.
import { defineHandler } from "nitro";

const ALLOW = "GET, HEAD, OPTIONS";

export default defineHandler((event) => {
	const method = event.req.method;
	if (method === "GET" || method === "HEAD") return;
	return new Response(null, { status: method === "OPTIONS" ? 204 : 405, headers: { allow: ALLOW, "cache-control": "no-store" } });
});
