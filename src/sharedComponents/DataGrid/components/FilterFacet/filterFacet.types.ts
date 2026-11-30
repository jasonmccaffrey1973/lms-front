import type { DataGridFetchFacetOptions, DataGridFilter } from "../../dataGrid.types"

interface FilterFacetProps {
  field: string
  label: string
  filters: DataGridFilter[]
  setFieldFilter: (field: string, selection: Omit<DataGridFilter, "field"> | null) => void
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
