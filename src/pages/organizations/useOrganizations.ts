import { useApolloClient, useMutation } from "@apollo/client/react"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  CREATE_ORGANIZATION_GQL,
  DELETE_ORGANIZATION_GQL,
  ORGANIZATIONS_GQL,
  UPDATE_ORGANIZATION_GQL,
  useOrganizationsQuery,
  type Organization,
  type OrganizationAddressInput,
  type OrganizationContactUser,
} from "../../queries/useOrganizationsQueries"
import { CREATE_ADMIN_USER_GQL, useRolesQuery, type Role } from "../../queries/useUsersQueries"
import { USERS_CONNECTION_QUERY } from "../../sharedComponents/DataGrid/dataQueries/users.query"
import useDialog from "../../sharedComponents/dialog/useDialog"
import type { TwoColumnSelectOption } from "../../sharedComponents/twoColumnSelect/twoColumnSelect.types"
import { EMPTY_ADDRESS } from "../user/components/addUserAddress/addUserAddress.constants"
import type { UserPhysicalAddress } from "../user/user.types"
import { EMPTY_ORGANIZATION_FORM, EMPTY_QUICK_USER } from "./organizations.constants"
import type { OrganizationFormState, OrganizationTabKey, QuickUserDraft } from "./organizations.types"

const NEW_ORG_KEY = "__new__"

const mapRecordToFormState = (org: Organization): OrganizationFormState => ({
  name: org.name,
  slug: org.slug ?? "",
  description: org.description ?? "",
  primaryContactUserId: org.primary_contact_user_id ?? "",
  addresses:
    org.addresses.length > 0
      ? org.addresses.map((addr) => ({
          type: addr.type ?? "primary",
          customType: addr.custom_type ?? "",
          street: addr.street ?? "",
          address2: addr.address2 ?? "",
          city: addr.city ?? "",
          state: addr.state ?? "",
          postalCode: addr.postal_code ?? "",
          zip: addr.postal_code ?? "",
          country: addr.country ?? "US",
          isPrimary: addr.is_primary,
          archived: addr.archived,
          contactName: addr.contact_name ?? "",
          contactEmail: addr.contact_email ?? "",
          contactPhone: addr.contact_phone ?? "",
        }))
      : [{ ...EMPTY_ADDRESS, isPrimary: true }],
  availableRoleIds: org.availableRoles.map((role) => role.id),
})

const mapAddressesToInput = (addresses: UserPhysicalAddress[]): OrganizationAddressInput[] =>
  addresses
    .filter((addr) => !addr.archived)
    .map((addr) => ({
      type: addr.type ?? "primary",
      custom_type: addr.customType ?? null,
      street: addr.street || null,
      address2: addr.address2 || null,
      city: addr.city || null,
      state: addr.state || null,
      postal_code: addr.postalCode || addr.zip || null,
      country: addr.country || "US",
      is_primary: Boolean(addr.isPrimary),
      archived: Boolean(addr.archived),
      contact_name: addr.contactName || null,
      contact_email: addr.contactEmail || null,
      contact_phone: addr.contactPhone || null,
    }))

const isSystemRole = (role: Role) => role.role_type === "system"

