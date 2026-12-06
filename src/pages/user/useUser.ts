import { useMutation } from "@apollo/client/react"
import {
  CREATE_ADMIN_USER_GQL,
  CREATE_USER_META_GQL,
  ASSIGN_USER_ROLE_GQL,
  REVOKE_USER_ROLE_ASSIGNMENT_GQL,
  UPDATE_USER_META_GQL,
  UPDATE_ADMIN_USER_GQL,
  UPSERT_USER_ROLES_GQL,
  useRolesQuery,
  useUserQuery,
  useUserMeta,
} from "../../queries/useUsersQueries"
import type {
  AdminCreateUserInput,
  AdminUpdateUserInput,
  AssignUserRoleInput,
  UpdateUserMetaInput,
} from "../../queries/useUsersQueries"

const useUser = ({ userId }: { userId?: string }) => {

  const query = useUserQuery(userId)
  const metaQuery = useUserMeta(userId)
  const rolesQuery = useRolesQuery()
  const [createMutation, { loading: isCreating }] = useMutation(CREATE_ADMIN_USER_GQL)
  const [updateMutation, { loading: isUpdating }] = useMutation(UPDATE_ADMIN_USER_GQL)
  const [createMetaMutation, { loading: isCreatingMeta }] = useMutation(CREATE_USER_META_GQL)
  const [updateMetaMutation, { loading: isUpdatingMeta }] = useMutation(UPDATE_USER_META_GQL)
  const [upsertRolesMutation, { loading: isUpdatingRoles }] = useMutation(UPSERT_USER_ROLES_GQL)
  const [assignRoleMutation, { loading: isAssigningRole }] = useMutation(ASSIGN_USER_ROLE_GQL)
  const [revokeRoleAssignmentMutation, { loading: isRevokingRole }] = useMutation(REVOKE_USER_ROLE_ASSIGNMENT_GQL)

  const createUser = async (input: AdminCreateUserInput) => {
    const response = await createMutation({ variables: { input } })
    if (!response.data?.createAdminUser) throw new Error("The server did not return the created user.")
    return response.data.createAdminUser
  }

  const updateUser = async (input: AdminUpdateUserInput) => {
    if (!userId) throw new Error("A user ID is required to update a user.")
    const response = await updateMutation({ variables: { id: userId, input } })
    if (!response.data?.updateAdminUser) throw new Error("The server did not return the updated user.")
    return response.data.updateAdminUser
  }

  const upsertUserMeta = async (metaKey: string, metaValue: unknown, position = 0) => {
    if (!userId) throw new Error("A user ID is required to update metadata.")

    const existing = metaQuery.list.find((entry) => entry.meta_key === metaKey)
    if (existing) {
      const input: UpdateUserMetaInput = { meta_value: metaValue, position, meta_key: metaKey }
      const response = await updateMetaMutation({ variables: { id: existing.id, input } })
      if (!response.data?.updateUserMeta) throw new Error("Unable to update user metadata.")
      await metaQuery.refetch()
      return response.data.updateUserMeta
    }

    const response = await createMetaMutation({
      variables: {
        input: {
          user_id: userId,
          meta_key: metaKey,
          meta_value: metaValue,
          position,
        },
      },
    })
    if (!response.data?.createUserMeta) throw new Error("Unable to create user metadata.")
    await metaQuery.refetch()
    return response.data.createUserMeta
  }

  const upsertUserRoles = async (roleIds: string[]) => {
    if (!userId) throw new Error("A user ID is required to update roles.")
    const response = await upsertRolesMutation({
      variables: {
        user_id: userId,
        role_ids: roleIds,
      },
    })
    if (!response.data?.upsertUserRoles) throw new Error("Unable to update user roles.")
    await query.refetch()
    return response.data.upsertUserRoles
  }

  const assignUserRole = async (input: Omit<AssignUserRoleInput, "user_id">) => {
    if (!userId) throw new Error("A user ID is required to assign a role.")
    const response = await assignRoleMutation({
      variables: {
        user_id: userId,
        role_id: input.role_id,
        scope_type: input.scope_type,
        scope_id: input.scope_id ?? null,
        starts_at: input.starts_at ?? null,
        expires_at: input.expires_at ?? null,
      },
    })
    if (!response.data?.assignUserRole) throw new Error("Unable to assign user role.")
    await query.refetch()
    return response.data.assignUserRole
  }

  const revokeUserRoleAssignment = async (id: string) => {
    const response = await revokeRoleAssignmentMutation({ variables: { id } })
    if (!response.data?.revokeUserRoleAssignment) throw new Error("Unable to revoke role assignment.")
    await query.refetch()
    return true
  }



  return {
    user: query.user,
    loading: query.loading,
    error: query.error,
    refetch: query.refetch,
    createUser,
    updateUser,
    userMeta: metaQuery.list,
    userMetaLoading: metaQuery.loading,
    userMetaError: metaQuery.error,
    roles: rolesQuery.roles,
    rolesLoading: rolesQuery.loading,
    rolesError: rolesQuery.error,
    upsertUserMeta,
    upsertUserRoles,
    assignUserRole,
    revokeUserRoleAssignment,
    isSubmitting:
      isCreating ||
      isUpdating ||
      isCreatingMeta ||
      isUpdatingMeta ||
      isUpdatingRoles ||
      isAssigningRole ||
      isRevokingRole,
  }
}

export default useUser
