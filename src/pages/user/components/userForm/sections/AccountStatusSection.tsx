import type { User, UserMeta } from "../../../../../queries/useUsersQueries"
import formatDateTime from "../../../../../helperFunctions/formatDateTime"
import Select from "../../../../../sharedComponents/select/Select"
import type { Option } from "../../../../../sharedComponents/select/Select.types"
import useAccountStatusSection from "../hooks/useAccountStatusSection"

type AccountStatusSectionProps = {
  user: User | null
  userMeta: UserMeta[]
  isViewMode: boolean
}

const AccountStatusSection = ({ user, userMeta, isViewMode }: AccountStatusSectionProps) => {
  const statusOptions: Option[] = [
    { value: "active", label: "Active" },
    { value: "suspended", label: "Suspended" },
  ]

  const { isActive, setIsActive, suspensionReason, setSuspensionReason } = useAccountStatusSection({
    userMeta,
  })
  const emailVerifiedDisplay = user?.email_verified_at ? formatDateTime(user.email_verified_at) : "Not verified"
  const twoFactorDisplay = user?.two_factor_confirmed_at ? formatDateTime(user.two_factor_confirmed_at) : "Not configured"

  return (
    <div className="add-user-form">
      <div className="form-group">
        <Select
          label="Status"
          value={isActive ? "active" : "suspended"}
          options={statusOptions}
          onChange={(value) => setIsActive(value === "active")}
          disabled={isViewMode}
        />
        <input type="hidden" name="account_is_active" value={isActive ? "active" : "suspended"} />
      </div>
      <div className="form-group form-group-email">
        <label htmlFor="account-suspension-reason">Suspension reason</label>
        <textarea
          id="account-suspension-reason"
          name="account_suspension_reason"
          value={suspensionReason}
          onChange={(event) => setSuspensionReason(event.target.value)}
          readOnly={isViewMode}
          rows={4}
        />
      </div>
      <div className="form-group">
        <label>Email verified</label>
        <p className="form-readonly-value">{emailVerifiedDisplay}</p>
      </div>
      <div className="form-group">
        <label htmlFor="two-factor-status">Two Factor Status</label>
        <p id="two-factor-status" className="form-readonly-value">{twoFactorDisplay}</p>
      </div>
    </div>
  )
}

export default AccountStatusSection

