#!/usr/bin/env node
// Lance le serveur MCP Roadtrip sur l'entrée et la sortie standard.
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { createServer } from "../src/server.mjs"

const here = resolve(fileURLToPath(import.meta.url), "..")
const read = (/** @type {string} */ file) => JSON.parse(readFileSync(resolve(here, file), "utf8"))
const catalog = read("../dist/catalog.json")
const { version } = read("../package.json")
await createServer(catalog, version).connect(new StdioServerTransport())
