import { useEffect, useState } from "react"
import type { UserMeta } from "../../../../../queries/useUsersQueries"
import useUserMetaValue from "./useUserMetaValue"

const PROFILE_PHONE_KEY = "profile.phone"
const PROFILE_TIMEZONE_KEY = "profile.timezone"
const PROFILE_LOCALE_KEY = "profile.locale"
const PROFILE_COMMUNICATION_KEY = "profile.communication_preference"

type UseProfileContactSectionProps = {
  userMeta: UserMeta[]
}

const useProfileContactSection = ({ userMeta }: UseProfileContactSectionProps) => {
  const phoneValue = useUserMetaValue(userMeta, PROFILE_PHONE_KEY, "")
  const timezoneValue = useUserMetaValue(userMeta, PROFILE_TIMEZONE_KEY, "")
  const localeValue = useUserMetaValue(userMeta, PROFILE_LOCALE_KEY, "")
  const communicationValue = useUserMetaValue(userMeta, PROFILE_COMMUNICATION_KEY, "")

  const [phone, setPhone] = useState(phoneValue)
  const [timezone, setTimezone] = useState(timezoneValue)
  const [locale, setLocale] = useState(localeValue)
  const [communicationPreference, setCommunicationPreference] = useState(communicationValue)

  useEffect(() => setPhone(phoneValue), [phoneValue])
  useEffect(() => setTimezone(timezoneValue), [timezoneValue])
  useEffect(() => setLocale(localeValue), [localeValue])
  useEffect(() => setCommunicationPreference(communicationValue), [communicationValue])

  return {
    phone,
    setPhone,
    timezone,
    setTimezone,
    locale,
    setLocale,
    communicationPreference,
    setCommunicationPreference,
  }
}

export default useProfileContactSection

