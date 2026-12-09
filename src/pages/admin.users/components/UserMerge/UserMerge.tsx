import Button from "../../../../sharedComponents/Button/Button"
import Search from "../../../../sharedComponents/DataGrid/components/DataGridHeader/Search/Search"
import Render from "../../../../sharedComponents/Render"
import SVGIcon from "../../../../sharedComponents/SVG/SVGIcon"
import { MERGE_CATEGORY_LABELS } from "./userMerge.constants"
import StyledUserMerge from "./userMerge.styles"
import type { MergeFieldCategory } from "./userMerge.types"
import useUserMerge from "./useUserMerge"

const CATEGORY_ORDER: MergeFieldCategory[] = ["identity", "profile", "account", "notes", "roles"]

const UserMerge = () => {
  const {
    selectedUsers,
    candidates,
    loading,
    loadError,
    primaryUserId,
    setPrimaryUserId,
    visibleComparisons,
    conflictCount,
    showConflictsOnly,
    setShowConflictsOnly,
    expandedCategories,
    toggleCategory,
    resolutions,
    setFieldResolution,
    isMerging,
    mergeError,
    addUserSearch,
    setAddUserSearch,
    searchResults,
    isSearchingUsers,
    addCandidateUser,
    removeCandidateUser,
    handleMerge,
    handleCancel,
  } = useUserMerge()

  return (
    <StyledUserMerge>
        <div className="merge-header">
            <div className="merge-header-left">
            <h1>Merge Users</h1>
            <p>
                Comparing {selectedUsers.length} users &bull; {conflictCount} inconsistenc
                {conflictCount === 1 ? "y" : "ies"} detected
            </p>
            </div>

            <div className="merge-header-search-wrapper">
            <span className="merge-search-label">Add user to merge</span>
            <form className="merge-search-form" role="search" onSubmit={(event) => event.preventDefault()}>
                <Search searchValue={addUserSearch} handleSearch={setAddUserSearch} />
            </form>
            <Render if={addUserSearch.trim().length > 0}>
                <div className="merge-search-results" role="listbox" aria-label="Matching users to add">
                {isSearchingUsers && <p className="search-status">Searching...</p>}
                {!isSearchingUsers && searchResults.length === 0 && (
                    <p className="search-status">No matching users found.</p>
                )}
                {!isSearchingUsers &&
                    searchResults.map((userRow) => (
                    <Button
                        key={userRow.id}
                        type="button"
                        color="transparent"
                        className="search-result-item"
                        onClick={() => addCandidateUser(userRow)}
                    >
                        <span>{userRow.name}</span>
                        <small>{userRow.email}</small>
                    </Button>
                    ))}
                </div>
            </Render>
            </div>

            <div className="merge-header-right">
            <Render if={!loading && !loadError && candidates.length >= 2}>
                <label className="conflict-filter-toggle">
                <input
                    type="checkbox"
                    checked={showConflictsOnly}
                    onChange={(event) => setShowConflictsOnly(event.target.checked)}
                />
                Show inconsistencies only ({conflictCount})
                </label>
            </Render>
            </div>
        </div>
        <div className="merge-body">
            <Render if={loading && selectedUsers.length > 1 && selectedUsers.length < 9}>
                <div className="merge-center">
                    <p role="status">Loading user details...</p>
                </div>
            </Render>

            <Render if={Boolean(loadError)}>
                <p role="alert" className="merge-error">{loadError}</p>
            </Render>          
            
            <Render if={selectedUsers.length < 2}>    
                <div className="merge-center">
                    <p role="alert" className="merge-error">You must select at least 2 users to merge.</p>
                    <Button type="button" color="transparent" onClick={handleCancel}>
                        Back to Users
                    </Button>
                </div>
            </Render>

            <Render if={selectedUsers.length >= 9}>
                <div className="merge-center">
                    <p role="alert" className="merge-error">You can only merge up to 8 users at a time.</p>
                    <Button type="button" color="transparent" onClick={handleCancel}>
                        Back to Users
                    </Button>
                </div>
            </Render>

            <Render if={selectedUsers.length > 1 && selectedUsers.length < 9}>
                <Render if={!loading && !loadError && candidates.length >= 2}>
                    <div className="merge-accordion-wrapper">
                    <div className="merge-controls">
                    <div className="primary-user-selector">
                        <span className="control-label">Remaining Account:</span>
                        {candidates.map((candidate) => (
                        <div key={candidate.user.id} className="surviving-account-chip">
                            <Button
                            type="button"
                            color="transparent"
                            className="option-button"
                            aria-pressed={primaryUserId === candidate.user.id}
                            onClick={() => setPrimaryUserId(candidate.user.id)}
                            >
                            <span>{candidate.user.givenName} {candidate.user.familyName}</span>
                            <small>{candidate.user.email}</small>
                            </Button>
                            <Button
                            type="button"
                            color="transparent"
                            className="remove-candidate-button"
                            aria-label={`Remove ${candidate.user.givenName} ${candidate.user.familyName} from merge`}
                            title={`Remove ${candidate.user.givenName} ${candidate.user.familyName} from merge`}
                            onClick={() => removeCandidateUser(candidate.user.id)}
                            >
                            <SVGIcon icon="close" />
                            </Button>
                        </div>
                        ))}
                    </div>
                    </div>

                    <div className="merge-sections">
                    {CATEGORY_ORDER.map((category) => {
                        const categoryItems = visibleComparisons.filter((item) => item.field.category === category)
                        if (categoryItems.length === 0) return null
                        const isExpanded = expandedCategories.has(category)
                        const categoryConflicts = categoryItems.filter((item) => item.hasConflict).length
                        const contentId = `user-merge-section-${category}`

                        return (
                        <article key={category} className="merge-accordion" data-expanded={isExpanded}>
                            <header>
                            <Button
                                type="button"
                                color="transparent"
                                className="accordion-trigger"
                                onClick={() => toggleCategory(category)}
                                aria-expanded={isExpanded}
                                aria-controls={contentId}
                            >
                                <span className="chevron-icon" aria-hidden="true">
                                <SVGIcon icon="chevronRight" />
                                </span>
                                <h2 className="accordion-title">{MERGE_CATEGORY_LABELS[category]}</h2>
                                <Render if={categoryConflicts > 0}>
                                <span className="conflict-badge">
                                    {categoryConflicts} conflict{categoryConflicts === 1 ? "" : "s"}
                                </span>
                                </Render>
                            </Button>
                            </header>

                            <div
                            id={contentId}
                            className="accordion-content"
                            aria-expanded={isExpanded}
                            aria-hidden={!isExpanded}
                            >
                            <div className="accordion-body">
                                {categoryItems.map((comparison) => {
                                const selectedChoice = resolutions[comparison.field.key] ?? comparison.defaultSource

                                return (
                                    <div
                                    key={comparison.field.key}
                                    className="comparison-row"
                                    data-conflict={comparison.hasConflict}
                                    >
                                    <div className="comparison-label">
                                        <span>{comparison.field.label}</span>
                                        <Render if={comparison.hasConflict}>
                                        <span className="conflict-badge">Inconsistency</span>
                                        </Render>
                                    </div>
                                    <div className="comparison-options">
                                        {candidates.map((candidate) => (
                                        <Button
                                            key={candidate.user.id}
                                            type="button"
                                            color="transparent"
                                            className="option-button"
                                            aria-pressed={selectedChoice === candidate.user.id}
                                            onClick={() => setFieldResolution(comparison.field.key, candidate.user.id)}
                                        >
                                            <small>{candidate.user.givenName} {candidate.user.familyName}</small>
                                            <span>{comparison.displayByUserId[candidate.user.id]}</span>
                                        </Button>
                                        ))}
                                        <Render if={Boolean(comparison.field.supportsCombine)}>
                                        <Button
                                            type="button"
                                            color="transparent"
                                            className="option-button"
                                            aria-pressed={selectedChoice === "combine"}
                                            onClick={() => setFieldResolution(comparison.field.key, "combine")}
                                        >
                                            <small>All selected</small>
                                            <span>Combine values</span>
                                        </Button>
                                        </Render>
                                    </div>
                                    </div>
                                )
                                })}
                            </div>
                            </div>
                        </article>
                        )
                    })}

                    <div className="future-activity-stub">
                        <h2>Purchases, Courses &amp; Progress</h2>
                        <p>
                        Checking user purchases, enrolled courses, and course progress will be added here in a
                        future update.
                        </p>
                    </div>
                    </div>

                    {mergeError && <p role="alert" className="merge-error">{mergeError}</p>}
                    </div>

                </Render>
            </Render>
        </div>
        <div className="merge-footer">
            <Button type="button" color="danger" onClick={handleCancel} disabled={isMerging}> Cancel</Button>
            <Button type="button" color="success" onClick={handleMerge} disabled={isMerging}> {isMerging ? "Merging..." : "Merge Users"} </Button>
        </div>
    </StyledUserMerge>
  )      
}

export default UserMerge
