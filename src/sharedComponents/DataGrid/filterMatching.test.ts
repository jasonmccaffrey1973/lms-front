import { describe, expect, it } from "vitest"
import type { DataGridFilter } from "./dataGrid.types"
import { matchesDataGridFilter } from "./filterMatching"

const makeFilter = (overrides: Partial<DataGridFilter> = {}): DataGridFilter => ({
  field: "name",
  includeAll: false,
  includeValues: [],
  includeSearches: [],
  excludeValues: [],
  none: false,
  ...overrides,
})

describe("matchesDataGridFilter", () => {
  it("matches explicitly included values", () => {
    expect(matchesDataGridFilter(makeFilter({ includeValues: ["Pat Smith"] }), "Pat Smith")).toBe(true)
    expect(matchesDataGridFilter(makeFilter({ includeValues: ["Pat Smith"] }), "Pat Jones")).toBe(false)
  })

  it("includes all values except explicit exclusions", () => {
    expect(matchesDataGridFilter(makeFilter({ includeAll: true }), "Pat Smith")).toBe(true)
    expect(matchesDataGridFilter(makeFilter({ includeAll: true, excludeValues: ["Pat Smith"] }), "Pat Smith")).toBe(false)
  })

  it("matches selected searches without case sensitivity and honors exclusions", () => {
    const filter = makeFilter({ includeSearches: ["PAT"], excludeValues: ["Pat Jones"] })
    expect(matchesDataGridFilter(filter, "Pat Smith")).toBe(true)
    expect(matchesDataGridFilter(filter, "Pat Jones")).toBe(false)
    expect(matchesDataGridFilter(filter, "Alice Smith")).toBe(false)
  })

  it("returns no matches for an explicit none selection", () => {
    expect(matchesDataGridFilter(makeFilter({ none: true }), "Pat Smith")).toBe(false)
  })
})
