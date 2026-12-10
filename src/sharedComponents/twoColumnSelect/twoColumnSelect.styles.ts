import styled from "styled-components"

const StyledTwoColumnSelect = styled.div`
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas:
        "available actions assigned";
    align-items: start;
    gap: 1.5rem;

    .two-column-select__panel {
        display: grid;
        gap: 0.5rem;
        min-inline-size: 0;
    }

    .two-column-select__panel-header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.5rem;
    }

    .two-column-select__panel-title {
        margin: 0;
        font-size: 1rem;
        font-weight: 600;
    }

    .two-column-select__panel-count {
        color: hsl(from currentColor h s l / 0.6);
        font-size: 0.875rem;
    }

    .two-column-select__list {
        display: grid;
        gap: 0.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .two-column-select__option {
        padding: 0.75rem 1rem;
        border: 1px solid hsl(from currentColor h s l / 0.25);
        border-radius: 0.375rem;
        background: transparent;
        cursor: pointer;
        user-select: none;

        &:hover {
            border-color: hsl(from currentColor h s l / 0.5);
        }

        &:focus-visible {
            outline: 2px solid hsl(213 94% 68%);
            outline-offset: 1px;
        }

        &.is-selected {
            border-color: hsl(213 94% 68%);
            background: hsl(213 94% 96%);
        }
    }

    .two-column-select__empty {
        padding: 0.75rem 1rem;
        border: 1px dashed hsl(from currentColor h s l / 0.25);
        border-radius: 0.375rem;
        color: hsl(from currentColor h s l / 0.6);
        margin: 0;
    }

    .two-column-select__actions {
        display: grid;
        gap: 0.5rem;
        align-self: end;
        justify-items: stretch;
        padding-block-end: 0.25rem;

        button {
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }

    .two-column-select__action-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        block-size: 100%;


        svg {
            aspect-ratio: 1 / 1;
            block-size: 1.25rem;
            fill: currentColor;
        }
    }

    .two-column-select__actions button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`

export { StyledTwoColumnSelect }
