import { createElement, useCallback, useEffect, useMemo, useState } from "react"
import useRightSidebar from "../../templates/useRightSidebar"
import FiltersPanel from "./components/FiltersPanel"
import type { DataGridColumn, DataGridFooterAction, DataGridProps, RowId } from "./dataGrid.types"
import useDataGridController from "./hooks/useDataGridController"

const DEFAULT_EMPTY_MESSAGE = "No rows found."
const DEFAULT_ROW_ID_KEY = "id"

const useDataGrid = <TData extends Record<string, unknown>,>({
  initialData = [],
  pageSize = 50,
  fetchPage,
  fetchFacetOptions,
  filterableFields,
  columns,
  rowIdKey = DEFAULT_ROW_ID_KEY as Extract<keyof TData, string>,
  emptyMessage = DEFAULT_EMPTY_MESSAGE,
  selectionMode = "none",
  enableColumnVisibilityToggle = false,
  onNewRecord,
  footerActions = [],
  refreshKey,
}: DataGridProps<TData>) => {
  const { setRightSidebarContent, openRightSideBar } = useRightSidebar()
  const {
    searchValue,
    debouncedSearchValue,
    setSearchValue,
    rows,
    totalCount,
    filteredCount,
    sort,
    toggleSort,
    loading,
    hasLoadedInitialPage,
    error,
    hasNextPage,
    loadMoreRef,
    filters,
    setFieldFilter,
    removeFilter,
    activeFilterCount,
    availableFilterFields,
  } = useDataGridController<TData>({
    initialData,
    pageSize,
    fetchPage,
    filterableFields,
    refreshKey,
  })

  const resolvedColumns = useMemo(() => {
    if (columns && columns.length > 0) {
      return columns
    }
    const firstRow = rows[0]
    if (!firstRow) {
      return [] as DataGridColumn<TData>[]
    }

    const fallbackColumns: DataGridColumn<TData>[] = (Object.keys(firstRow) as Array<
      Extract<keyof TData, string>
    >).map((key) => ({
      key,
      header: key,
    }))

    return fallbackColumns
  }, [columns, rows])
  const [columnVisibilityOverrides, setColumnVisibilityOverrides] = useState<Record<string, boolean>>({})

  const visibleColumnKeys = useMemo(
    () =>
      resolvedColumns
        .filter((column) => {
          const override = columnVisibilityOverrides[column.key]
          return override ?? (column.visible !== false)
        })
        .map((column) => column.key),
    [columnVisibilityOverrides, resolvedColumns]
  )

  const visibleColumns = useMemo(
    () => resolvedColumns.filter((column) => visibleColumnKeys.includes(column.key)),
    [resolvedColumns, visibleColumnKeys]
  )

  const toggleColumnVisibility = useCallback((key: string) => {
    setColumnVisibilityOverrides((prev) => {
      const current = prev[key]
      const defaultIsVisible =
        resolvedColumns.find((column) => column.key === key)?.visible !== false
      return {
        ...prev,
        [key]: current === undefined ? !defaultIsVisible : !current,
      }
    })
  }, [resolvedColumns])

  const resolvedRowIdKey = rowIdKey
  const resolveRowId = useCallback(
    (row: TData, index: number) => {
      const rowIdCandidate = row[resolvedRowIdKey]
      if (typeof rowIdCandidate === "string") {
        return rowIdCandidate
      }
      return `${resolvedRowIdKey}-${index}`
    },
    [resolvedRowIdKey]
  )

  const [selectedRowIds, setSelectedRowIds] = useState<Set<RowId>>(() => new Set())

  useEffect(() => {
    if (refreshKey !== undefined) {
      setSelectedRowIds(new Set())
    }
  }, [refreshKey])

  const selectedRows = useMemo(
    () => rows.filter((row, index) => selectedRowIds.has(resolveRowId(row, index))),
    [resolveRowId, rows, selectedRowIds]
  )

  const toggleRowSelection = useCallback(
    (rowId: RowId) => {
      if (selectionMode === "none") {
        return
      }
      setSelectedRowIds((prev) => {
        const hasRow = prev.has(rowId)
        if (selectionMode === "single") {
          return hasRow ? new Set() : new Set([rowId])
        }
        const next = new Set(prev)
        if (hasRow) next.delete(rowId)
        else next.add(rowId)
        return next
      })
    },
    [selectionMode]
  )

  const allRowIds = useMemo(() => rows.map((row, index) => resolveRowId(row, index)), [resolveRowId, rows])
  const allRowsSelected = allRowIds.length > 0 && allRowIds.every((rowId) => selectedRowIds.has(rowId))

  const toggleSelectAll = useCallback(() => {
    if (selectionMode !== "multiple") {
      return
    }
    setSelectedRowIds((previous) => {
      const next = new Set(previous)
      if (allRowsSelected) allRowIds.forEach((id) => next.delete(id))
      else allRowIds.forEach((id) => next.add(id))
      return next
    })
  }, [allRowIds, allRowsSelected, selectionMode])

  const resolvedFooterActions = useMemo(() => {
    return footerActions.filter((action) => (action.isVisible ? action.isVisible(selectedRows) : true))
  }, [footerActions, selectedRows])

  const runFooterAction = useCallback(
    (action: DataGridFooterAction<TData>) => {
      void action.onClick(selectedRows)
    },
    [selectedRows]
  )

  const isFooterActionDisabled = useCallback(
    (action: DataGridFooterAction<TData>) => {
      if (!action.isDisabled) {
        return false
      }
      return action.isDisabled(selectedRows)
    },
    [selectedRows]
  )

  const sidebarPanel = useMemo(
    () =>
      createElement(FiltersPanel, {
        fields: availableFilterFields,
        filters,
        setFieldFilter,
        search: debouncedSearchValue,
        prefetchFacetOptions: hasLoadedInitialPage,
        fetchFacetOptions,
      }),
    [availableFilterFields, debouncedSearchValue, fetchFacetOptions, filters, hasLoadedInitialPage, setFieldFilter]
  )

  useEffect(() => {
    setRightSidebarContent(sidebarPanel)
  }, [setRightSidebarContent, sidebarPanel])

  useEffect(() => () => setRightSidebarContent(null), [setRightSidebarContent])

  const newRecord = (params: { type?: string }) => () => {
    onNewRecord?.(params)
  }

  return {
    searchValue,
    setSearchValue,
    rows,
    totalCount,
    filteredCount,
    sort,
    toggleSort,
    loading,
    error,
    hasNextPage,
    loadMoreRef,
    activeFilterCount,
    filters,
    removeFilter,
    resolvedColumns: visibleColumns,
    allColumns: resolvedColumns,
    visibleColumnKeys,
    toggleColumnVisibility,
    rowIdKey,
    selectionMode,
    selectedRowIds,
    selectedRows,
    toggleRowSelection,
    allRowsSelected,
    toggleSelectAll,
    footerActions: resolvedFooterActions,
    runFooterAction,
    isFooterActionDisabled,
    enableColumnVisibilityToggle,
    emptyMessage,
    openFilters: openRightSideBar,
    newRecord,
  }
}

export default useDataGrid
