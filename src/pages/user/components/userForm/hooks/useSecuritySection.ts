import { useMemo, useState } from "react"
import type { AssignUserRoleInput, Role, User } from "../../../../../queries/useUsersQueries"

type UseSecuritySectionProps = {
  user: User | null
  roles: Role[]
  onAssignUserRole: (input: Omit<AssignUserRoleInput, "user_id">) => Promise<unknown>
  onRevokeUserRoleAssignment: (id: string) => Promise<boolean>
}

const useSecuritySection = ({
  user,
  roles,
  onAssignUserRole,
  onRevokeUserRoleAssignment,
}: UseSecuritySectionProps) => {
  const defaultRoleIds = useMemo(() => user?.roles.map((role) => role.id) ?? [], [user?.roles])
  const userKey = user?.id ?? "__new__"
  const [roleIdsByUserId, setRoleIdsByUserId] = useState<Record<string, string[]>>({})
  const selectedRoleIds = roleIdsByUserId[userKey] ?? defaultRoleIds
  const [assignmentRoleId, setAssignmentRoleId] = useState(roles[0]?.id ?? "")
  const [scopeType, setScopeType] = useState("global")
  const [scopeId, setScopeId] = useState("")
  const [savingAssignment, setSavingAssignment] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const toggleRole = (roleId: string) => {
    setRoleIdsByUserId((current) => {
      const base = current[userKey] ?? defaultRoleIds
      const next = base.includes(roleId) ? base.filter((id) => id !== roleId) : [...base, roleId]
      return { ...current, [userKey]: next }
    })
  }



  const saveAssignment = async () => {
    if (!assignmentRoleId) return
    setSavingAssignment(true)
    setError(null)
    try {
      await onAssignUserRole({
        role_id: assignmentRoleId,
        scope_type: scopeType,
        scope_id: scopeType === "organization" && scopeId.trim() ? scopeId.trim() : null,
      })
      setScopeId("")
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to assign user role.")
    } finally {
      setSavingAssignment(false)
    }
  }

  const revokeAssignment = async (id: string) => {
    setError(null)
    try {
      await onRevokeUserRoleAssignment(id)
    } catch (revokeError) {
      setError(revokeError instanceof Error ? revokeError.message : "Unable to revoke role assignment.")
    }
  }

  

  return {
    roles,
    selectedRoleIds,
    toggleRole,
    assignmentRoleId,
    setAssignmentRoleId,
    scopeType,
    setScopeType,
    scopeId,
    setScopeId,
    saveAssignment,
    revokeAssignment,
    savingAssignment,
    error,
  }
}

export default useSecuritySection
