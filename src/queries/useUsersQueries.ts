import { gql } from "@apollo/client"
import type { TypedDocumentNode } from "@apollo/client"
import { useQuery } from "@apollo/client/react"

export type UserActivity = {
  id: string
  user_id: string
  activity_type: string
  path: string | null
  route_name: string | null
  method: string | null
  ip_address: string | null
  user_agent: string | null
  metadata: unknown
  response_status: number | null
  response_time_ms: number | null
  created_at: string
  updated_at: string
}

export type User = {
  id: string
  name: string
  username: string | null
  email: string
  email_verified_at: string | null
  two_factor_confirmed_at: string | null
  created_at: string
  updated_at: string
  activities: UserActivity[]
}

type UserQueryData = {
  user: User | null
}

type UserQueryVariables = {
  id: string
}

export type UserMeta = {
  id: string
  user_id: string
  meta_key: string
  meta_value: unknown
  position: number
  created_at: string
  updated_at: string
}

type UserMetaQueryData = {
  userMetadata: UserMeta[]
}

type UserMetaQueryVariables = {
  userId: string
}

export type AdminCreateUserInput = {
  name: string
  username: string
  email: string
  password: string
  password_confirmation: string
}

export type AdminUpdateUserInput = {
  name: string
  username: string
  email: string
}

type CreateAdminUserData = { createAdminUser: User }
type CreateAdminUserVariables = { input: AdminCreateUserInput }
type UpdateAdminUserData = { updateAdminUser: User }
type UpdateAdminUserVariables = { id: string; input: AdminUpdateUserInput }

export const USER_GQL = gql`
  query User($id: ID!) {
    user(id: $id) {
      id
      name
      username
      email
      email_verified_at
      two_factor_confirmed_at
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<UserQueryData, UserQueryVariables>

export const USER_META_GQL = gql`
  query UserMetadata($userId: ID!) {
    userMetadata(user_id: $userId) {
      id
      user_id
      meta_key
      meta_value
      position
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<UserMetaQueryData, UserMetaQueryVariables>

export const CREATE_ADMIN_USER_GQL = gql`
  mutation CreateAdminUser($input: AdminCreateUserInput!) {
    createAdminUser(input: $input) {
      id
      name
      username
      email
      email_verified_at
      two_factor_confirmed_at
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<CreateAdminUserData, CreateAdminUserVariables>

export const UPDATE_ADMIN_USER_GQL = gql`
  mutation UpdateAdminUser($id: ID!, $input: AdminUpdateUserInput!) {
    updateAdminUser(id: $id, input: $input) {
      id
      name
      username
      email
      email_verified_at
      two_factor_confirmed_at
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<UpdateAdminUserData, UpdateAdminUserVariables>

export function useUserQuery(userId: string | null | undefined) {
  const { data, loading, error, refetch } = useQuery(USER_GQL, {
    variables: { id: userId ?? "" },
    skip: !userId,
    fetchPolicy: "cache-and-network",
  })

  return {
    user: data?.user ?? null,
    loading,
    error,
    refetch,
  }
}

export function useUserMeta(userId: string | null | undefined) {
  const { data, loading, error, refetch } = useQuery(USER_META_GQL, {
    variables: { userId: userId ?? "" },
    skip: !userId,
    fetchPolicy: "cache-and-network",
  })

  return {
    list: data?.userMetadata ?? [],
    loading,
    error,
    refetch,
  }
}
