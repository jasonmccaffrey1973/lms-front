import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import type { User } from "../../queries/useUsersQueries"
import UserForm from "./components/userForm/UserForm"

const savedUser: User = {
  id: "user-1",
  name: "Pat Smith",
  username: "pat_smith",
  email: "pat@example.test",
  email_verified_at: null,
  two_factor_confirmed_at: null,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
  activities: [],
}

describe("UserForm", () => {
  it("renders a read-only view with edit navigation and no password fields", () => {
    const markup = renderToStaticMarkup(
      <UserForm mode="view" user={savedUser} userMeta={[]} isSubmitting={false} onSubmit={vi.fn()} onCancel={vi.fn()} onEdit={vi.fn()} />
    )

    expect(markup).toContain("Pat Smith")
    expect(markup).toContain('readOnly=""')
    expect(markup).toContain("Edit User")
    expect(markup).not.toContain('name="password"')
  })

  it("renders empty profile and password fields in create mode", () => {
    const markup = renderToStaticMarkup(
      <UserForm mode="create" user={null} userMeta={[]} isSubmitting={false} onSubmit={vi.fn()} onCancel={vi.fn()} />
    )

    expect(markup).toContain('name="name"')
    expect(markup).toContain('name="username"')
    expect(markup).toContain('name="email"')
    expect(markup).toContain('name="password"')
    expect(markup).toContain('name="password_confirmation"')
    expect(markup).toContain("Create User")
  })

  it("seeds edit fields from the loaded user and does not show password fields", () => {
    const markup = renderToStaticMarkup(
      <UserForm mode="edit" user={savedUser} userMeta={[]} isSubmitting={false} onSubmit={vi.fn()} onCancel={vi.fn()} />
    )

    expect(markup).toContain('value="Pat Smith"')
    expect(markup).toContain('value="pat_smith"')
    expect(markup).toContain('value="pat@example.test"')
    expect(markup).toContain("Save Changes")
    expect(markup).not.toContain('name="password"')
  })
})
