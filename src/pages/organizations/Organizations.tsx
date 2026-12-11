import Button from "../../sharedComponents/Button/Button"
import Dialog from "../../sharedComponents/dialog/Dialog"
import Input from "../../sharedComponents/input/Input"
import Render from "../../sharedComponents/Render"
import Select from "../../sharedComponents/select/Select"
import SVGIcon from "../../sharedComponents/SVG/SVGIcon"
import TwoColumnSelect from "../../sharedComponents/twoColumnSelect/TwoColumnSelect"
import AddUserAddress from "../user/components/addUserAddress/AddUserAddress"
import { ORGANIZATION_TABS, ORGANIZATION_TAB_KEYS } from "./organizations.constants"
import { StyledOrganizationsWrapper, StyledQuickUserModalForm } from "./organizations.styles"
import useOrganizations from "./useOrganizations"

const Organizations = () => {
  const {
    organizationSelectOptions,
    selectedOrganization,
    selectedOrganizationId,
    handleSelectOrganization,
    isCreateMode,
    startNewOrganization,
    cancelNewOrganization,
    isGlobalOrganization,
    activeTab,
    setActiveTab,
    formState,
    updateFormState,
    contactUserOptions,
    availableRoleOptions,
    assignedRoleOptions,
    addAvailableRoles,
    removeAvailableRoles,
    addAddress,
    updateAddress,
    archiveAddress,
    setPrimaryAddress,
    handleSave,
    handleDelete,
    isSaving,
    loading,
    loadError,
    saveError,
    saveSuccess,
    quickUserDialogRef,
    quickUserDialogControls,
    quickUserDraft,
    setQuickUserDraft,
    quickUserError,
    isCreatingUser,
    openQuickUserModal,
    handleCreateQuickUser,
  } = useOrganizations()

  const headerTitle = isCreateMode
    ? "New Organization"
    : selectedOrganization?.name ?? "Organizations"

  return (
    <>
      <StyledOrganizationsWrapper>
        <div className="organizations-header">
          <div className="organizations-header-left">
            <h1 className="organizations-header-title">{headerTitle}</h1>
            <Render if={isGlobalOrganization && !isCreateMode}>
              <span className="org-badge">{selectedOrganization?.name} Access</span>
            </Render>
          </div>

          <div className="organizations-center">
            <Select
              options={organizationSelectOptions}
              placeholder="Select an organization"
              onChange={handleSelectOrganization}
              value={isCreateMode ? "" : selectedOrganizationId}
              className="organizations-select"
            />
          </div>

          <div className="organizations-right">
            <Render if={!isCreateMode}>
              <Button
                type="button"
                color="success"
                className="organizations-add-button"
                onClick={startNewOrganization}
              >
                <span className="svg-wrapper"><SVGIcon icon="plus" /></span>
                Add Organization
              </Button>
            </Render>
          </div>
        </div>

        <div className="organizations-content">
          {loading && !selectedOrganization && !isCreateMode ? (
            <p className="organizations-status" role="status">Loading organizations...</p>
          ) : null}
          {loadError ? <p role="alert" className="organizations-error">{loadError.message}</p> : null}

          <Render if={Boolean(selectedOrganization) || isCreateMode}>
            <div className="organizations-body">
              <ul className="organizations-data-selector" role="tablist" aria-label="Organization sections">
                {ORGANIZATION_TABS.map((tab) => (
                  <li key={tab.key}>
                    <Button
                      type="button"
                      role="tab"
                      color="transparent"
                      aria-selected={activeTab === tab.key}
                      onClick={() => setActiveTab(tab.key)}
                    >
                      {tab.label}
                    </Button>
                  </li>
                ))}
              </ul>

              <div className="organizations-tab-panel">
                <Render if={activeTab === ORGANIZATION_TAB_KEYS.DETAILS}>
                  <div className="organizations-section-card">
                    <div className="organizations-form-grid">
                      <Input
                        label="Organization Name"
                        value={formState.name}
                        onChange={(value) => updateFormState((prev) => ({ ...prev, name: value }))}
                        placeholder="Enter organization name"
                      />
                      <Input
                        label="Slug"
                        value={formState.slug}
                        onChange={(value) => updateFormState((prev) => ({ ...prev, slug: value }))}
                        placeholder="e.g. acme-corp"
                        disabled={isGlobalOrganization && !isCreateMode}
                      />
                      <div className="full-width">
                        <label htmlFor="organization-description" className="field-label">
                          Description
                        </label>
                        <textarea
                          id="organization-description"
                          rows={3}
                          value={formState.description}
                          onChange={(event) =>
                            updateFormState((prev) => ({ ...prev, description: event.target.value }))
                          }
                        />
                      </div>
                      <div className="full-width primary-contact-picker">
                        <div className="primary-contact-select">
                          <Select
                            label="Primary Contact"
                            value={formState.primaryContactUserId}
                            options={contactUserOptions}
                            placeholder="Select a primary contact user"
                            onChange={(value) =>
                              updateFormState((prev) => ({ ...prev, primaryContactUserId: value }))
                            }
                          />
                        </div>
                        <Button type="button" color="primary" onClick={openQuickUserModal}>
                          <span className="svg-wrapper"><SVGIcon icon="plus" /></span>
                          New User
                        </Button>
                      </div>
                    </div>
                  </div>
                </Render>

                <Render if={activeTab === ORGANIZATION_TAB_KEYS.LOCATIONS}>
                  <div className="organizations-section-card">
                    <AddUserAddress
                      title="Locations & Contacts"
                      addressList={formState.addresses}
                      onAddAddress={addAddress}
                      onUpdateAddress={updateAddress}
                      onArchiveAddress={archiveAddress}
                      onSetPrimaryAddress={setPrimaryAddress}
                      showContactPerson
                    />
                  </div>
                </Render>

                <Render if={activeTab === ORGANIZATION_TAB_KEYS.ROLES}>
                  <div className="organizations-section-card">
                    <div className="organizations-roles-header">
                      <h2 className="organizations-section-title">Available Roles</h2>
                      <Button type="button" color="primary" onClick={() => alert("New Role")} className="organizations-roles-add-button"> 
                        <span className="svg-wrapper"><SVGIcon icon="plus" /></span>
                        Add Role
                      </Button>
                      <p className="organizations-roles-help section-help">
                        {isGlobalOrganization
                          ? "The Global organization can enable system-wide and organization roles."
                          : "Choose which roles can be assigned to users in this organization. System roles are reserved for the Global organization."}
                      </p>
                    </div>
                    <TwoColumnSelect
                      availableLabel="All Eligible Roles"
                      assignedLabel="Enabled for Organization"
                      availableOptions={availableRoleOptions}
                      assignedOptions={assignedRoleOptions}
                      availableEmptyMessage="No additional roles available"
                      assignedEmptyMessage="No roles enabled yet"
                      onAdd={addAvailableRoles}
                      onRemove={removeAvailableRoles}
                      isDisabled={isSaving}
                    />
                  </div>
                </Render>

                {saveError ? <p role="alert" className="organizations-error">{saveError}</p> : null}
                {saveSuccess ? <p role="status" className="organizations-success">{saveSuccess}</p> : null}
              </div>
            </div>
          </Render>
        </div>

        <div className="organizations-footer">
          <Render if={!isCreateMode && Boolean(selectedOrganization)}>
            <Button
              type="button"
              color="danger"
              onClick={handleDelete}
              disabled={isSaving || isGlobalOrganization}
              title={isGlobalOrganization ? "The Global organization cannot be deleted" : undefined}
            >
              Delete Organization
            </Button>
          </Render>
          <div className="footer-right-actions">
            <Render if={isCreateMode}>
              <Button type="button" color="transparent" onClick={cancelNewOrganization} disabled={isSaving}>
                Cancel
              </Button>
            </Render>
            <Button
              type="button"
              color="primary"
              onClick={handleSave}
              disabled={isSaving || !formState.name.trim()}
            >
              {isSaving ? "Saving..." : isCreateMode ? "Create Organization" : "Save Organization"}
            </Button>
          </div>
        </div>
      </StyledOrganizationsWrapper>

      <Dialog
        title="Create Primary Contact User"
        dialogRef={quickUserDialogRef}
        controls={quickUserDialogControls}
        footerButtons={[
          { label: "Cancel", onClick: quickUserDialogControls.closeDialog, color: "transparent", type: "button" },
          {
            label: isCreatingUser ? "Creating..." : "Create User",
            onClick: handleCreateQuickUser,
            color: "primary",
            disabled:
              isCreatingUser ||
              !quickUserDraft.first_name.trim() ||
              !quickUserDraft.last_name.trim() ||
              !quickUserDraft.username.trim() ||
              !quickUserDraft.email.trim() ||
              !quickUserDraft.password,
            type: "button",
          },
        ]}
      >
        <StyledQuickUserModalForm>
          <Input
            label="First Name"
            value={quickUserDraft.first_name}
            onChange={(value) => setQuickUserDraft((prev) => ({ ...prev, first_name: value }))}
          />
          <Input
            label="Last Name"
            value={quickUserDraft.last_name}
            onChange={(value) => setQuickUserDraft((prev) => ({ ...prev, last_name: value }))}
          />
          <Input
            label="Username"
            className="full-width"
            value={quickUserDraft.username}
            onChange={(value) => setQuickUserDraft((prev) => ({ ...prev, username: value }))}
          />
          <Input
            label="Email"
            type="email"
            className="full-width"
            value={quickUserDraft.email}
            onChange={(value) => setQuickUserDraft((prev) => ({ ...prev, email: value }))}
          />
          <Input
            label="Password"
            type="password"
            value={quickUserDraft.password}
            onChange={(value) => setQuickUserDraft((prev) => ({ ...prev, password: value }))}
          />
          <Input
            label="Confirm Password"
            type="password"
            value={quickUserDraft.password_confirmation}
            onChange={(value) => setQuickUserDraft((prev) => ({ ...prev, password_confirmation: value }))}
          />
          {quickUserError ? <p role="alert" style={{ color: "var(--clr-danger)", margin: 0 }}>{quickUserError}</p> : null}
        </StyledQuickUserModalForm>
      </Dialog>
    </>
  )
}

export default Organizations
