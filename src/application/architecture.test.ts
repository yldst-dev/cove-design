import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const srcRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

function collectTsFiles(dir: string): string[] {
  const results: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectTsFiles(full))
    } else if (
      entry.isFile() &&
      /\.(ts|tsx)$/.test(entry.name) &&
      !entry.name.endsWith(".test.ts")
    ) {
      results.push(full)
    }
  }
  return results
}

function readImports(filePath: string): string[] {
  const content = fs.readFileSync(filePath, "utf8")
  const matches = content.matchAll(/from\s+["']([^"']+)["']/g)
  return Array.from(matches, (match) => match[1])
}

test("clean architecture dependency rule is respected across layers", () => {
  for (const file of collectTsFiles(path.join(srcRoot, "domain"))) {
    for (const specifier of readImports(file)) {
      assert.equal(
        /^(?:react|@\/application|@\/infrastructure|@\/presentation|\.\.\/(?:application|infrastructure|presentation))/.test(
          specifier,
        ),
        false,
        `domain file ${path.relative(srcRoot, file)} must not import ${specifier}`,
      )
    }
  }

  for (const file of collectTsFiles(path.join(srcRoot, "application"))) {
    for (const specifier of readImports(file)) {
      assert.equal(
        /^(?:react|@\/infrastructure|@\/presentation|\.\.\/(?:infrastructure|presentation))/.test(
          specifier,
        ),
        false,
        `application file ${path.relative(srcRoot, file)} must not import ${specifier}`,
      )
    }
  }

  for (const file of collectTsFiles(path.join(srcRoot, "infrastructure"))) {
    for (const specifier of readImports(file)) {
      assert.equal(
        /^(?:react|@\/presentation|\.\.\/presentation)/.test(specifier),
        false,
        `infrastructure file ${path.relative(srcRoot, file)} must not import ${specifier}`,
      )
    }
  }
})
