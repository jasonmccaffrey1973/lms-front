import Select from "../../../../sharedComponents/select/Select";
import SVGIcon from "../../../../sharedComponents/SVG/SVGIcon";
import { StyledRolesSearch } from "./rolesSearch.styles";
import useRolesSearch from "./useRolesSearch";

const RolesSearch = () => {

    const { searchTypeOptions, handleSearchTypeChange, searchType } = useRolesSearch();

    return (
        <StyledRolesSearch>
            <SVGIcon icon="search" />            
            <Select
                options={searchTypeOptions}
                label="Search Type"
                placeholder="Select search type"
                onChange={handleSearchTypeChange}
                value={searchType}
            />
            <input
                type="search"
                placeholder={`Search ${searchType}`}
            />
        </StyledRolesSearch>
    );
};

export default RolesSearch;