import type { ReactNode } from "react"
import type { SVGIconName } from "../SVG/SVGIcon"

type RowId = string
type DataGridSortDirection = "asc" | "desc"

type DataGridFilter = {
  field: string
  includeAll: boolean
  includeValues: string[]
  includeSearches: string[]
  excludeValues: string[]
  none: boolean
}

type DataGridFilterSelection = Omit<DataGridFilter, "field">

type DataGridFilterFieldConfig = {
  /** Stable key understood by the page's data and facet fetchers. */
  field: string
  /** Human-readable facet heading. */
  label: string
}

type DataGridFilterField<TData> = DataGridFilterFieldConfig & {
  /** Optional local-data value resolver for scalar or multi-valued fields. */
  getValue?: (row: TData) => string | string[] | null | undefined
}

type DataGridSort = {
  field: string
  direction: DataGridSortDirection
}

type DataGridFetchParams = {
  after: string | null
  first: number
  search: string
  filters: DataGridFilter[]
  sort: DataGridSort | null
}

type DataGridPage<TData> = {
  items: TData[]
  endCursor: string | null
  hasNextPage: boolean
  totalCount?: number
  filteredCount?: number
}

type DataGridFetchPage<TData> = (params: DataGridFetchParams) => Promise<DataGridPage<TData>>

type DataGridFacetOption = {
  value: string
  label: string
  count: number
}

type DataGridFacetOptionsPage = {
  options: DataGridFacetOption[]
  totalCount: number
  hasMore: boolean
}

type DataGridFetchFacetOptions = (params: {
  field: string
  search: string
  filters: DataGridFilter[]
  facetSearch: string
  limit: number
  offset: number
}) => Promise<DataGridFacetOptionsPage>

type DataGridColumn<TData> = {
  key: Extract<keyof TData, string>
  header?: string
  visible?: boolean
  sortable?: boolean
  render?: (row: TData) => ReactNode
}

type DataGridSelectionMode = "none" | "single" | "multiple"

type DataGridFooterAction<TData> = {
  id: string
  label: string
  svg?: SVGIconName
  onClick: (selectedRows: TData[]) => void | Promise<void>
  isVisible?: (selectedRows: TData[]) => boolean
  isDisabled?: (selectedRows: TData[]) => boolean
}

interface UseDataGridProps<TData> {
  initialData?: TData[]
  pageSize?: number
  fetchPage?: DataGridFetchPage<TData>
  fetchFacetOptions?: DataGridFetchFacetOptions
  filterableFields?: DataGridFilterField<TData>[]
  selectionMode?: DataGridSelectionMode
  enableColumnVisibilityToggle?: boolean
  onNewRecord?: (params: { type?: string }) => void
  refreshKey?: number | string
}

interface DataGridProps<TData extends Record<string, unknown>> extends UseDataGridProps<TData> {
  columns?: DataGridColumn<TData>[]
  rowIdKey?: Extract<keyof TData, string>
  emptyMessage?: string
  title?: string
  footerActions?: DataGridFooterAction<TData>[]
}

type SortDirection = "ASC" | "DESC"

export type {
  RowId,
  DataGridFilter,
  DataGridFilterSelection,
  DataGridFilterFieldConfig,
  DataGridFilterField,
  DataGridSortDirection,
  DataGridSort,
  DataGridFetchParams,
  DataGridPage,
  DataGridFetchPage,
  DataGridFacetOption,
  DataGridFacetOptionsPage,
  DataGridFetchFacetOptions,
  DataGridColumn,
  DataGridSelectionMode,
  DataGridFooterAction,
  UseDataGridProps,
  DataGridProps,
  SortDirection,
}
