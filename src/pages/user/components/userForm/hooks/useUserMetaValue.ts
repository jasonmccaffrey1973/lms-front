import { useMemo } from "react"
import type { UserMeta } from "../../../../../queries/useUsersQueries"

const useUserMetaValue = (userMeta: UserMeta[], key: string, fallback = "") => {
  return useMemo(() => {
    const entry = userMeta.find((item) => item.meta_key === key)
    if (!entry) {
      return fallback
    }

    const value = entry.meta_value
    if (typeof value === "string") {
      return value
    }

    if (typeof value === "number" || typeof value === "boolean") {
      return String(value)
    }

    return fallback
  }, [fallback, key, userMeta])
}

export default useUserMetaValue

