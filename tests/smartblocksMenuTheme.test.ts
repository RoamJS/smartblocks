import { expect, test } from "@playwright/test";
import smartblocksMenuStyles from "../src/smartblocksMenuStyles";

// The bundled Chromium predates contrast-color(); exercise the current browser.
test.use({ channel: "chrome" });

// Roam loads Blueprint, whose menu supplies the picker's default surface.
const BLUEPRINT_MENU = ".bp3-menu { background: #fff; color: #182026; min-width: 180px; padding: 5px; }";
const SURFACE = "bp3-menu roamjs-smartblocks-surface";

test("the picker follows a theme that styles Blueprint menus without publishing tokens", async ({
  page,
}) => {
  await page.setContent(`
    <div class="bp3-portal"><section class="${SURFACE}"><section class="roamjs-smartblocks-picker">
      <div class="roamjs-smartblocks-menu-row is-active"><button class="roamjs-smartblocks-workflow"><span class="bp3-text-overflow-ellipsis">Selected</span></button></div>
      <div class="roamjs-smartblocks-preview"><span class="roamjs-smartblocks-preview-title">Preview</span></div>
      <footer class="roamjs-smartblocks-footer"><button class="bp3-button bp3-minimal"><span class="bp3-button-text">Run</span></button></footer>
    </section></section></div>`);
  await page.addStyleTag({ content: BLUEPRINT_MENU });
  await page.addStyleTag({ content: smartblocksMenuStyles });
  // Roam Studio 2 in Auto: no tokens, and no bp3-dark class on the page.
  await page.addStyleTag({
    content: `.bp3-menu { background: #f7f7f7; color: #1a1a1a; }
      @media (prefers-color-scheme: dark) {
        :where(html:not(.bp3-light)) .bp3-menu { background: #262626; color: #cccccc; }
      }`,
  });
  const picker = page.locator(".roamjs-smartblocks-picker");
  for (const { scheme, surface, text } of [
    { scheme: "dark", surface: "rgb(38, 38, 38)", text: "rgb(204, 204, 204)" },
    { scheme: "light", surface: "rgb(247, 247, 247)", text: "rgb(26, 26, 26)" },
  ] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await expect(picker).toHaveCSS("background-color", surface);
    await expect(picker).toHaveCSS("color", text);
    await expect(picker.locator(".roamjs-smartblocks-preview")).toHaveCSS("color", text);
    await expect(picker.getByText("Run")).toHaveCSS("color", text);
    const channels = text.match(/\d+/g)?.map((value) => (Number(value) / 255).toFixed(2)) ?? [];
    for (const selector of [".is-active", "footer"]) {
      const tint = await picker
        .locator(selector)
        .evaluate((element) => getComputedStyle(element).backgroundColor);
      expect(tint).toContain("/ 0.");
      expect(Number(tint.match(/[\d.]+/)?.[0]).toFixed(2)).toBe(channels[0]);
    }
  }
});

test("the picker stays readable when a theme recolors divs and buttons", async ({ page }) => {
  await page.setContent(`
    <div class="bp3-popover-content"><section class="${SURFACE}"><section class="roamjs-smartblocks-picker">
      <aside class="roamjs-smartblocks-preview">Preview</aside>
      <footer class="roamjs-smartblocks-footer">
        <button class="bp3-button bp3-minimal" aria-pressed="true"><span class="bp3-button-text">Pin on</span></button>
        <button class="bp3-button bp3-minimal"><span class="bp3-button-text">Run</span></button>
      </footer>
    </section></section></div>`);
  await page.addStyleTag({ content: BLUEPRINT_MENU });
  await page.addStyleTag({ content: smartblocksMenuStyles });
  // From Apple Dark, Night Owlish and Kortex Dark, in that order.
  await page.addStyleTag({
    content: `div, button { color: white !important; }
      .theme .bp3-button.bp3-minimal { color: #ffa7c4; }
      .theme .bp3-button { background-color: #3a3a3a !important; color: #eeeeee !important; }`,
  });
  await page.locator("body").evaluate((body) => body.classList.add("theme"));
  const text = "rgb(24, 32, 38)";
  await expect(page.locator(".roamjs-smartblocks-preview")).toHaveCSS("color", text);
  await expect(page.getByText("Run")).toHaveCSS("color", text);
  await expect(page.getByText("Pin on")).toHaveCSS("color", text);
  await expect(page.getByRole("button", { name: "Run" })).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await expect(page.getByRole("button", { name: "Pin on" })).toHaveCSS(
    "background-color",
    /\/ 0\.17\)$/,
  );
});

