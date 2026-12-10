import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import AddUserAddress from "../user/components/addUserAddress/AddUserAddress";
import { EMPTY_ADDRESS } from "../user/components/addUserAddress/addUserAddress.constants";

describe("AddUserAddress with organization contact person fields", () => {
  it("omits contact person fields by default for user addresses", () => {
    const markup = renderToStaticMarkup(
      <AddUserAddress addressList={[{ ...EMPTY_ADDRESS, isPrimary: true }]} />
    );

    expect(markup).toContain("Addresses");
    expect(markup).not.toContain("Location Contact");
    expect(markup).not.toContain("Contact Email");
    expect(markup).not.toContain("Contact Phone");
  });

  it("renders contact person fields and custom title when showContactPerson is enabled", () => {
    const markup = renderToStaticMarkup(
      <AddUserAddress
        title="Locations & Contacts"
        showContactPerson
        addressList={[
          {
            ...EMPTY_ADDRESS,
            isPrimary: true,
            contactName: "Jordan Lee",
            contactEmail: "jordan@example.test",
            contactPhone: "555-0199",
          },
        ]}
      />
    );

    expect(markup).toContain("Locations &amp; Contacts");
    expect(markup).toContain("Location Contact");
    expect(markup).toContain("Jordan Lee");
    expect(markup).toContain("Contact Email");
    expect(markup).toContain("jordan@example.test");
    expect(markup).toContain("Contact Phone");
    expect(markup).toContain("555-0199");
  });
});
