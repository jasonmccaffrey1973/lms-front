import { useMutation } from "@apollo/client/react"
import { useRef, useState } from "react"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { DELETE_ADMIN_USERS_GQL, type AdminCreateUserInput, type AdminUpdateUserInput } from "../../queries/useUsersQueries"
import DeleteUsers from "../../sharedComponents/deleteUsers/DeleteUsers"
import useDialog from "../../sharedComponents/dialog/useDialog"
import createUserBulkActions from "../admin.users/userBulkActions"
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
  const [deleteAdminUsers] = useMutation(DELETE_ADMIN_USERS_GQL)
  const deleteDialogRef = useRef<HTMLDialogElement | null>(null)
  const deleteDialogControls = useDialog({ ref: deleteDialogRef })
  const [usersToDelete, setUsersToDelete] = useState<MultiEditSelectedUser[]>([])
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
    assignUserRole,
    revokeUserRoleAssignment,
    isSubmitting,
  } = useUser({
    userId: mode === "create" ? undefined : userId,
  })

  const PROFILE_PHONE_KEY = "profile.phone"
  const PROFILE_PHONE_NUMBERS_KEY = "profile.phone_numbers"
  const PROFILE_ADDRESSES_KEY = "profile.addresses"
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

    if (values.profilePhoneNumbers !== undefined || values.profilePhone !== undefined) {
      const activePhoneNumbers = (values.profilePhoneNumbers ?? []).filter((entry) => !entry.archived)
      const primaryPhone =
        activePhoneNumbers.find((entry) => entry.isPrimary && entry.number.trim().length > 0)?.number ??
        activePhoneNumbers.find((entry) => entry.number.trim().length > 0)?.number ??
        values.profilePhone ??
        ""

      await upsertUserMeta(PROFILE_PHONE_KEY, primaryPhone)
    }

    if (values.profilePhoneNumbers !== undefined) {
      await upsertUserMeta(PROFILE_PHONE_NUMBERS_KEY, values.profilePhoneNumbers)
    }

    if (values.profileAddresses !== undefined) {
      await upsertUserMeta(PROFILE_ADDRESSES_KEY, values.profileAddresses)
    }

    if (values.profileTimezone !== undefined) {
      await upsertUserMeta(PROFILE_TIMEZONE_KEY, values.profileTimezone)
    }

    if (values.profileLocale !== undefined) {
      await upsertUserMeta(PROFILE_LOCALE_KEY, values.profileLocale)
    }

    if (values.profileCommunicationPreference !== undefined) {
      await upsertUserMeta(PROFILE_COMMUNICATION_KEY, values.profileCommunicationPreference)
    }

    if (values.accountIsActive !== undefined) {
      await upsertUserMeta(ACCOUNT_IS_ACTIVE_KEY, values.accountIsActive)
    }

    if (values.accountSuspensionReason !== undefined) {
      await upsertUserMeta(ACCOUNT_SUSPENSION_REASON_KEY, values.accountSuspensionReason)
    }

    if (values.adminNotes !== undefined) {
      await upsertUserMeta(ADMIN_NOTES_KEY, values.adminNotes)
    }

    if (values.roleIds !== undefined) {
      await upsertUserRoles(values.roleIds)
    }

    navigate(`/admin/user/${userId}`, { replace: true })
  }

  const rawSelectionState = (location.state ?? null) as MultiEditNavigationState | null
  const selectedUsersFromState = rawSelectionState?.selectedUsers ?? []
  const selectedUsersForEdit: MultiEditSelectedUser[] = selectedUsersFromState.filter((selectedUser) =>
    Boolean(selectedUser?.id && selectedUser?.firstName && selectedUser?.lastName && selectedUser?.email)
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

  const editSidebarActions = mode === "edit"
    ? createUserBulkActions<MultiEditSelectedUser>({
        navigate,
        excludeEdit: true,
        onDeleteUsers: async (selectedUsers) => {
          setUsersToDelete(selectedUsers)
          deleteDialogControls.openDialog()
        },
      })
    : []

  return (
    <>
      <UserForm
        mode={mode}
        user={mode === "create" ? null : user}
        userMeta={userMeta}
        roles={roles}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onAssignUserRole={assignUserRole}
        onRevokeUserRoleAssignment={revokeUserRoleAssignment}
        selectedUsersForEdit={selectedUsersForEdit}
        activeSelectedUserId={mode === "edit" ? userId : undefined}
        onSelectEditUser={handleSelectEditUser}
        editSidebarActions={editSidebarActions}
        onCancel={() => navigate(mode === "edit" && userId ? `/admin/user/${userId}` : "/admin/users")}
        onEdit={mode === "view" && userId ? () => navigate(`/admin/user/${userId}/edit`) : undefined}
      />
      <DeleteUsers
        dialogRef={deleteDialogRef}
        controls={deleteDialogControls}
        users={usersToDelete}
        onDelete={async (ids) => {
          const response = await deleteAdminUsers({ variables: { ids } })
          if (!response.data?.deleteAdminUsers.success) {
            throw new Error("Unable to delete the selected users.")
          }
          setUsersToDelete([])
          navigate("/admin/users")
        }}
      />
    </>
  )
}

export default User
