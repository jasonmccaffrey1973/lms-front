import { useNavigate } from "react-router-dom"
import DataGrid from "../../sharedComponents/DataGrid/DataGrid"
import type { UserDataGridRow } from "./adminUsers.types"
import useAdminUsers from "./useAdminUsers"

const AdminUsers = () => {
  const navigate = useNavigate()
  const { fetchPage, fetchFacetOptions, columns, footerActions } = useAdminUsers()
  
  return (
    <DataGrid<UserDataGridRow>
      title="Users"
      initialData={[]}
      fetchPage={fetchPage}
      fetchFacetOptions={fetchFacetOptions}
      filterableFields={[]}
      onNewRecord={() => navigate("/admin/user/new")}
      columns={columns}
      selectionMode="multiple"
      enableColumnVisibilityToggle
      footerActions={footerActions}
    />
  )
}

export default AdminUsers
