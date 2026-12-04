import Input from "../../../../../sharedComponents/input/Input"
import SVGIcon from "../../../../../sharedComponents/SVG/SVGIcon"
import type { UserActivityHeaderProps } from "../userActivity.types"

const UserActivityHeader = ({ searchValue, onSearchChange }: UserActivityHeaderProps) => {
  return (
    <div className="user-activity-header">
      <form className="user-activity-search-form" role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="user-activity-search" className="user-activity-search-icon" aria-hidden="true">
          <SVGIcon icon="search" />
        </label>
        <Input
          className="user-activity-search-input"
          id="user-activity-search"
          type="search"
          placeholder="Search activity log..."
          value={searchValue}
          onChange={onSearchChange}
          aria-label="Search activity log"
        />
      </form>
    </div>
  )
}

export default UserActivityHeader