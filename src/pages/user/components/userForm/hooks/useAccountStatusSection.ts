import { useEffect, useState } from "react"
import type { UserMeta } from "../../../../../queries/useUsersQueries"
import useUserMetaValue from "./useUserMetaValue"

const ACCOUNT_IS_ACTIVE_KEY = "account.is_active"
const ACCOUNT_SUSPENSION_REASON_KEY = "account.suspension_reason"

type UseAccountStatusSectionProps = {
  userMeta: UserMeta[]
}

const useAccountStatusSection = ({ userMeta }: UseAccountStatusSectionProps) => {
  const isActiveValue = useUserMetaValue(userMeta, ACCOUNT_IS_ACTIVE_KEY, "true")
  const suspensionReasonValue = useUserMetaValue(userMeta, ACCOUNT_SUSPENSION_REASON_KEY, "")

  const [isActive, setIsActive] = useState(isActiveValue !== "false")
  const [suspensionReason, setSuspensionReason] = useState(suspensionReasonValue)

  useEffect(() => setIsActive(isActiveValue !== "false"), [isActiveValue])
  useEffect(() => setSuspensionReason(suspensionReasonValue), [suspensionReasonValue])

  return {
    isActive,
    setIsActive,
    suspensionReason,
    setSuspensionReason,
  }
}

export default useAccountStatusSection

