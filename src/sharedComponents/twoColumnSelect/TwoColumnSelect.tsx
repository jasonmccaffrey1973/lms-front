import Button from "../Button/Button"
import SVGIcon from "../SVG/SVGIcon"
import TwoColumnSelectListPanel from "./TwoColumnSelectListPanel"
import { StyledTwoColumnSelect } from "./twoColumnSelect.styles"
import type { TwoColumnSelectProps } from "./twoColumnSelect.types"
import useTwoColumnSelect from "./useTwoColumnSelect"

const TwoColumnSelect = ({
  availableOptions,
  assignedOptions,
  onAdd,
  onRemove,
  availableLabel = "Available",
  assignedLabel = "Assigned",
  availableEmptyMessage = "Nothing available",
  assignedEmptyMessage = "Nothing assigned",
  isDisabled = false,
  addDisabled = false,
  removeDisabled = false,
  className,
}: TwoColumnSelectProps) => {

  const {
    selectedAvailable,
    selectedAssigned,
    toggle,
    canAdd,
    canRemove,
    handleAdd,
    handleRemove,
    setSelectedAvailable,
    setSelectedAssigned,
  } = useTwoColumnSelect({onAdd, onRemove, isDisabled, addDisabled, removeDisabled})

  return (
    <StyledTwoColumnSelect className={["two-column-select", className].filter(Boolean).join(" ")}>
      <TwoColumnSelectListPanel
        idPrefix="two-column-select-available"
        label={availableLabel}
        countLabel={`${availableOptions.length} available`}
        options={availableOptions}
        emptyMessage={availableEmptyMessage}
        selected={selectedAvailable}
        onToggle={toggle(setSelectedAvailable)}
        isDisabled={isDisabled}
      />

      <div className="two-column-select__actions">
        <Button
          type="button"
          color="transparent"
          onClick={handleRemove}
          disabled={!canRemove}
        >
          <span className="two-column-select__action-icon remove" aria-hidden="true">
            <SVGIcon icon="arrowLeft" />
          </span>
          Remove
        </Button>
        <Button
          type="button"
          color="transparent"
          onClick={handleAdd}
          disabled={!canAdd}
        >
          Add
          <span className="two-column-select__action-icon add" aria-hidden="true">
            <SVGIcon icon="arrowRight" />
          </span>
        </Button>
      </div>

      <TwoColumnSelectListPanel
        idPrefix="two-column-select-assigned"
        label={assignedLabel}
        countLabel={`${assignedOptions.length} assigned`}
        options={assignedOptions}
        emptyMessage={assignedEmptyMessage}
        selected={selectedAssigned}
        onToggle={toggle(setSelectedAssigned)}
        isDisabled={isDisabled}
      />
    </StyledTwoColumnSelect>
  )
}

export default TwoColumnSelect
