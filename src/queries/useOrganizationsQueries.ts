import { gql } from "@apollo/client"
import type { TypedDocumentNode } from "@apollo/client"
import { useQuery } from "@apollo/client/react"
import type { Role } from "./useUsersQueries"

export type OrganizationContactUser = {
  id: string
  givenName: string | null
  familyName: string | null
  email: string
}

export type OrganizationAddressRecord = {
  id: string
  organization_id: string
  type: string | null
  custom_type: string | null
  street: string | null
  address2: string | null
  city: string | null
  state: string | null
  postal_code: string | null
  country: string | null
  is_primary: boolean
  archived: boolean
  contact_name: string | null
  contact_email: string | null
  contact_phone: string | null
}

export type OrganizationAddressInput = {
  type?: string | null
  custom_type?: string | null
  street?: string | null
  address2?: string | null
  city?: string | null
  state?: string | null
  postal_code?: string | null
  country?: string | null
  is_primary?: boolean
  archived?: boolean
  contact_name?: string | null
  contact_email?: string | null
  contact_phone?: string | null
}

export type OrganizationMembershipRecord = {
  id: string
  user_id: string
  organization_id: string
  role: string | null
  title: string | null
}

export type Organization = {
  id: string
  name: string
  slug: string | null
  description: string | null
  is_global: boolean
  primary_contact_user_id: string | null
  primaryContact: OrganizationContactUser | null
  addresses: OrganizationAddressRecord[]
  availableRoles: Role[]
  memberships: OrganizationMembershipRecord[]
}

export type OrganizationInput = {
  name: string
  slug?: string | null
  description?: string | null
  primary_contact_user_id?: string | null
  addresses?: OrganizationAddressInput[]
  available_role_ids?: string[]
}

export type OrganizationPermissionsSummary = {
  inheritedCount: number
  overrideCount: number
}

export type UserOrganizationsResult = {
  organizations: Organization[]
  membershipCountByOrganizationId: Record<string, number>
  permissionsByOrganizationId: Record<string, OrganizationPermissionsSummary>
  availableRoleIdsByOrganizationId: Record<string, string[]>
  loading: boolean
  error: Error | null
  refetch: () => void
}

const ORGANIZATION_FIELDS_FRAGMENT = `
  id
  name
  slug
  description
  is_global
  primary_contact_user_id
  primaryContact {
    id
    givenName
    familyName
    email
  }
  addresses {
    id
    organization_id
    type
    custom_type
    street
    address2
    city
    state
    postal_code
    country
    is_primary
    archived
    contact_name
    contact_email
    contact_phone
  }
  availableRoles {
    id
    key
    label
    description
    role_type
    organization_id
    is_active
    created_at
    updated_at
  }
  memberships {
    id
    user_id
    organization_id
    role
    title
  }
`

export const ORGANIZATIONS_GQL = gql`
  query Organizations {
    organizations {
      ${ORGANIZATION_FIELDS_FRAGMENT}
    }
  }
` as TypedDocumentNode<{ organizations: Organization[] }>

export const CREATE_ORGANIZATION_GQL = gql`
  mutation CreateOrganization($input: OrganizationInput!) {
    createOrganization(input: $input) {
      ${ORGANIZATION_FIELDS_FRAGMENT}
    }
  }
` as TypedDocumentNode<{ createOrganization: Organization }, { input: OrganizationInput }>

export const UPDATE_ORGANIZATION_GQL = gql`
  mutation UpdateOrganization($id: ID!, $input: OrganizationInput!) {
    updateOrganization(id: $id, input: $input) {
      ${ORGANIZATION_FIELDS_FRAGMENT}
    }
  }
` as TypedDocumentNode<{ updateOrganization: Organization }, { id: string; input: OrganizationInput }>

export const DELETE_ORGANIZATION_GQL = gql`
  mutation DeleteOrganization($id: ID!) {
    deleteOrganization(id: $id)
  }
` as TypedDocumentNode<{ deleteOrganization: boolean }, { id: string }>

export const SET_ORGANIZATION_AVAILABLE_ROLES_GQL = gql`
  mutation SetOrganizationAvailableRoles($organization_id: ID!, $role_ids: [ID!]!) {
    setOrganizationAvailableRoles(organization_id: $organization_id, role_ids: $role_ids) {
      id
      key
      label
      description
      role_type
      organization_id
      is_active
      created_at
      updated_at
    }
  }
` as TypedDocumentNode<{ setOrganizationAvailableRoles: Role[] }, { organization_id: string; role_ids: string[] }>

export function useOrganizationsQuery() {
  const { data, loading, error, refetch } = useQuery(ORGANIZATIONS_GQL, {
    fetchPolicy: "cache-and-network",
  })

  return {
    organizations: data?.organizations ?? [],
    loading,
    error: error ?? null,
    refetch,
  }
}

export function useUserOrganizationsQuery(_userId?: string): UserOrganizationsResult {
  void _userId
  const { organizations, loading, error, refetch } = useOrganizationsQuery()

  const membershipCountByOrganizationId: Record<string, number> = {}
  const permissionsByOrganizationId: Record<string, OrganizationPermissionsSummary> = {}
  const availableRoleIdsByOrganizationId: Record<string, string[]> = {}

  organizations.forEach((organization) => {
    membershipCountByOrganizationId[organization.id] = organization.memberships.length
    permissionsByOrganizationId[organization.id] = {
      inheritedCount: organization.availableRoles.length,
      overrideCount: 0,
    }
    availableRoleIdsByOrganizationId[organization.id] = organization.availableRoles.map((role) => role.id)
  })

  return {
    organizations,
    membershipCountByOrganizationId,
    permissionsByOrganizationId,
    availableRoleIdsByOrganizationId,
    loading,
    error,
    refetch,
  }
}
