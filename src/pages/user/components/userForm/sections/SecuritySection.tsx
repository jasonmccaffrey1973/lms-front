import Button from "../../../../../sharedComponents/Button/Button"
import Select from "../../../../../sharedComponents/select/Select"
import type { Option } from "../../../../../sharedComponents/select/Select.types"
import type { Role, User, UpsertUserRoleOverrideInput } from "../../../../../queries/useUsersQueries"
import useSecuritySection from "../hooks/useSecuritySection"

type SecuritySectionProps = {
  user: User | null
  roles: Role[]
  isViewMode: boolean
  onUpsertUserRoleOverride: (input: Omit<UpsertUserRoleOverrideInput, "user_id">) => Promise<unknown>
  onDeleteUserRoleOverride: (id: string) => Promise<boolean>
}

const SecuritySection = ({
  user,
  roles,
  isViewMode,
  onUpsertUserRoleOverride,
  onDeleteUserRoleOverride,
}: SecuritySectionProps) => {
  const overrideOptions: Option[] = [
    { value: "allow", label: "Allow" },
    { value: "deny", label: "Deny" },
  ]

  const {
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
  } = useSecuritySection({
    user,
    roles,
    onUpsertUserRoleOverride,
    onDeleteUserRoleOverride,
  })

  return (
    <div className="add-user-form">
      <div className="form-group form-group-email">
        <label>Assigned roles</label>
        <div>
          {roles.map((role) => (
            <label key={role.id} style={{ display: "block" }}>
              <input
                type="checkbox"
                name="role_ids"
                value={role.id}
                checked={selectedRoleIds.includes(role.id)}
                onChange={() => toggleRole(role.id)}
                disabled={isViewMode}
              />
              {role.label}
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="override-permission-key">Permission key</label>
        <input
          id="override-permission-key"
          value={permissionKey}
          onChange={(event) => setPermissionKey(event.target.value)}
          readOnly={isViewMode}
        />
      </div>
      <div className="form-group">
        <Select
          label="Override"
          value={isAllowed ? "allow" : "deny"}
          options={overrideOptions}
          onChange={(value) => setIsAllowed(value === "allow")}
          disabled={isViewMode}
        />
      </div>
      <div className="form-group form-group-email">
        <label htmlFor="override-reason">Override Reason</label>
        <textarea id="override-reason" value={reason} onChange={(event) => setReason(event.target.value)} readOnly={isViewMode} rows={4} />
      </div>
      {!isViewMode ? (
        <div className="form-group form-group-email">
          <Button 
            type="button"
            color="primary"
            onClick={saveOverride}
            disabled={savingOverride || !permissionKey.trim()}
          >
            {savingOverride ? "Saving..." : "Add/Update Override"}
          </Button>
        </div>
      ) : null}

      <div className="form-group form-group-email">
        <label>Current overrides</label>
        {user?.roleOverrides.length ? (
          <ul className="user-overrides-list">
            {user.roleOverrides.map((override) => (
              <li key={override.id}>
                <strong>{override.permission_key}</strong>: {override.is_allowed ? "allow" : "deny"}
                {override.reason ? ` (${override.reason})` : ""}
                {!isViewMode ? (
                  <Button type="button" color="danger" onClick={() => removeOverride(override.id)}>
                    Remove
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p>No overrides configured.</p>
        )}
      </div>
      {error ? <p role="alert">{error}</p> : null}
    </div>
  )
}

export default SecuritySection

