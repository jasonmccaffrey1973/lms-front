import Button from "../../sharedComponents/Button/Button"
import type { RoleScope } from "./roles.types"

type RoleScopeSidebarProps = {
  scopes: RoleScope[]
  activeScopeId: string | undefined
  onSelectScope: (scopeId: string) => void
}

const RoleScopeSidebar = ({ scopes, activeScopeId, onSelectScope }: RoleScopeSidebarProps) => {
  return (
    <aside className="roles-scope-sidebar" aria-label="Organization scopes">
      <h3 className="roles-scope-sidebar-title">Organizations</h3>
      <ul className="roles-scope-sidebar-list">
        {scopes.map((scope) => {
          const isActive = scope.id === activeScopeId

          return (
            <li key={scope.id}>
              <Button
                type="button"
                color="transparent"
                className="roles-scope-sidebar-item"
                onClick={() => onSelectScope(scope.id)}
                aria-selected={isActive}
              >
                <span>{scope.label}</span>
                <small>{scope.isGlobal ? "Global roles" : scope.organization?.slug ?? ""}</small>
              </Button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default RoleScopeSidebar
