
import type {
  DataGridFilter,
  SortDirection,
} from "../../sharedComponents/DataGrid/dataGrid.types"

/**
 * GraphQL User returned by the backend.
 *
 * These fields reflect the revised User GraphQL query.
 */
export type GraphQLUser = {
  id: string
  givenName: string | null
  familyName: string | null
  suffix: string | null
  title: string | null
  email: string
  created_at?: string | null
  updated_at?: string | null
  __typename?: string
}

/**
 * User representation consumed by the DataGrid.
 */
export type UserDataGridRow = {
  id: string
  name: string
  firstName?: string
  lastName?: string
  email: string
  __typename?: string
}

/**
 * GraphQL connection edge.
 */
export type UsersConnectionEdge = {
  cursor: string
  node: GraphQLUser
}

/**
 * Relay-style pagination information.
 */
export type UsersPageInfo = {
  hasNextPage: boolean
  hasPreviousPage: boolean
  startCursor: string | null
  endCursor: string | null
}

/**
 * Users connection returned by the GraphQL API.
 */
export type UsersConnection = {
  edges: UsersConnectionEdge[]
  pageInfo: UsersPageInfo
}

/**
 * Users query response.
 */
export type UsersQueryData = {
  users: UsersConnection
}

/**
 * Users metadata response.
 */
export type UsersMetaData = {
  usersMeta: {
    totalCount: number
    filteredCount: number
  }
}

/**
 * Combined users and metadata response.
 */
export type UsersWithMetaQueryData =
  UsersQueryData & UsersMetaData

/**
 * GraphQL sorting fields.
 *
 * These values must match the UsersSortableField enum
 * in the GraphQL schema.
 */
export type UsersSortableField =
  | "NAME"
  | "GIVEN_NAME"
  | "FAMILY_NAME"
  | "EMAIL"
  | "USERNAME"
  | "TITLE"
  | "CREATED_AT"
  | "UPDATED_AT"


export type UsersSortInput = {
  field: UsersSortableField
  direction: SortDirection
}

/**
 * Variables accepted by the users GraphQL query.
 */
export type UsersQueryVars = {
  first: number
  after?: string
  search?: string
  filters?: Array<{
    field: string
    value: string
  }>
  selections?: DataGridFilter[]
  sort?: UsersSortInput
}

/**
 * Convert the API User representation into the DataGrid
 * representation.
 */
export const mapUserToRow = (
  user: GraphQLUser
): UserDataGridRow => ({
  id: user.id,
  name: [user.givenName, user.familyName]
    .filter(Boolean)
    .join(" "),
  firstName: user.givenName ?? "",
  lastName: user.familyName ?? "",
  email: user.email,
  __typename: user.__typename,
})
