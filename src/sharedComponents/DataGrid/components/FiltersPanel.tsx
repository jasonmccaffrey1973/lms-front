import Render from "../../Render"
import type { DataGridFetchFacetOptions, DataGridFilter } from "../dataGrid.types"
import FilterFacet from "./FilterFacet/FilterFacet"

type FiltersPanelProps = {
  fields: string[]
  filters: DataGridFilter[]
  setFieldFilters: (field: string, values: string[]) => void
  search: string
  prefetchFacetOptions: boolean
  fetchFacetOptions?: DataGridFetchFacetOptions
}

const FiltersPanel = ({ fields, filters, setFieldFilters, search, prefetchFacetOptions, fetchFacetOptions }: FiltersPanelProps) => {

  return (
    <section className="datagrid-filters-panel" aria-label="Data filters">
      <h2>Filters</h2>
      <div className="datagrid-filters-panel__fields">
        <Render if={fields.length > 0}>
          {fields.map((field) => (
            <FilterFacet 
              key={field}
              name={field}
              filters={filters}
              setFieldFilters={setFieldFilters}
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
