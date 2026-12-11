import Render from "../../sharedComponents/Render"
import RoleScopeSidebar from "./RoleScopeSidebar"
import useRoles from "./useRoles"
import { StyledRolesWrapper } from "./roles.styles"
import Button from "../../sharedComponents/Button/Button"
import SVGIcon from "../../sharedComponents/SVG/SVGIcon"
import RolesSearch from "./components/roles.search/RolesSearch"

const Roles = () => {
  const {
    isLoading,
    error,
    scopeOptions,
    selectedScope,
    selectScope,
    showScopeSidebar,
    rolesForScope,
    isCreateMode,
    startNewRole,
  } = useRoles()

  return (
    <StyledRolesWrapper>
      <div className="roles-header">
        <div className="roles-left">
          <h2 className="roles-title">Roles</h2>
        </div>
        <div className="roles-center">
          <RolesSearch /> 
        </div>
        <div className="roles-right">
          <Render if={!isCreateMode}>
            <Button
              type="button"
              color="success"
              className="roles-add-button"
              onClick={startNewRole}
            >
              <span className="svg-wrapper"><SVGIcon icon="plus" /></span>
              Add Role
            </Button>
          </Render>
        </div>
      </div>

      <div className="roles-content">
        <Render if={isLoading && !selectedScope}>
          <p className="roles-status" role="status">Loading roles...</p>
        </Render>

        <Render if={!!error}>
          <p role="alert" className="roles-error">{error?.message}</p>
        </Render>

        <Render if={!isLoading && !error && !selectedScope}>
          <p className="roles-status">You are not a member of any organization.</p>
        </Render>

        <Render if={Boolean(selectedScope && !isLoading && !error && selectedScope)}>
          <div className="roles-body">
            <div className="roles-panel">
              <div className="roles-section-card">
                <div className="roles-section-header">
                  <h2>{selectedScope?.isGlobal ? "Global Roles" : `${selectedScope?.label} Roles`}</h2>
                  <span className="roles-count">
                    {rolesForScope.length} role{rolesForScope.length === 1 ? "" : "s"}
                  </span>
                </div>
                <p className="section-help">
                  <Render if={!!selectedScope?.isGlobal}>
                    Global roles apply across every organization.
                  </Render>
                  <Render if={!selectedScope?.isGlobal}>
                    Roles scoped to {selectedScope?.label}.
                  </Render>
                </p>
                {rolesForScope.length > 0 ? (
                  <ul className="roles-list">
                    {rolesForScope.map((role) => (
                      <li key={role.id} className="roles-list-item">
                        <div className="roles-list-main">
                          <span className="roles-list-label">{role.label}</span>
                          <Render if={!!role.role_type}>
                            <span className="roles-type-badge">{role.role_type}</span>
                          </Render>
                          <code className="roles-list-key">{role.key}</code>
                        </div>
                        <Render if={!!role.description}>
                          <p className="roles-list-description">{role.description}</p>
                        </Render>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="roles-empty">
                    <Render if={!!selectedScope?.isGlobal}>
                      No global roles defined yet.
                    </Render>
                    <Render if={!selectedScope?.isGlobal}>
                      No roles defined for this organization yet.
                    </Render>
                  </p>
                )}
              </div>
            </div>
            <Render if={showScopeSidebar}>
              <div className="roles-sidebar">
                <RoleScopeSidebar
                  scopes={scopeOptions}
                  activeScopeId={selectedScope?.id}
                  onSelectScope={selectScope}
                />
              </div>
            </Render>
          </div>
        </Render>
      </div>
    </StyledRolesWrapper>
  )
}

export default Roles
