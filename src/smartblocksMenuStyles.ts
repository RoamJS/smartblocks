const smartblocksMenuStyles = `
/* Themes without color tokens still style Blueprint menus, so the picker inherits their colors from this menu. */
.roamjs-smartblocks-surface.bp3-menu.bp3-menu {
  min-width: 0; padding: 0; border: 0; border-radius: 8px; box-shadow: none;
}
.roamjs-smartblocks-picker {
  --smartblocks-tint-selected: #d6d7df;
  --smartblocks-tint-footer: #ebeceb;
  --smartblocks-tint-border: #d3d4d4;
  --smartblocks-tint-divider: #dfe3e6;
  --smartblocks-tint-key: rgba(0, 0, 0, 0.08);
  --smartblocks-tint-muted: #5c7080;
  --smartblocks-tint-accent: #106ba3;
  --smartblocks-palette-surface: var(--roamjs-surface, var(--theme-surface));
  --smartblocks-palette-text: var(--roamjs-text, var(--theme-text));
  --smartblocks-palette-selected: var(--roamjs-selected, var(--theme-control-active));
  --smartblocks-palette-footer: var(--roamjs-footer, var(--theme-bg-soft));
  --smartblocks-palette-muted: var(--roamjs-muted, var(--theme-text-muted));
  --smartblocks-palette-border: var(--roamjs-border, var(--theme-border));
  --smartblocks-menu-width: min(400px, calc(100vw - 24px));
  display: grid; grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  width: var(--smartblocks-menu-width);
  background: var(--smartblocks-palette-surface, var(--bc-menu, var(--dropdown-menu-background, var(--rm-menu__background, inherit))));
  color: var(--smartblocks-palette-text, var(--co-menu__item, var(--dropdown-menu-text, var(--rm-menu__color, inherit))));
  height: min(380px, calc(100vh - 24px));
  height: min(380px, calc(100dvh - 24px));
  border-radius: 8px; box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
  overflow: hidden; font-size: 14px;
}
@supports (color: color-mix(in srgb, red, blue)) {
  .roamjs-smartblocks-picker {
    /* Tint the inherited text color so these work on light and dark surfaces. */
    --smartblocks-tint-selected: color-mix(in srgb, currentColor 17%, transparent);
    --smartblocks-tint-footer: color-mix(in srgb, currentColor 8.5%, transparent);
    --smartblocks-tint-border: color-mix(in srgb, currentColor 19%, transparent);
    --smartblocks-tint-divider: color-mix(in srgb, currentColor 13%, transparent);
    --smartblocks-tint-key: color-mix(in srgb, currentColor 8%, transparent);
    --smartblocks-tint-muted: color-mix(in srgb, currentColor 80%, transparent);
    --smartblocks-tint-accent: color-mix(in srgb, #137cbd 70%, currentColor);
  }
}
.roamjs-smartblocks-picker.is-preview-open {
  width: min(760px, calc(100vw - 24px));
  grid-template-columns: var(--smartblocks-menu-width) minmax(0, 1fr);
}
.roamjs-smartblocks-picker .roamjs-smartblock-menu {
  width: 100%; height: 350px; overflow-y: auto; background: inherit;
  border-radius: 0; padding: 5px;
}
.roamjs-smartblocks-menu-column { min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.roamjs-smartblocks-menu-column .roamjs-smartblock-menu { flex: 1 1 350px; min-height: 0; }
.roamjs-smartblocks-menu-row {
  display: flex; align-items: center; min-height: 33px;
  border-radius: 3px; padding-right: 3px;
}
.roamjs-smartblocks-menu-row.is-active {
  --smartblocks-active-text: var(--co-menu__item--active);
  --co-button__minimal: var(--smartblocks-active-text, var(--smartblocks-text, currentColor));
  background: var(--smartblocks-palette-selected, var(--bc-menu__item--active, var(--dropdown-menu-highlight, var(--rm-search__background-color_selected-row, var(--smartblocks-tint-selected)))));
}
.roamjs-smartblocks-menu-row .roamjs-smartblocks-workflow {
  flex: 1; min-width: 0; min-height: 33px; border-radius: 3px;
  padding: 6px 9px; color: inherit; text-align: left;
}
/* Dark Age paints every popover button with a translucent white background. */
.darkage .roamjs-smartblocks-picker .roamjs-smartblocks-menu-row .roamjs-smartblocks-workflow,
.darkage .roamjs-smartblocks-picker .roamjs-smartblocks-footer .bp3-button {
  background: transparent !important;
}
.roamjs-smartblocks-picker .roamjs-smartblocks-workflow .bp3-text-overflow-ellipsis {
  overflow-wrap: anywhere; white-space: normal;
  color: var(--smartblocks-active-text, var(--smartblocks-palette-text, var(--co-menu__item, inherit)));
}
@supports (color: contrast-color(white)) {
  .roamjs-smartblocks-picker .roamjs-smartblocks-workflow .bp3-text-overflow-ellipsis {
    /* Some legacy themes use the same low-contrast accent for icons and menu text. */
    color: var(--smartblocks-active-text, var(--smartblocks-palette-text, var(--co-menu__item, contrast-color(var(--rm-menu__background)))));
  }
}
/* Power Themes applies its link accent to every legacy label, even in light popovers. */
.roam-power-theme .roamjs-smartblocks-picker .bp3-text-overflow-ellipsis {
  color: var(--smartblocks-active-text, inherit) !important;
}
.roamjs-smartblocks-menu-row .bp3-button:hover,
.roamjs-smartblocks-menu-row .bp3-button:active { background: rgba(0, 0, 0, 0.04); }
.roamjs-smartblocks-menu-row .roamjs-smartblocks-pin {
  min-width: 26px; min-height: 27px; padding: 4px; color: var(--smartblocks-palette-muted, var(--co-menu__item, var(--smartblocks-tint-muted)));
}
.roamjs-smartblocks-pin .bp3-icon svg { width: 12px; height: 12px; }
.roamjs-smartblocks-pin[aria-pressed="true"] {
  --co-button__minimal-icon: var(--smartblocks-pinned-icon, var(--smartblocks-tint-accent));
  color: var(--co-button__minimal-icon);
}
@media (hover: hover) {
  .roamjs-smartblocks-pin[aria-pressed="false"] { opacity: 0; pointer-events: none; }
  .roamjs-smartblocks-menu-row:hover .roamjs-smartblocks-pin[aria-pressed="false"],
  .roamjs-smartblocks-pin[aria-pressed="false"]:focus-visible { opacity: 1; pointer-events: auto; }
}
.roamjs-smartblocks-pin-divider { border-top: 1px solid var(--smartblocks-tint-divider); margin: 5px 7px; }
.roamjs-smartblocks-empty { padding: 20px 12px; color: var(--smartblocks-palette-muted, var(--co-menu__item, var(--smartblocks-tint-muted))); }
.roamjs-smartblocks-footer {
  --smartblocks-active-fill: var(--smartblocks-palette-selected, var(--bc-menu__item--active, var(--dropdown-menu-highlight, var(--smartblocks-tint-selected))));
  flex-shrink: 0;
  box-sizing: border-box; min-height: 30px; display: flex; align-items: center;
  justify-content: flex-end; flex-wrap: wrap; gap: 3px; padding: 3px 6px;
  background: var(--smartblocks-palette-footer, var(--bc-popover, var(--dropdown-menu-background, var(--rm-menu__background, var(--background2, var(--smartblocks-tint-footer))))));
  border-top: 1px solid var(--smartblocks-palette-border, var(--bc-menu__item--hover, var(--smartblocks-tint-border)));
  --smartblocks-footer-text: var(--smartblocks-palette-text, var(--co-menu__item, var(--dropdown-menu-text, var(--rm-menu__color, var(--foreground)))));
  color: var(--smartblocks-footer-text, inherit);
  font-size: 12px; line-height: 14px;
}
@supports (color: contrast-color(white)) {
  .roamjs-smartblocks-footer {
    --smartblocks-footer-text: var(--smartblocks-text, var(--smartblocks-palette-text, var(--co-menu__item, var(--dropdown-menu-text, var(--foreground, contrast-color(var(--rm-menu__background)))))));
  }
}
.darkage .roamjs-smartblocks-picker .roamjs-smartblocks-footer .bp3-button:is([aria-expanded="true"], [aria-pressed="true"]) {
  background-color: var(--smartblocks-active-fill) !important;
}
.roamjs-smartblocks-footer .bp3-button {
  min-height: 20px; padding: 2px 4px; border-radius: 3px;
  font-size: inherit; line-height: inherit;
}
/* Labels inherit the footer's text color, so keep theme button colors off both the text and its background. */
.roamjs-smartblocks-picker .roamjs-smartblocks-footer .bp3-button.bp3-minimal {
  background: transparent !important; color: inherit !important;
}
.roamjs-smartblocks-picker .roamjs-smartblocks-footer .bp3-button.bp3-minimal:hover {
  background: var(--smartblocks-tint-key) !important;
}
.roamjs-smartblocks-picker .roamjs-smartblocks-footer .bp3-button.bp3-minimal:is([aria-expanded="true"], [aria-pressed="true"]) {
  background: var(--smartblocks-active-fill) !important;
}
.roamjs-smartblocks-footer .bp3-button:is([aria-expanded="true"], [aria-pressed="true"]),
.roamjs-smartblocks-footer .bp3-button:is([aria-expanded="true"], [aria-pressed="true"]):hover {
  /* Roam themes can apply minimal-button colors with !important. */
  --bc-button__minimal: var(--smartblocks-active-fill);
  --smartblocks-active-text: var(--co-menu__item--active);
  background-color: var(--smartblocks-active-fill);
  border-radius: 2px;
}
.roamjs-smartblocks-footer .bp3-button-text { color: var(--smartblocks-active-text, var(--smartblocks-footer-text, inherit)); display: flex; align-items: center; gap: 5px; white-space: nowrap; }
.roamjs-smartblocks-keys { display: inline-flex; gap: 2px; }
.roamjs-smartblocks-footer .bp3-button:disabled { opacity: 0.5; }
.roamjs-smartblocks-footer .roamjs-smartblocks-run { font-weight: 700; }
.roamjs-smartblocks-footer-divider { height: 13px; border-left: 1px solid currentColor; opacity: 0.14; }
.roamjs-smartblocks-footer kbd {
  padding: 1px 3px; border-radius: 2px; background: var(--smartblocks-tint-key);
  color: inherit; font-size: 10px; line-height: 12px; font-family: inherit; font-weight: 400;
}
.roamjs-smartblocks-footer .bp3-button:is([aria-expanded], [aria-pressed]) kbd {
  box-shadow: none;
}
.roamjs-smartblocks-footer .bp3-button:is([aria-expanded="true"], [aria-pressed="true"]) kbd {
  background: transparent;
}
.roamjs-smartblocks-preview {
  color: var(--smartblocks-text, var(--smartblocks-palette-text, var(--co-menu__item, var(--dropdown-menu-text, var(--rm-menu__color, inherit)))));
  min-width: 0; min-height: 0; max-height: 380px; overflow: auto; padding: 14px 16px;
  border-left: 1px solid var(--smartblocks-tint-divider); overflow-wrap: anywhere; white-space: pre-wrap;
}
.roamjs-smartblocks-preview-title { display: block; color: var(--smartblocks-palette-muted, var(--co-menu__item, var(--dropdown-menu-text, var(--smartblocks-tint-muted)))); margin-bottom: 14px; }
.roamjs-smartblocks-preview-tree { margin: 0; padding-left: 18px; list-style: disc; }
.roamjs-smartblocks-preview-tree li { padding: 3px 0; }
.roamjs-smartblocks-preview-tree code { color: var(--theme-link, var(--co-menu__item, var(--smartblocks-tint-accent))); background: transparent; font-size: 12px; white-space: pre-wrap; }
.bp3-dark .roamjs-smartblocks-picker {
  --smartblocks-text: var(--smartblocks-palette-text, var(--cdt-primary-text));
  --smartblocks-pinned-icon: #8cc8ee;
  --co-button__minimal: var(--smartblocks-text, currentColor);
  --co-button__minimal-icon: var(--smartblocks-palette-muted, var(--cdt-secondary-text, #bbcbd6));
  background: var(--smartblocks-palette-surface, var(--cdt-popover-surface, inherit));
  color: var(--smartblocks-text, inherit);
}
.bp3-dark .roamjs-smartblocks-picker .roamjs-smartblock-menu { color: var(--smartblocks-text, inherit); }
.bp3-dark .roamjs-smartblocks-menu-row.is-active {
  background: var(--smartblocks-palette-selected, var(--cdt-hover-surface, var(--smartblocks-tint-selected)));
}
.bp3-dark .roamjs-smartblocks-footer {
  --smartblocks-footer-text: var(--smartblocks-text);
  --smartblocks-active-fill: var(--smartblocks-palette-selected, var(--smartblocks-tint-selected));
  background: var(--smartblocks-palette-footer, var(--cdt-elevated-surface, var(--smartblocks-tint-footer)));
  color: var(--smartblocks-text, inherit);
}
.bp3-dark .roamjs-smartblocks-footer kbd { background: rgba(255, 255, 255, 0.12); }
.bp3-dark .roamjs-smartblocks-pin,
.bp3-dark .roamjs-smartblocks-empty,
.bp3-dark .roamjs-smartblocks-preview-title { color: #a7b6c2; }
.bp3-dark .roamjs-smartblocks-preview-tree code { color: #8cc8ee; }
@media (max-width: 640px) {
  .roamjs-smartblocks-picker { height: auto; }
  .roamjs-smartblocks-menu-column {
    height: min(380px, 60vh);
    height: min(380px, 60dvh);
  }
  .roamjs-smartblocks-picker.is-preview-open {
    width: var(--smartblocks-menu-width);
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    height: min(640px, calc(100vh - 24px));
    height: min(640px, calc(100dvh - 24px));
  }
  .roamjs-smartblocks-preview { border-left: 0; border-top: 1px solid var(--smartblocks-tint-divider); max-height: 260px; }
}
@media (max-width: 380px) {
  .roamjs-smartblocks-footer-divider { display: none; }
}
@media (pointer: coarse) {
  .roamjs-smartblocks-menu-row .roamjs-smartblocks-pin { min-width: 40px; min-height: 40px; }
}
`;
export default smartblocksMenuStyles;
