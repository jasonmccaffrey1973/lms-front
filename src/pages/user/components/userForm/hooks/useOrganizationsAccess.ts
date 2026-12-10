import { useMemo, useState } from "react"
import { useUserOrganizationsQuery } from "../../../../../queries/useOrganizationsQueries"
import type { AssignUserRoleInput, Role, User } from "../../../../../queries/useUsersQueries"
import type { TwoColumnSelectOption } from "../../../../../sharedComponents/twoColumnSelect/twoColumnSelect.types"

const ORGANIZATION_SCOPE = "organization"

type UseOrganizationsAccessProps = {
  user: User | null
  roles: Role[]
  isViewMode: boolean
  onAssignUserRole: (input: Omit<AssignUserRoleInput, "user_id">) => Promise<unknown>
  onRevokeUserRoleAssignment: (id: string) => Promise<boolean>
}

const useOrganizationsAccess = ({
  user,
  roles,
  isViewMode,
  onAssignUserRole,
  onRevokeUserRoleAssignment,
}: UseOrganizationsAccessProps) => {
  const organizationsQuery = useUserOrganizationsQuery(user?.id)

  const activeAssignments = useMemo(
    () =>
      (user?.roleAssignments ?? []).filter(
        (assignment) =>
          assignment.scope_type === ORGANIZATION_SCOPE &&
          assignment.scope_id &&
          assignment.status !== "revoked"
      ),
    [user?.roleAssignments]
  )

  const organizationOptions = useMemo(() => {
    const options = organizationsQuery.organizations.map((organization) => ({
      value: organization.id,
      label: organization.name,
    }))
    const knownIds = new Set(options.map((option) => option.value))
    activeAssignments.forEach((assignment) => {
      if (assignment.scope_id && !knownIds.has(assignment.scope_id)) {
        options.push({ value: assignment.scope_id, label: `Organization ${assignment.scope_id}` })
        knownIds.add(assignment.scope_id)
      }
    })
    return options
  }, [activeAssignments, organizationsQuery.organizations])

  const [selectedOrganizationId, setSelectedOrganizationId] = useState("")
  const effectiveOrganizationId = selectedOrganizationId || organizationOptions[0]?.value || ""
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const assignedAssignments = useMemo(
    () =>
      activeAssignments.filter(
        (assignment) => assignment.scope_id && assignment.scope_id === effectiveOrganizationId
      ),
    [activeAssignments, effectiveOrganizationId]
  )

  const assignedRoleIds = useMemo(
    () => new Set(assignedAssignments.map((assignment) => assignment.role.id)),
    [assignedAssignments]
  )

  const allowedRoleIds = useMemo(() => {
    const ids = organizationsQuery.availableRoleIdsByOrganizationId[effectiveOrganizationId]
    return ids ? new Set(ids) : null
  }, [effectiveOrganizationId, organizationsQuery.availableRoleIdsByOrganizationId])

  const availableOptions: TwoColumnSelectOption[] = useMemo(
    () => roles
      .filter((role) => !assignedRoleIds.has(role.id) && (!allowedRoleIds || allowedRoleIds.has(role.id)))
      .map((role) => ({ value: role.id, label: role.label })),
    [allowedRoleIds, roles, assignedRoleIds]
  )

  const assignedOptions: TwoColumnSelectOption[] = useMemo(
    () => assignedAssignments.map((assignment) => ({
      value: assignment.role.id,
      label: assignment.role.label,
    })),
    [assignedAssignments]
  )

  const selectedOrganization = organizationOptions.find(
    (option) => option.value === effectiveOrganizationId
  )
  const membershipCount = organizationsQuery.membershipCountByOrganizationId[effectiveOrganizationId] ?? 0
  const permissions = organizationsQuery.permissionsByOrganizationId[effectiveOrganizationId] ?? {
    inheritedCount: 0,
    overrideCount: 0,
  }

  const handleAdd = async (roleIds: string[]) => {
    if (isViewMode || !effectiveOrganizationId || roleIds.length === 0) return
    setIsSaving(true)
    setError(null)
    try {
      for (const roleId of roleIds) {
        await onAssignUserRole({
          role_id: roleId,
          scope_type: ORGANIZATION_SCOPE,
          scope_id: effectiveOrganizationId,
        })
      }
    } catch (assignError) {
      const message = assignError instanceof Error ? assignError.message : "Unable to assign roles."
      setError(message)
      throw assignError
    } finally {
      setIsSaving(false)
    }
  }

  const handleRemove = async (roleIds: string[]) => {
    if (isViewMode || roleIds.length === 0) return
    setIsSaving(true)
    setError(null)
    try {
      for (const roleId of roleIds) {
        const matching = assignedAssignments.filter(
          (assignment) => assignment.role.id === roleId
        )
        for (const assignment of matching) {
          await onRevokeUserRoleAssignment(assignment.id)
        }
      }
    } catch (revokeError) {
      const message = revokeError instanceof Error ? revokeError.message : "Unable to remove roles."
      setError(message)
      throw revokeError
    } finally {
      setIsSaving(false)
    }
  }

  return {
    organizationOptions,
    selectedOrganizationId: effectiveOrganizationId,
    setSelectedOrganizationId,
    organizationName: selectedOrganization?.label ?? "",
    membershipCount,
    inheritedCount: permissions.inheritedCount,
    overrideCount: permissions.overrideCount,
    availableOptions,
    assignedOptions,
    handleAdd,
    handleRemove,
    isSaving,
    error,
    isViewMode,
  }
}

export default useOrganizationsAccess
