import styled from "styled-components"

const StyledAddUserPhoneWrapper = styled.div`

border: 1px solid var(--app-border);
background-color: hsl(from var(--user-form-field-bg) h s l / 0.6);
display: flex;
flex-direction: column;
padding: 0.66rem;

label {
    text-transform: uppercase;
}

.add-phone-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;

    .add-phone-title {
        margin: 0;
        text-transform: uppercase;
        font-size: 1rem;
    }
    
    .add-phone-button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0;
        padding-inline-end: 1rem;
    
        .svg-wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
            border-inline-end: 1px solid hsl( from currentColor h s l / 0.33);
            aspect-ratio: 1 / 1;
            block-size: 2.25rem;
        }
    }
}


.phone-numbers-wrapper {
   margin: 0;
   padding: 0;
   list-style: none;
   display: grid;
   gap: 0.5rem;
}

.phone-number {
    --phone-control-height: calc((1rem * var(--line-block-size-normal)) + 1rem);
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-areas: "type number actions";
    gap: 0.33rem;
    position: relative;
    
    & > .phone-type-select {
        grid-area: type;

        > div {
            --_font-size: 1rem;
            --_block-size: var(--phone-control-height);
            block-size: var(--phone-control-height);
        }
    }
    
    & > .phone-number-input {
        grid-area: number;
        
        > input {
            block-size: var(--phone-control-height);
            font-size: 1rem;
        }
    }

    .phone-number-actions {
        grid-area: actions;
        display: flex;
        align-items: end;
        justify-content: center;
        gap: 0.25rem;

        .action-tooltip {
            position: relative;
            display: inline-flex;

            &::after {
                content: attr(data-tooltip);
                position: absolute;
                inset-inline-end: 0;
                inset-block-end: calc(100% + 0.25rem);
                background-color: var(--app-surface-muted);
                border: 1px solid var(--app-border);
                border-radius: 0.25rem;
                color: var(--app-text);
                padding: 0.25rem 0.5rem;
                font-size: 0.75rem;
                white-space: nowrap;
                pointer-events: none;
                opacity: 0;
                transform: translateY(2px);
                transition: opacity 120ms ease-in-out, transform 120ms ease-in-out;
                z-index: 20;
            }

            &:hover::after,
            &:focus-within::after {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .action-tooltip > button {
            block-size: 2rem;
            inline-size: 2rem;
            border: none;
            padding: 0rem;
            transition: color 200ms ease-in-out;
            
            svg {
                fill: currentColor;
                aspect-ratio: 1 / 1;
                width: 1.5rem;
            }

            &:hover, &:focus-visible {
                outline: 1px solid var(--clr-primary);
            }
        }

        .default-phone-button {
            color: var(--app-border);

            &.is-primary {
                color: var(--clr-warning);
            }

            
            &:hover {
                color: var(--clr-warning);
            }
        }

        .remove-phone-button {
            color: var(--app-text);

            &:hover {
                color: var(--clr-danger);
            }

            &:disabled {
                pointer-events: none;
                cursor: not-allowed;
            }
        }

    }
}

.svg-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    svg {
        aspect-ratio: 1 / 1;
        height: 1.25rem;
        fill: currentColor;
    }

}


`

export { StyledAddUserPhoneWrapper }