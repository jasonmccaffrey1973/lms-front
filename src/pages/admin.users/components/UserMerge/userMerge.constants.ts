import type { MergeFieldCategory, MergeFieldDefinition } from "./userMerge.types"

const MERGE_CATEGORY_LABELS: Record<MergeFieldCategory, string> = {
  identity: "Identity & Login",
  profile: "Profile & Contact",
  account: "Account Status",
  notes: "Admin Notes",
  roles: "Roles & Permissions",
}

const MERGE_FIELD_DEFINITIONS: MergeFieldDefinition[] = [
  { key: "name", label: "Name", category: "identity" },
  { key: "username", label: "Username", category: "identity" },
  { key: "email", label: "Email", category: "identity" },
  { key: "profile.phone", label: "Primary Phone", category: "profile", metaKey: "profile.phone" },
  { key: "profile.phone_numbers", label: "Phone Numbers", category: "profile", metaKey: "profile.phone_numbers", supportsCombine: true },
  { key: "profile.addresses", label: "Addresses", category: "profile", metaKey: "profile.addresses", supportsCombine: true },
  { key: "profile.timezone", label: "Timezone", category: "profile", metaKey: "profile.timezone" },
  { key: "profile.locale", label: "Locale", category: "profile", metaKey: "profile.locale" },
  { key: "profile.communication_preference", label: "Communication Preference", category: "profile", metaKey: "profile.communication_preference" },
  { key: "account.is_active", label: "Account Active", category: "account", metaKey: "account.is_active" },
  { key: "account.suspension_reason", label: "Suspension Reason", category: "account", metaKey: "account.suspension_reason" },
  { key: "admin.notes", label: "Admin Notes", category: "notes", metaKey: "admin.notes", supportsCombine: true },
  { key: "roles", label: "Assigned Roles", category: "roles", supportsCombine: true },
  { key: "roleOverrides", label: "Permission Overrides", category: "roles", supportsCombine: true },
]

export { MERGE_CATEGORY_LABELS, MERGE_FIELD_DEFINITIONS }
