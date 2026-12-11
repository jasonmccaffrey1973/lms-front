import { useState } from "react";
import SEARCH_TYPES from "./rolesSearch.constants";

const useRolesSearch = () => {

    const [searchValue, setSearchValue] = useState("");
    const [searchType, setSearchType] = useState(SEARCH_TYPES.ROLE.NAME);

    const searchTypeOptions = Object.values(SEARCH_TYPES).map(type => ({
        label: type.NAME,
        value: type.NAME
    }));

    const handleSearchTypeChange = (value: string) => {
        setSearchType(value);
    };
    const handleSearchValueChange = (value: string) => {
        setSearchValue(value);
    };

    return {
        searchTypeOptions,
        searchType,
        searchValue,
        handleSearchTypeChange,
        handleSearchValueChange
    };
};

export default useRolesSearch;