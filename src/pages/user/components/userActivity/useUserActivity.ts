import { useMemo, useState } from "react"
import formatDateTime from "../../../../helperFunctions/formatDateTime"
import { ALL_ACTIVITY_FILTER_LABEL, ALL_ACTIVITY_FILTER_VALUE } from "./userActivity.constants"
import type { UserActivityFilterOption, UserActivityItem, UseUserActivityProps } from "./userActivity.types"

const normalizeActivityType = (activityType: string | null | undefined) => {
  const value = activityType?.trim().toLowerCase() ?? ""
  return value.length > 0 ? value : "unknown"
}

const toActivityLabel = (activityType: string) =>
  activityType
    .split(/[_\s-]+/)
    .filter((token) => token.length > 0)
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1))
    .join(" ")

const toSearchText = (activity: UserActivityItem) => {
  const metadataValue =
    typeof activity.metadata === "string"
      ? activity.metadata
      : activity.metadata
        ? JSON.stringify(activity.metadata)
        : ""

  return [
    activity.activity_type,
    activity.method,
    activity.path,
    activity.route_name,
    activity.ip_address,
    activity.user_agent,
    activity.response_status?.toString(),
    formatDateTime(activity.created_at),
    metadataValue,
  ]
    .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
    .join(" ")
    .toLowerCase()
}

const useUserActivity = ({ activities }: UseUserActivityProps) => {
  const [searchValue, setSearchValue] = useState("")
  const [selectedType, setSelectedType] = useState(ALL_ACTIVITY_FILTER_VALUE)

  const sortedActivities = useMemo(
    () =>
      [...activities].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      ),
    [activities]
  )

  const filterOptions = useMemo<UserActivityFilterOption[]>(() => {
    const typeCounts = new Map<string, number>()

    sortedActivities.forEach((activity) => {
      const typeValue = normalizeActivityType(activity.activity_type)
      typeCounts.set(typeValue, (typeCounts.get(typeValue) ?? 0) + 1)
    })

    const options = [...typeCounts.entries()]
      .sort((a, b) => a[0].localeCompare(b[0], undefined, { sensitivity: "base" }))
      .map(([value, count]) => ({
        value,
        label: toActivityLabel(value),
        count,
      }))

    return [{ value: ALL_ACTIVITY_FILTER_VALUE, label: ALL_ACTIVITY_FILTER_LABEL, count: sortedActivities.length }, ...options]
  }, [sortedActivities])

  const filteredActivities = useMemo(() => {
    const searchTerm = searchValue.trim().toLowerCase()

    return sortedActivities.filter((activity) => {
      const typeValue = normalizeActivityType(activity.activity_type)
      const matchesType = selectedType === ALL_ACTIVITY_FILTER_VALUE || selectedType === typeValue
      if (!matchesType) return false

      if (!searchTerm) return true

      return toSearchText(activity).includes(searchTerm)
    })
  }, [searchValue, selectedType, sortedActivities])

  return {
    searchValue,
    setSearchValue,
    selectedType,
    setSelectedType,
    filterOptions,
    filteredActivities,
    normalizeActivityType,
    toActivityLabel,
  }
}

export default useUserActivity