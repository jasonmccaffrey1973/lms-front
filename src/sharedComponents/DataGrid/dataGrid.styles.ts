import styled from "styled-components"

const StyledDataGrid = styled.div`
display: grid;
grid-template-rows: auto 1fr auto;
grid-template-columns: 1fr;
grid-template-areas: 
  "header"
  "body"
  "footer";
block-size: 100%;
inline-size: 100%;
overflow: auto;
border: 1px solid var(--app-border);

  .grid-header {
    grid-area: header;
    display: grid;
    grid-template-columns:auto 1fr auto;
    grid-template-areas: "data-header-left data-header-search data-header-right";
    background-color: var(--app-surface-muted);
    padding: 0.5rem;

    .data-header-left-wrapper {
      grid-area: data-header-left;
      display: flex;
      align-items: center;


      .data-grid-title {
        font-size: 0.9rem;
        text-transform: uppercase;
        font-weight: 500;
        margin: 0;
        display: flex;
        align-items: center;
        
        

        svg {
          width: 0.8em;
          aspect-ratio: 1/1;
        }

        a {
          border-block-end: 1px solid transparent;
          text-decoration: none;
          color: inherit;
          transition: border-block-end-color 0.2s ease-in-out;
          padding: 0.25rem;
  
          &:hover {
            outline: none;
            border-block-end-color: rgb(from currentColor r g b / 0.5);
          }
  
          &:focus-within {
            outline: 1px solid var(--clr-primary);
          }
  
        }

        .current-page {
          font-weight: 700;
          margin-inline-start: 0.25rem;
          letter-spacing: 0.05em;
          font-size: 1.1rem;
        }
      }

    }
    .data-header-search-wrapper {
        --search-icon-size: 1em;

        grid-area: data-header-search;
        display: flex;
        justify-content: center;
        align-items: center;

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
                border-color: rgb( from var(--app-text) r g b / 0.5);
            }
        }
      }
    }

    .data-header-right-wrapper {
      grid-area: data-header-right;
      display: flex;
      gap: 0.5rem;

      button[class*='new-'] {
        display: flex;
        flex-direction: row;
        align-items: center; 
        padding-block: 0;
        block-size: calc(100%);

        .icon-wrapper {
          display: flex;
          align-items: center;
          border-inline-end: 1px solid rgb(from currentColor r g b / 0.5);
          block-size: 100%;
          padding-inline-end: 0.5rem;
          margin-inline-end: 0.5rem;

        }

        svg {
          width: 1rem;
          aspect-ratio: 1/1;
        }
      }

      .data-filter-button {
        position: relative;
        border: 1px solid transparent;
        color: var(--clr-text-light);

        svg {
          fill: var(--app-text);

        }

        &:hover, &:focus-within {
          border-color: rgb( from var(--app-text) r g b / 0.5);
          background-color: rgb(0 0 0 / 0.25);
        }

        .filter-count {
          position: absolute;
          top: 0.1rem;
          right: 0.1rem;
          min-inline-size: 1.1rem;
          block-size: 1.1rem;
          padding-inline: 0.2rem;
          border-radius: 999px;
          background: var(--clr-primary);
          color: var(--clr-text-light);
          display: grid;
          place-items: center;
          font-size: 0.7rem;
          font-weight: 700;
          line-height: 1;
          box-sizing: border-box;
        }
      }
    }
  }

  .grid-body {
    grid-area: body;
    overflow: auto;

    table {
      inline-size: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }

    th,
    td {
      border-bottom: 1px solid var(--app-border);
      padding: 0.5rem;
      text-align: left;
      vertical-align: middle;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;

      &[data-sorted="true"] {
        background-color: rgb(from var(--app-text) r g b / 0.10);
      }
    }
    
    th {
      position: sticky;
      top: 0;
      background-color: var(--app-surface);
      z-index: 1;
      text-transform: uppercase;
      padding: 0;
      font-weight: 500;
      
      .sort-button {
        --_indicator-rotate: 0deg;
        position: relative;
        background: transparent;
        border: 0;
        inline-size: 100%;
        block-size: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        color: inherit;
        cursor: pointer;
        gap: 0.75rem;
        font: inherit;
        padding: 1rem;
        transform: none; //override default behavior of Button component
        transform-origin: center;
        
        &[data-sort-direction="asc"] {
          --_indicator-rotate: 180deg;
        }
        &[data-sort-direction="desc"] {
          --_indicator-rotate: 0deg;
        }

        &[data-sorted="true"] {
          background-color: rgb(from var(--app-text) r g b / 0.10);
          font-weight: 700;
        }
        
        .sort-direction-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          opacity: 0.85;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          justify-content: center;

          svg {
            display: block;
            inline-size: 1.25rem;
            aspect-ratio: 1/1;
            opacity: 0.66;
          }
        }

        .sort-indicator {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 1em;
          transform: rotate(var(--_indicator-rotate));
          transform-origin: center;
          transition: transform 250ms ease;

          svg {
            fill: currentColor;
            display: block;
            inline-size: 1.25rem;
            aspect-ratio: 1/1;
          }
        }
      }
    }

    .selection-cell {
      inline-size: 2.5rem;
      text-align: center;

      input[type="checkbox"] {
        margin: 0;
      }
    }

    .grid-state {
      margin: 0.75rem;
      color: var(--app-text-muted);
    }

    .grid-load-sentinel {
      block-size: 1px;
    }
  }

  .grid-footer {
    grid-area: footer;
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-areas: "data-grid-footer-left data-grid-footer-center data-grid-footer-right";
    background-color: var(--app-surface-muted);
    padding: 0.5rem;
    border-block-start: 1px solid var(--app-border);
    block-size: 100%;


    .data-grid-footer-left-column {
      grid-area: data-grid-footer-left;
      display: flex;
      align-items: center; 
      justify-content: flex-start;

      .column-menu {
        position: relative;

        .columns-menu-trigger {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;

          svg {
            width: 0.9rem;
            aspect-ratio: 1 / 1;
            fill: currentColor;
          }
        }

        .dropdown-wrapper {
          position: absolute;
          z-index: 1000;
          left: 0;
          bottom: calc(100% + 0.25rem);
          margin: 0;
          padding: 0;
          list-style: none;
          min-inline-size: 11rem;
          background-color: var(--app-surface);
          border: 1px solid var(--app-border);
          box-shadow: var(--app-shadow);
          transform-origin: bottom;
          transition: transform 200ms ease, opacity 200ms ease, visibility 200ms ease;

          &[aria-expanded="true"] {
            transform: scaleY(1);
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
          }

          &[aria-expanded="false"] {
            transform: scaleY(0);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
        }

        .dropdown-item button {
          padding: 0;
          border: 0;
          border-radius: 0;
          background: transparent;
          text-align: left;
          color: var(--app-text);
          display: grid;
          grid-template-columns: 2.75rem 1fr;
          inline-size: 100%;
          transition: background-color 250ms ease;

          .checkbox-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: var(--app-surface-muted);
            block-size: 100%;
            inline-size: 100%;
            transition: background-color 250ms ease;
            border-inline-end: 1px solid var(--app-border);
            padding: 0.5rem;

            svg {
              aspect-ratio: 1 / 1;
              width: 1rem;
              fill: currentColor;
            }
          }

          .name-wrapper {
            white-space: nowrap;
            padding: 0.66rem 0.75rem;
            inline-size: 100%;
          }

          &:hover,
          &:focus-visible {
            outline: none;
            cursor: pointer;
            background: var(--clr-primary);
            color: var(--clr-text-light);

            .checkbox-wrapper {
              background-color: var(--clr-primary);
            }
          }
        }
      }
    }

    .data-grid-footer-center-column {
      grid-area: data-grid-footer-center;
      display: flex;
      align-items: center; 
      justify-content: center;
      text-align: center;
      text-transform: uppercase;
      font-weight: bold;
      letter-spacing: 0.033rem;
      font-size: 1.2rem;
      color: var(--app-text-muted);
      gap: 0.5rem;

      .selected-count {
        font-size: 0.75rem;
        letter-spacing: normal;
      }
    }
    
    .data-grid-footer-right-column {
      grid-area: data-grid-footer-right;
      display: flex;
      align-items: center; 
      justify-content: flex-end;
      block-size: 100%;

      .action-menu {
        position: relative;
      }

      .action-menu-trigger {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;

        svg {
          width: 0.9rem;
          aspect-ratio: 1 / 1;
          fill: currentColor;
        }
      }

      .dropdown-wrapper {
        position: absolute;
        z-index: 1000;
        right: 0;
        bottom: calc(100% + 0.25rem);
        margin: 0;
        padding: 0;
        list-style: none;
        min-inline-size: 11rem;
        background-color: var(--app-surface);
        border: 1px solid var(--app-border);
        box-shadow: var(--app-shadow);
        transform-origin: bottom;
        transition: transform 200ms ease, opacity 200ms ease, visibility 200ms ease;

        &[aria-expanded="true"] {
          transform: scaleY(1);
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        &[aria-expanded="false"] {
          transform: scaleY(0);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
      }

      .dropdown-item button {
        --_icon-background: var(--app-surface-muted);
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        text-align: left;
        color: var(--app-text);
        display: grid;
        grid-template-columns: 2.75rem 1fr;
        inline-size: 100%;

        .action-menu-svg-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: var(--_icon-background);
          block-size: 100%;
          inline-size: 100%;
          border-inline-end: 1px solid var(--app-border);
          padding: 0.5rem;
          transition: background-color 250ms ease;

          svg {
            aspect-ratio: 1 / 1;
            width: 1rem;
            fill: currentColor;
          }

        }

        .action-menu-label {
          justify-self: flex-start;
          white-space: nowrap;
          padding: 0.75rem;
        }


        &:hover,
        &:focus-visible {
          --_icon-background: var(--clr-primary);
          outline: none;
          cursor: pointer;
          background: var(--clr-primary);
          color: var(--clr-text-light);
        }

        &:disabled {
          cursor: not-allowed;
          opacity: 0.5;
        }
      }
    }
  }
`

