import Button from "../../../../sharedComponents/Button/Button"
import { USER_FORM_TABS, USER_FORM_FIELDS } from "../../user.constants"
import useUserForm from "../../useUserForm"
import type { UserFormProps } from "../../user.types"
import { StyledUserForm } from "../../user.styles"
import Render from "../../../../sharedComponents/Render"
// import UserMetaForm from "./UserMetaForm"

const UserTypeItem = ({label, selected, onChange}: {label: string, selected: boolean, onChange: (value: string) => void}) => (
  <li className="user-selector-item">
    <Button
      type="button"
      color= "transparent"
      onClick={onChange.bind(null, label)}
      aria-selected={selected}
    >
      {label}
    </Button>
  </li>
)

const UserForm = ({ mode, user, isSubmitting, onSubmit, onCancel, onEdit }: UserFormProps) => {
  const { values, setValue, submitError, isViewMode, handleSubmit, title, activeFormTab, switchFormTab } = useUserForm({ mode, user, onSubmit })
  const fields = Object.keys(USER_FORM_FIELDS) as Array<keyof typeof USER_FORM_FIELDS>
  

  return (
    <StyledUserForm>
      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="user-form-header"><h2 className="title">{title}</h2></div>
          <div className="user-form-body">
            <div className="add-user-form">
              {fields.map((key) => {
                const { label, type, placeholder, required, minLength, maxLength, pattern } = USER_FORM_FIELDS[key]
                const isPasswordField = key === "password" || key === "password_confirmation"

                if (isPasswordField && mode !== "create") return null

                return (
                  <div key={key} className={`form-group form-group-${key}`}>
                    <label htmlFor={key}>{label}</label>
                    <input
                      id={key}
                      name={key}
                      type={type}
                      placeholder={placeholder}
                      autoComplete={key === "password" || key === "password_confirmation" ? "new-password" : "off"}
                      minLength={minLength}
                      maxLength={maxLength}
                      pattern={pattern}
                      required={required && (mode !== "edit" || !isPasswordField)}
                      value={values[key]}
                      onChange={(e) => setValue(key, e.target.value)}
                      readOnly={isViewMode}
                    />
                  </div>
                )
              })}
              {submitError ? <p className="user-form-error" role="alert">{submitError}</p> : null}
          </div>
          <ul className="user-data-selector">

            {Object.entries(USER_FORM_TABS).map(([key, { label }]) => (
              <UserTypeItem
                key={key}
                label={label}
                selected={activeFormTab === key}
                onChange={() => switchFormTab(key)}
                
              />
            ))}

{/* 
            <UserTypeItem
              label="Login Information"
              selected={true}
              onChange={() => {}}
            />
            <UserTypeItem
              label="Contact Information"
              selected={false}
              onChange={() => {}}
            /> */}
          </ul>
        </div>
        <div className="user-form-footer user-form-actions">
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
      </form>
    </StyledUserForm>
  )
}

export default UserForm
