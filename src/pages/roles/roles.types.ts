import type { Organization } from "../../queries/useOrganizationsQueries"
import type { Role } from "../../queries/useUsersQueries"

export const GLOBAL_SCOPE_ID = "global"

export type RoleScope = {
  id: string
  label: string
  isGlobal: boolean
  organization: Organization | null
}

export type UseRolesResult = {
  isLoading: boolean
  error: Error | null
  myOrganizations: Organization[]
  hasGlobalOrganization: boolean
  scopeOptions: RoleScope[]
  selectedScope: RoleScope | null
  selectScope: (scopeId: string) => void
  showScopeSidebar: boolean
  rolesForScope: Role[]
  isCreateMode: boolean
  startNewRole: () => void
}
