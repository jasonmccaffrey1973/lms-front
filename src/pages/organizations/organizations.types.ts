import type { UserPhysicalAddress } from "../user/user.types"

type OrganizationFormState = {
  name: string
  slug: string
  description: string
  primaryContactUserId: string
  addresses: UserPhysicalAddress[]
  availableRoleIds: string[]
}

type QuickUserDraft = {
  first_name: string
  last_name: string
  username: string
  email: string
  password: string
  password_confirmation: string
}

type OrganizationTabKey = "DETAILS" | "LOCATIONS" | "ROLES"

export type { OrganizationFormState, QuickUserDraft, OrganizationTabKey }
