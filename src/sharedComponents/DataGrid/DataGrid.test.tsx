import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import PageTemplateContext from "../../templates/PageTemplateContext";
import DataGrid from "./DataGrid";

describe("DataGrid", () => {
  it("renders default emptyMessage when no rows exist and emptyMessage is omitted", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <PageTemplateContext.Provider
          value={{
            setRightSidebarContent: vi.fn(),
            openRightSideBar: vi.fn(),
            closeRightSideBar: vi.fn(),
            rightSideBarOpen: false,
          }}
        >
          <DataGrid initialData={[]} />
        </PageTemplateContext.Provider>
      </MemoryRouter>
    );

    expect(markup).toContain("No rows found.");
  });

  it("renders custom emptyMessage when provided", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <PageTemplateContext.Provider
          value={{
            setRightSidebarContent: vi.fn(),
            openRightSideBar: vi.fn(),
            closeRightSideBar: vi.fn(),
            rightSideBarOpen: false,
          }}
        >
          <DataGrid initialData={[]} emptyMessage="No users found." />
        </PageTemplateContext.Provider>
      </MemoryRouter>
    );

    expect(markup).toContain("No users found.");
  });
});
