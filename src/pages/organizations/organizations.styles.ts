import styled from "styled-components"

const StyledOrganizationsWrapper = styled.div`
    --user-form-field-bg: light-dark(var(--clr-background-light), var(--editor-surface));
    display: grid;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
        "org-header"
        "org-content"
        "org-footer";
    block-size: 100%;
    inline-size: 100%;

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

    .organizations-header {
        --_grid-column-width: 19rem;
        grid-area: org-header;
        display: grid;
        grid-template-columns: var(--_grid-column-width) 1fr var(--_grid-column-width);
        grid-template-areas:
            "org-header-title org-header-select org-header-add";
        align-items: center;
        gap: 1rem;
        padding-inline: 1rem;
        border-bottom: 1px solid var(--app-border);
        min-block-size: 3.33rem;

        & > * {
            display: flex;
        }

        .organizations-header-left {
            grid-area: org-header-title;
            justify-content: flex-start;
            align-items: center;
            gap: 0.5rem;

            h1 {
                margin: 0;
                font-size: 1.25rem;
            }

            .org-badge {
                font-size: 0.72rem;
                font-weight: 600;
                text-transform: uppercase;
                padding-block: 0.33rem;
                padding-inline: 1rem;
                border-radius: 999px;
                background: hsl(from var(--clr-danger) h s l / 0.20);
                color: var(--clr-danger);
            }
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

    .organizations-roles-header {
        display:grid;
        grid-template-columns: 1fr auto;
        grid-template-areas: "org-roles-title org-roles-add-button" "org-roles-help org-roles-add-button";
        align-items: center;
        padding-block-end: 0.5rem;
        margin-block-end: 0.5rem;
        border-block-end: 1px solid var(--app-border);

        .organizations-section-title {
            grid-area: org-roles-title;
            inline-size: fit-content;
        }

        .organizations-roles-add-button {
            grid-area: org-roles-add-button;
        }

        .organizations-roles-help {
            grid-area: org-roles-help;
        }
    }

    .organizations-content {
        grid-area: org-content;
        background-color: var(--app-surface-muted);
        display: flex;
        flex-direction: column;
        min-block-size: 0;
        overflow-y: auto;

        input, textarea {
            border: 1px solid var(--app-border);
            background-color: var(--app-surface);
            color: var(--app-text);
            font: inherit;

            &:focus {
                outline: none;
                border-color: var(--clr-primary);
            }
        }

        textarea {
            inline-size: 100%;
            padding: 0.5rem;
        }

        button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding-block: 0;
            padding-inline: 0 1rem;
            
            .svg-wrapper {
                display: flex;
                align-items: center;
                justify-content: center;
                padding-block: 0.5rem;
                padding-inline: 0.5rem 0.25rem;
                margin-inline-end: 0.25rem;
                border-inline-end: 1px solid hsl(from currentColor h s l / 0.33);
            }

            svg {
                block-size: 1.25rem;
                aspect-ratio: 1 / 1;
            }
        }

        .organizations-status {
            padding: 1rem;
            margin: 0;
        }

        .organizations-body {
            display: grid;
            grid-template-columns: auto 1fr;
            grid-template-areas: "org-sidebar org-panel";
            block-size: 100%;
            inline-size: 100%;
            min-block-size: 0;
        }

        .organizations-data-selector {
            grid-area: org-sidebar;
            list-style: none;
            margin: 0;
            padding: 0;
            border-inline-end: 1px solid var(--app-border);
            background-color: var(--app-surface);

            button {
                display: block;
                inline-size: 100%;
                margin: 0;
                padding-block: 2rem;
                padding-inline: 1.25rem;
                border: 1px solid transparent;
                text-align: right;
                justify-items: end;
                background-color: var(--app-surface);
                border-radius: 0;
                transform: none;
                text-transform: uppercase;
                font-size: 0.75rem;

                &:hover,
                &:focus-visible {
                    border-block-end: 1px solid var(--clr-info);
                    background-color: hsl(from var(--app-surface-muted) h s l / 0.67);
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

        .organizations-tab-panel {
            grid-area: org-panel;
            inline-size: min(100%, 120rem);
            padding: 1rem 0.66rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .organizations-section-card {
            border: 1px solid var(--app-border);
            background-color: hsl(from var(--user-form-field-bg) h s l / 0.6);
            padding: 1rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;

            h2 {
                margin: 0;
                font-size: 1rem;
                text-transform: uppercase;
            }

            .section-help {
                margin: 0;
                color: var(--app-text-muted);
                font-size: 0.9rem;
            }
        }

        .organizations-form-grid {
            --form-control-height: calc(1rem * var(--line-block-size-normal) + 1rem);

            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1rem;

            input {
                block-size: var(--form-control-height);
                font-size: 1rem;
            }

            .primary-contact-picker .primary-contact-select .select-container > div {
                --_font-size: 1rem;
                --_block-size: var(--form-control-height);
            }

            .full-width {
                grid-column: 1 / -1;
            }

            .field-label {
                display: block;
                margin-bottom: 0.35rem;
                font-size: 0.85rem;
                text-transform: uppercase;
            }

            .primary-contact-picker {
                display: flex;
                align-items: flex-end;
                gap: 0.75rem;

                .primary-contact-select {
                    flex: 1;
                    min-inline-size: 0;
                }
            }
        }

        .organizations-error {
            color: var(--clr-danger);
            margin: 0;
        }

        .organizations-success {
            color: var(--clr-success, #16a34a);
            margin: 0;
        }
    }

    .organizations-footer {
        grid-area: org-footer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 0.75rem 1rem;
        border-top: 1px solid var(--app-border);

        .footer-right-actions {
            display: flex;
            gap: 0.75rem;
            margin-inline-start: auto;
        }
    }
`

const StyledQuickUserModalForm = styled.div`
    inline-size: min(45rem, 100vw - 2rem);
    display: grid;
    gap: 0.75rem;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
    grid-auto-flow: row;

    input {
        padding: 1.25rem 0.66rem;
        font-size: 1rem;
        border: 1px solid var(--app-border);
    }

    .full-width {
        grid-column: 1 / -1;
    }
`

export { StyledOrganizationsWrapper, StyledQuickUserModalForm }
