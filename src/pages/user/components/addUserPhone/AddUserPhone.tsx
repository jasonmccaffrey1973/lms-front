import Button from "../../../../sharedComponents/Button/Button"
import Input from "../../../../sharedComponents/input/Input"
import Select from "../../../../sharedComponents/select/Select"
import SVGIcon from "../../../../sharedComponents/SVG/SVGIcon"
import { StyledAddUserPhoneWrapper } from "./addUserPhone.styles"
import type { AddUserPhoneProps } from "./addUserPhone.types"
import useAddUserPhone from "./useAddUserPhone"

const AddUserPhone = ({
  phoneList = [],
  onAddPhone,
  onUpdatePhone,
  onArchivePhone,
  onSetPrimaryPhone,
  isViewMode,
}: AddUserPhoneProps) => {
    const { addNewUserPhone, sortedPhoneList, sortedPhoneTypes, formatPhoneNumber } = useAddUserPhone({ phoneList, onAddPhone })
    const activePhoneCount = sortedPhoneList.length

  return (
    <StyledAddUserPhoneWrapper>
        <div className="add-phone-header">
            <h2 className="add-phone-title">Phone Numbers</h2>
            <Button
                className="add-phone-button"
                type="button"
                color="primary"
                onClick={addNewUserPhone}
                disabled={isViewMode}
            >
                <span className="svg-wrapper"><SVGIcon icon="plus" /></span>Add Phone Number
            </Button>
        </div>
        <ul className="phone-numbers-wrapper">
          {sortedPhoneList.map(({ phone, index }) => (
            <li className="phone-number" key={`phone-number-${index}`}>
              <Select
                options={sortedPhoneTypes.map((type) => ({ value: type, label: type }))}
                value={phone.type ?? ""}
                onChange={(selected) => onUpdatePhone?.(index, { type: selected, customType: selected === "other" ? phone.customType ?? "" : "" })}
                label="Type"
                className="phone-type-select"
                disabled={isViewMode}
              />
              <Input
                className="phone-number-input"
                type="tel"
                placeholder="Enter phone number"
                value={formatPhoneNumber(phone.number ?? "").display}
                onChange={(value) => onUpdatePhone?.(index, { number: formatPhoneNumber(value).value })}
                label="Phone Number"
                disabled={isViewMode}
              />
              {phone.type?.toLowerCase() === "other" ? (
                <Input
                  className="phone-custom-type-input"
                  type="text"
                  placeholder="Custom phone type"
                  value={phone.customType ?? ""}
                  onChange={(value) => onUpdatePhone?.(index, { customType: value })}
                  label="Custom Type"
                  disabled={isViewMode}
                />
              ) : null}
              <div className="phone-number-actions">
                <span className="action-tooltip" data-tooltip="Set as primary phone">
                  <Button
                    type="button"
                    color="transparent"
                    onClick={() => onSetPrimaryPhone?.(index)}
                    className={`default-phone-button ${phone.isPrimary ? "is-primary" : ""}`}
                    disabled={isViewMode}
                    aria-label="Set as primary phone"
                  >
                    <SVGIcon icon={phone.isPrimary ? "starFilled" : "starOutline"} />
                  </Button>
                </span>
                <span className="action-tooltip" data-tooltip="Delete phone number">
                  <Button
                    type="button"
                    color="transparent"
                    onClick={() => onArchivePhone?.(index)}
                    className="remove-phone-button"
                    disabled={isViewMode || activePhoneCount <= 1}
                    aria-label="Delete phone number"
                  >
                    <SVGIcon icon="trash" />
                  </Button>
                </span>
              </div>
            </li>
          ))}
        </ul>
        
    </StyledAddUserPhoneWrapper>
  )
}

export default AddUserPhone