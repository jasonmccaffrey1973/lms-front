import styled from "styled-components"

const StyledTwoColumnSelect = styled.div`
--_form-element-background: light-dark(var(--clr-background-light), var(--editor-surface));
--_two-column-height: 14rem;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas:
        "available actions assigned";
    gap: 1.5rem;
    min-block-size: var(--_two-column-height);

    .two-column-select__panel {
        display: grid;
        grid-template-rows: auto 1fr;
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
        background: var(--_form-element-background);
        margin: 0;
        padding: 0.25rem 0.125rem;
        list-style: none;
        overflow-y: auto;
        border: 1px solid hsl(from currentColor h s l / 0.25);
        border-radius: 0.375rem;
        overflow: hidden;
        max-height: calc(var(--_two-column-height) * 3/2);
        overflow-y: auto;

    }

    .two-column-select__option {
        padding: 0.75rem 1rem;
        background: transparent;
        cursor: pointer;
        user-select: none;
        block-size: fit-content;
        border: 1px solid transparent;
        transition: background-color 250ms ease, border-color 250ms ease;

        &:hover, &:focus-visible {
            background-color: hsl(from currentColor h s l / 0.1);
            border-color: hsl(from var(--clr-primary) h s l / 0.9);
            outline: none;
        }

        &.is-selected {
            background-color: hsl(from var(--clr-primary) h s l / 0.75);
            color: var(--clr-text-light);
        }
    }

    .two-column-select__empty {
        background: var(--_form-element-background);
        padding: 0.75rem 1rem;
        border: 1px dashed hsl(from currentColor h s l / 0.25);
        border-radius: 0.375rem;
        color: hsl(from currentColor h s l / 0.6);
        margin: 0;
    }

    .two-column-select__actions {
        display: grid;
        gap: 0.5rem;
        align-self: center;
        justify-items: stretch;
        padding-block: 1.25rem 0.25rem;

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
        padding: 0.25rem;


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
