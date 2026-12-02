import type { User } from "../../../../../queries/useUsersQueries"

type ActivityAuditSectionProps = {
  user: User | null
}

const ActivityAuditSection = ({ user }: ActivityAuditSectionProps) => {
  if (!user?.activities.length) {
    return <p className="grid-state">No activity records found for this user.</p>
  }

  return (
    <div className="add-user-form">
      {user.activities.map((activity) => (
        <div key={activity.id} className="form-group form-group-email">
          <label>{activity.activity_type}</label>
          <input
            readOnly
            value={`${activity.created_at} | ${activity.method ?? "N/A"} ${activity.path ?? ""} | status ${activity.response_status ?? "N/A"}`}
          />
        </div>
      ))}
    </div>
  )
}

export default ActivityAuditSection

