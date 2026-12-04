import { useState } from "react";
import type { UserDataGridRow } from "../../adminUsers.types";
import type { UseDeleteUsersProps } from "./deleteUsers.types";

const useDeleteUsers = ({ users, onDelete, controls }: UseDeleteUsersProps) => {
  const [deleteButtonDisabled, setDeleteButtonDisabled] = useState(false);
  const [deleteList, setDeleteList] = useState(users);
  const { closeDialog } = controls;

  const handleDelete = async () => {
    if (deleteList.length === 0) {
      closeDialog();
      return;
    }

    setDeleteButtonDisabled(true);
    try {
      await onDelete(deleteList.map((user) => user.id));
      setDeleteList([]);
      closeDialog();
    } finally {
      setDeleteButtonDisabled(false);
    }
  };

  const removeFromDeleteList = (id: UserDataGridRow["id"]) => {
    const nextList = deleteList.filter((user) => user.id !== id);
    setDeleteList(nextList);
    if (nextList.length === 0) {
      closeDialog();
    }
  };

  return {
    deleteButtonDisabled: deleteButtonDisabled || deleteList.length === 0,
    handleDelete,
    deleteList,
    removeFromDeleteList,
  };
};

export default useDeleteUsers;
