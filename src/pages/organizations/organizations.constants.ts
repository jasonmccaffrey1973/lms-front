import { EMPTY_ADDRESS } from "../user/components/addUserAddress/addUserAddress.constants"
import type { OrganizationFormState, OrganizationTabKey, QuickUserDraft } from "./organizations.types"

const ORGANIZATION_TAB_KEYS: Record<OrganizationTabKey, OrganizationTabKey> = {
  DETAILS: "DETAILS",
  LOCATIONS: "LOCATIONS",
  ROLES: "ROLES",
}

const ORGANIZATION_TABS: Array<{ key: OrganizationTabKey; label: string }> = [
  { key: "DETAILS", label: "Details & Primary Contact" },
  { key: "LOCATIONS", label: "Locations & Contacts" },
  { key: "ROLES", label: "Available Roles" },
]

const EMPTY_ORGANIZATION_FORM: OrganizationFormState = {
  name: "",
  slug: "",
  description: "",
  primaryContactUserId: "",
  addresses: [{ ...EMPTY_ADDRESS, isPrimary: true }],
  availableRoleIds: [],
}

const EMPTY_QUICK_USER: QuickUserDraft = {
  first_name: "",
  last_name: "",
  username: "",
  email: "",
  password: "",
  password_confirmation: "",
}

export { ORGANIZATION_TAB_KEYS, ORGANIZATION_TABS, EMPTY_ORGANIZATION_FORM, EMPTY_QUICK_USER }
