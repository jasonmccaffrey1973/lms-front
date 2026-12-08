import { useNavigate } from "react-router-dom"
import DataGrid from "../../sharedComponents/DataGrid/DataGrid"
import type { UserDataGridRow } from "./adminUsers.types"
import DeleteUsers from "../../sharedComponents/deleteUsers/DeleteUsers"
import useAdminUsers from "./useAdminUsers"

const AdminUsers = () => {
  const navigate = useNavigate()
  const {
    fetchPage,
    fetchFacetOptions,
    columns,
    footerActions,
    refreshKey,
    deleteDialogRef,
    deleteDialogControls,
    usersToDelete,
    deleteUsers,
  } = useAdminUsers()

  return (
    <>
      <DataGrid<UserDataGridRow>
        title="Users"
        emptyMessage="No users found."
        initialData={[]}
        fetchPage={fetchPage}
        fetchFacetOptions={fetchFacetOptions}
        filterableFields={[]}
        onNewRecord={() => navigate("/admin/user/new")}
        columns={columns}
        selectionMode="multiple"
        enableColumnVisibilityToggle
        footerActions={footerActions}
        refreshKey={refreshKey}
      />
      <DeleteUsers
        dialogRef={deleteDialogRef}
        controls={deleteDialogControls}
        users={usersToDelete}
        onDelete={deleteUsers}
      />
    </>
  )
}

export default AdminUsers
