import type { dialogComponentProps } from "../dialog/dialog.types";

type DeleteUser = {
  id: string
  firstName?: string
  lastName?: string
  email: string
}

interface DeleteUsersProps {
  dialogRef: dialogComponentProps["dialogRef"];
  controls: dialogComponentProps["controls"];
  users: DeleteUser[];
  onDelete: (ids: DeleteUser["id"][]) => void | Promise<void>;
}

interface DeleteUserListItemProps {
  user: DeleteUser;
  removeFromDeleteList: (id: DeleteUser["id"]) => void;
}

interface UseDeleteUsersProps {
  users: DeleteUser[];
  onDelete: (ids: DeleteUser["id"][]) => void | Promise<void>;
  controls: { isDialogOpen: boolean; closeDialog: () => void };
}

export type { DeleteUsersProps, DeleteUserListItemProps, UseDeleteUsersProps };
