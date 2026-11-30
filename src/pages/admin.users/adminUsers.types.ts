import type { DataGridFilter, SortDirection } from "../../sharedComponents/DataGrid/dataGrid.types"

type UserDataGridRow = {
  id: string
  name: string
  email: string
  __typename?: string
}

type UsersFilterInput = {
  field: string
  value: string
}

type UsersSortableField = "NAME" | "EMAIL" | "USERNAME" | "CREATED_AT"


type UsersSortInput = {
  field: UsersSortableField
  direction: SortDirection 
}

type UsersMetaData = {
  usersMeta: {
    totalCount: number
    filteredCount: number
  }
}

type UsersQueryData = {
  users: {
    edges: Array<{
      cursor: string
      node: UserDataGridRow
    }>
    pageInfo: {
      hasNextPage: boolean
      endCursor: string | null
    }
  }
}

type UsersQueryVars = {
  first: number
  after?: string
  search?: string
  filters?: UsersFilterInput[]
  selections?: DataGridFilter[]
  sort?: UsersSortInput
}

type UsersWithMetaQueryData = UsersQueryData & UsersMetaData

export type { UsersWithMetaQueryData, UsersQueryData, UsersQueryVars, UsersFilterInput, UsersSortInput, UsersSortableField, UsersMetaData, UserDataGridRow }