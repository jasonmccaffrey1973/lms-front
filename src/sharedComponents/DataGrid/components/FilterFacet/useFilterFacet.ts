import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { ChangeEvent, MouseEvent } from "react"
import type { DataGridFilterSelection } from "../../dataGrid.types"
import { matchesDataGridFilter } from "../../filterMatching"
import type { FilterFacetProps, FilterOption } from "./filterFacet.types"

const FACET_PAGE_SIZE = 50
const FACET_SEARCH_DEBOUNCE_MS = 200

const emptySelection = (): DataGridFilterSelection => ({
  includeAll: false,
  includeValues: [],
  includeSearches: [],
  excludeValues: [],
  none: false,
})

const useFilterFacet = ({ name, filters, setFieldFilter, search, prefetchFacetOptions, fetchFacetOptions }: FilterFacetProps) => {
  const [options, setOptions] = useState<FilterOption[]>([])
  const [searchValue, setSearchValue] = useState("")
  const [facetOpen, setFacetOpen] = useState(false)
  const [hasMore, setHasMore] = useState(false)
  const [totalCount, setTotalCount] = useState(0)
  const [loadedCount, setLoadedCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const requestVersion = useRef(0)
  const lastFetchKey = useRef<string | null>(null)
  const selection = filters.find((filter) => filter.field === name)
  const filtersRef = useRef(filters)
  const otherFacetFilters = useMemo(
    () => filters.filter((filter) => filter.field !== name),
    [filters, name]
  )
  const queryKey = JSON.stringify([search, searchValue.trim(), otherFacetFilters])
  const shouldFetchOptions = facetOpen || prefetchFacetOptions
  const optionsSearchKey = useRef(JSON.stringify([search, searchValue.trim()]))
  const optionsListRef = useRef<HTMLUListElement | null>(null)
  const loadMoreSentinelRef = useRef<HTMLLIElement | null>(null)

  useEffect(() => {
    filtersRef.current = filters
  }, [filters])

  useEffect(() => {
    if (!shouldFetchOptions || !fetchFacetOptions || lastFetchKey.current === queryKey) return

    const version = ++requestVersion.current
    let isCurrent = true
    let completed = false
    lastFetchKey.current = queryKey
    const searchKey = JSON.stringify([search, searchValue.trim()])

    const timeout = window.setTimeout(() => {
      setLoading(true)
      setLoadingMore(false)
      setError(null)
      setHasMore(false)
      if (optionsSearchKey.current !== searchKey) {
        optionsSearchKey.current = searchKey
        setOptions([])
        setLoadedCount(0)
      }

      void fetchFacetOptions({
        field: name,
        search,
        filters: filtersRef.current,
        facetSearch: searchValue.trim(),
        limit: FACET_PAGE_SIZE,
        offset: 0,
      }).then((page) => {
        completed = true
        if (!isCurrent || requestVersion.current !== version) return
        setOptions((current) => {
          const merged = new Map(current.map((option) => [option.value, option]))
          page.options.forEach((option) => merged.set(option.value, option))
          return [...merged.values()]
        })
        setHasMore(page.hasMore)
        setTotalCount(page.totalCount)
        setLoadedCount(page.options.length)
      }).catch((caughtError: unknown) => {
        completed = true
        if (!isCurrent || requestVersion.current !== version) return
        lastFetchKey.current = null
        setError(caughtError instanceof Error ? caughtError.message : "Failed to load filter options")
      }).finally(() => {
        if (isCurrent && requestVersion.current === version) setLoading(false)
      })
    }, FACET_SEARCH_DEBOUNCE_MS)

    return () => {
      isCurrent = false
      window.clearTimeout(timeout)
      if (!completed && lastFetchKey.current === queryKey) lastFetchKey.current = null
      if (requestVersion.current === version) requestVersion.current += 1
    }
  }, [fetchFacetOptions, name, queryKey, search, searchValue, shouldFetchOptions])

  const loadMore = useCallback(async () => {
    if (!fetchFacetOptions || !hasMore || loading || loadingMore) return
    const version = requestVersion.current
    setLoadingMore(true)
    setError(null)

    try {
      const page = await fetchFacetOptions({
        field: name,
        search,
        filters: filtersRef.current,
        facetSearch: searchValue.trim(),
        limit: FACET_PAGE_SIZE,
        offset: loadedCount,
      })
      if (requestVersion.current !== version) return
      setOptions((current) => [...current, ...page.options])
      setHasMore(page.hasMore)
      setTotalCount(page.totalCount)
      setLoadedCount((current) => current + page.options.length)
    } catch (caughtError) {
      if (requestVersion.current === version) {
        setError(caughtError instanceof Error ? caughtError.message : "Failed to load more filter options")
      }
    } finally {
      if (requestVersion.current === version) setLoadingMore(false)
    }
  }, [fetchFacetOptions, hasMore, loadedCount, loading, loadingMore, name, search, searchValue])

  useEffect(() => {
    const root = optionsListRef.current
    const sentinel = loadMoreSentinelRef.current
    if (!facetOpen || !hasMore || loading || loadingMore || error || !root || !sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void loadMore()
      },
      { root, rootMargin: "80px" }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [error, facetOpen, hasMore, loading, loadingMore, loadMore])

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value)
  }

  const isOptionSelected = useCallback((option: FilterOption) => {
    if (!selection) return false
    return matchesDataGridFilter(selection, option.value)
  }, [selection])

  const writeSelection = useCallback((next: DataGridFilterSelection | null) => {
    setFieldFilter(name, next)
  }, [name, setFieldFilter])

  const toggleOption = (option: FilterOption) => {
    const current = selection ?? emptySelection()
    if (isOptionSelected(option)) {
      if (current.includeAll || current.includeSearches.length > 0) {
        writeSelection({
          ...current,
          none: false,
          excludeValues: [...new Set([...current.excludeValues, option.value])],
        })
        return
      }

      const includeValues = current.includeValues.filter((value) => value !== option.value)
      if (includeValues.length === 0) {
        writeSelection(null)
      } else {
        writeSelection({ ...current, none: false, includeValues })
      }
      return
    }

    const wasExcluded = current.excludeValues.includes(option.value)
    const isCoveredByBroadSelection = current.includeAll || current.includeSearches.some((value) =>
      option.value.toLowerCase().includes(value.toLowerCase())
    )
    writeSelection({
      ...current,
      none: false,
      excludeValues: wasExcluded
        ? current.excludeValues.filter((value) => value !== option.value)
        : current.excludeValues,
      includeValues: wasExcluded || isCoveredByBroadSelection
        ? current.includeValues
        : [...new Set([...current.includeValues, option.value])],
    })
  }

  const showOnly = (option: FilterOption, event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    writeSelection({ ...emptySelection(), includeValues: [option.value] })
  }

  const showAll = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    const query = searchValue.trim()
    const current = selection ?? emptySelection()

    if (!query) {
      writeSelection({ ...emptySelection(), includeAll: true })
      return
    }

    writeSelection({
      ...current,
      none: false,
      includeSearches: [...new Set([...current.includeSearches, query])],
      excludeValues: current.excludeValues.filter((value) =>
        !value.toLowerCase().includes(query.toLowerCase())
      ),
    })
  }

  const showNone = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    writeSelection({ ...emptySelection(), none: true })
  }

  const clearAllFilters = () => writeSelection(null)

  const query = searchValue.trim().toLowerCase()
  const broadSelectionCoversSearch = Boolean(selection && (
    selection.includeAll
    || (query.length > 0 && selection.includeSearches.some((value) => query.includes(value.toLowerCase())))
  ))
  const matchingSelectedCount = selection?.includeValues.filter((value) =>
    !query || value.toLowerCase().includes(query)
  ).length ?? 0
  const hasMatchingExcludedValues = selection?.excludeValues.some((value) =>
    !query || value.toLowerCase().includes(query)
  ) ?? false
  const allMatchingOptionsSelected = options.length > 0
    && options.every(isOptionSelected)
    && !selection?.none
    && !hasMatchingExcludedValues
    && (broadSelectionCoversSearch || (totalCount > 0 && matchingSelectedCount >= totalCount))

  const getOptionAction = (option: FilterOption) => {
    if (allMatchingOptionsSelected) return { label: "Show None", action: showNone }
    if (isOptionSelected(option)) return { label: "Show All", action: showAll }
    return {
      label: "Show Only",
      action: (event: MouseEvent<HTMLButtonElement>) => showOnly(option, event),
    }
  }

  const toggleFacetOpen = () => setFacetOpen((previous) => !previous)

  return {
    options,
    hasSelectedOptions: Boolean(selection),
    searchValue,
    handleSearchChange,
    isOptionSelected,
    toggleOption,
    getOptionAction,
    clearAllFilters,
    toggleFacetOpen,
    isFacetOpen: facetOpen,
    hasMore,
    loading,
    loadingMore,
    error,
    loadMore,
    optionsListRef,
    loadMoreSentinelRef,
  }
}

export default useFilterFacet
