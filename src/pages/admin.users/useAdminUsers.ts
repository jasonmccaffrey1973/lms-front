import { useApolloClient, useMutation } from "@apollo/client/react"
import { useCallback, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { DELETE_ADMIN_USERS_GQL } from "../../queries/useUsersQueries"
import useDialog from "../../sharedComponents/dialog/useDialog"
import type { DataGridColumn, DataGridFacetOptionsPage, DataGridFetchFacetOptions, DataGridFetchPage, DataGridFilter, DataGridFooterAction, DataGridSort, SortDirection } from "../../sharedComponents/DataGrid/dataGrid.types"
import { DATA_GRID_FACETS_QUERY } from "../../sharedComponents/DataGrid/dataQueries/dataGridFacets.query"
import {
  USERS_CONNECTION_QUERY,
  USERS_WITH_META_CONNECTION_QUERY,
} from "../../sharedComponents/DataGrid/dataQueries/users.query"
import { DATAGRID_COLUMNS } from "./adminUsers.constants"
import type { UserDataGridRow, UsersQueryVars } from "./adminUsers.types"
import type { MultiEditNavigationState } from "../user/user.types"

/** ========================================================================
 *  Hook for managing admin users data grid, including fetching pages and 
 *  facet options.
 ** ======================================================================== */
const mapSort = (sort: DataGridSort | null) => {
  if (!sort) {
    return undefined
  }
  const mappedField = Object.values(DATAGRID_COLUMNS).find((column) => column.key === sort.field)?.sortField
  if (!mappedField) {
    return undefined
  }
  const direction: SortDirection = sort.direction === "asc" ? "ASC" : "DESC"
  return {
    field: mappedField,
    direction,
  }
}

const useAdminUsers = () => {
  const apolloClient = useApolloClient()
  const navigate = useNavigate()
  const deleteDialogRef = useRef<HTMLDialogElement | null>(null)
  const deleteDialogControls = useDialog({ ref: deleteDialogRef })
  const [usersToDelete, setUsersToDelete] = useState<UserDataGridRow[]>([])
  const [refreshKey, setRefreshKey] = useState(0)
  const [deleteAdminUsersMutation] = useMutation(DELETE_ADMIN_USERS_GQL)
  const pendingFacetRequests = useRef<Array<{
    field: string
    search: string
    filters: DataGridFilter[]
    facetSearch: string
    limit: number
    offset: number
    resolve: (page: DataGridFacetOptionsPage) => void
    reject: (error: Error) => void
  }>>([])
  const facetBatchTimer = useRef<number | null>(null)

  const fetchPage = useCallback<DataGridFetchPage<UserDataGridRow>>(
    async ({ after, first, search, filters, sort }) => {
      const variables: UsersQueryVars = {
        first,
        after: after ?? undefined,
        search: search || undefined,
        selections: filters.length > 0 ? filters : undefined,
        sort: mapSort(sort),
      }

      if (after) {
        const response = await apolloClient.query({
          query: USERS_CONNECTION_QUERY,
          variables,
          fetchPolicy: "network-only",
        })
        const usersConnection = response.data?.users
        if (!usersConnection) throw new Error("Users query returned no data.")

        return {
          items: usersConnection.edges.map((edge) => edge.node),
          endCursor: usersConnection.pageInfo.endCursor,
          hasNextPage: usersConnection.pageInfo.hasNextPage,
        }
      }

      const response = await apolloClient.query({
        query: USERS_WITH_META_CONNECTION_QUERY,
        variables,
        fetchPolicy: "network-only",
      })

      const data = response.data
      if (!data) {
        throw new Error("Users query returned no data.")
      }

      const usersConnection = data.users

      return {
        items: usersConnection.edges.map((edge) => edge.node),
        endCursor: usersConnection.pageInfo.endCursor,
        hasNextPage: usersConnection.pageInfo.hasNextPage,
        totalCount: data.usersMeta.totalCount,
        filteredCount: data.usersMeta.filteredCount,
      }
    },
    [apolloClient]
  )

  const fetchFacetOptions = useCallback<DataGridFetchFacetOptions>(
    ({ field, search, filters, facetSearch, limit, offset }) => new Promise((resolve, reject) => {
      pendingFacetRequests.current.push({
        field,
        search,
        filters,
        facetSearch,
        limit,
        offset,
        resolve,
        reject: (error) => reject(error),
      })

      if (facetBatchTimer.current !== null) return
      facetBatchTimer.current = window.setTimeout(() => {
        facetBatchTimer.current = null
        const requests = pendingFacetRequests.current.splice(0)
        const groups = new Map<string, typeof requests>()

        requests.forEach((request) => {
          const key = JSON.stringify([
            request.search,
            request.filters,
            request.facetSearch,
            request.limit,
            request.offset,
          ])
          groups.set(key, [...(groups.get(key) ?? []), request])
        })

        groups.forEach((group) => {
          const first = group[0]
          void apolloClient.query({
            query: DATA_GRID_FACETS_QUERY,
            variables: {
              fields: [...new Set(group.map((request) => request.field))],
              search: first.search || undefined,
              selections: first.filters.length > 0 ? first.filters : undefined,
              facetSearch: first.facetSearch || undefined,
              limit: first.limit,
              offset: first.offset,
              resource: "users",
            },
            fetchPolicy: "network-only",
          }).then((response) => {
            group.forEach((request) => {
              const facet = response.data?.dataGridFacets.find((item) => item.field === request.field)
              if (!facet) {
                request.reject(new Error(`No facet data returned for ${request.field}.`))
                return
              }
              request.resolve({
                options: facet.options,
                totalCount: facet.totalCount,
                hasMore: facet.hasMore,
              })
            })
          }).catch((caughtError: unknown) => {
            const error = caughtError instanceof Error ? caughtError : new Error("Failed to load filter options")
            group.forEach((request) => request.reject(error))
          })
        })
      }, 10)
    }),
    [apolloClient]
  )

  const columns = useMemo<DataGridColumn<UserDataGridRow>[]>(
    () => Object.values(DATAGRID_COLUMNS).map(({ sortField, ...column }) => ({
      ...column,
      sortable: Boolean(sortField),
    })),
    []
  )

  const footerActions = useMemo<DataGridFooterAction<UserDataGridRow>[]>(
    () => [
      {
        id: "impersonate-user",
        label: "Impersonate User",
        isVisible: (selectedRows) => selectedRows.length === 1,
        onClick: (selectedRows) => {
          console.log("Impersonate user", selectedRows[0])
        },
        svg: 'profile'
      },
      {
        id: "edit-users",
        label: "Edit",
        isVisible: (selectedRows) => selectedRows.length > 0,
        onClick: (selectedRows) => {
          if (selectedRows.length === 0) {
            return
          }

          const selectedUsers: MultiEditNavigationState["selectedUsers"] = selectedRows.map((row) => ({
            id: row.id,
            name: row.name,
            email: row.email,
          }))

          navigate(`/admin/user/${selectedRows[0].id}/edit`, {
            state: {
              selectedUsers,
            } satisfies MultiEditNavigationState,
          })
        },
        svg: 'edit'
      },
      {
        id: "merge-users",
        label: "Merge",
        isVisible: (selectedRows) => selectedRows.length > 1,
        onClick: (selectedRows) => {
          if (selectedRows.length < 2) {
            return
          }

          const selectedUsers: MultiEditNavigationState["selectedUsers"] = selectedRows.map((row) => ({
            id: row.id,
            name: row.name,
            email: row.email,
          }))

          navigate("/admin/users/merge", {
            state: {
              selectedUsers,
            } satisfies MultiEditNavigationState,
          })
        },
        svg: 'merge'
      },
      {
        id: "delete-users",
        label: "Delete",
        isVisible: (selectedRows) => selectedRows.length > 0,
        onClick: (selectedRows) => {
          if (selectedRows.length === 0) {
            return
          }
          setUsersToDelete(selectedRows)
          deleteDialogControls.openDialog()
        },
        svg: 'trash'
      },
    ],
    [deleteDialogControls, navigate]
  )

  const deleteUsers = useCallback(async (ids: UserDataGridRow["id"][]) => {
    const response = await deleteAdminUsersMutation({ variables: { ids } })
    if (!response.data?.deleteAdminUsers.success) {
      throw new Error("Unable to delete the selected users.")
    }
    setUsersToDelete([])
    setRefreshKey((prev) => prev + 1)
  }, [deleteAdminUsersMutation])


  return {
    fetchPage,
    fetchFacetOptions,
    columns,
    footerActions,
    refreshKey,
    deleteDialogRef,
    deleteDialogControls,
    usersToDelete,
    deleteUsers,
  }
}

export default useAdminUsers
