import Button from "../../../../sharedComponents/Button/Button"
import SVGIcon from "../../../../sharedComponents/SVG/SVGIcon"
import type { DataGridFooterAction } from "../../../../sharedComponents/DataGrid/dataGrid.types"
import type { MultiEditSelectedUser } from "../../user.types"

type UserEditSidebarProps = {
  selectedUsers: MultiEditSelectedUser[]
  activeUserId: string | undefined
  onSelectUser: (userId: string) => void
  actions?: DataGridFooterAction<MultiEditSelectedUser>[]
  onMergeUsers?: () => void
}

const UserEditSidebar = ({ selectedUsers, activeUserId, onSelectUser, actions = [] }: UserEditSidebarProps) => {
  const visibleActions = actions.filter((action) => action.isVisible?.(selectedUsers) ?? true)

  return (
    <aside className="user-edit-sidebar" aria-label="Selected users for editing">

      <div className="users">
        <h3 className="user-edit-sidebar-title">Selected Users</h3>
        <ul className="user-edit-sidebar-list">
          {selectedUsers.map((selectedUser) => {
            const isActive = selectedUser.id === activeUserId

            return (
              <li key={selectedUser.id}>
                <Button
                  type="button"
                  color="transparent"
                  className="user-edit-sidebar-item"
                  onClick={() => onSelectUser(selectedUser.id)}
                  aria-selected={isActive}
                >
                  <span>{selectedUser.firstName} {selectedUser.lastName}</span>
                  <small>{selectedUser.email}</small>
                </Button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="user-edit-sidebar-actions" aria-label="Selected user actions">
        <h2 className="user-edit-sidebar-title">Bulk Actions</h2>
        
          {visibleActions.map((action) => (
            <Button
              key={action.id}
              type="button"
              color={action.id === "delete-users" ? "danger" : "warning"}
              onClick={() => void action.onClick(selectedUsers)}
            >
              <span className="svg-wrapper">
                <SVGIcon icon={!action.svg ? "empty" : action.svg} />
              </span>
              {action.label}
            </Button>
          ))}
        
      </div>
    </aside>
  )
}

export default UserEditSidebar
