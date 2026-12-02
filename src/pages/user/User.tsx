import { useLocation, useNavigate, useParams } from "react-router-dom"
import type { AdminCreateUserInput, AdminUpdateUserInput } from "../../queries/useUsersQueries"
import UserForm from "./components/userForm/UserForm"
import type { MultiEditNavigationState, MultiEditSelectedUser, UserFormMode, UserFormSubmitPayload } from "./user.types"
import useUser from "./useUser"

type UserPageProps = {
  mode: UserFormMode
}

const User = ({ mode }: UserPageProps) => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    user,
    loading,
    error,
    createUser,
    updateUser,
    userMeta,
    roles,
    upsertUserMeta,
    upsertUserRoles,
    upsertUserRoleOverride,
    deleteUserRoleOverride,
    isSubmitting,
  } = useUser({
    userId: mode === "create" ? undefined : userId,
  })

  const PROFILE_PHONE_KEY = "profile.phone"
  const PROFILE_TIMEZONE_KEY = "profile.timezone"
  const PROFILE_LOCALE_KEY = "profile.locale"
  const PROFILE_COMMUNICATION_KEY = "profile.communication_preference"
  const ACCOUNT_IS_ACTIVE_KEY = "account.is_active"
  const ACCOUNT_SUSPENSION_REASON_KEY = "account.suspension_reason"
  const ADMIN_NOTES_KEY = "admin.notes"

  if (mode !== "create" && loading && !user) {
    return <p>Loading user...</p>
  }

  if (mode !== "create" && error && !user) {
    return <p role="alert">Unable to load user: {error.message}</p>
  }

  if (mode !== "create" && !user) {
    return <p>User not found.</p>
  }

  const handleSubmit = async (values: UserFormSubmitPayload) => {
    if (mode === "create") {
      const createValues = values as AdminCreateUserInput
      const createdUser = await createUser({
        name: createValues.name,
        username: createValues.username,
        email: createValues.email,
        password: createValues.password,
        password_confirmation: createValues.password_confirmation,
      })
      navigate(`/admin/user/${createdUser.id}`, { replace: true })
      return
    }

    if (!userId) throw new Error("A user ID is required to edit a user.")
    await updateUser({
      name: values.name,
      username: values.username,
      email: values.email,
    } as AdminUpdateUserInput)

    await upsertUserMeta(PROFILE_PHONE_KEY, values.profilePhone ?? "")
    await upsertUserMeta(PROFILE_TIMEZONE_KEY, values.profileTimezone ?? "")
    await upsertUserMeta(PROFILE_LOCALE_KEY, values.profileLocale ?? "")
    await upsertUserMeta(PROFILE_COMMUNICATION_KEY, values.profileCommunicationPreference ?? "")
    await upsertUserMeta(ACCOUNT_IS_ACTIVE_KEY, values.accountIsActive ?? true)
    await upsertUserMeta(ACCOUNT_SUSPENSION_REASON_KEY, values.accountSuspensionReason ?? "")
    await upsertUserMeta(ADMIN_NOTES_KEY, values.adminNotes ?? "")
    await upsertUserRoles(values.roleIds ?? [])

    navigate(`/admin/user/${userId}`, { replace: true })
  }

  const rawSelectionState = (location.state ?? null) as MultiEditNavigationState | null
  const selectedUsersFromState = rawSelectionState?.selectedUsers ?? []
  const selectedUsersForEdit: MultiEditSelectedUser[] = selectedUsersFromState.filter((selectedUser) =>
    Boolean(selectedUser?.id && selectedUser?.name && selectedUser?.email)
  )

  const handleSelectEditUser = (selectedUserId: string) => {
    if (mode !== "edit") {
      return
    }

    navigate(`/admin/user/${selectedUserId}/edit`, {
      replace: true,
      state: {
        selectedUsers: selectedUsersForEdit,
      } satisfies MultiEditNavigationState,
    })
  }

  return (
    <UserForm
      mode={mode}
      user={mode === "create" ? null : user}
      userMeta={userMeta}
      roles={roles}
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit}
      onUpsertUserRoleOverride={upsertUserRoleOverride}
      onDeleteUserRoleOverride={deleteUserRoleOverride}
      selectedUsersForEdit={selectedUsersForEdit}
      activeSelectedUserId={mode === "edit" ? userId : undefined}
      onSelectEditUser={handleSelectEditUser}
      onCancel={() => navigate(mode === "edit" && userId ? `/admin/user/${userId}` : "/admin/users")}
      onEdit={mode === "view" && userId ? () => navigate(`/admin/user/${userId}/edit`) : undefined}
    />
  )
}

export default User
