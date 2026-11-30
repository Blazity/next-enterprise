#!/usr/bin/env node
/**
 * Writes per-route client JavaScript sizes to `.next/analyze/__bundle_analysis.json`, in the format that
 * `nextjs-bundle-analysis compare` reads: `{ "<route>": { raw, gzip }, __global: { raw, gzip } }`.
 *
 * Reads the App Router build output of Next.js 16 (Turbopack):
 * - `build-manifest.json` `rootMainFiles`: chunks every route loads (reported as `__global`).
 * - `server/app/**\/*_client-reference-manifest.js` `entryJSFiles`: each route's own chunks. A route's size
 *   excludes the global chunks, so a change to shared code shows up once, under `__global`.
 *
 * Based on the HashiCorp nextjs-bundle-analysis report script (MPL-2.0).
 */
import fs from "node:fs"
import path from "node:path"
import vm from "node:vm"
import { gzipSync } from "node:zlib"

const pkg = JSON.parse(fs.readFileSync(path.join(process.cwd(), "package.json"), "utf8"))
const buildDir = path.join(process.cwd(), pkg.nextBundleAnalysis?.buildOutputDirectory ?? ".next")

if (!fs.existsSync(path.join(buildDir, "build-manifest.json"))) {
  console.error(`No build output found at "${buildDir}". Run "next build" first.`)
  process.exit(1)
}

const buildManifest = JSON.parse(fs.readFileSync(path.join(buildDir, "build-manifest.json"), "utf8"))
const globalChunks = new Set(buildManifest.rootMainFiles)

const sizeCache = new Map()
function chunkSize(chunk) {
  if (!sizeCache.has(chunk)) {
    const content = fs.readFileSync(path.join(buildDir, chunk))
    sizeCache.set(chunk, { raw: content.byteLength, gzip: gzipSync(content).byteLength })
  }
  return sizeCache.get(chunk)
}

function totalSize(chunks) {
  let raw = 0
  let gzip = 0
  for (const chunk of chunks) {
    const size = chunkSize(chunk)
    raw += size.raw
    gzip += size.gzip
  }
  return { raw, gzip }
}

// Each client reference manifest assigns `globalThis.__RSC_MANIFEST["<route>"]`; run it in a sandbox to read it.
function readClientManifests(dir) {
  const manifests = {}
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      Object.assign(manifests, readClientManifests(fullPath))
    } else if (entry.name.endsWith("_client-reference-manifest.js")) {
      const sandbox = { globalThis: {} }
      vm.runInNewContext(fs.readFileSync(fullPath, "utf8"), sandbox)
      Object.assign(manifests, sandbox.globalThis.__RSC_MANIFEST)
    }
  }
  return manifests
}

const appDir = path.join(buildDir, "server", "app")
const routes = {}
for (const [route, manifest] of Object.entries(readClientManifests(appDir))) {
  // Route handlers ship no client JavaScript.
  if (route.endsWith("/route")) continue
  const chunks = new Set(Object.values(manifest.entryJSFiles ?? {}).flat())
  routes[route] = totalSize([...chunks].filter((chunk) => !globalChunks.has(chunk)))
}

const output = JSON.stringify({ ...routes, __global: totalSize(globalChunks) })
console.log(output)

fs.mkdirSync(path.join(buildDir, "analyze"), { recursive: true })
fs.writeFileSync(path.join(buildDir, "analyze", "__bundle_analysis.json"), output)