const StyledTableBody = styled.tbody`
--_background: var(--app-surface);
--_offset: 1;

@media (prefers-color-scheme: light) {
  --_offset: -2;
}

   tr {
    line-height: 2.5;
    border: none;

    &.grid-virtual-spacer {
      line-height: 0;

      td {
        line-height: 0;
        font-size: 0;
      }
    }
    
    &:nth-of-type(4n) {
      background-color: hsl(from var(--_background) h s calc(l + var(--_offset)));
    }

    &:nth-of-type(4n + 1) {
      background-color: hsl(from var(--_background) h s calc(l + calc(var(--_offset) * 2)));
    }

    &:nth-of-type(4n + 2) {
      background-color: hsl(from var(--_background) h s calc(l + calc(var(--_offset) * 3)));
    }

    &:nth-of-type(4n + 3) {
      background-color: hsl(from var(--_background) h s calc(l + calc(var(--_offset) * 2)));
    }
    
    &:hover {
      background-color: var(--_background);
      cursor: pointer;
    }
    &[aria-selected="true"] {
      background-color: hsl(from var(--clr-primary) h s l / 0.33);
      
      &:hover {
        background-color: hsl(from var(--clr-primary) h s l / 0.5);
      }
    }


   }  
`

export { StyledDataGrid, StyledTableBody }