const useOrganizations = () => {
  const apolloClient = useApolloClient()
  const { organizations, loading, error: loadError, refetch } = useOrganizationsQuery()
  const rolesQuery = useRolesQuery()

  const [createOrganization, { loading: isCreating }] = useMutation(CREATE_ORGANIZATION_GQL)
  const [updateOrganization, { loading: isUpdating }] = useMutation(UPDATE_ORGANIZATION_GQL)
  const [deleteOrganization, { loading: isDeleting }] = useMutation(DELETE_ORGANIZATION_GQL)
  const [createAdminUser, { loading: isCreatingUser }] = useMutation(CREATE_ADMIN_USER_GQL)

  const [selectedId, setSelectedId] = useState<string>("")
  const [isCreateMode, setIsCreateMode] = useState(false)
  const [activeTab, setActiveTab] = useState<OrganizationTabKey>("DETAILS")
  const [draftsByKey, setDraftsByKey] = useState<Record<string, OrganizationFormState>>({})
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null)

  const [contactUsers, setContactUsers] = useState<OrganizationContactUser[]>([])
  const quickUserDialogRef = useRef<HTMLDialogElement | null>(null)
  const quickUserDialogControls = useDialog({ ref: quickUserDialogRef })
  const [quickUserDraft, setQuickUserDraft] = useState<QuickUserDraft>(EMPTY_QUICK_USER)
  const [quickUserError, setQuickUserError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    void apolloClient
      .query({
        query: USERS_CONNECTION_QUERY,
        variables: { first: 100 },
        fetchPolicy: "cache-first",
      })
      .then((response) => {
        if (cancelled) return
        const loaded = (response.data?.users.edges ?? []).map((edge) => ({
          id: edge.node.id,
          givenName: edge.node.givenName,
          familyName: edge.node.familyName,
          email: edge.node.email,
        }))
        setContactUsers(loaded)
      })
      .catch(() => {
        // Users picker remains usable with existing primaryContact or quick-create
      })

    return () => {
      cancelled = true
    }
  }, [apolloClient])

  const selectedOrganization = useMemo(() => {
    if (isCreateMode) return null
    if (selectedId) {
      const match = organizations.find((org) => org.id === selectedId)
      if (match) return match
    }
    return organizations.find((org) => org.is_global) ?? organizations[0] ?? null
  }, [isCreateMode, organizations, selectedId])

  const formKey = isCreateMode ? NEW_ORG_KEY : (selectedOrganization?.id ?? NEW_ORG_KEY)

  const baseFormState = useMemo(
    () => (selectedOrganization ? mapRecordToFormState(selectedOrganization) : EMPTY_ORGANIZATION_FORM),
    [selectedOrganization]
  )

  const formState = draftsByKey[formKey] ?? baseFormState

  const updateFormState = (updater: (current: OrganizationFormState) => OrganizationFormState) => {
    setSaveError(null)
    setSaveSuccess(null)
    setDraftsByKey((prev) => ({
      ...prev,
      [formKey]: updater(prev[formKey] ?? baseFormState),
    }))
  }

  const organizationSelectOptions = useMemo(
    () =>
      organizations.map((org) => ({
        value: org.id,
        label: org.is_global ? `${org.name} (Global)` : org.name,
      })),
    [organizations]
  )

  const contactUserOptions = useMemo(() => {
    const map = new Map<string, OrganizationContactUser>()
    contactUsers.forEach((user) => map.set(user.id, user))
    if (selectedOrganization?.primaryContact) {
      map.set(selectedOrganization.primaryContact.id, selectedOrganization.primaryContact)
    }
    return [...map.values()].map((user) => {
      const displayName = [user.givenName, user.familyName].filter(Boolean).join(" ").trim()
      return {
        value: user.id,
        label: displayName ? `${displayName} (${user.email})` : user.email,
      }
    })
  }, [contactUsers, selectedOrganization])

  const isGlobalOrganization = Boolean(selectedOrganization?.is_global)

  const eligibleRoles = useMemo(
    () =>
      rolesQuery.roles.filter((role) =>
        isGlobalOrganization ? true : !isSystemRole(role)
      ),
    [isGlobalOrganization, rolesQuery.roles]
  )

  const availableRoleOptions: TwoColumnSelectOption[] = useMemo(() => {
    const assigned = new Set(formState.availableRoleIds)
    return eligibleRoles
      .filter((role) => !assigned.has(role.id))
      .map((role) => ({ value: role.id, label: role.label }))
  }, [eligibleRoles, formState.availableRoleIds])

  const assignedRoleOptions: TwoColumnSelectOption[] = useMemo(() => {
    const roleMap = new Map(rolesQuery.roles.map((role) => [role.id, role]))
    return formState.availableRoleIds
      .map((id) => roleMap.get(id))
      .filter((role): role is Role => Boolean(role))
      .map((role) => ({ value: role.id, label: role.label }))
  }, [formState.availableRoleIds, rolesQuery.roles])

  const handleSelectOrganization = (organizationId: string) => {
    setIsCreateMode(false)
    setSelectedId(organizationId)
    setSaveError(null)
    setSaveSuccess(null)
  }

  const startNewOrganization = () => {
    setIsCreateMode(true)
    setActiveTab("DETAILS")
    setSaveError(null)
    setSaveSuccess(null)
    setDraftsByKey((prev) => ({
      ...prev,
      [NEW_ORG_KEY]: EMPTY_ORGANIZATION_FORM,
    }))
  }

  const cancelNewOrganization = () => {
    setIsCreateMode(false)
    setSaveError(null)
  }

  const addAddress = () => {
    updateFormState((current) => ({
      ...current,
      addresses: [...current.addresses, { ...EMPTY_ADDRESS, isPrimary: current.addresses.length === 0 }],
    }))
  }

  const updateAddress = (index: number, patch: Partial<UserPhysicalAddress>) => {
    updateFormState((current) => ({
      ...current,
      addresses: current.addresses.map((addr, idx) => (idx === index ? { ...addr, ...patch } : addr)),
    }))
  }

  const archiveAddress = (index: number) => {
    updateFormState((current) => {
      const next = current.addresses.filter((_, idx) => idx !== index)
      if (next.length > 0 && !next.some((addr) => addr.isPrimary)) {
        next[0] = { ...next[0], isPrimary: true }
      }
      return { ...current, addresses: next }
    })
  }

  const setPrimaryAddress = (index: number) => {
    updateFormState((current) => ({
      ...current,
      addresses: current.addresses.map((addr, idx) => ({ ...addr, isPrimary: idx === index })),
    }))
  }

  const addAvailableRoles = async (roleIds: string[]) => {
    updateFormState((current) => ({
      ...current,
      availableRoleIds: [...new Set([...current.availableRoleIds, ...roleIds])],
    }))
  }

  const removeAvailableRoles = async (roleIds: string[]) => {
    const removeSet = new Set(roleIds)
    updateFormState((current) => ({
      ...current,
      availableRoleIds: current.availableRoleIds.filter((id) => !removeSet.has(id)),
    }))
  }

  const handleSave = async () => {
    setSaveError(null)
    setSaveSuccess(null)
    const input = {
      name: formState.name.trim(),
      slug: formState.slug.trim() || null,
      description: formState.description.trim() || null,
      primary_contact_user_id: formState.primaryContactUserId || null,
      addresses: mapAddressesToInput(formState.addresses),
      available_role_ids: formState.availableRoleIds,
    }

    try {
      if (isCreateMode || !selectedOrganization) {
        const res = await createOrganization({
          variables: { input },
          refetchQueries: [{ query: ORGANIZATIONS_GQL }],
          awaitRefetchQueries: true,
        })
        const created = res.data?.createOrganization
        if (created) {
          setIsCreateMode(false)
          setSelectedId(created.id)
          setSaveSuccess(`Created ${created.name}.`)
        }
      } else {
        const res = await updateOrganization({
          variables: { id: selectedOrganization.id, input },
          refetchQueries: [{ query: ORGANIZATIONS_GQL }],
          awaitRefetchQueries: true,
        })
        if (res.data?.updateOrganization) {
          setDraftsByKey((prev) => {
            const next = { ...prev }
            delete next[selectedOrganization.id]
            return next
          })
          setSaveSuccess(`Saved ${res.data.updateOrganization.name}.`)
        }
      }
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Unable to save organization.")
    }
  }

  const handleDelete = async () => {
    if (!selectedOrganization || selectedOrganization.is_global) return
    setSaveError(null)
    setSaveSuccess(null)
    try {
      await deleteOrganization({
        variables: { id: selectedOrganization.id },
        refetchQueries: [{ query: ORGANIZATIONS_GQL }],
        awaitRefetchQueries: true,
      })
      setSelectedId("")
      setSaveSuccess(`Deleted ${selectedOrganization.name}.`)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Unable to delete organization.")
    }
  }

  const openQuickUserModal = () => {
    setQuickUserDraft(EMPTY_QUICK_USER)
    setQuickUserError(null)
    quickUserDialogControls.openDialog()
  }

  const handleCreateQuickUser = async () => {
    setQuickUserError(null)
    try {
      const response = await createAdminUser({ variables: { input: quickUserDraft } })
      const createdUser = response.data?.createAdminUser
      if (!createdUser) {
        throw new Error("The server did not return the created user.")
      }
      setContactUsers((prev) => [
        ...prev,
        {
          id: createdUser.id,
          givenName: createdUser.givenName,
          familyName: createdUser.familyName,
          email: createdUser.email,
        },
      ])
      updateFormState((current) => ({ ...current, primaryContactUserId: createdUser.id }))
      quickUserDialogControls.closeDialog()
    } catch (err) {
      setQuickUserError(err instanceof Error ? err.message : "Unable to create user.")
    }
  }

  return {
    organizations,
    organizationSelectOptions,
    selectedOrganization,
    selectedOrganizationId: selectedOrganization?.id ?? "",
    handleSelectOrganization,
    isCreateMode,
    startNewOrganization,
    cancelNewOrganization,
    isGlobalOrganization,
    activeTab,
    setActiveTab,
    formState,
    updateFormState,
    contactUserOptions,
    availableRoleOptions,
    assignedRoleOptions,
    addAvailableRoles,
    removeAvailableRoles,
    addAddress,
    updateAddress,
    archiveAddress,
    setPrimaryAddress,
    handleSave,
    handleDelete,
    isSaving: isCreating || isUpdating || isDeleting,
    loading,
    loadError,
    saveError,
    saveSuccess,
    refetch,
    quickUserDialogRef,
    quickUserDialogControls,
    quickUserDraft,
    setQuickUserDraft,
    quickUserError,
    isCreatingUser,
    openQuickUserModal,
    handleCreateQuickUser,
  }
}

export default useOrganizations
