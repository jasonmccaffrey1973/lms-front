import { gql } from "@apollo/client"
import type { TypedDocumentNode } from "@apollo/client"


import type { UsersQueryData, UsersQueryVars, UsersMetaData, UsersWithMetaQueryData } from "../../../pages/admin.users/adminUsers.types"

export const USERS_CONNECTION_QUERY = gql`
  query GetUsers($first: Int!, $after: String, $search: String, $filters: [UsersFilter!], $selections: [DataGridSelectionInput!], $sort: UsersSortInput) {
    users(first: $first, after: $after, search: $search, filters: $filters, selections: $selections, sort: $sort) {
      edges {
        cursor
        node {
          id
          name
          email
          __typename
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
` as TypedDocumentNode<UsersQueryData, UsersQueryVars>

export const USERS_META_QUERY = gql`
  query GetUsersMeta($search: String, $filters: [UsersFilter!], $selections: [DataGridSelectionInput!], $sort: UsersSortInput) {
    usersMeta(search: $search, filters: $filters, selections: $selections, sort: $sort) {
      totalCount
      filteredCount
    }
  }
` as TypedDocumentNode<UsersMetaData, Pick<UsersQueryVars, "search" | "filters" | "selections" | "sort">>

export const USERS_WITH_META_CONNECTION_QUERY = gql`
  query GetUsersWithMeta($first: Int!, $after: String, $search: String, $filters: [UsersFilter!], $selections: [DataGridSelectionInput!], $sort: UsersSortInput) {
    users(first: $first, after: $after, search: $search, filters: $filters, selections: $selections, sort: $sort) {
      edges {
        cursor
        node {
          id
          name
          email
          __typename
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
    usersMeta(search: $search, filters: $filters, selections: $selections, sort: $sort) {
      totalCount
      filteredCount
    }
  }
` as TypedDocumentNode<UsersWithMetaQueryData, UsersQueryVars>
