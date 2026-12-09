import styled from "styled-components"

const StyledUserForm = styled.div`
block-size: 100%;
inline-size: 100%;



form {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-rows: auto 1fr auto;
    block-size: 100%;
    grid-template-areas:
    "user-form-header user-form-header"
    "user-form-body user-form-sidebar"
    "user-form-footer user-form-footer";    
    background-color: var(--app-surface-muted);
    .user-form-header {
        grid-area: user-form-header;
        background-color: var(--app-surface);
        padding: 0.66rem 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-block-end: 1px solid var(--app-border);
        
        .title {
            margin: 0;
            padding: 0;
            font-size: 1.25rem;
            text-transform: uppercase;
        }
        
        button {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0;
            padding-inline-end: 1rem;
            gap: 0.33rem;
            .svg-wrapper{
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 0.5rem;
                border-inline-end: 1px solid hsl(from currentColor h s l / 0.25);
                svg {
                    aspect-ratio: 1 / 1;
                    block-size: 2rem;                }
            }
        }
    }
    
& > .user-form-body {
    grid-area: user-form-body;
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-areas:
        "add-user-meta-sidebar add-user-form";
    block-size: 100%;
    inline-size: 100%;
    margin-inline: auto;
    overflow-y: auto;
    
    .user-data-selector {
        grid-area: add-user-meta-sidebar;
        list-style: none;
        margin: 0;
        padding: 0;
        border-inline-end: 1px solid var(--app-border);
        background-color: var(--app-surface);

        button {
            display: block;
            inline-size: 100%;
            margin: 0 0;
            padding-block: 2rem;
            border: 1px solid transparent;
            text-align: right;
            justify-items: end;
            background-color: var(--app-surface);
            border-radius: 0;
            transform: none;

            &:hover, &:focus-visible {
                border-block-end: 1px solid var(--clr-info);
                background-color: hsl( from var(--app-surface-muted) h s l / 0.67);
            }

            &:disabled {
                cursor: not-allowed;
                
            }
            
            &[aria-selected="true"] {
                border-block-end: 1px solid var(--clr-primary);
                background-color: var(--app-surface-muted);
                border-inline-end: 1px solid var(--app-surface-muted);
                inline-size: calc(100% + 1px);
                margin-inline-end: -1px;
                pointer-events: none;
            }

        }
    }
    
    .add-user-form {
        
        --user-form-field-bg: light-dark(var(--clr-background-light), var(--editor-surface));
        inline-size: min(100%, 120rem);
        grid-area: add-user-form;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
        padding: 1rem 0.66rem;
        block-size: fit-content;

        .form-group-email {
            grid-column: 1 / -1;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            min-inline-size: 0;

            .meta-collection-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 0.5rem;
                margin-block-end: 0.5rem;
            }

            .meta-collection-list {
                display: grid;
                gap: 0.75rem;
            }

            .meta-collection-item {
                display: grid;
                gap: 0.5rem;
                padding: 0.75rem;
                border: 1px solid var(--app-border);
                border-radius: 4px;
                background-color: hsl(from var(--user-form-field-bg) h s l / 0.6);
            }

            .meta-item-title {
                margin: 0;
                font-weight: 600;
            }

            .meta-collection-item-grid {
                display: grid;
                gap: 0.5rem;
            }

            .select-container {
                --_font-size: 1rem;
                --_option-padding: 0.5rem;
            }

            .select-container > label {
                margin-block-end: 0.25rem;
            }

            .select-container > div {
                --_border-color: var(--app-border);
                --_menu-bg: var(--user-form-field-bg);
                --_block-size: calc((1rem * var(--line-block-size-normal)) + 1rem);
                border: 0;
                border-radius: 4px;
                background-color: var(--user-form-field-bg);
                box-shadow: inset 0 0 0 1px var(--app-border);
            }

            .select-container > div:focus-within {
                box-shadow: inset 0 0 0 1px var(--clr-primary);
                outline: 1px solid var(--clr-primary);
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
                border: 2px solid var(--clr-primary);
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
        
            input, select, textarea {
                padding: 0.5rem;
                font-size: 1rem;
                background-color: var(--user-form-field-bg);
                border: 1px solid var(--app-border);
                border-radius: 4px;
                outline: none;
                inline-size: 100%;

                &:focus-visible {
                    border-color: var(--clr-primary);
                    outline: 1px solid var(--clr-primary);
                }
            }

            .user-overrides-list {
                margin: 0;
                padding-inline-start: 1rem;
                display: grid;
                gap: 0.5rem;

                li {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 0.5rem;
                }
            }

            .form-readonly-value {
                margin: 0;
                padding: 0.5rem;
                min-block-size: calc((1rem * var(--line-block-size-normal)) + 1rem);
                display: flex;
                align-items: center;
                border: 1px solid var(--app-border);
                border-radius: 4px;
                background-color: var(--user-form-field-bg);
            }
        }
    }
}

@media (max-width: 640px) {
    & > .user-form-body .add-user-form {
        grid-template-columns: minmax(0, 1fr);

        .form-group-email {
            grid-column: auto;
        }
    }
}

& > .user-form-footer {
    grid-area: user-form-footer;
    background-color: var(--app-surface);
    padding: 0.33rem 0.66rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-block-start: 1px solid var(--app-border);

    .user-form-navigation {
        display: flex;
        gap: 0.5rem;
    }
}

& > .user-form-sidebar {
    grid-area: user-form-sidebar;
    background-color: var(--app-surface);
    border-inline-start: 1px solid var(--app-border);
    padding: 0.75rem;
    min-inline-size: 18rem;

    .user-edit-sidebar {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 0.75rem;
        block-size: 100%;
    }

    .user-edit-sidebar-title {
        margin: 0;
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 0.025em;
    }

    .user-edit-sidebar-list {
        list-style: none;
        margin: 0.5rem 0;
        padding: 0.5rem;
        flex-direction: column;
        display: flex;
        gap: 0.25rem;
        background-color: var(--app-surface-muted);
        box-shadow: inset 0 0 0.125rem 1px var(--app-border);
        border: 1px solid var(--app-border);
        max-block-size: 12.5rem;
        overflow-y: auto;
    }

    .user-edit-sidebar-item {
        inline-size: 100%;
        justify-items: start;
        text-align: left;
        text-transform: none;
        background-color: var(--app-surface);
        block-size: 3.5rem;

        small {
            opacity: 0.75;
        }

        &[aria-selected="true"] {
            border-color: var(--clr-primary);
            background-color: hsl( from var(--clr-primary) h s l / 0.15);
        }
    }

    .user-edit-sidebar-actions {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        .user-edit-sidebar-title {
            border-block-end: 1px solid hsl(from currentColor h s l / 0.33);
        }
        button {
            display: grid;
            grid-template-columns: auto 1fr;
            inline-size: 100%;
            justify-items: start;
            padding: 0;
            gap: 0.33rem;
            .svg-wrapper{
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 0.5rem;
                border-inline-end: 1px solid hsl(from currentColor h s l / 0.25);
                svg {
                    aspect-ratio: 1 / 1;
                    block-size: 2rem;                }
            }
        }
    }
}

    .user-form-actions {
        display: flex;
        gap: 0.5rem;
        justify-content: flex-end;
        margin-inline-start: auto;
    }
    
    }
`

const StyledSecurityRolesWrapper = styled.div`
block-size: 100%;
inline-size: 100%;
display: grid;
grid-template-rows: auto 1fr auto;
grid-template-areas:
    "security-roles-header"
    "security-roles-content"
    "security-roles-footer";

    .roles-header{
        grid-area: security-roles-header;
    }
    .roles-body{
        grid-area: security-roles-content;
        overflow-y: auto;
    }
    .roles-footer{
        grid-area: security-roles-footer;
    }
`

export { StyledUserForm, StyledSecurityRolesWrapper }
