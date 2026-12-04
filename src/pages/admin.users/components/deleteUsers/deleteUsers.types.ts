import type { dialogComponentProps } from "../../../../sharedComponents/dialog/dialog.types";
import type { UserDataGridRow } from "../../adminUsers.types";

interface DeleteUsersProps {
  dialogRef: dialogComponentProps["dialogRef"];
  controls: dialogComponentProps["controls"];
  users: UserDataGridRow[];
  onDelete: (ids: UserDataGridRow["id"][]) => void | Promise<void>;
}

interface DeleteUserListItemProps {
  user: UserDataGridRow;
  removeFromDeleteList: (id: UserDataGridRow["id"]) => void;
}

interface UseDeleteUsersProps {
  users: UserDataGridRow[];
  onDelete: (ids: UserDataGridRow["id"][]) => void | Promise<void>;
  controls: { isDialogOpen: boolean; closeDialog: () => void };
}

export type { DeleteUsersProps, DeleteUserListItemProps, UseDeleteUsersProps };
