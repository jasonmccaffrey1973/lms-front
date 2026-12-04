import { useCallback, useRef } from "react"
import { useVirtualizer } from "@tanstack/react-virtual"
import { StyledDataGrid, StyledTableBody } from "./dataGrid.styles"
import type { DataGridProps } from "./dataGrid.types"
import useDataGrid from "./useDataGrid"
import DataGridHeader from "./components/DataGridHeader/DataGridHeader"
import DataGridFooter from "./components/DataGridFooter/DataGridFooter"
import SVGIcon from "../SVG/SVGIcon"
import Button from "../Button/Button"

const DataGrid = <TData extends Record<string, unknown>,>({
  initialData,
  pageSize,
  fetchPage,
  fetchFacetOptions,
  filterableFields,
  columns,
  rowIdKey,
  emptyMessage,
  title,
  selectionMode,
  enableColumnVisibilityToggle,
  onNewRecord,
  footerActions,
  refreshKey,
}: DataGridProps<TData>) => {
  const {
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
    resolvedColumns,
    allColumns,
    visibleColumnKeys,
    toggleColumnVisibility,
    selectedRowIds,
    selectedRows,
    toggleRowSelection,
    allRowsSelected,
    toggleSelectAll,
    footerActions: resolvedFooterActions,
    runFooterAction,
    isFooterActionDisabled,
    openFilters,
    newRecord,
    selectionMode: resolvedSelectionMode,
    rowIdKey: resolvedRowIdKey,
    enableColumnVisibilityToggle: canToggleColumns,
  } = useDataGrid<TData>({
    initialData,
    pageSize,
    fetchPage,
    fetchFacetOptions,
    filterableFields,
    columns,
    rowIdKey,
    emptyMessage,
    selectionMode,
    enableColumnVisibilityToggle,
    onNewRecord,
    footerActions,
    refreshKey,
  })

  const gridBodyRef = useRef<HTMLDivElement | null>(null)
  const rowIdAt = useCallback((index: number) => {
    const row = rows[index]
    const candidate = row?.[resolvedRowIdKey]
    return typeof candidate === "string" ? candidate : `${resolvedRowIdKey}-${index}`
  }, [resolvedRowIdKey, rows])
  // TanStack Virtual exposes an imperative instance that React Compiler intentionally does not memoize.
  // eslint-disable-next-line react-hooks/incompatible-library
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => gridBodyRef.current,
    estimateSize: () => 56,
    getItemKey: rowIdAt,
    overscan: 8,
  })
  const virtualRows = rowVirtualizer.getVirtualItems()
  const firstVirtualRow = virtualRows[0]
  const lastVirtualRow = virtualRows[virtualRows.length - 1]
  const tableColumnCount = resolvedColumns.length + (resolvedSelectionMode !== "none" ? 1 : 0)

  return (
    <StyledDataGrid>
      
      <div className="grid-header">
        <DataGridHeader
          title={title}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          openFilters={openFilters}
          activeFilterCount={activeFilterCount}
          newRecord={newRecord}
        />
      </div>
      <div className="grid-body" ref={gridBodyRef}>
        {error ? <p className="grid-state">{error}</p> : null}
        {!error && rows.length === 0 && !loading ? <p className="grid-state">{emptyMessage}</p> : null}
        {rows.length > 0 ? (
          <table aria-rowcount={totalCount + 1}>
            <thead>
              <tr>
                {resolvedSelectionMode !== "none" ? (
                  <th className="selection-cell">
                    {resolvedSelectionMode === "multiple" ? (
                      <input
                        type="checkbox"
                        aria-label="Select all rows"
                        checked={allRowsSelected}
                        onChange={toggleSelectAll}
                      />
                    ) : null}
                  </th>
                ) : null}
                {resolvedColumns.map((column) => (
                  <th key={column.key}>
                    {column.sortable ? (
                      <Button
                        type="button"
                        className="sort-button"
                        onClick={() => toggleSort(column.key)}
                        aria-label={`Sort by ${column.header ?? column.key}`}
                        data-sorted={Boolean(sort?.field && sort?.field.toUpperCase() === column.header?.toUpperCase())}
                        data-sort-direction={sort?.field?.toUpperCase() === column.header?.toUpperCase() ? sort?.direction.toLowerCase() : undefined}
                      >
                        <span className="column-header-label">{column.header ?? column.key}</span>
                        <span className="sort-indicator" aria-hidden="true" >
                          <SVGIcon icon="chevronUp" />
                        </span>
                      </Button>
                    ) : (
                      column.header ?? column.key
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <StyledTableBody>
              {firstVirtualRow && firstVirtualRow.start > 0 ? (
                <tr className="grid-virtual-spacer" aria-hidden="true" role="presentation">
                  <td colSpan={tableColumnCount} style={{ blockSize: firstVirtualRow.start, padding: 0, border: 0 }} />
                </tr>
              ) : null}
              {virtualRows.map((virtualRow) => {
                const index = virtualRow.index
                const row = rows[index]
                const rowId = rowIdAt(index)

                return (
                  <tr
                    key={rowId}
                    data-index={index}
                    ref={rowVirtualizer.measureElement}
                    aria-rowindex={index + 2}
                    onClick={() => toggleRowSelection(rowId)}
                    aria-selected={selectedRowIds.has(rowId)}
                  >
                    {resolvedSelectionMode !== "none" ? (
                      <td className="selection-cell">
                        <input
                          type="checkbox"
                          aria-label={`Select row ${index + 1}`}
                          checked={selectedRowIds.has(rowId)}
                          onChange={() => toggleRowSelection(rowId)}
                        />
                      </td>
                    ) : null}
                    {resolvedColumns.map((column) => (
                      <td key={`${rowId}-${column.key}`} data-sorted={Boolean(sort?.field && sort?.field.toUpperCase() === column.header?.toUpperCase())}>
                        {column.render ? column.render(row) : String(row[column.key] ?? "")}
                      </td>
                    ))}
                  </tr>
                )
              })}
              {lastVirtualRow && lastVirtualRow.end < rowVirtualizer.getTotalSize() ? (
                <tr className="grid-virtual-spacer" aria-hidden="true" role="presentation">
                  <td colSpan={tableColumnCount} style={{ blockSize: rowVirtualizer.getTotalSize() - lastVirtualRow.end, padding: 0, border: 0 }} />
                </tr>
              ) : null}
            </StyledTableBody>
          </table>
        ) : null}
        {hasNextPage ? <div ref={loadMoreRef} className="grid-load-sentinel" aria-hidden="true" /> : null}
        {loading ? <p className="grid-state">Loading…</p> : null}
      </div>
      <div className="grid-footer">
        <DataGridFooter
          totalCount={totalCount}
          filteredCount={filteredCount}
          recordLabel={title ?? "records"}
          actions={resolvedFooterActions}
          selectedCount={selectedRows.length}
          onActionClick={runFooterAction}
          isActionDisabled={isFooterActionDisabled}
          enableColumnVisibilityToggle={canToggleColumns}
          columns={allColumns}
          visibleColumnKeys={visibleColumnKeys}
          onToggleColumn={toggleColumnVisibility}
        />
      </div>
    </StyledDataGrid>
  )
}

export default DataGrid
