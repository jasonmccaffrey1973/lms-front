import type { UserMeta } from "../../../../../queries/useUsersQueries"
import Select from "../../../../../sharedComponents/select/Select"
import type { Option } from "../../../../../sharedComponents/select/Select.types"
import useProfileContactSection from "../hooks/useProfileContactSection"

type ProfileContactSectionProps = {
  userMeta: UserMeta[]
  isViewMode: boolean
}

const ProfileContactSection = ({ userMeta, isViewMode }: ProfileContactSectionProps) => {
  const timezoneOptions: Option[] = [
    { value: "UTC", label: "UTC" },
    { value: "America/New_York", label: "America/New_York (Eastern)" },
    { value: "America/Chicago", label: "America/Chicago (Central)" },
    { value: "America/Denver", label: "America/Denver (Mountain)" },
    { value: "America/Los_Angeles", label: "America/Los_Angeles (Pacific)" },
    { value: "Europe/London", label: "Europe/London" },
    { value: "Europe/Paris", label: "Europe/Paris" },
  ]

  const localeOptions: Option[] = [
    { value: "en-US", label: "English (United States)" },
    { value: "en-GB", label: "English (United Kingdom)" },
    { value: "es-ES", label: "Español (España)" },
    { value: "es-MX", label: "Español (México)" },
    { value: "fr-FR", label: "Français (France)" },
    { value: "de-DE", label: "Deutsch (Deutschland)" },
  ]
  const communicationPreferenceOptions: Option[] = [
    { value: "email", label: "Email" },
    { value: "sms", label: "Text Message" },
    { value: "phone", label: "Phone" },
    { value: "none", label: "None" },
  ]

  const {
    phone,
    setPhone,
    timezone,
    setTimezone,
    locale,
    setLocale,
    communicationPreference,
    setCommunicationPreference,
  } = useProfileContactSection({ userMeta })

  return (
    <div className="add-user-form">
      <div className="form-group">
        <label htmlFor="profile-phone">Phone</label>
        <input id="profile-phone" name="profile_phone" value={phone} onChange={(event) => setPhone(event.target.value)} readOnly={isViewMode} />
      </div>
      <div className="form-group">
        <Select label="Timezone" value={timezone} options={timezoneOptions} onChange={setTimezone} disabled={isViewMode} />
        <input type="hidden" name="profile_timezone" value={timezone} />
      </div>
      <div className="form-group">
        <Select label="Language" value={locale} options={localeOptions} onChange={setLocale} disabled={isViewMode} />
        <input type="hidden" name="profile_locale" value={locale} />
      </div>
      <div className="form-group form-group-email">
        <Select
          label="Communication Preference"
          value={communicationPreference}
          options={communicationPreferenceOptions}
          onChange={setCommunicationPreference}
          disabled={isViewMode}
        />
        <input type="hidden" name="profile_communication_preference" value={communicationPreference} />
      </div>
    </div>
  )
}

export default ProfileContactSection

