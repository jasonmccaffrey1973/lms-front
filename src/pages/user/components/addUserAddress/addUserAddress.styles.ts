import styled from "styled-components"

const StyledAddUserAddressWrapper = styled.div`

border: 1px solid var(--app-border);
background-color: hsl(from var(--user-form-field-bg) h s l / 0.6);
display: flex;
flex-direction: column;
padding: 0.66rem;
inline-size: 100%;

label {
    text-transform: uppercase;
}

.add-address-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;

    .add-address-title {
        margin: 0;
        text-transform: uppercase;
        font-size: 1rem;
    }
    
    .add-address-button {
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


.addresses-wrapper, .user-address {
   margin: 0;
   padding: 0;
   list-style: none;
}

.addresses-wrapper {
    display: grid;
    gap: 0.66rem;
}

.user-address-wrapper {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas: "address-fields address-actions";
    gap: 0.5rem;
    border: 1px solid var(--app-border);
    border-radius: 0.25rem;
    padding: 0.66rem;

    .user-address {
        grid-area: address-fields;
    }

    .address-actions {
        grid-area: address-actions;
    }
}

.user-address {
    --address-control-height: calc((1rem * var(--line-block-size-normal)) + 1rem);
    --address-control-font-size: 1rem;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-areas: 
        "user-address-custom-type user-address-custom-type . ."
        "user-address-street user-address-street user-address-two user-address-two"
        "user-address-city user-address-state user-address-postal user-address-country";
    gap: 0.5rem;

    .user-address-custom-type,
    .user-address-street,
    .user-address-two,
    .user-address-city,
    .user-address-state,
    .user-address-postal,
    .user-address-country,
    .user-address-contact-name,
    .user-address-contact-email,
    .user-address-contact-phone {
        min-inline-size: 0;
    }

    .user-address-custom-type {
        grid-area: user-address-custom-type;
    }
    .user-address-street {
        grid-area: user-address-street;
    }
    .user-address-two {
        grid-area: user-address-two;
    }
    .user-address-city {
        grid-area: user-address-city;
    }
    .user-address-state {
        grid-area: user-address-state;
    }
    .user-address-postal {
        grid-area: user-address-postal;
    }
    .user-address-country {
        grid-area: user-address-country;
    }
    .user-address-contact-name {
        grid-column: span 2;
    }
    .user-address-contact-email,
    .user-address-contact-phone {
        grid-column: span 1;
    }

    .user-address-type-select > div,
    .user-address-state-select > div,
    .user-address-country-select > div {
        --_font-size: var(--address-control-font-size);
        --_block-size: var(--address-control-height);
        block-size: var(--address-control-height);
    }

    .user-address-custom-type-input > input,
    .user-address-street-input > input,
    .user-address-two-input > input,
    .user-address-city-input > input,
    .user-address-postal-input > input,
    .user-address-contact-input > input {
        block-size: var(--address-control-height);
        font-size: var(--address-control-font-size);
    }
}

.address-actions {
    display: flex;
    align-items: flex-start;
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

    .default-address-button {
        color: var(--app-border);

        &.is-primary {
            color: var(--clr-warning);
        }

        &:hover {
            color: var(--clr-warning);
        }
    }

    .remove-address-button {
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

export { StyledAddUserAddressWrapper }