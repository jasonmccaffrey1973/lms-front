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

export type UserRoleAssignment = {
  id: string
  user_id: string
  role_id: string
  role: Pick<Role, "id" | "key" | "label">
  scope_type: string
  scope_id: string | null
  status: string
  starts_at: string | null
  expires_at: string | null
  assigned_by: string | null
  revoked_by: string | null
  revoked_at: string | null
  created_at: string
  updated_at: string
}

export type User = {
  id: string
  givenName: string | null
  familyName: string | null
  suffix: string | null
  title: string | null
  username: string | null
  email: string
  email_verified_at: string | null
  two_factor_confirmed_at: string | null
  created_at: string
  updated_at: string
  activities: UserActivity[]
  roles: Role[]
  roleAssignments: UserRoleAssignment[]
}

export type Role = {
  id: string
  key: string
  label: string
  description: string | null
  role_type?: string
  organization_id?: string | null
  is_active?: boolean
  created_at: string
  updated_at: string
}

export type UserRoleOverride = {
  id: string
  user_id: string
  permission_key: string
  is_allowed: boolean
  reason: string | null
  created_by_user_id: string | null
  created_at: string
  updated_at: string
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

type RolesQueryData = {
  roles: Role[]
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
export type AdminMergeUserMetaInput = {
  meta_key: string
  meta_value: unknown
  position?: number
}

export type AdminMergeUserRoleOverrideInput = {
  permission_key: string
  is_allowed: boolean
  reason?: string | null
}

export type AdminMergeUsersInput = {
  name: string
  username: string
  email: string
  meta?: AdminMergeUserMetaInput[]
  role_ids?: string[]
  role_overrides?: AdminMergeUserRoleOverrideInput[]
}

type DeleteAdminUsersData = { deleteAdminUsers: { success: boolean; deletedCount: number } }
type DeleteAdminUsersVariables = { ids: string[] }
type MergeAdminUsersData = { mergeAdminUsers: User }
type MergeAdminUsersVariables = {
  targetUserId: string
  sourceUserIds: string[]
  input: AdminMergeUsersInput
}
type CreateUserMetaData = { createUserMeta: UserMeta }
type CreateUserMetaVariables = { input: CreateUserMetaInput }
type UpdateUserMetaData = { updateUserMeta: UserMeta }
type UpdateUserMetaVariables = { id: string; input: UpdateUserMetaInput }
type DeleteUserMetaData = { deleteUserMeta: boolean }
type DeleteUserMetaVariables = { id: string }

export type AssignUserRoleInput = {
  user_id: string
  role_id: string
  scope_type: string
  scope_id?: string | null
  starts_at?: string | null
  expires_at?: string | null
}

type UpsertUserRolesData = { upsertUserRoles: Role[] }
type UpsertUserRolesVariables = { user_id: string; role_ids: string[] }
type AssignUserRoleData = { assignUserRole: UserRoleAssignment }
type AssignUserRoleVariables = AssignUserRoleInput
type RevokeUserRoleAssignmentData = { revokeUserRoleAssignment: boolean }
type RevokeUserRoleAssignmentVariables = { id: string }

export type CreateUserMetaInput = {
  user_id: string
  meta_key: string
  meta_value: unknown
  position?: number
}

export type UpdateUserMetaInput = {
  meta_key?: string
  meta_value?: unknown
  position?: number
}

export type UpsertUserRoleOverrideInput = {
  user_id: string
  permission_key: string
  is_allowed: boolean
  reason?: string
}

export const USER_GQL = gql`
  query User($id: ID!) {
    user(id: $id) {
      id
      givenName
      familyName
      username
      email
      email_verified_at
      two_factor_confirmed_at
      created_at
      updated_at
      activities {
        id
        activity_type
        path
        method
        response_status
        created_at
      }
      roles {
        id
        key
        label
        description
        created_at
        updated_at
      }
      roleAssignments {
        id
        user_id
        role_id
        role {
          id
          key
          label
        }
        scope_type
        scope_id
        status
        starts_at
        expires_at
        assigned_by
        revoked_by
        revoked_at
        created_at
        updated_at
      }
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

export const DELETE_ADMIN_USERS_GQL = gql`
  mutation DeleteAdminUsers($ids: [ID!]!) {
    deleteAdminUsers(ids: $ids) {
      success
      deletedCount
    }
  }
` as TypedDocumentNode<DeleteAdminUsersData, DeleteAdminUsersVariables>

export const MERGE_ADMIN_USERS_GQL = gql`
  mutation MergeAdminUsers($targetUserId: ID!, $sourceUserIds: [ID!]!, $input: AdminMergeUsersInput!) {
    mergeAdminUsers(targetUserId: $targetUserId, sourceUserIds: $sourceUserIds, input: $input) {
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
` as TypedDocumentNode<MergeAdminUsersData, MergeAdminUsersVariables>

export const ROLES_GQL = gql`
  query Roles {
    roles {
      id
      key
      label
      description
      role_type
      organization_id
      is_active
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<RolesQueryData>

export const CREATE_USER_META_GQL = gql`
  mutation CreateUserMeta($input: CreateUserMetaInput!) {
    createUserMeta(input: $input) {
      id
      user_id
      meta_key
      meta_value
      position
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<CreateUserMetaData, CreateUserMetaVariables>

export const UPDATE_USER_META_GQL = gql`
  mutation UpdateUserMeta($id: ID!, $input: UpdateUserMetaInput!) {
    updateUserMeta(id: $id, input: $input) {
      id
      user_id
      meta_key
      meta_value
      position
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<UpdateUserMetaData, UpdateUserMetaVariables>

export const DELETE_USER_META_GQL = gql`
  mutation DeleteUserMeta($id: ID!) {
    deleteUserMeta(id: $id)
  }
` as TypedDocumentNode<DeleteUserMetaData, DeleteUserMetaVariables>

export const UPSERT_USER_ROLES_GQL = gql`
  mutation UpsertUserRoles($user_id: ID!, $role_ids: [ID!]!) {
    upsertUserRoles(user_id: $user_id, role_ids: $role_ids) {
      id
      key
      label
      description
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<UpsertUserRolesData, UpsertUserRolesVariables>

export const ASSIGN_USER_ROLE_GQL = gql`
  mutation AssignUserRole(
    $user_id: ID!
    $role_id: ID!
    $scope_type: String!
    $scope_id: ID
    $starts_at: DateTime
    $expires_at: DateTime
  ) {
    assignUserRole(
      user_id: $user_id
      role_id: $role_id
      scope_type: $scope_type
      scope_id: $scope_id
      starts_at: $starts_at
      expires_at: $expires_at
    ) {
      id
      user_id
      role_id
      role {
        id
        key
        label
      }
      scope_type
      scope_id
      status
      starts_at
      expires_at
      assigned_by
      revoked_by
      revoked_at
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<AssignUserRoleData, AssignUserRoleVariables>

export const REVOKE_USER_ROLE_ASSIGNMENT_GQL = gql`
  mutation RevokeUserRoleAssignment($id: ID!) {
    revokeUserRoleAssignment(id: $id)
  }
` as TypedDocumentNode<RevokeUserRoleAssignmentData, RevokeUserRoleAssignmentVariables>

export function useUserQuery(userId: string | null | undefined) {
  const { data, previousData, loading, error, refetch } = useQuery(USER_GQL, {
    variables: { id: userId ?? "" },
    skip: !userId,
    fetchPolicy: "cache-and-network",
  })

  return {
    user: data?.user ?? previousData?.user ?? null,
    loading,
    error,
    refetch,
  }
}

export function useUserMeta(userId: string | null | undefined) {
  const { data, previousData, loading, error, refetch } = useQuery(USER_META_GQL, {
    variables: { userId: userId ?? "" },
    skip: !userId,
    fetchPolicy: "cache-and-network",
  })

  return {
    list: data?.userMetadata ?? previousData?.userMetadata ?? [],
    loading,
    error,
    refetch,
  }
}

export function useRolesQuery() {
  const { data, loading, error, refetch } = useQuery(ROLES_GQL, {
    fetchPolicy: "cache-and-network",
  })

  return {
    roles: data?.roles ?? [],
    loading,
    error,
    refetch,
  }
}
