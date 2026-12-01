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
    
  & > .user-form-header {
    grid-area: user-form-header;
    background-color: var(--app-surface);
    padding: 0.5rem 1rem;
    border-block-end: 1px solid var(--app-border);
    
    .title {
        margin: 0;
        padding: 0;
        font-size: 1.25rem;
        text-transform: uppercase;
    }
    
}

& > .user-form-body {
    grid-area: user-form-body;
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-areas:
        "add-user-meta-sidebar add-user-form";

    background-color: var(--app-surface-muted);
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
            text-align: inline-start;
            background-color: var(--app-surface);
            border-radius: 0;
            transform: none;

            &:hover, &:focus-visible {
                border-block-end: 1px solid var(--clr-primary);
                background-color: hsl( from var(--app-surface-muted) h s l / 0.67);
            }

            &[aria-selected="true"] {
                background-color: var(--app-surface-muted);
                border-inline-end: 1px solid var(--app-surface-muted);
                inline-size: calc(100% + 1px);
                margin-inline-end: -1px;
                pointer-events: none;
            }

        }
    }
    
    .add-user-form {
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
        
            input, select {
                padding: 0.5rem;
                font-size: 1rem;
                border: 1px solid var(--app-border);
                border-radius: 4px;
                outline: none;

                &:focus {
                    border-color: var(--clr-primary);
                    outline: 1px solid var(--clr-primary);
                }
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
}

& > .user-form-sidebar {
    grid-area: user-form-sidebar;
    background-color: var(--app-surface);
}

    .user-form-actions {
        display: flex;
        gap: 0.5rem;
        justify-content: flex-end;
    }
    
    }
`

export { StyledUserForm }
