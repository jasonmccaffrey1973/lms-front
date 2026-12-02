import { useMutation } from "@apollo/client/react"
import {
  CREATE_ADMIN_USER_GQL,
  CREATE_USER_META_GQL,
  DELETE_USER_ROLE_OVERRIDE_GQL,
  UPDATE_USER_META_GQL,
  UPDATE_ADMIN_USER_GQL,
  UPSERT_USER_ROLES_GQL,
  UPSERT_USER_ROLE_OVERRIDE_GQL,
  useRolesQuery,
  useUserQuery,
  useUserMeta,
} from "../../queries/useUsersQueries"
import type {
  AdminCreateUserInput,
  AdminUpdateUserInput,
  UpsertUserRoleOverrideInput,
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
  const [upsertRoleOverrideMutation, { loading: isUpdatingOverrides }] = useMutation(UPSERT_USER_ROLE_OVERRIDE_GQL)
  const [deleteRoleOverrideMutation, { loading: isDeletingOverrides }] = useMutation(DELETE_USER_ROLE_OVERRIDE_GQL)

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

  const upsertUserRoleOverride = async (input: Omit<UpsertUserRoleOverrideInput, "user_id">) => {
    if (!userId) throw new Error("A user ID is required to update role overrides.")
    const response = await upsertRoleOverrideMutation({
      variables: {
        input: {
          user_id: userId,
          permission_key: input.permission_key,
          is_allowed: input.is_allowed,
          reason: input.reason,
        },
      },
    })
    if (!response.data?.upsertUserRoleOverride) throw new Error("Unable to update role override.")
    await query.refetch()
    return response.data.upsertUserRoleOverride
  }

  const deleteUserRoleOverride = async (id: string) => {
    const response = await deleteRoleOverrideMutation({ variables: { id } })
    if (!response.data?.deleteUserRoleOverride) throw new Error("Unable to delete role override.")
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
    upsertUserRoleOverride,
    deleteUserRoleOverride,
    isSubmitting:
      isCreating ||
      isUpdating ||
      isCreatingMeta ||
      isUpdatingMeta ||
      isUpdatingRoles ||
      isUpdatingOverrides ||
      isDeletingOverrides,
  }
}

export default useUser