test("the picker follows the host menu palette when its portal has no Blueprint dark ancestor", async ({
  page,
}) => {
  await page.setContent(`
    <div class="bp3-portal">
      <section class="${SURFACE}"><section class="roamjs-smartblocks-picker">
        <div class="roamjs-smartblocks-menu-row is-active">
          <button class="roamjs-smartblocks-workflow"><span class="bp3-text-overflow-ellipsis">Selected workflow</span></button>
        </div>
        <div class="roamjs-smartblocks-menu-row">
          <button class="roamjs-smartblocks-workflow"><span class="bp3-text-overflow-ellipsis">Other workflow</span></button>
        </div>
        <div class="roamjs-smartblocks-preview-title">Preview</div>
        <footer class="roamjs-smartblocks-footer">
          <button class="bp3-button" aria-expanded="true"><span class="bp3-button-text">Preview on</span></button>
          <button class="bp3-button" aria-pressed="true"><span class="bp3-button-text">Pin on</span></button>
          <button class="bp3-button"><span class="bp3-button-text">Run</span></button>
        </footer>
      </section></section>
    </div>`);
  await page.addStyleTag({ content: BLUEPRINT_MENU });
  await page.addStyleTag({ content: smartblocksMenuStyles });
  const picker = page.locator(".roamjs-smartblocks-picker");
  await expect(picker).toHaveCSS("background-color", "rgb(255, 255, 255)");
  const palette = await page.addStyleTag({
    content: `:root {
      --bc-menu: #fafafa;
      --co-menu__item: #222222;
      --bc-popover: #292929;
      --bc-menu__item--active: #404040;
      --co-menu__item--active: #ffffff;
    }
    button { color: var(--co-button__minimal); }`,
  });
  await expect(picker).toHaveCSS("background-color", "rgb(250, 250, 250)");
  await expect(picker).toHaveCSS("color", "rgb(34, 34, 34)");
  await expect(picker.locator(".is-active")).toHaveCSS(
    "background-color",
    "rgb(64, 64, 64)",
  );
  await expect(picker.locator(".roamjs-smartblocks-preview-title")).toHaveCSS(
    "color",
    "rgb(34, 34, 34)",
  );
  await expect(picker.locator("footer")).toHaveCSS(
    "background-color",
    "rgb(41, 41, 41)",
  );
  await expect(picker.getByText("Selected workflow")).toHaveCSS(
    "color",
    "rgb(255, 255, 255)",
  );
  await expect(picker.getByText("Other workflow")).toHaveCSS(
    "color",
    "rgb(34, 34, 34)",
  );
  for (const label of ["Preview on", "Pin on"]) {
    await expect(picker.getByText(label)).toHaveCSS("color", "rgb(255, 255, 255)");
  }
  await expect(picker.getByText("Run", { exact: true })).toHaveCSS("color", "rgb(34, 34, 34)");
  await palette.evaluate((element) => element.remove());
  await expect(picker).toHaveCSS("background-color", "rgb(255, 255, 255)");
});

test("legacy menu background tokens supply readable labels for low-contrast accents", async ({
  page,
}) => {
  await page.setContent(`
    <style>:root { --rm-menu__background: #333; --rm-menu__color: #cc66ff; }</style>
    <div class="roamjs-smartblocks-picker"><button class="roamjs-smartblocks-workflow">
      <span class="bp3-text-overflow-ellipsis">Workflow</span>
    </button></div>`);
  await page.addStyleTag({ content: smartblocksMenuStyles });
  await expect(page.locator("button span")).toHaveCSS("color", "rgb(255, 255, 255)");
});

test("Dark Age buttons show the row surface and retain the active footer highlight", async ({
  page,
}) => {
  await page.setContent(`
    <body class="darkage"><div class="bp3-popover-content"><div class="roamjs-smartblocks-picker">
      <div class="roamjs-smartblocks-menu-row"><button class="bp3-button roamjs-smartblocks-workflow">Flow</button></div>
      <footer class="roamjs-smartblocks-footer"><button class="bp3-button">Run</button>
        <button class="bp3-button" aria-pressed="true">Pin</button></footer>
    </div></div></body>`);
  await page.addStyleTag({ content: smartblocksMenuStyles });
  await page.addStyleTag({
    content: `.darkage { --dropdown-menu-highlight: #3e3d3d; }
      .darkage .bp3-popover-content .bp3-button { background: #ffffff82 !important; }`,
  });
  const buttons = page.locator("button");
  await expect(buttons.nth(0)).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(buttons.nth(1)).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(buttons.nth(2)).toHaveCSS("background-color", "rgb(62, 61, 61)");
});

test("the picker follows a starter palette and returns to its default when disabled", async ({ page }) => {
  await page.setContent(`
    <section class="${SURFACE}"><section class="roamjs-smartblocks-picker">
      <div class="roamjs-smartblocks-menu-row is-active"><button class="roamjs-smartblocks-workflow"><span class="bp3-text-overflow-ellipsis">Workflow</span></button></div>
      <div class="roamjs-smartblocks-preview"><span class="roamjs-smartblocks-preview-title">Preview</span></div>
      <footer class="roamjs-smartblocks-footer">Run</footer>
    </section></section>`);
  await page.addStyleTag({ content: BLUEPRINT_MENU });
  await page.addStyleTag({ content: smartblocksMenuStyles });
  const picker = page.locator(".roamjs-smartblocks-picker");
  const theme = await page.addStyleTag({ content: `:root {
    --theme-surface: #281e40; --theme-text: #efe9fb; --theme-control-active: #48376e;
    --theme-bg-soft: #1e1631; --theme-text-muted: #b3a6cf;
  }` });
  await expect(picker).toHaveCSS("background-color", "rgb(40, 30, 64)");
  await expect(picker.locator("button span")).toHaveCSS("color", "rgb(239, 233, 251)");
  await expect(picker.locator(".is-active")).toHaveCSS("background-color", "rgb(72, 55, 110)");
  await expect(picker.locator(".roamjs-smartblocks-preview-title")).toHaveCSS("color", "rgb(179, 166, 207)");
  await expect(picker.locator("footer")).toHaveCSS("background-color", "rgb(30, 22, 49)");
  await theme.evaluate((el) => el.remove());
  await expect(picker).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(picker.locator("footer")).toHaveCSS("background-color", /\/ 0\.085\)$/);
});
