import { useEffect, useState } from "react"
import type { UserMeta } from "../../../../../queries/useUsersQueries"
import useUserMetaValue from "./useUserMetaValue"

const ADMIN_NOTES_KEY = "admin.notes"

type UseAdminNotesSectionProps = {
  userMeta: UserMeta[]
}

const useAdminNotesSection = ({ userMeta }: UseAdminNotesSectionProps) => {
  const savedNotes = useUserMetaValue(userMeta, ADMIN_NOTES_KEY, "")
  const [notes, setNotes] = useState(savedNotes)

  useEffect(() => setNotes(savedNotes), [savedNotes])

  return {
    notes,
    setNotes,
  }
}

export default useAdminNotesSection

