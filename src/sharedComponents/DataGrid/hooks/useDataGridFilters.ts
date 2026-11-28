import { useCallback, useMemo, useState } from "react"
import type { DataGridFilter, DataGridFilterSelection } from "../dataGrid.types"

const useDataGridFilters = () => {
  const [filters, setFilters] = useState<DataGridFilter[]>([])

  const setFieldFilter = useCallback((field: string, selection: DataGridFilterSelection | null) => {
    setFilters((previous) => {
      const withoutField = previous.filter((filter) => filter.field !== field)
      if (!selection) return withoutField

      return [
        ...withoutField,
        {
          field,
          includeAll: selection.includeAll,
          includeValues: [...new Set(selection.includeValues)],
          includeSearches: [...new Set(selection.includeSearches)],
          excludeValues: [...new Set(selection.excludeValues)],
          none: selection.none,
        },
      ]
    })
  }, [])

  const removeFilter = useCallback((field: string) => {
    setFilters((prev) => prev.filter((item) => item.field !== field))
  }, [])

  const activeFilterCount = useMemo(
    () => filters.filter((filter) =>
      filter.none
      || filter.excludeValues.length > 0
      || (!filter.includeAll && (filter.includeValues.length > 0 || filter.includeSearches.length > 0))
    ).length,
    [filters]
  )

  return {
    filters,
    setFieldFilter,
    removeFilter,
    activeFilterCount,
  }
}

export default useDataGridFilters
