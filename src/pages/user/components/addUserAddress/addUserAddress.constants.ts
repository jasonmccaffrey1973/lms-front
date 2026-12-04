import type { AddUserAddressItem } from "./addUserAddress.types"

const DEFAULT_ADDRESS_TYPES = [
  { value: "primary", label: "Primary" },
  { value: "vacation", label: "Vacation" },
  { value: "summer", label: "Summer" },
  { value: "winter", label: "Winter" },
  { value: "other", label: "Other" },
]

const US_STATE_OPTIONS = [
  { value: "", label: "Select state" },
  { value: "AL", label: "Alabama" },
  { value: "AK", label: "Alaska" },
  { value: "AZ", label: "Arizona" },
  { value: "AR", label: "Arkansas" },
  { value: "CA", label: "California" },
]

const COUNTRY_OPTIONS = [
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "MX", label: "Mexico" },
  { value: "GB", label: "United Kingdom" },
  { value: "AU", label: "Australia" },
]

const EMPTY_ADDRESS: AddUserAddressItem = {
  type: "primary",
  customType: "",
  street: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
  zip: "",
  country: "US",
  isPrimary: false,
  isDefault: false,
  archived: false,
}

export { DEFAULT_ADDRESS_TYPES, US_STATE_OPTIONS, COUNTRY_OPTIONS, EMPTY_ADDRESS }