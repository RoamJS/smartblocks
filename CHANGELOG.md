# Changelog

## 1.15.2

- The `jj` menu follows Roam Studio 2 again in Auto, Dark and Light. Since that update it opened white with pale text on a dark system. It now takes the colors of the theme's own menus when a theme publishes no color settings of its own.

## 1.15.1

- The `jj` workflow list, preview, and shortcut footer follow the active Live Themes or Roam Studio palette in dark and automatic appearance modes. Keyboard selection also uses Custom Dark Mode’s palette. Workflow labels stay readable with the historical Apple Dark, Dark Age and Rails Purple themes. Selected workflows and active Preview and Pin buttons use the theme’s selected text color when available.

- Added VIEWTYPE and BLOCKVIEWTYPE commands to change existing blocks' views.
- Active Preview and Pin controls in the `jj` menu now use the flat highlight from Roam Advanced Search.
- The open preview pane shows the workflow name and contents. The highlighted Preview control in the footer indicates that the pane is open.

## 1.15.0

- The `jj` menu now has a shortcut footer styled after Roam Advanced Search. Use Ctrl+Shift+Enter or the Pin button to pin or unpin the selected SmartBlock. Pins stay in place after reloading Roam.
- Press Right Arrow to preview the selected SmartBlock without running it. Press Left Arrow to close the preview. The workflow list stays the same size in both states.
- Press Shift+Enter to open a custom SmartBlock's source in the right sidebar. Press Enter to run it.
- Search ignores spaces around the query and ranks direct workflow name matches ahead of fuzzy matches.
- Unnamed SmartBlocks stay out of the trigger menu until they have a name.
