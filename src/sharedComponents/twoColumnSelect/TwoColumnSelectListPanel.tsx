import type { TwoColumnSelectOption } from "./twoColumnSelect.types"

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

const TwoColumnSelectListPanel = ({ idPrefix, label, countLabel, options, emptyMessage, selected, onToggle, isDisabled }: ListPanelProps) => {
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

export default TwoColumnSelectListPanel
