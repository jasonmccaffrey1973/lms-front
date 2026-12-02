import { USER_FORM_FIELDS } from "../../user.constants"
import type { LoginInformationFormProps } from "../../user.types"

const LoginInformationForm = ({values, setValue, isViewMode, mode}: LoginInformationFormProps) => {
    const fields = Object.keys(USER_FORM_FIELDS) as Array<keyof typeof USER_FORM_FIELDS>
    return (
        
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
          </div>
    )
}

export default LoginInformationForm