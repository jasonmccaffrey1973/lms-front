import type { DataGridFilter } from "./dataGrid.types"

const matchesDataGridFilter = (filter: DataGridFilter, value: string) => {
  if (filter.none) return false
  if (filter.excludeValues.includes(value)) return false

  return filter.includeAll
    || filter.includeValues.includes(value)
    || filter.includeSearches.some((search) => value.toLowerCase().includes(search.toLowerCase()))
}

export { matchesDataGridFilter }
