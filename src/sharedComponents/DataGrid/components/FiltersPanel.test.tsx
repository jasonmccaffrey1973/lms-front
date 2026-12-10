import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import FiltersPanel from "./FiltersPanel"

describe("FiltersPanel", () => {
  it("renders the configured stable field key with its page-provided label", () => {
    const markup = renderToStaticMarkup(
      <FiltersPanel
        fields={[{ field: "account-role", label: "Account Roles" }]}
        filters={[]}
        setFieldFilter={vi.fn()}
        search=""
        prefetchFacetOptions={false}
        closeRightSideBar={vi.fn()}
      />
    )

    expect(markup).toContain("Account Roles")
    expect(markup).toContain("facet-body-account-role")
  })

  it("does not infer facets when no filter definitions are supplied", () => {
    const markup = renderToStaticMarkup(
      <FiltersPanel
        fields={[]}
        filters={[]}
        setFieldFilter={vi.fn()}
        search=""
        prefetchFacetOptions={false}
        closeRightSideBar={vi.fn()}
      />
    )

    expect(markup).toContain("Filters")
    expect(markup).not.toContain("facet-body-")
  })
})
