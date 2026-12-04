import type { User } from "../../../../../queries/useUsersQueries"
import UserActivity from "../../userActivity/UserActivity"

type ActivityAuditSectionProps = {
  user: User | null
}

const ActivityAuditSection = ({ user }: ActivityAuditSectionProps) => {
  return (
    <div className="add-user-form">
      <div className="form-group form-group-email">
        <UserActivity activities={user?.activities ?? []} />
      </div>
    </div>
  )
}

export default ActivityAuditSection