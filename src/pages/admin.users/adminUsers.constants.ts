import type { DataGridColumn } from "../../sharedComponents/DataGrid/dataGrid.types"
import type { UserDataGridRow, UsersSortableField } from "./adminUsers.types"

type AdminUsersColumn = Omit<DataGridColumn<UserDataGridRow>, "sortable"> & {
    sortField?: UsersSortableField
}

const DATAGRID_COLUMNS: Record<string, AdminUsersColumn> = {
    userid: {
        key: "id",
        header: "ID",
        visible: false,
    },
    // name: {
    //     key: "name",
    //     header: "Name",
    //     sortField: "NAME",
    // },
    firstName: {
        key: "firstName",
        header: "First Name",
        sortField: "GIVEN_NAME",
    },
    lastName: {
        key: "lastName",
        header: "Last Name",
        sortField: "FAMILY_NAME",
        render: (row) => {
            const parts = row.name.trim().split(/\s+/)
            return parts.length > 1 ? parts[parts.length - 1] : row.name
        },
    },
    email: {
        key: "email",
        header: "Email",
        sortField: "EMAIL",
    },
    role: {
        key: "__typename",
        header: "Role",
    }
}

export { DATAGRID_COLUMNS }
