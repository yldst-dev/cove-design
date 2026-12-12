import assert from "node:assert/strict"
import test from "node:test"

import { cn } from "./lib/utils.ts"

test("cn resolves conflicts between custom cove radius tokens and standard rounded utilities", () => {
  assert.equal(cn("rounded-track border", "rounded-3xl"), "border rounded-3xl")
  assert.equal(cn("rounded-3xl", "rounded-track"), "rounded-track")
  assert.equal(cn("rounded-control px-4", "rounded-xl"), "px-4 rounded-xl")
  assert.equal(cn("rounded-xl", "rounded-control"), "rounded-control")
})
