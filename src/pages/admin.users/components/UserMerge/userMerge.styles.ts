import styled from "styled-components"

const StyledUserMerge = styled.section`
  --user-form-field-bg: light-dark(var(--clr-background-light), var(--editor-surface));
  inline-size: 100%;
  min-block-size: 100%;
  display: grid;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "merge-header"
    "merge-body"
    "merge-footer";
  color: var(--app-text);

  .merge-body {
    grid-area: merge-body;
    overflow-y: auto;
    padding: 0.5rem;

    .merge-accordion-wrapper {
      inline-size: min(100%, 120rem);
    }
  }


  .merge-header {
    grid-area: merge-header;
    background-color: var(--app-surface);
    padding: 0.5rem 1rem;
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-areas: "merge-header-left merge-header-search merge-header-right";
    align-items: center;
    gap: 1rem;
    border-bottom: 1px solid var(--app-border);
    padding-bottom: 0.75rem;

    .merge-header-left {
      grid-area: merge-header-left;
    }

    h1 {
      margin: 0;
      font-size: 1.35rem;
    }

    p {
      margin: 0.25rem 0 0;
      color: var(--app-text-muted);
      font-size: 0.9rem;
    }

    .merge-header-search-wrapper {
      --search-icon-size: 1em;
      grid-area: merge-header-search;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 0.25rem;

      .merge-search-label {
        font-size: 0.78rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--app-text-muted);
      }

      form {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        position: relative;

        label {
          display: flex;
          align-items: center;
          height: 100%;
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          padding-inline: calc(var(--search-icon-size) / 2);

          svg {
            width: var(--search-icon-size);
            aspect-ratio: 1 / 1;
            fill: currentColor;
          }
        }

        input[type="search"] {
          padding-left: calc(var(--search-icon-size) * 2);
          display: flex;
          align-items: center;
          font-size: 1rem;
          min-width: 18rem;
          overflow: clip;
          outline: none;
          border: 1px solid var(--app-border);

          &:focus-within {
            border-color: rgb(from var(--app-text) r g b / 0.5);
          }
        }
      }

      .merge-search-results {
        position: absolute;
        top: calc(100% + 0.35rem);
        left: 50%;
        transform: translateX(-50%);
        min-width: 18rem;
        max-height: 16rem;
        overflow-y: auto;
        z-index: 25;
        background: var(--app-surface);
        border: 1px solid var(--app-border);
        border-radius: 0.25rem;
        display: flex;
        flex-direction: column;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

        .search-status {
          margin: 0;
          padding: 0.6rem 0.75rem;
          font-size: 0.85rem;
          color: var(--app-text-muted);
        }

        .search-result-item {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0.5rem 0.75rem;
          border: none;
          border-bottom: 1px solid var(--app-border);
          border-radius: 0;
          text-align: left;

          &:last-child {
            border-bottom: none;
          }

          &:hover {
            background: var(--app-hover);
          }

          small {
            color: var(--app-text-muted);
            font-size: 0.75rem;
          }
        }
      }
    }

    .merge-header-right {
      grid-area: merge-header-right;
      display: flex;
      justify-content: flex-end;
      align-items: center;
    }

    @media (max-width: 720px) {
      grid-template-columns: 1fr;
      grid-template-areas:
        "merge-header-left"
        "merge-header-search"
        "merge-header-right";
    }
  }

  .merge-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.66rem;
    border: 1px solid var(--app-border);
    background-color: hsl(from var(--user-form-field-bg) h s l / 0.6);
    
  }

  .primary-user-selector {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;

    .control-label {
      text-transform: uppercase;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .surviving-account-chip {
      position: relative;
      display: inline-flex;

      .option-button {
        padding-inline-end: 1.75rem;
      }

      .remove-candidate-button {
        position: absolute;
        top: -0.25rem;
        right: -0.25rem;
        padding: 0.1rem;
        aspect-ratio: 1 / 1;
        border-radius: 50%;
        color: var(--clr-text-light);
        background-color: var(--clr-danger);
        line-height: 0;
        border: 1px solid var(--app-border);
        box-shadow: 2px 2px 0 0 rgb( from var(--clr-text-dark) r g b / 0.25);
        
        
        svg {
          width: 0.85rem;
          height: 0.85rem;
          fill: currentColor;
        }
        
        &:hover {
          background-color: hsl(from var(--clr-danger) h s calc(l - 1) );
          box-shadow: inset 2px 2px 0 0 rgb( from var(--clr-text-dark) r g b / 0.25);
        }
      }
    }
  }

  .conflict-filter-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .merge-sections {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    inline-size: 100%;
  }

  .merge-accordion {
    border: 1px solid var(--app-border);
    background-color: hsl(from var(--user-form-field-bg) h s l / 0.6);
    inline-size: 100%;
    overflow: hidden;

    header {
      display: flex;
      align-items: center;
      background: var(--editor-surface-muted);
      transition: background 250ms ease;

      &:hover {
        background: var(--app-hover);
      }
    }

    .accordion-trigger {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      justify-content: flex-start;
      text-align: left;
      padding: 0.66rem;
      border: none;

      &:active:not(:disabled) {
        transform: none;
      }

      .chevron-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        color: var(--app-text-muted);
        transition: transform 250ms cubic-bezier(0.4, 0, 0.2, 1), color 250ms ease;

        svg {
          display: block;
          width: 1.1rem;
          height: 1.1rem;
          fill: currentColor;
        }
      }

      &[aria-expanded="true"] .chevron-icon {
        transform: rotate(90deg);
        color: currentColor;
      }
    }

    .accordion-title {
      margin: 0;
      text-transform: uppercase;
      font-size: 1rem;
      font-weight: 600;
    }

    .accordion-content {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      transition:
        grid-template-rows 300ms cubic-bezier(0.4, 0, 0.2, 1),
        opacity 220ms ease;

      &[aria-expanded="true"] {
        grid-template-rows: 1fr;
        opacity: 1;
      }
    }

    .accordion-body {
      overflow: hidden;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 0.66rem;
      padding: 0;
      transition: padding 300ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .accordion-content[aria-expanded="true"] > .accordion-body {
      padding: 0.66rem;
    }
  }

  .comparison-row {
    display: grid;
    grid-template-columns: 14rem 1fr;
    gap: 1rem;
    padding: 0.66rem;
    border: 1px solid var(--app-border);
    border-radius: 0.25rem;
    background: var(--app-surface);

    &[data-conflict="true"] {
      border-color: var(--clr-warning, #d97706);
    }

    @media (max-width: 720px) {
      grid-template-columns: 1fr;
    }
  }

  .comparison-label {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-weight: 600;
    font-size: 0.9rem;
  }

  .conflict-badge {
    display: inline-block;
    width: fit-content;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 0.15rem 0.45rem;
    border-radius: 999px;
    background: hsl(from var(--clr-warning, #d97706) h s l / 0.18);
    color: var(--clr-warning, #d97706);
    text-transform: uppercase;
  }

  .comparison-options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .option-button {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.2rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: 0.25rem;
    text-align: left;

    &[aria-pressed="true"] {
      border-color: var(--clr-primary);
      background: hsl(from var(--clr-primary) h s l / 0.12);
      font-weight: 700;
    }

    small {
      color: var(--app-text-muted);
      font-size: 0.75rem;
    }
  }

  .future-activity-stub {
    padding: 0.66rem;
    border: 1px dashed var(--app-border);
    background-color: hsl(from var(--user-form-field-bg) h s l / 0.6);
    color: var(--app-text-muted);
    font-size: 0.9rem;

    h2 {
      margin: 0 0 0.35rem;
      font-size: 1rem;
      text-transform: uppercase;
      color: var(--app-text);
    }

    p {
      margin: 0;
    }
  }

  .merge-footer {
    grid-area: merge-footer;
    background-color: var(--app-surface);
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    padding: 0.5rem 1rem;
    border-top: 1px solid var(--app-border);
  }

  .merge-error {
    color: var(--clr-danger);
    font-size: 0.9rem;
    margin: 0;
  }

  .merge-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    block-size: 100%;
    inline-size: 100%;

    .merge-error {
      font-size: 1.25rem;
      color: var(--app-text);
      margin-bottom: 1rem;
    }

    button {
      color: var(--app-text);
      border-color: transparent;
      font-size: 1.33rem;
      opacity: 0.66;
      cursor: pointer;
      transition: opacity 0.2s ease-in-out;
      &:hover {
        opacity: 1;
        text-decoration: underline;
        border-color: transparent;
      }
    }
  }
`

export default StyledUserMerge
