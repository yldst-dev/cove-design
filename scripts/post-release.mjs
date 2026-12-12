import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"))
const expectedVersion = pkg.version
const siteUrl = "https://cove.design.yldst.com"

const endpoints = [
  "/llms.txt",
  "/design-tokens.json",
  "/design-rules.json",
  "/components-catalog.json",
  "/skill/SKILL.md",
]

function runCommand(bin, args) {
  execFileSync(bin, args, { cwd: rootDir, stdio: "inherit" })
}

async function verifyLiveEndpoints() {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const results = await Promise.all(
      endpoints.map(async (endpoint) => {
        const res = await fetch(`${siteUrl}${endpoint}?t=${Date.now()}`, { cache: "no-store" })
        const body = await res.text()
        let version = null
        if (endpoint.endsWith(".json")) {
          version = JSON.parse(body).version ?? null
        } else if (endpoint === "/skill/SKILL.md") {
          version = body.match(/version:\s*"([^"]+)"/)?.[1] ?? null
        }
        return {
          path: endpoint,
          status: res.status,
          cors: res.headers.get("access-control-allow-origin"),
          version,
        }
      }),
    )

    const allOk = results.every(
      (item) =>
        item.status === 200 &&
        item.cors === "*" &&
        (item.version === null || item.version === expectedVersion),
    )

    if (allOk) return results
    if (attempt < 3) {
      await new Promise((resolve) => setTimeout(resolve, 2000))
    } else {
      throw new Error(
        `Live verification failed for v${expectedVersion}: ${JSON.stringify(results)}`,
      )
    }
  }
  return []
}

const verifyOnly = process.argv.includes("--verify-only")

if (verifyOnly) {
  const liveResults = await verifyLiveEndpoints()
  console.log(JSON.stringify({ version: expectedVersion, liveEndpoints: liveResults }, null, 2))
  process.exit(0)
}

runCommand("npm", ["run", "deploy"])
const liveResults = await verifyLiveEndpoints()

runCommand("npx", ["skills", "add", "yldst-dev/cove-design", "--skill", "cove-design", "-g", "-y"])

const installedSkillPath = path.join(os.homedir(), ".agents", "skills", "cove-design", "SKILL.md")
const installedSkillText = fs.readFileSync(installedSkillPath, "utf8")
const installedVersion = installedSkillText.match(/version:\s*"([^"]+)"/)?.[1] ?? null

if (installedVersion !== expectedVersion) {
  throw new Error(
    `Global cove-design skill version mismatch: expected ${expectedVersion}, got ${installedVersion}`,
  )
}

console.log(
  JSON.stringify(
    {
      version: expectedVersion,
      liveEndpoints: liveResults,
      globalSkillVersion: installedVersion,
    },
    null,
    2,
  ),
)
