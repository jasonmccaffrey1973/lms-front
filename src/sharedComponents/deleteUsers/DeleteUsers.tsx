import Button from "../Button/Button";
import Dialog from "../dialog/Dialog";
import Render from "../Render";
import SVGIcon from "../SVG/SVGIcon";
import StyledDeleteUsersModal from "./deleteUsers.styles";
import type { DeleteUserListItemProps, DeleteUsersProps } from "./deleteUsers.types";
import useDeleteUsers from "./useDeleteUsers";

const DeleteUserListItem = ({ user, removeFromDeleteList }: DeleteUserListItemProps) => {
  const { id, firstName, lastName , email } = user;

  const name = [firstName, lastName].filter(Boolean).join(" ");

  return (
    <li>
      <Button
        type="button"
        color="success"
        onClick={() => removeFromDeleteList(id)}
        aria-label={`Keep user ${name}`}
      >
        <SVGIcon icon="undo" />
        Keep User
      </Button>
      <span className="user-name">{name}</span>
      {email && <span className="user-email">({email})</span>}
    </li>
  );
};

const DeleteUsersDialog = ({ dialogRef, controls, users, onDelete }: DeleteUsersProps) => {
  const { deleteButtonDisabled, handleDelete, deleteList, removeFromDeleteList } = useDeleteUsers({
    users,
    onDelete,
    controls,
  });
  const { closeDialog } = controls;
  const userCountLabel = `${deleteList.length} user${deleteList.length === 1 ? "" : "s"}`;

  return (
    <Dialog
      title={`Delete ${userCountLabel}`}
      dialogRef={dialogRef}
      controls={controls}
      footerButtons={[
        { label: "Cancel", onClick: closeDialog, color: "primary", type: "button" },
        {
          label: `Delete ${userCountLabel}`,
          onClick: handleDelete,
          color: "danger",
          disabled: deleteButtonDisabled,
          type: "button",
        },
      ]}
    >
      <StyledDeleteUsersModal>
        <Render if={deleteList.length > 0}>
          <h2>Are you sure you want to delete the following {deleteList.length === 1 ? "user" : "users"}?</h2>
          <p className="delete-warning">This action cannot be undone.</p>
          {/* Future: check user activity (courses purchased, progress, etc.) and ask what to do with the data */}
          <ul>
            {deleteList.map((user) => (
              <DeleteUserListItem
                key={user.id}
                user={user}
                removeFromDeleteList={removeFromDeleteList}
              />
            ))}
          </ul>
        </Render>
      </StyledDeleteUsersModal>
    </Dialog>
  );
};

const DeleteUsers = (props: DeleteUsersProps) => (
  <DeleteUsersDialog
    key={props.controls.isDialogOpen ? "open" : "closed"}
    {...props}
  />
);

export default DeleteUsers;
