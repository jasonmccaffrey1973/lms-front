import { useMemo, useState } from "react"
import type { UserMeta } from "../../../../../queries/useUsersQueries"
import useUserMetaValue from "./useUserMetaValue"
import type { UserPhoneNumber, UserPhysicalAddress } from "../../../user.types"

const PROFILE_PHONE_KEY = "profile.phone"
const PROFILE_PHONE_NUMBERS_KEY = "profile.phone_numbers"
const PROFILE_ADDRESSES_KEY = "profile.addresses"
const PROFILE_TIMEZONE_KEY = "profile.timezone"
const PROFILE_LOCALE_KEY = "profile.locale"
const PROFILE_COMMUNICATION_KEY = "profile.communication_preference"

type UseProfileContactSectionProps = {
  userMeta: UserMeta[]
}

const EMPTY_PHONE_NUMBER: UserPhoneNumber = {
  type: "home",
  customType: "",
  number: "",
  isPrimary: false,
  isDefault: false,
  archived: false,
}

const EMPTY_ADDRESS: UserPhysicalAddress = {
  type: "primary",
  customType: "",
  street: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
  zip: "",
  country: "",
  isPrimary: false,
  isDefault: false,
  archived: false,
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null

const normalizePhoneNumber = (value: unknown): UserPhoneNumber | null => {
  if (!isRecord(value)) {
    return null
  }

  const type = typeof value.type === "string" && value.type.trim().length > 0 ? value.type.trim().toLowerCase() : "home"
  const customType = typeof value.customType === "string" ? value.customType : ""
  const number = typeof value.number === "string" ? value.number : ""
  const archived = value.archived === true
  const isPrimary = value.isPrimary === true
  const isDefault = value.isDefault === true

  return {
    type,
    customType,
    number,
    isPrimary,
    isDefault,
    archived,
  }
}

const normalizeAddress = (value: unknown): UserPhysicalAddress | null => {
  if (!isRecord(value)) {
    return null
  }

  return {
    type: typeof value.type === "string" ? value.type : "primary",
    customType: typeof value.customType === "string" ? value.customType : "",
    street: typeof value.street === "string" ? value.street : "",
    address2: typeof value.address2 === "string" ? value.address2 : "",
    city: typeof value.city === "string" ? value.city : "",
    state: typeof value.state === "string" ? value.state : "",
    postalCode: typeof value.postalCode === "string" ? value.postalCode : typeof value.zip === "string" ? value.zip : "",
    zip: typeof value.zip === "string" ? value.zip : typeof value.postalCode === "string" ? value.postalCode : "",
    country: typeof value.country === "string" ? value.country : "",
    isPrimary: value.isPrimary === true,
    isDefault: value.isDefault === true,
    archived: value.archived === true,
  }
}

const parseMetaCollection = <T>(rawValue: unknown, normalize: (value: unknown) => T | null): T[] => {
  const value = typeof rawValue === "string" ? (() => {
    try {
      return JSON.parse(rawValue)
    } catch {
      return rawValue
    }
  })() : rawValue

  if (!Array.isArray(value)) {
    return []
  }

  return value.map(normalize).filter((item): item is T => item !== null)
}

const ensurePrimaryPhone = (phoneNumbers: UserPhoneNumber[]) => {
  const activePhoneNumbers = phoneNumbers.filter((phoneNumber) => phoneNumber.archived !== true)
  if (activePhoneNumbers.length === 0) {
    return phoneNumbers
  }

  const hasPreferred = activePhoneNumbers.some(
    (phoneNumber) => phoneNumber.isPrimary === true || phoneNumber.isDefault === true
  )

  if (hasPreferred) {
    let seenPreferred = false
    return phoneNumbers.map((phoneNumber) => {
      if (phoneNumber.archived === true) {
        return { ...phoneNumber, isPrimary: false, isDefault: false }
      }

      const currentPreferred = phoneNumber.isPrimary === true || phoneNumber.isDefault === true
      if (currentPreferred && !seenPreferred) {
        seenPreferred = true
        return { ...phoneNumber, isPrimary: true, isDefault: true }
      }

      return { ...phoneNumber, isPrimary: false, isDefault: false }
    })
  }

  let assigned = false
  return phoneNumbers.map((phoneNumber) => {
    if (assigned || phoneNumber.archived === true) {
      return { ...phoneNumber, isPrimary: false, isDefault: false }
    }

    assigned = true
    return {
      ...phoneNumber,
      isPrimary: true,
      isDefault: true,
    }
  })
}

const ensurePrimaryAddress = (addresses: UserPhysicalAddress[]) => {
  const activeAddresses = addresses.filter((address) => address.archived !== true)
  if (activeAddresses.length === 0) {
    return addresses
  }

  const hasPreferred = activeAddresses.some(
    (address) => address.isPrimary === true || address.isDefault === true
  )

  if (hasPreferred) {
    let seenPreferred = false
    return addresses.map((address) => {
      if (address.archived === true) {
        return { ...address, isPrimary: false, isDefault: false }
      }

      const currentPreferred = address.isPrimary === true || address.isDefault === true
      if (currentPreferred && !seenPreferred) {
        seenPreferred = true
        return { ...address, isPrimary: true, isDefault: true }
      }

      return { ...address, isPrimary: false, isDefault: false }
    })
  }

  let assigned = false
  return addresses.map((address) => {
    if (assigned || address.archived === true) {
      return { ...address, isPrimary: false, isDefault: false }
    }

    assigned = true
    return {
      ...address,
      isPrimary: true,
      isDefault: true,
    }
  })
}

const useProfileContactSection = ({ userMeta }: UseProfileContactSectionProps) => {
  const phoneValue = useUserMetaValue(userMeta, PROFILE_PHONE_KEY, "")
  const phoneNumbersValue = useMemo(
    () =>
      parseMetaCollection(
        userMeta.find((item) => item.meta_key === PROFILE_PHONE_NUMBERS_KEY)?.meta_value,
        normalizePhoneNumber
      ),
    [userMeta]
  )
  const addressesValue = useMemo(
    () =>
      parseMetaCollection(
        userMeta.find((item) => item.meta_key === PROFILE_ADDRESSES_KEY)?.meta_value,
        normalizeAddress
      ),
    [userMeta]
  )
  const timezoneValue = useUserMetaValue(userMeta, PROFILE_TIMEZONE_KEY, "")
  const localeValue = useUserMetaValue(userMeta, PROFILE_LOCALE_KEY, "")
  const communicationValue = useUserMetaValue(userMeta, PROFILE_COMMUNICATION_KEY, "")

  const initialPhoneNumbers = useMemo(
    () =>
      ensurePrimaryPhone(
        phoneNumbersValue.length > 0
          ? phoneNumbersValue
          : phoneValue.trim().length > 0
            ? [{ ...EMPTY_PHONE_NUMBER, number: phoneValue }]
            : [{ ...EMPTY_PHONE_NUMBER }]
      ),
    [phoneNumbersValue, phoneValue]
  )

  const initialAddresses = useMemo(
    () => ensurePrimaryAddress(addressesValue.length > 0 ? addressesValue : [{ ...EMPTY_ADDRESS }]),
    [addressesValue]
  )

  const valuesKey = useMemo(
    () =>
      JSON.stringify({
        phoneNumbers: initialPhoneNumbers,
        addresses: initialAddresses,
        timezone: timezoneValue,
        locale: localeValue,
        communicationPreference: communicationValue,
      }),
    [initialPhoneNumbers, initialAddresses, timezoneValue, localeValue, communicationValue]
  )

  const getInitialValues = () => ({
    phoneNumbers: initialPhoneNumbers,
    addresses: initialAddresses,
    timezone: timezoneValue,
    locale: localeValue,
    communicationPreference: communicationValue,
  })

  const [valuesState, setValuesState] = useState<{ key: string, values: ReturnType<typeof getInitialValues> }>(() => ({
    key: valuesKey,
    values: getInitialValues(),
  }))

  const values = valuesState.key === valuesKey ? valuesState.values : getInitialValues()

  const updateValues = (updater: (current: ReturnType<typeof getInitialValues>) => ReturnType<typeof getInitialValues>) => {
    setValuesState((current) => {
      const currentValues = current.key === valuesKey ? current.values : getInitialValues()
      return {
        key: valuesKey,
        values: updater(currentValues),
      }
    })
  }

  const phoneNumbers = values.phoneNumbers
  const addresses = values.addresses
  const timezone = values.timezone
  const locale = values.locale
  const communicationPreference = values.communicationPreference

  const updatePhoneNumber = (index: number, patch: Partial<UserPhoneNumber>) => {
    updateValues((current) => ({
      ...current,
      phoneNumbers: current.phoneNumbers.map((phoneNumber, currentIndex) => {
        if (currentIndex !== index) {
          return phoneNumber
        }

        return {
          ...phoneNumber,
          ...patch,
        }
      })
    }))
  }

  const addPhoneNumber = () => {
    updateValues((current) => {
      const hasPreferred = current.phoneNumbers.some(
        (phoneNumber) => (phoneNumber.isPrimary === true || phoneNumber.isDefault === true) && phoneNumber.archived !== true
      )
      return {
        ...current,
        phoneNumbers: [
          ...current.phoneNumbers,
          { ...EMPTY_PHONE_NUMBER, isPrimary: hasPreferred ? false : true, isDefault: hasPreferred ? false : true },
        ],
      }
    })
  }

  const archivePhoneNumber = (index: number) => {
    updateValues((current) => {
      const activePhoneCount = current.phoneNumbers.filter((phoneNumber) => phoneNumber.archived !== true).length
      if (activePhoneCount <= 1) {
        return current
      }

      const next = current.phoneNumbers.map((phoneNumber, currentIndex) => {
        if (currentIndex !== index) {
          return phoneNumber
        }

        return {
          ...phoneNumber,
          archived: true,
          isPrimary: false,
          isDefault: false,
        }
      })

      return {
        ...current,
        phoneNumbers: ensurePrimaryPhone(next),
      }
    })
  }

  const setPrimaryPhoneNumber = (index: number) => {
    updateValues((current) => ({
      ...current,
      phoneNumbers: current.phoneNumbers.map((phoneNumber, currentIndex) => ({
        ...phoneNumber,
        isPrimary: currentIndex === index,
        isDefault: currentIndex === index,
      })),
    }))
  }

  const updateAddress = (index: number, patch: Partial<UserPhysicalAddress>) => {
    updateValues((current) => ({
      ...current,
      addresses: current.addresses.map((address, currentIndex) => {
        if (currentIndex !== index) {
          return address
        }

        return {
          ...address,
          ...patch,
        }
      })
    }))
  }

  const addAddress = () => {
    updateValues((current) => {
      const hasPreferred = current.addresses.some(
        (address) => (address.isPrimary === true || address.isDefault === true) && address.archived !== true
      )

      return {
        ...current,
        addresses: [
          ...current.addresses,
          { ...EMPTY_ADDRESS, isPrimary: hasPreferred ? false : true, isDefault: hasPreferred ? false : true },
        ],
      }
    })
  }

  const archiveAddress = (index: number) => {
    updateValues((current) => {
      const activeAddressCount = current.addresses.filter((address) => address.archived !== true).length
      if (activeAddressCount <= 1) {
        return current
      }

      const next = current.addresses.map((address, currentIndex) => {
        if (currentIndex !== index) {
          return address
        }

        return {
          ...address,
          archived: true,
          isPrimary: false,
          isDefault: false,
        }
      })

      return {
        ...current,
        addresses: ensurePrimaryAddress(next),
      }
    })
  }

  const setPrimaryAddress = (index: number) => {
    updateValues((current) => ({
      ...current,
      addresses: current.addresses.map((address, currentIndex) => ({
        ...address,
        isPrimary: currentIndex === index,
        isDefault: currentIndex === index,
      })),
    }))
  }

  const setTimezone = (nextTimezone: string) => {
    updateValues((current) => ({
      ...current,
      timezone: nextTimezone,
    }))
  }

  const setLocale = (nextLocale: string) => {
    updateValues((current) => ({
      ...current,
      locale: nextLocale,
    }))
  }

  const setCommunicationPreference = (nextCommunicationPreference: string) => {
    updateValues((current) => ({
      ...current,
      communicationPreference: nextCommunicationPreference,
    }))
  }

  return {
    phoneNumbers,
    updatePhoneNumber,
    addPhoneNumber,
    archivePhoneNumber,
    setPrimaryPhoneNumber,
    addresses,
    updateAddress,
    addAddress,
    archiveAddress,
    setPrimaryAddress,
    timezone,
    setTimezone,
    locale,
    setLocale,
    communicationPreference,
    setCommunicationPreference,
  }
}

export default useProfileContactSection

