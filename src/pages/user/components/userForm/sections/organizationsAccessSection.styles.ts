import styled from "styled-components"

const StyledOrganizationsAccess = styled.div`
    grid-column: 1 / -1;
    display: grid;
    gap: 2rem;

    .organizations-access__org {
        display: grid;
        gap: 0.25rem;
        max-inline-size: 28rem;
    }

    .organizations-access__membership-count {
        margin: 0;
        color: hsl(from currentColor h s l / 0.6);
        font-size: 0.875rem;
    }

    .organizations-access__roles {
        display: grid;
        gap: 0.5rem;
    }

    .organizations-access__roles h3,
    .organizations-access__permissions h3 {
        margin: 0;
        font-size: 1.125rem;
        font-weight: 600;
    }

    .organizations-access__roles-help,
    .organizations-access__permissions-help {
        margin: 0;
        color: hsl(from currentColor h s l / 0.7);
        font-size: 0.9375rem;
    }

    .organizations-access__error {
        margin: 0;
        color: hsl(0 72% 51%);
    }

    .organizations-access__permissions {
        display: grid;
        gap: 0.5rem;
        border-block-start: 1px solid hsl(from currentColor h s l / 0.15);
        padding-block-start: 1.5rem;
    }

    .organizations-access__permissions-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }

    .organizations-access__permissions-summary {
        display: grid;
        gap: 0.75rem;
        margin: 0.5rem 0 0;
    }

    .organizations-access__permissions-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }

    .organizations-access__permissions-row dt {
        font-weight: 500;
    }

    .organizations-access__permissions-row dd {
        margin: 0;
        font-variant-numeric: tabular-nums;
    }

    .select-container > div > input[role="combobox"] {
        padding: 0.5rem;
        padding-inline-end: 1.75rem;
        font-size: 1rem;
        line-height: var(--line-block-size-normal);
        background-color: var(--user-form-field-bg);
        color: inherit;
    }

    .select-container  ul[role="listbox"] {
        border: 1px solid var(--clr-primary);
        border-block-start: 1px solid var(--user-form-field-bg);
        margin-block-start: -1px;
        max-block-size: calc(7.75rem) !important;
        li {

            &:hover, &:focus-visible, &.is-active {
                color: var(--editor-text);
            }
        }
    }

    .select-container > div > input[role="combobox"]:disabled {
        background-color: var(--user-form-field-bg);
        color: inherit;
        opacity: 1;
        -webkit-text-fill-color: currentColor;
    }
`

export { StyledOrganizationsAccess }
