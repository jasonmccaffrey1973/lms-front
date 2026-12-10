// STUB: The backend does not expose organizations, memberships, or permission
// counts yet. Every function here returns placeholder data so the UI can be
// built against a stable shape. When the GraphQL API lands, replace the bodies
// with real queries — consumers should not need to change.

export type Organization = {
  id: string
  name: string
}

export type OrganizationPermissionsSummary = {
  inheritedCount: number
  overrideCount: number
}

export type UserOrganizationsResult = {
  organizations: Organization[]
  membershipCountByOrganizationId: Record<string, number>
  permissionsByOrganizationId: Record<string, OrganizationPermissionsSummary>
  loading: boolean
  error: Error | null
  refetch: () => void
}

const STUB_USER_ORGANIZATIONS: Organization[] = [
  { id: "org-1", name: "Acme Corporation" },
  { id: "org-2", name: "Globex" },
  { id: "org-3", name: "Initech" },
]

const STUB_MEMBERSHIP_COUNTS: Record<string, number> = {
  "org-1": 3,
  "org-2": 3,
  "org-3": 3,
}

const STUB_PERMISSIONS: Record<string, OrganizationPermissionsSummary> = {
  "org-1": { inheritedCount: 24, overrideCount: 2 },
  "org-2": { inheritedCount: 24, overrideCount: 0 },
  "org-3": { inheritedCount: 18, overrideCount: 0 },
}

export function useUserOrganizationsQuery(_userId?: string): UserOrganizationsResult {
  return {
    organizations: STUB_USER_ORGANIZATIONS,
    membershipCountByOrganizationId: STUB_MEMBERSHIP_COUNTS,
    permissionsByOrganizationId: STUB_PERMISSIONS,
    loading: false,
    error: null,
    refetch: () => {},
  }
}
