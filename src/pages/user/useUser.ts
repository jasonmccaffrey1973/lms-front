import { useMutation } from "@apollo/client/react"
import {
  CREATE_ADMIN_USER_GQL,
  UPDATE_ADMIN_USER_GQL,
  useUserQuery,
  useUserMeta,
} from "../../queries/useUsersQueries"
import type { AdminCreateUserInput, AdminUpdateUserInput } from "../../queries/useUsersQueries"

const useUser = ({ userId }: { userId?: string }) => {

  const query = useUserQuery(userId)
  const metaQuery = useUserMeta(userId)
  const [createMutation, { loading: isCreating }] = useMutation(CREATE_ADMIN_USER_GQL)
  const [updateMutation, { loading: isUpdating }] = useMutation(UPDATE_ADMIN_USER_GQL)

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
    isSubmitting: isCreating || isUpdating,
  }
}

export default useUser
