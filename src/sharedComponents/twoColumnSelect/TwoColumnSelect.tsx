import { useState } from "react"
import Button from "../Button/Button"
import SVGIcon from "../SVG/SVGIcon"
import { StyledTwoColumnSelect } from "./twoColumnSelect.styles"
import type { TwoColumnSelectOption, TwoColumnSelectProps } from "./twoColumnSelect.types"

type ListPanelProps = {
  idPrefix: string
  label: string
  countLabel: string
  options: TwoColumnSelectOption[]
  emptyMessage: string
  selected: Set<string>
  onToggle: (value: string) => void
  isDisabled: boolean
}

const ListPanel = ({ idPrefix, label, countLabel, options, emptyMessage, selected, onToggle, isDisabled }: ListPanelProps) => {
  const listId = `${idPrefix}-list`

  return (
    <div className="two-column-select__panel">
      <div className="two-column-select__panel-header">
        <h3 className="two-column-select__panel-title">{label}</h3>
        <span className="two-column-select__panel-count">{countLabel}</span>
      </div>
      {options.length > 0 ? (
        <ul
          id={listId}
          className="two-column-select__list"
          role="listbox"
          aria-multiselectable="true"
          aria-label={label}
        >
          {options.map((option) => {
            const isSelected = selected.has(option.value)
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                aria-disabled={isDisabled}
                className={`two-column-select__option${isSelected ? " is-selected" : ""}`}
                tabIndex={isDisabled ? -1 : 0}
                onClick={() => {
                  if (!isDisabled) onToggle(option.value)
                }}
                onKeyDown={(event) => {
                  if (isDisabled) return
                  if (event.key === " " || event.key === "Enter") {
                    event.preventDefault()
                    onToggle(option.value)
                  }
                }}
              >
                {option.label}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="two-column-select__empty">{emptyMessage}</p>
      )}
    </div>
  )
}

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
  const [selectedAvailable, setSelectedAvailable] = useState<Set<string>>(new Set())
  const [selectedAssigned, setSelectedAssigned] = useState<Set<string>>(new Set())

  const toggle = (setter: React.Dispatch<React.SetStateAction<Set<string>>>) => (value: string) => {
    setter((previous) => {
      const next = new Set(previous)
      if (next.has(value)) next.delete(value)
      else next.add(value)
      return next
    })
  }

  const canAdd = !isDisabled && !addDisabled && selectedAvailable.size > 0 && Boolean(onAdd)
  const canRemove = !isDisabled && !removeDisabled && selectedAssigned.size > 0 && Boolean(onRemove)

  const handleAdd = async () => {
    if (!canAdd || !onAdd) return
    const values = [...selectedAvailable]
    await onAdd(values)
    setSelectedAvailable(new Set())
  }

  const handleRemove = async () => {
    if (!canRemove || !onRemove) return
    const values = [...selectedAssigned]
    await onRemove(values)
    setSelectedAssigned(new Set())
  }

  return (
    <StyledTwoColumnSelect className={["two-column-select", className].filter(Boolean).join(" ")}>
      <ListPanel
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

      <ListPanel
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
