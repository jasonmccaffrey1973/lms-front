import styled from "styled-components"

const StyledRolesWrapper = styled.div`
    display: grid;
    grid-template-rows: auto 1fr;
    grid-template-areas:
        "roles-header"
        "roles-content";
    block-size: 100%;
    inline-size: 100%;

    .roles-header {
        grid-area: roles-header;
        display: grid;
        grid-template-columns: auto 1fr auto;
        grid-template-areas: "roles-header-left roles-header-center roles-header-right";
        align-items: center;
        padding: 0.75rem 1rem;
        border-block-end: 1px solid var(--app-border);
        min-block-size: 3.33rem;

        .roles-left {
            grid-area: roles-header-left;
        }
        .roles-center {
            grid-area: roles-header-center;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .roles-right {
            grid-area: roles-header-right;
        }
    }

    .roles-title {
        margin: 0;
        font-size: 1.25rem;
        text-transform: uppercase;
        font-weight: 600;
    }

    .roles-add-button {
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

    .roles-content {
        grid-area: roles-content;
        background-color: var(--app-surface-muted);
        min-block-size: 0;
        overflow-y: auto;
    }

    .roles-status {
        padding: 1rem;
        margin: 0;
    }

    .roles-error {
        color: var(--clr-danger);
        padding: 1rem;
        margin: 0;
    }

    .roles-body {
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-areas: "roles-panel roles-sidebar";
        block-size: 100%;
        inline-size: 100%;
        min-block-size: 0;
    }

    .roles-panel {
        grid-area: roles-panel;
        inline-size: min(100%, 118rem);
        padding: 1rem 0.66rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .roles-section-card {
        border: 1px solid var(--app-border);
        background-color: var(--app-surface);
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;

        .roles-section-header {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 1rem;
            padding-block-end: 0.5rem;
            margin-block-end: 0.25rem;
            border-block-end: 1px solid var(--app-border);

            h2 {
                margin: 0;
                font-size: 1rem;
                text-transform: uppercase;
            }

            .roles-count {
                color: var(--app-text-muted);
                font-size: 0.85rem;
                white-space: nowrap;
            }
        }

        .section-help {
            margin: 0;
            color: var(--app-text-muted);
            font-size: 0.9rem;
        }
    }

    .roles-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .roles-list-item {
        border: 1px solid var(--app-border);
        background-color: var(--app-surface);
        border-radius: 0.25rem;
        padding: 0.66rem 0.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;

        .roles-list-main {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            min-inline-size: 0;
        }

        .roles-list-label {
            font-weight: 600;
        }

        .roles-type-badge {
            font-size: 0.72rem;
            font-weight: 600;
            text-transform: uppercase;
            padding-block: 0.15rem;
            padding-inline: 0.5rem;
            border-radius: 999px;
            background: hsl(from var(--clr-primary) h s l / 0.15);
            color: var(--clr-primary);
        }

        .roles-list-key {
            font-size: 0.75rem;
            color: var(--app-text-muted);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .roles-list-description {
            margin: 0;
            font-size: 0.9rem;
            color: var(--app-text-muted);
        }
    }

    .roles-empty {
        margin: 0;
        color: var(--app-text-muted);
    }

    .roles-sidebar {
        grid-area: roles-sidebar;
        background-color: var(--app-surface);
        border-inline-start: 1px solid var(--app-border);
        padding: 0.75rem;
        min-inline-size: 18rem;

        .roles-scope-sidebar {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            block-size: 100%;
        }

        .roles-scope-sidebar-title {
            margin: 0;
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.025em;
        }

        .roles-scope-sidebar-list {
            list-style: none;
            margin: 0.5rem 0;
            padding: 0.5rem;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            background-color: var(--app-surface-muted);
            box-shadow: inset 0 0 0.125rem 1px var(--app-border);
            border: 1px solid var(--app-border);
            max-block-size: 25rem;
            overflow-y: auto;
        }

        .roles-scope-sidebar-item {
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
                background-color: hsl(from var(--clr-primary) h s l / 0.15);
            }
        }
    }
`

export { StyledRolesWrapper }
