import { useNavigate, useParams } from "react-router-dom"
import type { AdminCreateUserInput, AdminUpdateUserInput } from "../../queries/useUsersQueries"
import UserForm from "./components/userForm/UserForm"
import type { UserFormMode } from "./user.types"
import useUser from "./useUser"

type UserPageProps = {
  mode: UserFormMode
}

const User = ({ mode }: UserPageProps) => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const { user, loading, error, createUser, updateUser, userMeta, isSubmitting } = useUser({
    userId: mode === "create" ? undefined : userId,
  })

  if (mode !== "create" && loading) {
    return <p>Loading user...</p>
  }

  if (mode !== "create" && error) {
    return <p role="alert">Unable to load user: {error.message}</p>
  }

  if (mode !== "create" && !user) {
    return <p>User not found.</p>
  }

  const handleSubmit = async (values: AdminCreateUserInput | AdminUpdateUserInput) => {
    if (mode === "create") {
      const createdUser = await createUser(values as AdminCreateUserInput)
      navigate(`/admin/user/${createdUser.id}`, { replace: true })
      return
    }

    if (!userId) throw new Error("A user ID is required to edit a user.")
    await updateUser(values as AdminUpdateUserInput)
    navigate(`/admin/user/${userId}`, { replace: true })
  }

  return (
    <UserForm
      key={mode === "create" ? "create" : `${userId}-${mode}`}
      mode={mode}
      user={mode === "create" ? null : user}
      userMeta={userMeta}
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit}
      onCancel={() => navigate(mode === "edit" && userId ? `/admin/user/${userId}` : "/admin/users")}
      onEdit={mode === "view" && userId ? () => navigate(`/admin/user/${userId}/edit`) : undefined}
    />
  )
}

export default User
