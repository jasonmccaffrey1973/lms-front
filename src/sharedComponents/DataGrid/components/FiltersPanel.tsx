import Button from "../../Button/Button"
import Render from "../../Render"
import SVGIcon from "../../SVG/SVGIcon"
import type { DataGridFetchFacetOptions, DataGridFilter, DataGridFilterFieldConfig } from "../dataGrid.types"
import FilterFacet from "./FilterFacet/FilterFacet"

type FiltersPanelProps = {
  fields: DataGridFilterFieldConfig[]
  filters: DataGridFilter[]
  setFieldFilter: (field: string, selection: Omit<DataGridFilter, "field"> | null) => void
  search: string
  prefetchFacetOptions: boolean
  fetchFacetOptions?: DataGridFetchFacetOptions
  closeRightSideBar: () => void
}

const FiltersPanel = ({ fields, filters, setFieldFilter, search, prefetchFacetOptions, fetchFacetOptions, closeRightSideBar }: FiltersPanelProps) => {

  return (
    <section className="datagrid-filters-panel" aria-label="Data filters">
      <div className="filters-header">
        <h2>Filters</h2>
        <Button type="button" color="transparent" onClick={closeRightSideBar}
        >
          <SVGIcon icon="close" />
        </Button>
      </div>

      <div className="datagrid-filters-panel__fields">
        <Render if={fields.length > 0}>
          {fields.map(({ field, label }) => (
            <FilterFacet 
              key={field}
              field={field}
              label={label}
              filters={filters}
              setFieldFilter={setFieldFilter}
              search={search}
              prefetchFacetOptions={prefetchFacetOptions}
              fetchFacetOptions={fetchFacetOptions}
            />
          ))}
        </Render>
      </div>
    </section> 
  )
}

export default FiltersPanel
