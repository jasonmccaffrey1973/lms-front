import type { UserFormField, UserFormFieldConfig } from "./user.types"

const USER_FORM_FIELDS: Record<UserFormField, UserFormFieldConfig> = {
  name: {
    label: "Name",
    type: "text",
    placeholder: "Enter the user's name",
    required: true,
    autoComplete: "name",
    maxLength: 255,
  },
  username: {
    label: "Username",
    type: "text",
    placeholder: "Enter a username",
    required: true,
    autoComplete: "username",
    minLength: 3,
    maxLength: 50,
    pattern: "[A-Za-z0-9_.]+",
  },
  email: {
    label: "Email",
    type: "email",
    placeholder: "Enter an email address",
    required: true,
    autoComplete: "email",
    maxLength: 255,
  },
  password: {
    label: "Password",
    type: "password",
    placeholder: "Enter a password",
    required: true,
    autoComplete: "new-password",
    minLength: 12,
  },
  password_confirmation: {
    label: "Confirm Password",
    type: "password",
    placeholder: "Confirm the password",
    required: true,
    autoComplete: "new-password",
    minLength: 12,
  },
}

const USER_FORM_TABS = {
  LOGIN: {
    label: "Login Information"
  },
  CONTACT: {
    label: "Contact Information"
  }
}

export { USER_FORM_FIELDS, USER_FORM_TABS }
