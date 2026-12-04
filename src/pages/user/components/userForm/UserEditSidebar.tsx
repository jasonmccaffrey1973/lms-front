import Button from "../../../../sharedComponents/Button/Button"
import type { MultiEditSelectedUser } from "../../user.types"

type UserEditSidebarProps = {
  selectedUsers: MultiEditSelectedUser[]
  activeUserId: string | undefined
  onSelectUser: (userId: string) => void
  onMergeUsers?: () => void
}

const UserEditSidebar = ({ selectedUsers, activeUserId, onSelectUser, onMergeUsers }: UserEditSidebarProps) => {
  return (
    <aside className="user-edit-sidebar" aria-label="Selected users for editing">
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
                <span>{selectedUser.name}</span>
                <small>{selectedUser.email}</small>
              </Button>
            </li>
          )
        })}
      </ul>
      <div className="user-edit-sidebar-merge">
        <Button
          type="button"
          color="warning"
          disabled={selectedUsers.length < 2 || !onMergeUsers}
          onClick={onMergeUsers}
        >
          Merge Selected
        </Button>
      </div>
    </aside>
  )
}

export default UserEditSidebar
