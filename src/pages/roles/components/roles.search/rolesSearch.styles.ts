import styled from "styled-components";

const StyledRolesSearch = styled.div`

border: 1px solid var(--app-border);
inline-size: fit-content;
display: flex;
align-items: center;
padding-block: 0.125rem;
padding-inline: 1rem 2rem;
border-radius: 25rem;
gap: 0.125rem;

&:focus-within {
    border: 1px solid var(--clr-primary);
}

svg {
    fill: currentColor;
    aspect-ratio: 1 / 1;
    block-size: 1rem;
}

.select-container {
    --_border-color: transparent;

    > div {
        border: 1px solid transparent;
    }

    label {
        display: none;
    }

    input[role="combobox"] {
        padding: 0.5rem;
        padding-inline-end: 1.75rem;
        font-size: 0.83333rem;
        color: inherit;
        inline-size: 6.75rem;
    }

    ul[role="listbox"] {
        border: 1px solid var(--clr-primary);
        border-block-start: 1px solid var(--user-form-field-bg);
        margin-block-start: -1px;
        li {

            &:hover, &:focus-visible, &.is-active {
                color: var(--editor-text);
            }
        }
    }

    &:focus-within > div {
        border: 1px solid var(--clr-primary);
    }
}

input[type="search"] {
    border: none;
    outline: none;
    font-size: 0.83333rem;
    color: inherit;
    inline-size: 10.5rem;
    padding: 0.25rem 1rem;
    background: transparent;
}






`;

export { StyledRolesSearch };