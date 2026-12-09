import Button from "../../sharedComponents/Button/Button"
import Select from "../../sharedComponents/select/Select"
import SVGIcon from "../../sharedComponents/SVG/SVGIcon"
import { StyledOrganizationsWrapper } from "./organizations.styles"
import useOrganizations from "./useOrganizations"

const Organizations = () => {
    const { organizations, selectedOrganization, setSelectedOrganization } = useOrganizations()
  return (
  <StyledOrganizationsWrapper>
    <div className="organizations-header">
        <div className="organizations-header-left">
            <h1 className="organizations-header-title">{selectedOrganization ?? 'Organizations'}</h1>
        </div>

        <div className="organizations-center">
            <Select
            options={organizations}
            placeholder="Select an organization"
            onChange={(selectedOption) => {
                setSelectedOrganization(selectedOption)
                console.log(selectedOption)
            }}
            value={selectedOrganization ?? ''}
            className="organizations-select"

            />
        </div>
    
        <div className="organizations-right">
            <Button className="organizations-add-button">
                <span className="svg-wrapper"><SVGIcon icon="plus" /></span>
                Add Organization
            </Button>
        </div>

    </div>
    <div className="organizations-content"></div>
    <div className="organizations-footer"></div>
  </StyledOrganizationsWrapper>
  )
}

export default Organizations