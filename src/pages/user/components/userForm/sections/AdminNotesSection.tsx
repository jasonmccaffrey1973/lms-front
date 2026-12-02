import type { UserMeta } from "../../../../../queries/useUsersQueries"
import useAdminNotesSection from "../hooks/useAdminNotesSection"

type AdminNotesSectionProps = {
  userMeta: UserMeta[]
  isViewMode: boolean
}

const AdminNotesSection = ({ userMeta, isViewMode }: AdminNotesSectionProps) => {
  const { notes, setNotes } = useAdminNotesSection({ userMeta })

  return (
    <div className="add-user-form">
      <div className="form-group form-group-email">
        <label htmlFor="admin-notes">Admin notes</label>
        <textarea
          id="admin-notes"
          name="admin_notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          readOnly={isViewMode}
          rows={8}
        />
      </div>
    </div>
  )
}

export default AdminNotesSection

