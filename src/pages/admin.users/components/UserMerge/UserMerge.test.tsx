import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import UserEditSidebar from "../../../user/components/userForm/UserEditSidebar";
import type { User, UserMeta } from "../../../../queries/useUsersQueries";
import { buildMergeComparisons, buildMergedUserPayload } from "./useUserMerge";
import type { MergeCandidateUser } from "./userMerge.types";

const createUser = (overrides: Partial<User> = {}): User => ({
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
  ...overrides,
});

const createMeta = (userId: string, key: string, value: unknown): UserMeta => ({
  id: `${userId}-${key}`,
  user_id: userId,
  meta_key: key,
  meta_value: value,
  position: 0,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
});

describe("UserMerge helpers", () => {
  it("flags conflicting fields and auto-resolves non-conflicting fields", () => {
    const candidates: MergeCandidateUser[] = [
      {
        user: createUser({
          id: "u1",
          givenName: "Pat",
          familyName: "Smith",
          username: "pat1",
          email: "pat1@example.test",
          roles: [{ id: "r1", key: "admin", label: "Admin", description: null, created_at: "", updated_at: "" }],
        }),
        meta: [
          createMeta("u1", "profile.phone", "555-0100"),
          createMeta("u1", "profile.timezone", "America/Chicago"),
        ],
      },
      {
        user: createUser({
          id: "u2",
          givenName: "Pat",
          familyName: "Smith",
          username: "pat2",
          email: "pat2@example.test",
          roles: [{ id: "r2", key: "editor", label: "Editor", description: null, created_at: "", updated_at: "" }],
        }),
        meta: [
          createMeta("u2", "profile.phone", ""),
          createMeta("u2", "profile.timezone", "America/Chicago"),
        ],
      },
    ];

    const comparisons = buildMergeComparisons(candidates, "u1");
    const byKey = Object.fromEntries(comparisons.map((item) => [item.field.key, item]));

    expect(byKey.name.hasConflict).toBe(false);
    expect(byKey.username.hasConflict).toBe(true);
    expect(byKey.email.hasConflict).toBe(true);
    expect(byKey["profile.phone"].hasConflict).toBe(false);
    expect(byKey["profile.timezone"].hasConflict).toBe(false);
    expect(byKey.roles.hasConflict).toBe(true);
  });

  it("builds merged payload supporting per-field selection and combined lists/notes", () => {
    const candidates: MergeCandidateUser[] = [
      {
        user: createUser({
          id: "u1",
          givenName: "Pat One",
          familyName: null,
          username: "pat1",
          email: "pat1@example.test",
          roles: [{ id: "r1", key: "admin", label: "Admin", description: null, created_at: "", updated_at: "" }],
        }),
        meta: [
          createMeta("u1", "admin.notes", "First note"),
          createMeta("u1", "profile.phone", "555-1111"),
        ],
      },
      {
        user: createUser({
          id: "u2",
          givenName: "Pat Two",
          familyName: null,
          username: "pat2",
          email: "pat2@example.test",
          roles: [{ id: "r2", key: "editor", label: "Editor", description: null, created_at: "", updated_at: "" }],
        }),
        meta: [
          createMeta("u2", "admin.notes", "Second note"),
          createMeta("u2", "profile.phone", "555-2222"),
        ],
      },
    ];

    const payload = buildMergedUserPayload(candidates, "u1", {
      name: "u2",
      username: "u1",
      email: "u2",
      "profile.phone": "u2",
      "admin.notes": "combine",
      roles: "combine",
    });

    expect(payload.name).toBe("Pat Two");
    expect(payload.username).toBe("pat1");
    expect(payload.email).toBe("pat2@example.test");
    expect(payload.role_ids).toEqual(["r1", "r2"]);
    expect(payload.meta).toEqual(
      expect.arrayContaining([
        { meta_key: "profile.phone", meta_value: "555-2222", position: 0 },
        { meta_key: "admin.notes", meta_value: "[Pat One]: First note\n\n[Pat Two]: Second note", position: 0 },
      ])
    );
  });
});

describe("UserEditSidebar actions", () => {
  it("renders the supplied merge action for 2+ users", () => {
    const markup = renderToStaticMarkup(
      <UserEditSidebar
        selectedUsers={[
          { id: "u1", firstName: "Pat One", email: "pat1@example.test" },
          { id: "u2", firstName: "Pat Two", email: "pat2@example.test" },
        ]}
        activeUserId="u1"
        onSelectUser={vi.fn()}
        actions={[{
          id: "merge-users",
          label: "Merge",
          isVisible: (selectedUsers) => selectedUsers.length > 1,
          onClick: vi.fn(),
        }]}
      />
    );

    expect(markup).toContain(">Merge</button>");
  });
});
