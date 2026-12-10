import Button from "../../../../sharedComponents/Button/Button"
import Input from "../../../../sharedComponents/input/Input"
import Select from "../../../../sharedComponents/select/Select"
import SVGIcon from "../../../../sharedComponents/SVG/SVGIcon"
import { COUNTRY_OPTIONS, EMPTY_ADDRESS, US_STATE_OPTIONS } from "./addUserAddress.constants"
import { StyledAddUserAddressWrapper } from "./addUserAddress.styles"
import type { AddUserAddressProps } from "./addUserAddress.types"
import useAddUserAddress from "./useAddUserAddress"

const AddUserAddress = ({
  addressList = [],
  onAddAddress,
  onUpdateAddress,
  onArchiveAddress,
  onSetPrimaryAddress,
  isViewMode,
  showContactPerson = false,
  title = "Addresses",
}: AddUserAddressProps) => {
  const { addNewUserAddress, sortedAddressList, sortedAddressTypes } = useAddUserAddress({
    addressList,
    onAddAddress,
  })

  const addressesToRender = sortedAddressList.length > 0 ? sortedAddressList : [{ address: EMPTY_ADDRESS, index: -1 }]
  const activeAddressCount = sortedAddressList.length

  return (
    <StyledAddUserAddressWrapper>
      <div className="add-address-header">
        <h2 className="add-address-title">{title}</h2>
        <Button className="add-address-button" type="button" color="primary" onClick={addNewUserAddress} disabled={isViewMode}>
          <span className="svg-wrapper">
            <SVGIcon icon="plus" />
          </span>
          Add Address
        </Button>
      </div>

      <ul className="addresses-wrapper">
        {addressesToRender.map(({ address, index }) => (
          <li className="user-address-wrapper" key={`address-${index}`}>
            <div className="address-actions">
              <span className="action-tooltip" data-tooltip="Set as primary address">
                <Button
                  type="button"
                  color="transparent"
                  onClick={() => onSetPrimaryAddress?.(index)}
                  className={`default-address-button ${address.isPrimary ? "is-primary" : ""}`}
                  disabled={isViewMode || index < 0}
                  aria-label="Set as primary address"
                >
                  <SVGIcon icon={address.isPrimary ? "starFilled" : "starOutline"} />
                </Button>
              </span>
              <span className="action-tooltip" data-tooltip="Delete address">
                <Button
                  type="button"
                  color="transparent"
                  onClick={() => onArchiveAddress?.(index)}
                  className="remove-address-button"
                  disabled={isViewMode || activeAddressCount <= 1 || index < 0}
                  aria-label="Delete address"
                >
                  <SVGIcon icon="trash" />
                </Button>
              </span>
            </div>

            <ul className="user-address">
              <li className="user-address-type">
                <Select
                  className="user-address-type-select"
                  options={sortedAddressTypes.map((type) => ({ value: type, label: type }))}
                  label="Type"
                  onChange={(value) =>
                    index >= 0
                      ? onUpdateAddress?.(index, {
                          type: value,
                          customType: value === "other" ? address.customType ?? "" : "",
                        })
                      : undefined
                  }
                  value={address.type ?? EMPTY_ADDRESS.type ?? ""}
                  disabled={isViewMode}
                />
              </li>
              {address.type?.toLowerCase() === "other" ? (
                <li className="user-address-custom-type">
                  <Input
                    className="user-address-custom-type-input"
                    label="Custom Type"
                    onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { customType: value }) : undefined)}
                    value={address.customType ?? ""}
                    disabled={isViewMode}
                  />
                </li>
              ) : null}
              <li className="user-address-street">
                <Input
                  className="user-address-street-input"
                  label="Street"
                  onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { street: value }) : undefined)}
                  value={address.street ?? ""}
                  disabled={isViewMode}
                />
              </li>
              <li className="user-address-two">
                <Input
                  className="user-address-two-input"
                  label="Address 2 (Optional)"
                  onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { address2: value }) : undefined)}
                  value={address.address2 ?? ""}
                  disabled={isViewMode}
                />
              </li>
              <li className="user-address-city">
                <Input
                  className="user-address-city-input"
                  label="City"
                  onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { city: value }) : undefined)}
                  value={address.city ?? ""}
                  disabled={isViewMode}
                />
              </li>
              <li className="user-address-state">
                <Select
                  className="user-address-state-select"
                  options={US_STATE_OPTIONS}
                  label="State"
                  onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { state: value }) : undefined)}
                  value={address.state ?? ""}
                  disabled={isViewMode}
                />
              </li>
              <li className="user-address-postal">
                <Input
                  className="user-address-postal-input"
                  label="Postal Code"
                  onChange={(value) =>
                    index >= 0 ? onUpdateAddress?.(index, { zip: value, postalCode: value }) : undefined
                  }
                  value={address.postalCode ?? address.zip ?? ""}
                  disabled={isViewMode}
                />
              </li>
              <li className="user-address-country">
                <Select
                  className="user-address-country-select"
                  options={COUNTRY_OPTIONS}
                  label="Country"
                  onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { country: value }) : undefined)}
                  value={address.country ?? "US"}
                  disabled={isViewMode}
                />
              </li>
              {showContactPerson ? (
                <>
                  <li className="user-address-contact-name">
                    <Input
                      className="user-address-contact-input"
                      label="Location Contact"
                      onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { contactName: value }) : undefined)}
                      value={address.contactName ?? ""}
                      disabled={isViewMode}
                    />
                  </li>
                  <li className="user-address-contact-email">
                    <Input
                      className="user-address-contact-input"
                      type="email"
                      label="Contact Email"
                      onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { contactEmail: value }) : undefined)}
                      value={address.contactEmail ?? ""}
                      disabled={isViewMode}
                    />
                  </li>
                  <li className="user-address-contact-phone">
                    <Input
                      className="user-address-contact-input"
                      type="tel"
                      label="Contact Phone"
                      onChange={(value) => (index >= 0 ? onUpdateAddress?.(index, { contactPhone: value }) : undefined)}
                      value={address.contactPhone ?? ""}
                      disabled={isViewMode}
                    />
                  </li>
                </>
              ) : null}
            </ul>
          </li>
        ))}
      </ul>
    </StyledAddUserAddressWrapper>
  )
}

export default AddUserAddress
