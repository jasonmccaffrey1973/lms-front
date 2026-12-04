import Button from "../../../../sharedComponents/Button/Button"
import formatDateTime from "../../../../helperFunctions/formatDateTime"
import UserActivityHeader from "./components/UserActivityHeader"
import { StyledUserActivity } from "./userActivity.styles"
import type { UserActivityProps } from "./userActivity.types"
import useUserActivity from "./useUserActivity"

const UserActivity = ({ activities }: UserActivityProps) => {
  const { searchValue, setSearchValue, selectedType, setSelectedType, filterOptions, filteredActivities, normalizeActivityType, toActivityLabel } =
    useUserActivity({ activities })

  if (!activities.length) {
    return <p className="grid-state">No activity records found for this user.</p>
  }

  return (
    <StyledUserActivity>
      <UserActivityHeader searchValue={searchValue} onSearchChange={setSearchValue} />
      <section className="user-activity-filters" aria-label="Filter activity log">
        <h3 className="user-activity-filters-title">Filter by Type</h3>
        <ul className="user-activity-filter-list">
          {filterOptions.map((option) => {
            const isSelected = option.value === selectedType

            return (
              <li key={option.value}>
                <Button
                  type="button"
                  color="transparent"
                  className="user-activity-filter-chip"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedType(option.value)}
                >
                  <span>{option.label}</span>
                  <span className="user-activity-filter-count" aria-hidden="true">
                    {option.count}
                  </span>
                </Button>
              </li>
            )
          })}
        </ul>
      </section>

      <ol className="user-activity-log-list" role="list" aria-label="User activity log">
        {filteredActivities.map((activity) => {
          const activityType = normalizeActivityType(activity.activity_type)
          const method = activity.method?.trim() || "N/A"
          const path = activity.path?.trim() || ""
          const routeName = activity.route_name?.trim() || "N/A"
          const status = activity.response_status?.toString() ?? "N/A"

          return (
            <li key={activity.id} className="user-activity-log-item" data-type={activityType}>
              <div className="user-activity-log-meta">
                <time dateTime={activity.created_at}>{formatDateTime(activity.created_at)}</time>
                <span className="user-activity-log-type">{toActivityLabel(activityType)}</span>
              </div>
              <p className="user-activity-log-summary">
                {method} {path}
              </p>
              <p className="user-activity-log-details">
                route {routeName} • status {status}
              </p>
            </li>
          )
        })}
      </ol>

      {!filteredActivities.length ? (
        <p className="user-activity-empty">No activity entries match the current filters.</p>
      ) : null}
    </StyledUserActivity>
  )
}

export default UserActivity