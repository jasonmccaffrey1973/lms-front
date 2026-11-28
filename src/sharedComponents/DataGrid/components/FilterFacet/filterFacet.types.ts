import type { DataGridFetchFacetOptions, DataGridFilter } from "../../dataGrid.types"

interface FilterFacetProps {
  name: string
  filters: DataGridFilter[]
  setFieldFilters: (field: string, values: string[]) => void
  search: string
  prefetchFacetOptions: boolean
  fetchFacetOptions?: DataGridFetchFacetOptions
}

type FilterOption = {
    value: string
    label: string
    count?: number
}



export type {
  FilterFacetProps,
  FilterOption
}
