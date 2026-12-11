import { useMemo, useState } from "react"
import { useQuery } from "@apollo/client/react"
import { ME_GQL } from "../../queries/authQueries"
import { useOrganizationsQuery } from "../../queries/useOrganizationsQueries"
import { useRolesQuery } from "../../queries/useUsersQueries"
import type { RoleScope, UseRolesResult } from "./roles.types"
import { GLOBAL_SCOPE_ID } from "./roles.types"

// TODO: remove before shipping — fakes organization access for testing the Roles page.
const DEV_FAKE_ACCESS_USER_ID = "01a25631-88d6-7396-bce9-1545196580de"

const useRoles = (): UseRolesResult => {
  const meQuery = useQuery(ME_GQL)
  const {
    organizations,
    loading: organizationsLoading,
    error: organizationsError,
  } = useOrganizationsQuery()
  const { roles, loading: rolesLoading, error: rolesError } = useRolesQuery()

  const meId = meQuery.data?.me?.id ?? null
  const hasFakeAccess = meId === DEV_FAKE_ACCESS_USER_ID

  const myOrganizations = useMemo(
    () =>
      hasFakeAccess
        ? organizations
        : organizations.filter((organization) =>
            organization.memberships.some((membership) => membership.user_id === meId)
          ),
    [organizations, meId, hasFakeAccess]
  )

  const globalOrganization = useMemo(
    () => myOrganizations.find((organization) => organization.is_global) ?? null,
    [myOrganizations]
  )

  const scopeOptions = useMemo<RoleScope[]>(() => {
    const options: RoleScope[] = []
    if (globalOrganization) {
      options.push({
        id: GLOBAL_SCOPE_ID,
        label: globalOrganization.name,
        isGlobal: true,
        organization: globalOrganization,
      })
    }
    myOrganizations
      .filter((organization) => !organization.is_global)
      .forEach((organization) => {
        options.push({
          id: organization.id,
          label: organization.name,
          isGlobal: false,
          organization,
        })
      })
    return options
  }, [globalOrganization, myOrganizations])

  const [selectedScopeId, setSelectedScopeId] = useState("")
  const selectedScope =
    scopeOptions.find((scope) => scope.id === selectedScopeId) ?? scopeOptions[0] ?? null

  const rolesForScope = useMemo(() => {
    if (!selectedScope) return []
    if (selectedScope.isGlobal) {
      return roles.filter((role) => !role.organization_id && role.is_active !== false)
    }
    return roles.filter(
      (role) => role.organization_id === selectedScope.id && role.is_active !== false
    )
  }, [roles, selectedScope])

  const [isCreateMode, setIsCreateMode] = useState(false)
  const startNewRole = () => {
    setIsCreateMode(true)
  } 

  return {
    isLoading: meQuery.loading || organizationsLoading || rolesLoading,
    error: meQuery.error ?? organizationsError ?? rolesError ?? null,
    myOrganizations,
    hasGlobalOrganization: Boolean(globalOrganization),
    scopeOptions,
    selectedScope,
    selectScope: setSelectedScopeId,
    showScopeSidebar: scopeOptions.length > 1,
    rolesForScope,
    isCreateMode,
    startNewRole,
  }
}

export default useRoles
