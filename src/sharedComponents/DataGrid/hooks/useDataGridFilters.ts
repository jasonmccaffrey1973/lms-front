import { useCallback, useMemo, useState } from "react"
import type { DataGridFilter } from "../dataGrid.types"

const useDataGridFilters = () => {
  const [filters, setFilters] = useState<DataGridFilter[]>([])

  const setFieldFilters = useCallback((field: string, values: string[]) => {
    const uniqueValues = [...new Set(values)]
    setFilters((prev) => [
      ...prev.filter((item) => item.field !== field),
      ...uniqueValues.map((value) => ({ field, value })),
    ])
  }, [])

  const removeFilter = useCallback((field: string) => {
    setFilters((prev) => prev.filter((item) => item.field !== field))
  }, [])

  const activeFilterCount = useMemo(
    () => new Set(filters.map((filter) => filter.field)).size,
    [filters]
  )

  return {
    filters,
    setFieldFilters,
    removeFilter,
    activeFilterCount,
  }
}

export default useDataGridFilters
