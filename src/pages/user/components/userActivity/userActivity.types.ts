import type { UserActivity as UserActivityItem } from "../../../../queries/useUsersQueries"

type UserActivityFilterOption = {
  value: string
  label: string
  count: number
}

type UserActivityProps = {
  activities: UserActivityItem[]
}

type UserActivityHeaderProps = {
  searchValue: string
  onSearchChange: (value: string) => void
}

type UseUserActivityProps = {
  activities: UserActivityItem[]
}

export type {
  UserActivityFilterOption,
  UserActivityItem,
  UserActivityProps,
  UserActivityHeaderProps,
  UseUserActivityProps,
}