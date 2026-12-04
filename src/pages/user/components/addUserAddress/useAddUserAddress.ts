import { useMemo } from "react"
import { DEFAULT_ADDRESS_TYPES } from "./addUserAddress.constants"
import type { AddUserAddressItem, UseAddUserAddressProps } from "./addUserAddress.types"

const isPreferredAddress = (address: AddUserAddressItem) =>
  address.isPrimary === true || address.isDefault === true

const DEFAULT_TYPE_VALUE_SET = new Set(DEFAULT_ADDRESS_TYPES.map((item) => item.value.toLowerCase()))

const getAddressTypeSortValue = (address: AddUserAddressItem) => {
  const typeValue = address.type?.trim() ?? ""
  if (typeValue.toLowerCase() === "other") {
    return address.customType?.trim() ?? ""
  }

  return typeValue
}

const isCustomAddressType = (address: AddUserAddressItem) => {
  const typeValue = address.type?.trim().toLowerCase() ?? ""
  return typeValue === "other" || !DEFAULT_TYPE_VALUE_SET.has(typeValue)
}

const useAddUserAddress = ({ addressList = [], onAddAddress }: UseAddUserAddressProps = {}) => {
  const addNewUserAddress = () => {
    onAddAddress?.()
  }

  const sortedAddressList = useMemo(
    () =>
      addressList
        .map((address, index) => ({ address, index }))
        .filter((entry) => entry.address.archived !== true)
        .sort((a, b) => {
          const aIsPreferred = isPreferredAddress(a.address)
          const bIsPreferred = isPreferredAddress(b.address)
          if (aIsPreferred !== bIsPreferred) {
            return aIsPreferred ? -1 : 1
          }

          return a.index - b.index
        }),
    [addressList]
  )

  const sortedAddressTypes = useMemo(() => {
    const customTypeSet = new Set(
      sortedAddressList
        .filter((entry) => isCustomAddressType(entry.address))
        .map((entry) => getAddressTypeSortValue(entry.address))
        .filter((addressType) => addressType.length > 0)
    )

    const defaultTypes = [...DEFAULT_ADDRESS_TYPES]
      .sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: "base" }))
      .map((item) => item.value)

    const customTypes = [...customTypeSet]
      .filter((addressType) => addressType.toLowerCase() !== "other")
      .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))

    return [...defaultTypes, ...customTypes]
  }, [sortedAddressList])

  const defaultAddress = sortedAddressList.find((entry) => isPreferredAddress(entry.address))?.address ?? null

  return {
    addNewUserAddress,
    sortedAddressList,
    sortedAddressTypes,
    defaultAddress,
  }
}

export default useAddUserAddress
