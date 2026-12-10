import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import type { Role, User } from "../../queries/useUsersQueries"
import type { MultiEditSelectedUser } from "./user.types"
import UserForm from "./components/userForm/UserForm"

const savedUser: User = {
  id: "user-1",
  givenName: "Pat",
  familyName: "Smith",
  suffix: null,
  title: null,
  username: "pat_smith",
  email: "pat@example.test",
  email_verified_at: null,
  two_factor_confirmed_at: null,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
  activities: [],
  roles: [],
  roleAssignments: [],
}

const availableRoles: Role[] = []
const selectedUsersForEdit: MultiEditSelectedUser[] = [
  { id: "user-1", firstName: "Pat", lastName: "Smith", email: "pat@example.test" },
  { id: "user-2", firstName: "Alex", lastName: "Doe", email: "alex@example.test" },
]

const userFormProps = {
  roles: availableRoles,
  onAssignUserRole: vi.fn(),
  onRevokeUserRoleAssignment: vi.fn(),
  onSelectEditUser: vi.fn(),
}

describe("UserForm", () => {
  it("renders a read-only view with edit navigation and no password fields", () => {
    const markup = renderToStaticMarkup(
      <UserForm
        mode="view"
        user={savedUser}
        userMeta={[]}
        isSubmitting={false}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        onEdit={vi.fn()}
        {...userFormProps}
      />
    )

    expect(markup).toContain("Pat Smith")
    expect(markup).toContain('readOnly=""')
    expect(markup).toContain("Edit User")
    expect(markup).toContain("Previous")
    expect(markup).toContain("Next")
    expect(markup).not.toContain('name="password"')
  })

  it("renders empty profile and password fields in create mode", () => {
    const markup = renderToStaticMarkup(
      <UserForm
        mode="create"
        user={null}
        userMeta={[]}
        isSubmitting={false}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        {...userFormProps}
      />
    )

    expect(markup).toContain('name="firstName"')
    expect(markup).toContain('name="lastName"')
    expect(markup).toContain('name="username"')
    expect(markup).toContain('name="email"')
    expect(markup).toContain('name="password"')
    expect(markup).toContain('name="password_confirmation"')
    expect(markup).toContain("Create User")
    expect(markup).not.toContain("Previous")
    expect(markup).not.toContain("Next")
    const disabledTabCount = markup.match(/disabled=""/g)?.length ?? 0
    expect(disabledTabCount).toBe(5)
  })

  it("seeds edit fields from the loaded user and does not show password fields", () => {
    const markup = renderToStaticMarkup(
      <UserForm
        mode="edit"
        user={savedUser}
        userMeta={[]}
        selectedUsersForEdit={selectedUsersForEdit}
        activeSelectedUserId="user-1"
        editSidebarActions={[{
          id: "merge-users",
          label: "Merge",
          isVisible: (selectedUsers) => selectedUsers.length > 1,
          onClick: vi.fn(),
        }]}
        isSubmitting={false}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        {...userFormProps}
      />
    )

    expect(markup).toContain('value="Pat"')
    expect(markup).toContain('value="Smith"')
    expect(markup).toContain('value="pat_smith"')
    expect(markup).toContain('value="pat@example.test"')
    expect(markup).toContain("Save Changes")
    expect(markup).not.toContain("Save Profile Changes")
    expect(markup).not.toContain("Save Account Status")
    expect(markup).not.toContain("Save Notes")
    expect(markup).not.toContain("Save Roles")
    expect(markup).toContain("Selected Users")
    expect(markup).toContain(">Merge</button>")
    expect(markup).toContain("alex@example.test")
    expect(markup).not.toContain('name="password"')
  })

  it("renders the new administration section tabs", () => {
    const markup = renderToStaticMarkup(
      <UserForm
        mode="view"
        user={savedUser}
        userMeta={[]}
        isSubmitting={false}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
        onEdit={vi.fn()}
        {...userFormProps}
      />
    )

    expect(markup).toContain("Profile &amp; Contact")
    expect(markup).toContain("Account Status")
    expect(markup).toContain("Activity &amp; Audit")
    expect(markup).toContain("Admin Notes")
    expect(markup).toContain("Organizations &amp; Access")
  })
})
