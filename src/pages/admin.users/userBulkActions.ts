import type { NavigateFunction } from "react-router-dom"
import type { DataGridFooterAction } from "../../sharedComponents/DataGrid/dataGrid.types"
import type { MultiEditNavigationState, MultiEditSelectedUser } from "../user/user.types"

type UserBulkActionsOptions<TUser extends MultiEditSelectedUser> = {
  navigate: NavigateFunction
  onDeleteUsers?: (selectedUsers: TUser[]) => void | Promise<void>
  excludeEdit?: boolean
  onImpersonate?: (user: TUser) => void
}

const createUserBulkActions = <TUser extends MultiEditSelectedUser>({
  navigate,
  onDeleteUsers,
  excludeEdit = false,
  onImpersonate = (user) => console.log("Impersonate user", user),
}: UserBulkActionsOptions<TUser>): DataGridFooterAction<TUser>[] => {
  const actions: DataGridFooterAction<TUser>[] = [
    {
      id: "impersonate-user",
      label: "Impersonate User",
      isVisible: (selectedUsers) => selectedUsers.length === 1,
      onClick: (selectedUsers) => onImpersonate(selectedUsers[0]),
      svg: "profile",
    },
  ]

  if (!excludeEdit) {
    actions.push({
      id: "edit-users",
      label: "Edit",
      isVisible: (selectedUsers) => selectedUsers.length > 0,
      onClick: (selectedUsers) => {
        if (selectedUsers.length === 0) return
        const navigationState: MultiEditNavigationState = {
          selectedUsers: selectedUsers.map(({ id, firstName, lastName, email }) => ({ id, firstName, lastName, email })),
        }
        navigate(`/admin/user/${selectedUsers[0].id}/edit`, { state: navigationState })
      },
      svg: "edit",
    })
  }

  actions.push(
    {
      id: "merge-users",
      label: "Merge",
      isVisible: (selectedUsers) => selectedUsers.length > 1 && selectedUsers.length < 9,
      onClick: (selectedUsers) => {
        if (selectedUsers.length < 2) return
        const navigationState: MultiEditNavigationState = {
          selectedUsers: selectedUsers.map(({ id, firstName, lastName, email }) => ({ id, firstName, lastName, email })),
        }
        navigate("/admin/users/merge", { state: navigationState })
      },
      svg: "merge",
    },
  )

  if (onDeleteUsers) {
    actions.push({
      id: "delete-users",
      label: "Delete",
      isVisible: (selectedUsers) => selectedUsers.length > 0,
      onClick: onDeleteUsers,
      svg: "trash",
    })
  }

  return actions
}

export default createUserBulkActions
