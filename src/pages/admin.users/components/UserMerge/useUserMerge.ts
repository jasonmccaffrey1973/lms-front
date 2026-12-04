import { useApolloClient, useMutation } from "@apollo/client/react"
import { useEffect, useMemo, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import {
  MERGE_ADMIN_USERS_GQL,
  USER_GQL,
  USER_META_GQL,
  type AdminMergeUserMetaInput,
  type AdminMergeUserRoleOverrideInput,
  type AdminMergeUsersInput,
  type Role,
  type UserRoleOverride,
} from "../../../../queries/useUsersQueries"
import { USERS_CONNECTION_QUERY } from "../../../../sharedComponents/DataGrid/dataQueries/users.query"
import type { UserDataGridRow } from "../../adminUsers.types"
import type { MultiEditNavigationState, MultiEditSelectedUser } from "../../../user/user.types"
import { MERGE_FIELD_DEFINITIONS } from "./userMerge.constants"
import type {
  MergeCandidateUser,
  MergeFieldCategory,
  MergeFieldComparison,
  MergeFieldDefinition,
  MergeResolutionChoice,
} from "./userMerge.types"

const isEmptyValue = (value: unknown): boolean => {
  if (value === null || value === undefined || value === "") return true
  if (Array.isArray(value)) return value.length === 0
  return false
}

const getCandidateFieldValue = (candidate: MergeCandidateUser, field: MergeFieldDefinition): unknown => {
  if (field.metaKey) {
    return candidate.meta.find((entry) => entry.meta_key === field.metaKey)?.meta_value ?? null
  }
  switch (field.key) {
    case "name":
      return candidate.user.name
    case "username":
      return candidate.user.username ?? ""
    case "email":
      return candidate.user.email
    case "roles":
      return candidate.user.roles
    case "roleOverrides":
      return candidate.user.roleOverrides
    default:
      return null
  }
}

const formatFieldValue = (value: unknown, field: MergeFieldDefinition): string => {
  if (isEmptyValue(value)) return "Not set"
  if (field.key === "roles" && Array.isArray(value)) {
    return (value as Role[]).map((role) => role.label || role.key).join(", ")
  }
  if (field.key === "roleOverrides" && Array.isArray(value)) {
    return (value as UserRoleOverride[])
      .map((override) => `${override.permission_key}: ${override.is_allowed ? "Allow" : "Deny"}`)
      .join(", ")
  }
  if (typeof value === "boolean") return value ? "Active" : "Inactive"
  if (Array.isArray(value)) return `${value.length} item${value.length === 1 ? "" : "s"}`
  if (typeof value === "object") return JSON.stringify(value)
  return String(value)
}

const serializeForComparison = (value: unknown, field: MergeFieldDefinition): string => {
  if (isEmptyValue(value)) return ""
  if (field.key === "roles" && Array.isArray(value)) {
    return JSON.stringify((value as Role[]).map((role) => role.id).sort())
  }
  if (field.key === "roleOverrides" && Array.isArray(value)) {
    return JSON.stringify(
      (value as UserRoleOverride[])
        .map((override) => ({
          permission_key: override.permission_key,
          is_allowed: override.is_allowed,
          reason: override.reason ?? null,
        }))
        .sort((a, b) => a.permission_key.localeCompare(b.permission_key))
    )
  }
  return JSON.stringify(value)
}

const buildMergeComparisons = (
  candidates: MergeCandidateUser[],
  primaryUserId: string
): MergeFieldComparison[] => {
  return MERGE_FIELD_DEFINITIONS.map((field) => {
    const valuesByUserId: Record<string, unknown> = {}
    const displayByUserId: Record<string, string> = {}
    const nonEmptySerialized = new Set<string>()
    let firstNonEmptyUserId: string | null = null

    candidates.forEach((candidate) => {
      const value = getCandidateFieldValue(candidate, field)
      valuesByUserId[candidate.user.id] = value
      displayByUserId[candidate.user.id] = formatFieldValue(value, field)
      const serialized = serializeForComparison(value, field)
      if (serialized) {
        nonEmptySerialized.add(serialized)
        if (!firstNonEmptyUserId) {
          firstNonEmptyUserId = candidate.user.id
        }
      }
    })

    const hasConflict = nonEmptySerialized.size > 1
    const primaryValue = valuesByUserId[primaryUserId]
    const defaultSource: MergeResolutionChoice =
      !isEmptyValue(primaryValue) || !firstNonEmptyUserId ? primaryUserId : firstNonEmptyUserId

    return {
      field,
      valuesByUserId,
      displayByUserId,
      hasConflict,
      defaultSource,
    }
  })
}

const buildMergedUserPayload = (
  candidates: MergeCandidateUser[],
  primaryUserId: string,
  resolutions: Record<string, MergeResolutionChoice>
): AdminMergeUsersInput => {
  const resolveChoice = (key: string) => resolutions[key] ?? primaryUserId
  const getValue = (fieldKey: string) => {
    const sourceId = resolveChoice(fieldKey)
    const candidate = candidates.find((item) => item.user.id === sourceId) ?? candidates[0]
    const field = MERGE_FIELD_DEFINITIONS.find((item) => item.key === fieldKey)!
    return getCandidateFieldValue(candidate, field)
  }

  const name = String(getValue("name") ?? "")
  const username = String(getValue("username") ?? "")
  const email = String(getValue("email") ?? "")

  const meta: AdminMergeUserMetaInput[] = []
  MERGE_FIELD_DEFINITIONS.filter((field) => Boolean(field.metaKey)).forEach((field) => {
    const choice = resolveChoice(field.key)
    if (choice === "combine" && field.supportsCombine) {
      if (field.key === "admin.notes") {
        const combinedNotes = candidates
          .map((candidate) => {
            const val = getCandidateFieldValue(candidate, field)
            return typeof val === "string" && val.trim() ? `[${candidate.user.name}]: ${val.trim()}` : null
          })
          .filter(Boolean)
          .join("\n\n")
        if (combinedNotes) {
          meta.push({ meta_key: field.metaKey!, meta_value: combinedNotes, position: 0 })
        }
        return
      }

      const combinedArray: unknown[] = []
      const seen = new Set<string>()
      candidates.forEach((candidate) => {
        const val = getCandidateFieldValue(candidate, field)
        if (Array.isArray(val)) {
          val.forEach((entry) => {
            const key = JSON.stringify(entry)
            if (!seen.has(key)) {
              seen.add(key)
              combinedArray.push(entry)
            }
          })
        }
      })
      if (combinedArray.length > 0) {
        meta.push({ meta_key: field.metaKey!, meta_value: combinedArray, position: 0 })
      }
      return
    }

    const chosenCandidate = candidates.find((item) => item.user.id === choice)
    const chosenValue = chosenCandidate ? getCandidateFieldValue(chosenCandidate, field) : null
    if (!isEmptyValue(chosenValue)) {
      meta.push({ meta_key: field.metaKey!, meta_value: chosenValue, position: 0 })
    }
  })

  const roleChoice = resolveChoice("roles")
  const roleIdsSet = new Set<string>()
  if (roleChoice === "combine") {
    candidates.forEach((candidate) => candidate.user.roles.forEach((role) => roleIdsSet.add(role.id)))
  } else {
    const chosen = candidates.find((item) => item.user.id === roleChoice)
    chosen?.user.roles.forEach((role) => roleIdsSet.add(role.id))
  }

  const overrideChoice = resolveChoice("roleOverrides")
  const overrideMap = new Map<string, AdminMergeUserRoleOverrideInput>()
  const overrideSources =
    overrideChoice === "combine"
      ? candidates
      : candidates.filter((item) => item.user.id === overrideChoice)

  overrideSources.forEach((candidate) => {
    candidate.user.roleOverrides.forEach((override) => {
      overrideMap.set(override.permission_key, {
        permission_key: override.permission_key,
        is_allowed: override.is_allowed,
        reason: override.reason ?? null,
      })
    })
  })

  return {
    name,
    username,
    email,
    meta,
    role_ids: [...roleIdsSet],
    role_overrides: [...overrideMap.values()],
  }
}

const useUserMerge = () => {
  const apolloClient = useApolloClient()
  const location = useLocation()
  const navigate = useNavigate()

  const rawState = (location.state ?? null) as MultiEditNavigationState | null
  const initialSelectedUsers: MultiEditSelectedUser[] = useMemo(
    () => (rawState?.selectedUsers ?? []).filter((item) => Boolean(item?.id)),
    [rawState]
  )

  const [selectedUsers, setSelectedUsers] = useState<MultiEditSelectedUser[]>(initialSelectedUsers)
  const [candidates, setCandidates] = useState<MergeCandidateUser[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [primaryUserId, setPrimaryUserId] = useState<string>(initialSelectedUsers[0]?.id ?? "")
  const [resolutions, setResolutions] = useState<Record<string, MergeResolutionChoice>>({})
  const [showConflictsOnly, setShowConflictsOnly] = useState(false)
  const [expandedCategories, setExpandedCategories] = useState<Set<MergeFieldCategory>>(
    () => new Set<MergeFieldCategory>(["identity", "profile", "account", "notes", "roles"])
  )
  const [mergeError, setMergeError] = useState<string | null>(null)
  const [addUserSearch, setAddUserSearch] = useState("")
  const [searchResults, setSearchResults] = useState<UserDataGridRow[]>([])
  const [isSearchingUsers, setIsSearchingUsers] = useState(false)

  const [mergeMutation, { loading: isMerging }] = useMutation(MERGE_ADMIN_USERS_GQL)

  useEffect(() => {
    if (selectedUsers.length < 2) return

    const loadedIds = new Set(candidates.map((candidate) => candidate.user.id))
    const usersToLoad = selectedUsers.filter((selected) => !loadedIds.has(selected.id))
    if (usersToLoad.length === 0) return

    let cancelled = false
    void Promise.all(
      usersToLoad.map(async (selected) => {
        const [userRes, metaRes] = await Promise.all([
          apolloClient.query({ query: USER_GQL, variables: { id: selected.id }, fetchPolicy: "network-only" }),
          apolloClient.query({ query: USER_META_GQL, variables: { userId: selected.id }, fetchPolicy: "network-only" }),
        ])
        if (!userRes.data?.user) {
          throw new Error(`Unable to load user ${selected.name || selected.id}.`)
        }
        return {
          user: userRes.data.user,
          meta: metaRes.data?.userMetadata ?? [],
        } satisfies MergeCandidateUser
      })
    )
      .then((loaded) => {
        if (cancelled) return
        const candidatesById = new Map(candidates.map((candidate) => [candidate.user.id, candidate]))
        loaded.forEach((candidate) => candidatesById.set(candidate.user.id, candidate))
        const orderedCandidates = selectedUsers
          .map((selected) => candidatesById.get(selected.id))
          .filter((candidate): candidate is MergeCandidateUser => Boolean(candidate))
        setCandidates((previous) => {
          const next = new Map(previous.map((candidate) => [candidate.user.id, candidate]))
          loaded.forEach((candidate) => next.set(candidate.user.id, candidate))
          return [...next.values()]
        })
        setLoadError(null)
        const nextPrimaryId = selectedUsers.some((selected) => selected.id === primaryUserId)
          ? primaryUserId
          : orderedCandidates[0]?.user.id ?? ""
        setPrimaryUserId(nextPrimaryId)
        const defaults: Record<string, MergeResolutionChoice> = {}
        buildMergeComparisons(orderedCandidates, nextPrimaryId).forEach((comparison) => {
          defaults[comparison.field.key] = comparison.defaultSource
        })
        setResolutions((previous) => ({ ...defaults, ...previous }))
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setLoadError(error instanceof Error ? error.message : "Failed to load selected users.")
      })

    return () => {
      cancelled = true
    }
  }, [apolloClient, candidates, primaryUserId, selectedUsers])

  useEffect(() => {
    const trimmed = addUserSearch.trim()
    if (!trimmed) return

    let cancelled = false
    const timer = window.setTimeout(() => {
      setIsSearchingUsers(true)
      void apolloClient
        .query({
          query: USERS_CONNECTION_QUERY,
          variables: { first: 8, search: trimmed },
          fetchPolicy: "network-only",
        })
        .then((response) => {
          if (cancelled) return
          const existingIds = new Set(selectedUsers.map((item) => item.id))
          const nodes = (response.data?.users.edges ?? [])
            .map((edge) => edge.node)
            .filter((node) => !existingIds.has(node.id))
          setSearchResults(nodes)
        })
        .catch(() => {
          if (!cancelled) setSearchResults([])
        })
        .finally(() => {
          if (!cancelled) setIsSearchingUsers(false)
        })
    }, 200)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [addUserSearch, apolloClient, selectedUsers])

  const addCandidateUser = (row: UserDataGridRow) => {
    setSelectedUsers((prev) => {
      if (prev.some((item) => item.id === row.id)) return prev
      return [...prev, { id: row.id, name: row.name, email: row.email }]
    })
    setAddUserSearch("")
    setSearchResults([])
  }

  const removeCandidateUser = (userId: string) => {
    const remaining = selectedUsers.filter((item) => item.id !== userId)
    if (remaining.length < 2) {
      navigate("/admin/users")
      return
    }

    setSelectedUsers(remaining)
    setCandidates((previous) => previous.filter((candidate) => candidate.user.id !== userId))

    const nextPrimaryId = primaryUserId === userId ? (remaining[0]?.id ?? "") : primaryUserId
    if (primaryUserId === userId) {
      setPrimaryUserId(nextPrimaryId)
    }

    setResolutions((prev) => {
      const next: Record<string, MergeResolutionChoice> = {}
      Object.entries(prev).forEach(([key, choice]) => {
        next[key] = choice === userId ? nextPrimaryId : choice
      })
      return next
    })
  }

  const comparisons = useMemo(
    () => (candidates.length >= 2 ? buildMergeComparisons(candidates, primaryUserId) : []),
    [candidates, primaryUserId]
  )

  const conflictCount = useMemo(
    () => comparisons.filter((item) => item.hasConflict).length,
    [comparisons]
  )

  const visibleComparisons = useMemo(
    () => (showConflictsOnly ? comparisons.filter((item) => item.hasConflict) : comparisons),
    [comparisons, showConflictsOnly]
  )

  const setFieldResolution = (fieldKey: string, choice: MergeResolutionChoice) => {
    setResolutions((prev) => ({ ...prev, [fieldKey]: choice }))
  }

  const handleMerge = async () => {
    if (candidates.length < 2 || !primaryUserId) return
    setMergeError(null)

    const sourceUserIds = candidates
      .map((candidate) => candidate.user.id)
      .filter((id) => id !== primaryUserId)

    const input = buildMergedUserPayload(candidates, primaryUserId, resolutions)

    try {
      await mergeMutation({
        variables: {
          targetUserId: primaryUserId,
          sourceUserIds,
          input,
        },
      })
      navigate("/admin/users")
    } catch (error) {
      setMergeError(error instanceof Error ? error.message : "Unable to merge users.")
    }
  }

  const toggleCategory = (category: MergeFieldCategory) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev)
      if (next.has(category)) next.delete(category)
      else next.add(category)
      return next
    })
  }

  const handleCancel = () => navigate("/admin/users")

  return {
    selectedUsers,
    candidates: selectedUsers.length >= 2 ? candidates.filter((candidate) => selectedUsers.some((selected) => selected.id === candidate.user.id)) : [],
    loading: selectedUsers.length >= 2 && selectedUsers.some((selected) => !candidates.some((candidate) => candidate.user.id === selected.id)),
    loadError,
    primaryUserId,
    setPrimaryUserId,
    comparisons,
    visibleComparisons,
    conflictCount,
    showConflictsOnly,
    setShowConflictsOnly,
    expandedCategories,
    toggleCategory,
    resolutions,
    setFieldResolution,
    isMerging,
    mergeError,
    addUserSearch,
    setAddUserSearch,
    searchResults: addUserSearch.trim() ? searchResults : [],
    isSearchingUsers: Boolean(addUserSearch.trim()) && isSearchingUsers,
    addCandidateUser,
    removeCandidateUser,
    handleMerge,
    handleCancel,
  }
}

export { buildMergeComparisons, buildMergedUserPayload }
export default useUserMerge
