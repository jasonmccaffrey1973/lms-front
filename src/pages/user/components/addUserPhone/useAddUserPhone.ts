import { useMemo } from "react"
import type { AddUserPhoneItem, UseAddUserPhoneProps } from "./addUserPhone.types"
import { DEFAULT_PHONE_NUMBER_TYPES } from "./addUserPhone.constants"

const isPreferredPhone = (phone: AddUserPhoneItem) =>
  phone.isPrimary === true || phone.primary === true || phone.isDefault === true || phone.default === true
const DEFAULT_TYPE_VALUE_SET = new Set(DEFAULT_PHONE_NUMBER_TYPES.map((item) => item.value.toLowerCase()))

const getNormalizedPhoneType = (phone: AddUserPhoneItem) => (phone.type?.trim().toLowerCase() ?? "")
const isCustomPhoneType = (phone: AddUserPhoneItem) => {
  const phoneType = getNormalizedPhoneType(phone)
  return phoneType === "other" || !DEFAULT_TYPE_VALUE_SET.has(phoneType)
}

/** ------------------------------------------------------------------
 * Get the sort value for a phone type, considering
 * custom types for "other".
 ** ------------------------------------------------------------------ */
const getPhoneTypeSortValue = (phone: AddUserPhoneItem) => {
  const typeValue = phone.type?.trim() ?? ""
  if (typeValue.toLowerCase() === "other") {
    return phone.customType?.trim() ?? ""
  }

  return typeValue
}

/** ------------------------------------------------------------------
 * Get the sort value for a phone type, considering custom types for "other".
 ** ------------------------------------------------------------------ */
const useAddUserPhone = ({ phoneList = [], onAddPhone }: UseAddUserPhoneProps = {}) => {
  const addNewUserPhone = () => {
    onAddPhone?.()
  }

/** ------------------------------------------------------------------
 * Sorted phone list for rendering.
 * Keeps preferred/default at the top, then preserves original order
 * so rows do not jump while the user is editing.
 ** ------------------------------------------------------------------ */
  const sortedPhoneList = useMemo(
    () =>
      phoneList
        .map((phone, index) => ({ phone, index }))
        .filter((entry) => entry.phone.archived !== true)
        .sort((a, b) => {
          const aPhone = a.phone
          const bPhone = b.phone

          const aIsPreferred = isPreferredPhone(aPhone)
          const bIsPreferred = isPreferredPhone(bPhone)
          if (aIsPreferred !== bIsPreferred) {
            return aIsPreferred ? -1 : 1
          }

          return a.index - b.index
        }),
    [phoneList]
  )

  /** ------------------------------------------------------------------
   * Formats partial/full input to display as (###) ###-#### while returning
   * raw numeric value for persistence.
   ** ------------------------------------------------------------------ */
  const formatPhoneNumber = (phoneInput: string | AddUserPhoneItem) => {
    const rawInput = typeof phoneInput === "string" ? phoneInput : phoneInput.number ?? ""
    const value = rawInput.replace(/\D/g, "").slice(0, 10)

    let display = value
    if (value.length > 6) {
      display = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`
    } else if (value.length > 3) {
      display = `(${value.slice(0, 3)}) ${value.slice(3)}`
    } else if (value.length > 0) {
      display = `(${value}`
    }

    return { value, display }
  }

  /** ------------------------------------------------------------------
   * Sorted list of unique phone types based on defaults first then custom.
   ** ------------------------------------------------------------------ */
  const sortedPhoneTypes = useMemo(() => {
    const customPhoneTypeSet = new Set(
      sortedPhoneList
        .filter((entry) => isCustomPhoneType(entry.phone))
        .map((entry) => getPhoneTypeSortValue(entry.phone).trim())
        .filter((phoneType) => phoneType.length > 0)
    )

    const defaultTypes = [...DEFAULT_PHONE_NUMBER_TYPES]
      .sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: "base" }))
      .map((item) => item.value)

    if (!defaultTypes.includes("other")) {
      defaultTypes.push("other")
    }

    const customTypes = [...customPhoneTypeSet]
      .filter((phoneType) => phoneType.toLowerCase() !== "other")
      .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))

    return [...defaultTypes, ...customTypes]
  }, [sortedPhoneList])

  /** ------------------------------------------------------------------
   * Default phone from the sorted phone list, or null if none exists.
   ** ------------------------------------------------------------------ */
  const defaultPhone = sortedPhoneList.find((entry) => isPreferredPhone(entry.phone))?.phone ?? null

  return { addNewUserPhone, sortedPhoneList, defaultPhone, sortedPhoneTypes, formatPhoneNumber }
}

export default useAddUserPhone