import capitalizeWord from "../../../../helperFunctions/capitalizeWord"
import Button from "../../../Button/Button"
import Render from "../../../Render"
import SVGIcon from "../../../SVG/SVGIcon"
import { StyledFilterFacet } from "./filterFacet.styles"
import type { FilterFacetProps } from "./filterFacet.types"
import useFilterFacet from "./useFilterFacet"

const FilterFacet = ({ field, label, filters, setFieldFilter, search, prefetchFacetOptions, fetchFacetOptions }: FilterFacetProps) => {
  const {
    options,
    searchValue,
    handleSearchChange,
    isOptionSelected,
    toggleOption,
    getOptionAction,
    toggleFacetOpen,
    isFacetOpen,
    hasMore,
    optionsListRef,
    loadMoreSentinelRef,
    clearAllFilters,
    hasSelectedOptions,
  } = useFilterFacet({ field, label, filters, setFieldFilter, search, prefetchFacetOptions, fetchFacetOptions })
  const displayName = label || capitalizeWord(field)
  return (
    <StyledFilterFacet>
      <Button
        className="facet-header"
        type="button"
        color="transparent"
        onClick={toggleFacetOpen}
        aria-controls={`facet-body-${field}`}
        aria-expanded={isFacetOpen}
      >
        <h2 className="facet-title">{displayName}</h2>
        <span className="icon-wrapper"><SVGIcon icon="chevronDown" /></span>
      </Button>
      <div className="facet-body" aria-expanded={isFacetOpen} id={`facet-body-${field}`}>
        <div className="facet-body-inner">
          <div className="facet-search-wrapper">
            <label className="svg-wrapper" htmlFor={`facet-search-${field}`}>
              <SVGIcon icon="search" />
            </label>
            <input
              type="search"
              placeholder={`Search ${displayName} Options...`}
              id={`facet-search-${field}`}
              value={searchValue}
              onChange={handleSearchChange}
            />
          </div>
          <ul className="facet-options-wrapper" ref={optionsListRef}>
            {options.map((option) => {
              const selected = isOptionSelected(option)
              const optionAction = getOptionAction(option)
              return (
                <li key={option.value}>
                  <Button
                    type="button"
                    color="transparent"
                    onClick={() => toggleOption(option)}
                    className="facet-option-wrapper-btn"
                    role="checkbox"
                    aria-checked={selected}
                  >
                    <span className="selected-icon-wrapper"><SVGIcon icon={selected ? "checkMark" : "empty"} /></span>
                    <span className="label-wrapper">
                      {option.label}
                      {option.count !== undefined ? <span className="facet-option-count">{option.count}</span> : null}
                    </span>
                  </Button>
                  <Button
                    type="button"
                    color="transparent"
                    className="facet-option-button"
                    onClick={optionAction.action}
                    aria-label={`${optionAction.label} ${option.label}`}
                  >
                    {optionAction.label}
                  </Button>
                </li>
              )
            })}
            {hasMore ? <li ref={loadMoreSentinelRef} className="facet-load-sentinel" aria-hidden="true" /> : null}
          </ul>
        </div>
      </div>
      <div className="facet-footer">
        <Render if={isFacetOpen && hasSelectedOptions}>
          <Button type="button" className="facet-reset-button" color="primary" onClick={clearAllFilters}>
            Reset
          </Button>
        </Render>
      </div>
    </StyledFilterFacet>
  )
}

export default FilterFacet
