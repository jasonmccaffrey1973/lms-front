import type { User } from "../../queries/useUsersQueries"
import type { UserMeta, Role, UpsertUserRoleOverrideInput } from "../../queries/useUsersQueries"
import type { AdminCreateUserInput, AdminUpdateUserInput } from "../../queries/useUsersQueries"
import type { DataGridFooterAction } from "../../sharedComponents/DataGrid/dataGrid.types"
import type { USER_FORM_TAB_KEYS } from "./user.constants"

type UserFormMode = "view" | "edit" | "create"

type UserFormValues = {
  name: string
  username: string
  email: string
  password: string
  password_confirmation: string
}

type UserPhoneNumber = {
  type: string
  customType: string
  number: string
  isPrimary?: boolean
  isDefault?: boolean
  archived: boolean
}

type UserPhysicalAddress = {
  type?: string
  customType?: string
  street: string
  address2: string
  city: string
  state?: string
  postalCode: string
  zip?: string
  country: string
  isPrimary?: boolean
  isDefault?: boolean
  archived: boolean
}

type UserFormSubmitPayload = (AdminCreateUserInput | AdminUpdateUserInput) & {
  profilePhone?: string
  profilePhoneNumbers?: UserPhoneNumber[]
  profileAddresses?: UserPhysicalAddress[]
  profileTimezone?: string
  profileLocale?: string
  profileCommunicationPreference?: string
  accountIsActive?: boolean
  accountSuspensionReason?: string
  adminNotes?: string
  roleIds?: string[]
}

type UserFormProps = {
  mode: UserFormMode
  user: User | null
  userMeta: UserMeta[]
  roles: Role[]
  selectedUsersForEdit?: MultiEditSelectedUser[]
  activeSelectedUserId?: string
  isSubmitting: boolean
  onSubmit: (values: UserFormSubmitPayload) => Promise<void>
  onUpsertUserRoleOverride: (input: Omit<UpsertUserRoleOverrideInput, "user_id">) => Promise<unknown>
  onDeleteUserRoleOverride: (id: string) => Promise<boolean>
  onSelectEditUser?: (userId: string) => void
  editSidebarActions?: DataGridFooterAction<MultiEditSelectedUser>[]
  onCancel: () => void
  onEdit?: () => void
}

type MultiEditSelectedUser = {
  id: string
  name: string
  email: string
}

type MultiEditNavigationState = {
  selectedUsers: MultiEditSelectedUser[]
}

type UserProfileField = {
  field: "name" | "username" | "email"
  label: string
  type: "text" | "email"
  autoComplete: string
  minLength?: number
  maxLength: number
  pattern?: string
}

const USER_PROFILE_FIELDS: UserProfileField[] = [
  { field: "name", label: "Name", type: "text", autoComplete: "name", maxLength: 255 },
  {
    field: "username",
    label: "Username",
    type: "text",
    autoComplete: "username",
    minLength: 3,
    maxLength: 50,
    pattern: "[A-Za-z0-9_.]+",
  },
  { field: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 255 },
]

type UseUserFormProps = {
  mode: UserFormMode
  user: { name: string; username: string | null; email: string } | null
  onSubmit: (values: UserFormSubmitPayload) => Promise<void>
}

type UserFormField = keyof import("./user.types").UserFormValues

type UserFormFieldConfig = {
  label: string
  type: "text" | "email" | "password"
  placeholder: string
  required: boolean
  autoComplete: string
  minLength?: number
  maxLength?: number
  pattern?: string
}
interface LoginInformationFormProps {
  values: Record<string, string>
  setValue: (key: string, value: string) => void
  submitError: string | null
  isViewMode: boolean
  mode: "create" | "edit" | "view"
}

type UserFormTab = (typeof USER_FORM_TAB_KEYS)[keyof typeof USER_FORM_TAB_KEYS]


export type {
  UserFormMode,
  UserFormValues,
  UserPhoneNumber,
  UserPhysicalAddress,
  UserFormProps,
  UserProfileField,
  UseUserFormProps,
  UserFormFieldConfig,
  UserFormField,
  LoginInformationFormProps,
  UserFormTab,
  MultiEditSelectedUser,
  MultiEditNavigationState,
  UserFormSubmitPayload,
}
export { USER_PROFILE_FIELDS }
