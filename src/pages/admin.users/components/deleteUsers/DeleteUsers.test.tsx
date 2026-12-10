import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { UserDataGridRow } from "../../adminUsers.types";
import DeleteUsers from "./DeleteUsers";

const sampleUsers: UserDataGridRow[] = [
  { id: "user-1", name: "Pat Smith", firstName: "Pat", lastName: "Smith", email: "pat@example.test" },
  { id: "user-2", name: "Alex Doe", firstName: "Alex", lastName: "Doe", email: "alex@example.test" },
];

const createControls = (isDialogOpen = true) => ({
  isDialogOpen,
  toggleDialog: vi.fn(),
  closeDialog: vi.fn(),
});

describe("DeleteUsers", () => {
  it("renders multiple selected users with Keep User buttons and plural confirmation copy", () => {
    const markup = renderToStaticMarkup(
      <DeleteUsers
        dialogRef={createRef<HTMLDialogElement>()}
        controls={createControls()}
        users={sampleUsers}
        onDelete={vi.fn()}
      />
    );

    expect(markup).toContain("Delete 2 users");
    expect(markup).toContain("Are you sure you want to delete the following users?");
    expect(markup).toContain("This action cannot be undone.");
    expect(markup).toContain("Pat Smith");
    expect(markup).toContain("pat@example.test");
    expect(markup).toContain("Alex Doe");
    expect(markup).toContain("alex@example.test");
    expect(markup).toContain("Keep User");
    expect(markup).toContain('aria-label="Keep user Pat Smith"');
    expect(markup).toContain('aria-label="Keep user Alex Doe"');
  });

  it("renders singular copy when one user is selected", () => {
    const markup = renderToStaticMarkup(
      <DeleteUsers
        dialogRef={createRef<HTMLDialogElement>()}
        controls={createControls()}
        users={[sampleUsers[0]]}
        onDelete={vi.fn()}
      />
    );

    expect(markup).toContain("Delete 1 user");
    expect(markup).toContain("Are you sure you want to delete the following user?");
    expect(markup).toContain("Pat Smith");
    expect(markup).not.toContain("Alex Doe");
  });

  it("disables the Delete button when no users are in the delete list", () => {
    const markup = renderToStaticMarkup(
      <DeleteUsers
        dialogRef={createRef<HTMLDialogElement>()}
        controls={createControls()}
        users={[]}
        onDelete={vi.fn()}
      />
    );

    expect(markup).toContain("Delete 0 users");
    expect(markup).toMatch(/disabled=""[^>]*>Delete 0 users/);
  });
});
