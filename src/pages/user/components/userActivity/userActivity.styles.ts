import styled from "styled-components"

const StyledUserActivity = styled.div`
  --user-activity-border: var(--app-border);
  --user-activity-surface: hsl(from var(--user-form-field-bg) h s l / 0.6);
  --user-activity-chip-bg: hsl(from var(--app-surface-muted) h s l / 0.45);
  --user-activity-chip-bg-active: hsl(from var(--clr-primary) h s l / 0.22);
  --user-activity-chip-border-active: hsl(from var(--clr-primary) h s l / 0.6);
  --user-activity-line: hsl(from var(--clr-primary) h s l / 0.4);
  --user-activity-marker: var(--clr-primary);
  --search-icon-size: 1em;

  border: 1px solid var(--user-activity-border);
  background-color: var(--user-activity-surface);
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: 0.75rem;
  padding: 0.66rem;

  .user-activity-header {
    display: flex;
    justify-content: flex-start;
  }

  .user-activity-search-form {
    display: flex;
    align-items: center;
    /* gap: 0.5rem; */
    position: relative;
    max-inline-size: 24rem;
    inline-size: 100%;
    min-inline-size: 18rem;
    border: 1px solid var(--app-border);

    & * {
      border: none !important;
      border-radius: 0 !important;
    }
    &:focus-within, &:hover, &:active {
        border-color: var(--clr-primary);

        & * {
          border: none !important;
          border-radius: 0 !important;
        }
    }

    .user-activity-search-icon {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding-inline: calc(var(--search-icon-size) / 2);
      block-size: 100%;
      border: none !important;
      border-inline-end: 0 !important;
      background-color: var(--user-form-field-bg);
      inset-inline-start: 0;
      inset-block-start: 50%;

      svg {
        inline-size: var(--search-icon-size);
        aspect-ratio: 1 / 1;
        fill: currentColor;
      }
    }

    .user-activity-search-input {
      inline-size: 100%;
      display: block;

      > input {
        inline-size: 100%;
        padding-block: 0.5rem;
        background-color: var(--user-form-field-bg);
        color: inherit;
        font-size: 1rem;
        min-block-size: calc((1rem * var(--line-block-size-normal)) + 1rem);
        box-shadow: none;
        appearance: none;

        &::-webkit-search-decoration,
        &::-webkit-search-cancel-button,
        &::-webkit-search-results-button,
        &::-webkit-search-results-decoration {
          appearance: none;
        }

        &:focus,
        &:focus-visible, &:active {
          outline: none;
          border: none !important;
          border-inline-start: 0 !important;
        }
      }
    }
  }

  .user-activity-filters {
    display: grid;
    gap: 0.5rem;
  }

  .user-activity-filters-title {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    color: var(--app-text-muted);
  }

  .user-activity-filter-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .user-activity-filter-chip {
    --_chip-border: transparent;
    --_chip-bg: var(--user-activity-chip-bg);
    --_chip-color: var(--app-text);
    transform: none;
    border: 1px solid var(--_chip-border);
    border-radius: 999px;
    background-color: var(--_chip-bg);
    color: var(--_chip-color);
    padding: 0.35rem 0.6rem;
    display: inline-flex;
    gap: 0.4rem;
    align-items: center;
    text-transform: none;
    font-size: 0.9rem;

    &[aria-pressed="true"] {
      --_chip-border: var(--user-activity-chip-border-active);
      --_chip-bg: var(--user-activity-chip-bg-active);
      --_chip-color: var(--clr-primary);
    }

    &:hover,
    &:focus-visible {
      border-color: var(--user-activity-chip-border-active);
      outline: none;
    }
  }

  .user-activity-filter-count {
    display: inline-grid;
    place-items: center;
    min-inline-size: 1.25rem;
    block-size: 1.25rem;
    border-radius: 999px;
    background-color: hsl(from currentColor h s l / 0.13);
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1;
    padding-inline: 0.25rem;
  }

  .user-activity-log-list {
    list-style: none;
    margin: 0;
    padding: 0 0 0 1.1rem;
    display: grid;
    gap: 0.5rem;
  }

  .user-activity-log-item {
    position: relative;
    border: 1px solid var(--app-border);
    border-radius: 0.25rem;
    background-color: var(--user-form-field-bg);
    padding: 0.6rem 0.75rem;
    display: grid;
    gap: 0.35rem;

    &::before {
      content: "";
      position: absolute;
      inset-inline-start: -0.75rem;
      inset-block-start: 1rem;
      inline-size: 0.42rem;
      block-size: 0.42rem;
      border-radius: 999px;
      background-color: var(--user-activity-marker);
    }

    &::after {
      content: "";
      position: absolute;
      inset-inline-start: -0.56rem;
      inset-block-start: 1.3rem;
      inset-block-end: -0.75rem;
      inline-size: 1px;
      background-color: var(--user-activity-line);
    }

    &:last-child::after {
      display: none;
    }
  }

  .user-activity-log-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem;

    time {
      color: var(--app-text-muted);
      font-size: 0.9rem;
    }
  }

  .user-activity-log-type {
    border: 1px solid hsl(from var(--app-border) h s l / 0.75);
    border-radius: 999px;
    font-size: 0.75rem;
    line-height: 1;
    padding: 0.25rem 0.45rem;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    background-color: hsl(from var(--app-surface-muted) h s l / 0.45);
  }

  .user-activity-log-summary,
  .user-activity-log-details {
    margin: 0;
    line-height: 1.35;
  }

  .user-activity-log-summary {
    font-weight: 600;
    word-break: break-word;
  }

  .user-activity-log-details {
    color: var(--app-text-muted);
    font-size: 0.9rem;
    word-break: break-word;
  }

  .user-activity-empty {
    margin: 0;
    color: var(--app-text-muted);
  }
`

export { StyledUserActivity }