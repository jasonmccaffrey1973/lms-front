import type { UserFormField, UserFormFieldConfig } from "./user.types"

const USER_FORM_FIELDS: Record<UserFormField, UserFormFieldConfig> = {
  firstName: {
    label: "First Name",
    type: "text",
    placeholder: "Enter the user's first name",
    required: true,
    autoComplete: "given-name",
    maxLength: 255,
  },
  lastName: {
    label:  "Last Name",
    type: "text",
    placeholder: "Enter the user's last name",
    required: true,
    autoComplete: "family-name",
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

const EDIT_USER_BULK_ACTIONS = {
  USER_STATUS: {
    key: "USER_STATUS",
    label: 'User Status',
    action: "USER_STATUS",
    icon: 'profileCheck'
  },
  DELETE: {
    key: "DELETE",
    label: "Delete",
    action: "DELETE",
    icon: 'trash'
  },
  MERGE: {
    key: "MERGE",
    label: "Merge",
    action: "MERGE",
    icon: 'merge'
  },
  MANAGE_ROLES: {
    key: "MANAGE_ROLES",
    label: "Manage Roles",
    action: "MANAGE_ROLES",
    icon: 'userSecurity'
  },
  COURSE_MANAGEMENT: {
    key: "COURSE_MANAGEMENT",
    label: "Course Management",
    action: "COURSE_MANAGEMENT",
    icon: 'graduationCap'
  }
} 

const USER_FORM_TAB_KEYS = {
  LOGIN_INFORMATION: "LOGIN_INFORMATION",
  PROFILE_CONTACT: "PROFILE_CONTACT",
  ACCOUNT_STATUS: "ACCOUNT_STATUS",
  ACTIVITY_AUDIT: "ACTIVITY_AUDIT",
  ADMIN_NOTES: "ADMIN_NOTES",
  SECURITY: "SECURITY",
} as const


const USER_FORM_TABS = {
  [USER_FORM_TAB_KEYS.LOGIN_INFORMATION]: {
    label: "Login Information"
  },
  [USER_FORM_TAB_KEYS.PROFILE_CONTACT]: { label: "Profile & Contact" },
  [USER_FORM_TAB_KEYS.ACCOUNT_STATUS]: { label: "Account Status" },
  [USER_FORM_TAB_KEYS.ACTIVITY_AUDIT]: { label: "Activity & Audit" },
  [USER_FORM_TAB_KEYS.ADMIN_NOTES]: { label: "Admin Notes" },
  [USER_FORM_TAB_KEYS.SECURITY]: { label: "Organizations & Access" },
}

export { USER_FORM_FIELDS, USER_FORM_TAB_KEYS, USER_FORM_TABS, EDIT_USER_BULK_ACTIONS }
