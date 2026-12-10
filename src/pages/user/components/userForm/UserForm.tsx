import Button from "../../../../sharedComponents/Button/Button"
import { USER_FORM_TAB_KEYS, USER_FORM_TABS } from "../../user.constants"
import useUserForm from "../../useUserForm"
import type { UserFormProps, UserFormTab } from "../../user.types"
import { StyledUserForm } from "../../user.styles"
import Render from "../../../../sharedComponents/Render"
import LoginInformationForm from "./LoginInformationForm"
import ProfileContactSection from "./sections/ProfileContactSection"
import AccountStatusSection from "./sections/AccountStatusSection"
import ActivityAuditSection from "./sections/ActivityAuditSection"
import AdminNotesSection from "./sections/AdminNotesSection"
import OrganizationsAccessSection from "./sections/OrganizationsAccessSection"
import UserEditSidebar from "./UserEditSidebar"
import SVGIcon from "../../../../sharedComponents/SVG/SVGIcon"

const UserTypeItem = ({
  label,
  selected,
  disabled,
  onChange,
}: {
  label: string
  selected: boolean
  disabled: boolean
  onChange: () => void
}) => (
  <li className="user-selector-item">
    <Button
      type="button"
      color= "transparent"
      disabled={disabled}
      onClick={onChange}
      aria-selected={selected}
      aria-disabled={disabled}
    >
      {label}
    </Button>
  </li>
)

const UserForm = ({
  mode,
  user,
  userMeta,
  roles,
  isSubmitting,
  onSubmit,
  onAssignUserRole,
  onRevokeUserRoleAssignment,
  selectedUsersForEdit = [],
  activeSelectedUserId,
  onSelectEditUser,
  editSidebarActions = [],
  onCancel,
  onEdit,
}: UserFormProps) => {
  const { values, setValue, submitError, isViewMode, handleSubmit, title, activeFormTab, switchFormTab } = useUserForm({ mode, user, onSubmit })
  const formTabs = Object.keys(USER_FORM_TABS) as UserFormTab[]
  const isCreateMode = mode === "create"
  const activeTabIndex = formTabs.indexOf(activeFormTab)
  const hasPreviousTab = activeTabIndex > 0
  const hasNextTab = activeTabIndex >= 0 && activeTabIndex < formTabs.length - 1
  const showEditSidebar = mode === "edit" && selectedUsersForEdit.length > 1 && Boolean(onSelectEditUser)

  const goToPreviousTab = () => {
    if (!hasPreviousTab) return
    switchFormTab(formTabs[activeTabIndex - 1])
  }

  const goToNextTab = () => {
    if (!hasNextTab) return
    switchFormTab(formTabs[activeTabIndex + 1])
  }

  return (
    <StyledUserForm>
      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="user-form-header">
          <h2 className="title">{title}</h2>
          <Render if={mode === "edit"}>
            <Button type="button" color="primary" onClick={onEdit}>
              <div className="svg-wrapper"><SVGIcon icon="profile" aria-hidden="true" /></div> {`Impersonate ${user?.givenName + " " + (user?.familyName ?? "")}`}
            </Button>
          </Render>
        </div> 
          <div className="user-form-body">
            <ul className="user-data-selector">
              {formTabs.map((key) => (
                <UserTypeItem
                  key={key}
                  label={USER_FORM_TABS[key].label}
                  selected={activeFormTab === key}
                  disabled={isCreateMode && key !== USER_FORM_TAB_KEYS.LOGIN_INFORMATION}
                  onChange={() => switchFormTab(key)}
                  
                />
              ))}
            </ul>
            <Render if={activeFormTab === USER_FORM_TAB_KEYS.LOGIN_INFORMATION}>
              <LoginInformationForm
                values={values}
                setValue={setValue as (key: string, value: string) => void}
                submitError={submitError}
                isViewMode={isViewMode}
                mode={mode}
              />
            </Render>
            <Render if={activeFormTab === USER_FORM_TAB_KEYS.PROFILE_CONTACT}>
              {mode === "create" ? (
                <p className="grid-state">Profile/contact fields can be configured after the user is created.</p>
              ) : (
                <ProfileContactSection userMeta={userMeta} isViewMode={isViewMode} />
              )}
            </Render>
            <Render if={activeFormTab === USER_FORM_TAB_KEYS.ACCOUNT_STATUS}>
              {mode === "create" ? (
                <p className="grid-state">Account status is available after creating the user.</p>
              ) : (
                <AccountStatusSection user={user} userMeta={userMeta} isViewMode={isViewMode} />
              )}
            </Render>
            <Render if={activeFormTab === USER_FORM_TAB_KEYS.ACTIVITY_AUDIT}>
              {mode === "create" ? <p className="grid-state">Activity appears after a user starts interacting with the system.</p> : <ActivityAuditSection user={user} />}
            </Render>
            <Render if={activeFormTab === USER_FORM_TAB_KEYS.ADMIN_NOTES}>
              {mode === "create" ? (
                <p className="grid-state">Admin notes can be added after the user is created.</p>
              ) : (
                <AdminNotesSection userMeta={userMeta} isViewMode={isViewMode} />
              )}
            </Render>
            <Render if={activeFormTab === USER_FORM_TAB_KEYS.SECURITY}>
              {mode === "create" ? (
                <p className="grid-state">Security roles and overrides are available after user creation.</p>
              ) : (
                <OrganizationsAccessSection
                  user={user}
                  roles={roles}
                  isViewMode={isViewMode}
                  onAssignUserRole={onAssignUserRole}
                  onRevokeUserRoleAssignment={onRevokeUserRoleAssignment}
                />
              )}
            </Render>
          </div>
          <Render if={showEditSidebar}>
            <div className="user-form-sidebar">
              <UserEditSidebar
                selectedUsers={selectedUsersForEdit}
                activeUserId={activeSelectedUserId}
                onSelectUser={(selectedUserId) => onSelectEditUser?.(selectedUserId)}
                actions={editSidebarActions}
              />
            </div>
          </Render>
        <div className="user-form-footer">
          <Render if={!isCreateMode}>
            <div className="user-form-navigation">
              <Button type="button" color="primary" onClick={goToPreviousTab} disabled={!hasPreviousTab}>
                Previous
              </Button>
              <Button type="button" color="primary" onClick={goToNextTab} disabled={!hasNextTab}>
                Next
              </Button>
            </div>
          </Render>
          <div className="user-form-actions">
            <Render if={mode === "view"}>
              <>
                {onEdit ? <Button type="button" color="primary" onClick={onEdit}>Edit User</Button> : null}
                <Button type="button" color="transparent" onClick={onCancel}>Back to Users</Button>
              </>
            </Render>
            <Render if={mode !== "view"}> 
              <>
                <Button type="submit" color="success" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : mode === "create" ? "Create User" : "Save Changes"}
                </Button>
                <Button type="button" color="danger" onClick={onCancel} disabled={isSubmitting}>Cancel</Button>
              </>
            </Render>
          </div>
        </div>
      </form>
    </StyledUserForm>
  )
}

export default UserForm
