import { useEffect, useMemo, useState } from "react"
import type { Role, User, UpsertUserRoleOverrideInput } from "../../../../../queries/useUsersQueries"

type UseSecuritySectionProps = {
  user: User | null
  roles: Role[]
  onUpsertUserRoleOverride: (input: Omit<UpsertUserRoleOverrideInput, "user_id">) => Promise<unknown>
  onDeleteUserRoleOverride: (id: string) => Promise<boolean>
}

const useSecuritySection = ({
  user,
  roles,
  onUpsertUserRoleOverride,
  onDeleteUserRoleOverride,
}: UseSecuritySectionProps) => {
  const defaultRoleIds = useMemo(() => user?.roles.map((role) => role.id) ?? [], [user?.roles])
  const [selectedRoleIds, setSelectedRoleIds] = useState(defaultRoleIds)
  const [permissionKey, setPermissionKey] = useState("")
  const [isAllowed, setIsAllowed] = useState(true)
  const [reason, setReason] = useState("")
  const [savingOverride, setSavingOverride] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => setSelectedRoleIds(defaultRoleIds), [defaultRoleIds])

  const toggleRole = (roleId: string) => {
    setSelectedRoleIds((current) =>
      current.includes(roleId) ? current.filter((id) => id !== roleId) : [...current, roleId]
    )
  }

  const saveOverride = async () => {
    setSavingOverride(true)
    setError(null)
    try {
      await onUpsertUserRoleOverride({
        permission_key: permissionKey.trim(),
        is_allowed: isAllowed,
        reason: reason.trim() || undefined,
      })
      setPermissionKey("")
      setReason("")
      setIsAllowed(true)
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save role override.")
    } finally {
      setSavingOverride(false)
    }
  }

  const removeOverride = async (id: string) => {
    setError(null)
    try {
      await onDeleteUserRoleOverride(id)
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to remove role override.")
    }
  }

  return {
    roles,
    selectedRoleIds,
    toggleRole,
    permissionKey,
    setPermissionKey,
    isAllowed,
    setIsAllowed,
    reason,
    setReason,
    saveOverride,
    removeOverride,
    savingOverride,
    error,
  }
}

export default useSecuritySection

