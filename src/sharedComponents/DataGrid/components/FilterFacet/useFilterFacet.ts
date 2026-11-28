import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { ChangeEvent, MouseEvent } from "react"
import type { FilterFacetProps, FilterOption } from "./filterFacet.types"

const FACET_PAGE_SIZE = 50
const FACET_SEARCH_DEBOUNCE_MS = 200

const useFilterFacet = ({ name, filters, setFieldFilters, search, prefetchFacetOptions, fetchFacetOptions }: FilterFacetProps) => {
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
  const facetFilters = useMemo(
    () => filters.filter((filter) => filter.field !== name),
    [filters, name]
  )
  const facetFilterKey = JSON.stringify(facetFilters)
  const facetFiltersRef = useRef(facetFilters)
  const queryKey = JSON.stringify([search, searchValue.trim(), facetFilterKey])
  const shouldFetchOptions = facetOpen || prefetchFacetOptions
  const optionsSearchKey = useRef(JSON.stringify([search, searchValue.trim()]))
  const optionsListRef = useRef<HTMLUListElement | null>(null)
  const loadMoreSentinelRef = useRef<HTMLLIElement | null>(null)

  useEffect(() => {
    facetFiltersRef.current = facetFilters
  }, [facetFilters])

  useEffect(() => {
    if (!shouldFetchOptions || !fetchFacetOptions || lastFetchKey.current === queryKey) {
      return
    }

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
        filters: facetFiltersRef.current,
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
        filters: facetFiltersRef.current,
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

  const fetchAllFacetValues = useCallback(async (facetSearch: string) => {
    if (!fetchFacetOptions) return options.map((option) => option.value)

    const values: string[] = []
    let offset = 0
    let hasNextPage = true
    while (hasNextPage) {
      const page = await fetchFacetOptions({
        field: name,
        search,
        filters: facetFiltersRef.current,
        facetSearch,
        limit: 200,
        offset,
      })
      values.push(...page.options.map((option) => option.value))
      offset += page.options.length
      hasNextPage = page.hasMore && page.options.length > 0
    }
    return [...new Set(values)]
  }, [fetchFacetOptions, name, options, search])

  useEffect(() => {
    const root = optionsListRef.current
    const sentinel = loadMoreSentinelRef.current
    if (!facetOpen || !hasMore || loading || loadingMore || error || !root || !sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void loadMore()
        }
      },
      { root, rootMargin: "80px" }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [error, facetOpen, hasMore, loading, loadingMore, loadMore])

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value)
  }

  const fieldValues = filters.filter((filter) => filter.field === name).map((filter) => filter.value)
  const isOptionSelected = (option: FilterOption) => fieldValues.includes(option.value)

  const toggleOption = (option: FilterOption) => {
    const nextValues = fieldValues.includes(option.value)
      ? fieldValues.filter((value) => value !== option.value)
      : [...fieldValues, option.value]
    setFieldFilters(name, nextValues)
  }

  const showOnly = (option: FilterOption, event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    setFieldFilters(name, [option.value])
  }

  const showAll = async () => {
    const version = requestVersion.current
    const query = searchValue.trim().toLowerCase()
    const selectedOutsideSearch = filters
      .filter((filter) => filter.field === name && query && !filter.value.toLowerCase().includes(query))
      .map((filter) => filter.value)

    if (!fetchFacetOptions) {
      setFieldFilters(name, [...selectedOutsideSearch, ...options.map((option) => option.value)])
      return
    }

    setLoadingMore(true)
    setError(null)
    try {
      const allValues = await fetchAllFacetValues(searchValue.trim())

      if (requestVersion.current === version) {
        setFieldFilters(name, [...selectedOutsideSearch, ...allValues])
      }
    } catch (caughtError) {
      if (requestVersion.current === version) {
        setError(caughtError instanceof Error ? caughtError.message : "Failed to select all filter options")
      }
    } finally {
      if (requestVersion.current === version) setLoadingMore(false)
    }
  }

  const showNone = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    setFieldFilters(name, [])
  }

  const clearAllFilters = () => {
    setFieldFilters(name, [])
  }

  const matchingSelectedCount = fieldValues.filter((value) =>
    !searchValue.trim() || value.toLowerCase().includes(searchValue.trim().toLowerCase())
  ).length
  const allMatchingOptionsSelected = options.length > 0
    && options.every((option) => isOptionSelected(option))
    && (fieldValues.length === 0 || (totalCount > 0 && matchingSelectedCount >= totalCount))

  const getOptionAction = (option: FilterOption) => {
    if (allMatchingOptionsSelected) return { label: "Show None", action: showNone }
    if (isOptionSelected(option)) {
      return {
        label: "Show All",
        action: (event: MouseEvent<HTMLButtonElement>) => {
          event.stopPropagation()
          void showAll()
        },
      }
    }
    return { label: "Show Only", action: (event: MouseEvent<HTMLButtonElement>) => showOnly(option, event) }
  }

  const toggleFacetOpen = () => setFacetOpen((previous) => !previous)

  return {
    options,
    hasSelectedOptions: fieldValues.length > 0,
    searchValue,
    handleSearchChange,
    isOptionSelected,
    toggleOption,
    fieldValues,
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
