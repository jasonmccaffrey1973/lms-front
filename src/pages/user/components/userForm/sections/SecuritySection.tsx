import Button from "../../../../../sharedComponents/Button/Button"
import Select from "../../../../../sharedComponents/select/Select"
import type { Option } from "../../../../../sharedComponents/select/Select.types"
import type { AssignUserRoleInput, Role, User } from "../../../../../queries/useUsersQueries"
import useSecuritySection from "../hooks/useSecuritySection"

type SecuritySectionProps = {
  user: User | null
  roles: Role[]
  isViewMode: boolean
  onAssignUserRole: (input: Omit<AssignUserRoleInput, "user_id">) => Promise<unknown>
  onRevokeUserRoleAssignment: (id: string) => Promise<boolean>
}

const SecuritySection = ({
  user,
  roles,
  isViewMode,
  onAssignUserRole,
  onRevokeUserRoleAssignment,
}: SecuritySectionProps) => {
  const scopeOptions: Option[] = [
    { value: "global", label: "Global" },
    { value: "organization", label: "Organization" },
  ]
  const roleOptions: Option[] = roles.map((role) => ({ value: role.id, label: role.label }))

  const {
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
  } = useSecuritySection({
    user,
    roles,
    onAssignUserRole,
    onRevokeUserRoleAssignment,
  })

  console.log('USER::: ', user);
  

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
        <Select
          label="Role to assign"
          value={assignmentRoleId}
          options={roleOptions}
          onChange={setAssignmentRoleId}
          disabled={isViewMode}
        />
      </div>
      <div className="form-group">
        <Select
          label="Scope"
          value={scopeType}
          options={scopeOptions}
          onChange={setScopeType}
          disabled={isViewMode}
        />
      </div>
      {scopeType === "organization" ? (
        <div className="form-group form-group-email">
          <label htmlFor="assignment-scope-id">Organization ID</label>
          <input
            id="assignment-scope-id"
            value={scopeId}
            onChange={(event) => setScopeId(event.target.value)}
            readOnly={isViewMode}
          />
        </div>
      ) : null}
      {!isViewMode ? (
        <div className="form-group form-group-email">
          <Button
            type="button"
            color="primary"
            onClick={saveAssignment}
            disabled={savingAssignment || !assignmentRoleId}
          >
            {savingAssignment ? "Assigning..." : "Assign Role"}
          </Button>
        </div>
      ) : null}

      <div className="form-group form-group-email">
        <label>Role assignments</label>
        {user?.roleAssignments.length ? (
          <ul className="user-overrides-list">
            {user.roleAssignments.map((assignment) => (
              <li key={assignment.id}>
                <strong>{assignment.role.label}</strong> ({assignment.scope_type}
                {assignment.scope_id ? `: ${assignment.scope_id}` : ""}) &mdash; {assignment.status}
                {!isViewMode && assignment.status !== "revoked" ? (
                  <Button type="button" color="danger" onClick={() => revokeAssignment(assignment.id)}>
                    Revoke
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p>No role assignments configured.</p>
        )}
      </div>
      {error ? <p role="alert">{error}</p> : null}
    </div>
  )
}

export default SecuritySection
