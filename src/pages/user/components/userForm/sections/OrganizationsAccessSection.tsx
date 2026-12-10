import Button from "../../../../../sharedComponents/Button/Button"
import Select from "../../../../../sharedComponents/select/Select"
import TwoColumnSelect from "../../../../../sharedComponents/twoColumnSelect/TwoColumnSelect"
import type { AssignUserRoleInput, Role, User } from "../../../../../queries/useUsersQueries"
import useOrganizationsAccess from "../hooks/useOrganizationsAccess"
import { StyledOrganizationsAccess } from "./organizationsAccessSection.styles"

type OrganizationsAccessSectionProps = {
  user: User | null
  roles: Role[]
  isViewMode: boolean
  onAssignUserRole: (input: Omit<AssignUserRoleInput, "user_id">) => Promise<unknown>
  onRevokeUserRoleAssignment: (id: string) => Promise<boolean>
}

const OrganizationsAccessSection = ({
  user,
  roles,
  isViewMode,
  onAssignUserRole,
  onRevokeUserRoleAssignment,
}: OrganizationsAccessSectionProps) => {
  const {
    organizationOptions,
    selectedOrganizationId,
    setSelectedOrganizationId,
    organizationName,
    membershipCount,
    inheritedCount,
    overrideCount,
    availableOptions,
    assignedOptions,
    handleAdd,
    handleRemove,
    isSaving,
    error,
  } = useOrganizationsAccess({
    user,
    roles,
    isViewMode,
    onAssignUserRole,
    onRevokeUserRoleAssignment,
  })

  const userDisplayName = [user?.givenName, user?.familyName].filter(Boolean).join(" ").trim()

  return (
    <div className="add-user-form">
      <StyledOrganizationsAccess>
      <div className="organizations-access__org">
        <Select
          label="Organization"
          value={selectedOrganizationId}
          options={organizationOptions}
          onChange={setSelectedOrganizationId}
          disabled={isViewMode || organizationOptions.length === 0}
          placeholder="Select an organization"
        />
        <p className="organizations-access__membership-count">
          {membershipCount} organization membership{membershipCount === 1 ? "" : "s"}
        </p>
      </div>

      <section className="organizations-access__roles" aria-label="Role assignments">
        <h3>Role Assignments</h3>
        <p className="organizations-access__roles-help">
          {userDisplayName
            ? `Select roles to assign to ${userDisplayName}`
            : "Select roles to assign"}
          {organizationName ? ` within ${organizationName}.` : "."}
        </p>

        <TwoColumnSelect
          availableLabel="Available Roles"
          assignedLabel="Assigned Roles"
          availableOptions={availableOptions}
          assignedOptions={assignedOptions}
          availableEmptyMessage="All roles are assigned"
          assignedEmptyMessage="Select a role to remove"
          onAdd={handleAdd}
          onRemove={handleRemove}
          isDisabled={isViewMode || isSaving || !selectedOrganizationId}
        />

        {error ? <p role="alert" className="organizations-access__error">{error}</p> : null}
      </section>

      <section className="organizations-access__permissions" aria-label="Individual permissions">
        <div className="organizations-access__permissions-header">
          <h3>Individual Permissions</h3>
          <Button type="button" color="info" disabled={isViewMode}>
            Manage
          </Button>
        </div>
        <p className="organizations-access__permissions-help">
          Manage user-specific permission grants and restrictions
          {organizationName ? ` for ${organizationName}.` : "."}
        </p>
        <dl className="organizations-access__permissions-summary">
          <div className="organizations-access__permissions-row">
            <dt>Inherited permissions</dt>
            <dd>{inheritedCount}</dd>
          </div>
          <div className="organizations-access__permissions-row">
            <dt>Individual overrides</dt>
            <dd>{overrideCount}</dd>
          </div>
        </dl>
      </section>
      </StyledOrganizationsAccess>
    </div>
  )
}

export default OrganizationsAccessSection
