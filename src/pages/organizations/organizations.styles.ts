import styled from "styled-components"

const StyledOrganizationsWrapper = styled.div`
    display: grid;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
        "org-header"
        "org-content"
        "org-footer";
    block-size: 100%;
    inline-size: 100%;
    
    .organizations-header {
        --_grid-column-width: 19rem;
        grid-area: org-header;
        display: grid;
        grid-template-columns: var(--_grid-column-width) 1fr var(--_grid-column-width);
        grid-template-areas:
            "org-header-title org-header-select org-header-add";
        block-size: 100%;
        inline-size: 100%;
        align-items: center;
        gap: 1rem;
        padding: 0.5rem;

        & > * {
            display: flex;
        }
        
        .organizations-header-left {
            grid-area: org-header-title;
            justify-content: flex-start;
        }
        
        .organizations-center {
            grid-area: org-header-select;
            justify-content: center;

            .select-container {
                inline-size: 100%;
                max-inline-size: 19rem;                
            }
        
        }
        
        .organizations-right {
            grid-area: org-header-add;
            justify-content: flex-end;
        }


        .organizations-add-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding-block: 0;
            padding-inline-end: 1.25rem;
        }

        .svg-wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
            border-inline-end: 1px solid hsl(from currentColor h s l / 0.33);
            margin-inline-end: 0.75rem;
            padding-block: 0.5rem;
            padding-inline-end: 0.5rem;


            svg {
                block-size: 1.25rem;
                aspect-ratio: 1 / 1;
            }
        }
        
    }

    .organizations-content {
        grid-area: org-content;
    }
    .organizations-footer {
        grid-area: org-footer;
    }
`

export { StyledOrganizationsWrapper }