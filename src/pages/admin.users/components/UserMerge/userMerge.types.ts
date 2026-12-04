import type { User, UserMeta } from "../../../../queries/useUsersQueries"

type MergeCandidateUser = {
  user: User
  meta: UserMeta[]
}

type MergeFieldCategory = "identity" | "profile" | "account" | "notes" | "roles"

type MergeFieldDefinition = {
  key: string
  label: string
  category: MergeFieldCategory
  metaKey?: string
  supportsCombine?: boolean
}

type MergeResolutionChoice = string | "combine"

type MergeFieldComparison = {
  field: MergeFieldDefinition
  valuesByUserId: Record<string, unknown>
  displayByUserId: Record<string, string>
  hasConflict: boolean
  defaultSource: MergeResolutionChoice
}

export type {
  MergeCandidateUser,
  MergeFieldCategory,
  MergeFieldDefinition,
  MergeResolutionChoice,
  MergeFieldComparison,
}
