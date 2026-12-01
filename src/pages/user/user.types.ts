import type { User } from "../../queries/useUsersQueries"
import type { UserMeta } from "../../queries/useUsersQueries"
import type { AdminCreateUserInput, AdminUpdateUserInput } from "../../queries/useUsersQueries"

type UserFormMode = "view" | "edit" | "create"

type UserFormValues = {
  name: string
  username: string
  email: string
  password: string
  password_confirmation: string
}

type UserFormProps = {
  mode: UserFormMode
  user: User | null
  userMeta: UserMeta[]
  isSubmitting: boolean
  onSubmit: (values: AdminCreateUserInput | AdminUpdateUserInput) => Promise<void>
  onCancel: () => void
  onEdit?: () => void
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
  onSubmit: (values: AdminCreateUserInput | AdminUpdateUserInput) => Promise<void>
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


export type { UserFormMode, UserFormValues, UserFormProps, UserProfileField, UseUserFormProps, UserFormFieldConfig, UserFormField }
export { USER_PROFILE_FIELDS }
