import { chromium } from "playwright";
import axe from "axe-core";

const baseUrl = process.env.A11Y_BASE_URL || "http://127.0.0.1:5173";
// The presentation mode (/defensa) is audited slide by slide through its URL hash.
const defenseSlides = Array.from({ length: 15 }, (_, index) => `/defensa#${index + 1}`);
const routes = ["/", "/detalles", "/brechas", "/correlaciones", "/tendencias", "/provincias", "/proyecciones", "/modelo-ia", ...defenseSlides, "/ruta-inexistente"];
const widths = [1280, 860, 520, 390, 320];
const failures = [];
let audited = 0;

let browser;
try {
  browser = await chromium.launch({ headless: true });
} catch {
  browser = await chromium.launch({ headless: true, channel: "chrome" });
}

async function audit(page, label, language, theme) {
  await page.waitForLoadState("networkidle");
  // Let finite transitions and animations (card open, sidebar collapse, fades) settle so axe
  // never measures a half-faded element; looping skeleton shimmers are ignored.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.evaluate(() => Promise.all(
    document.getAnimations()
      .filter((animation) => animation.effect?.getTiming().iterations !== Infinity)
      .map((animation) => animation.finished.catch(() => {})),
  ));
  // The dimmed "refreshing" state of a filter that is still fetching is intentional and temporary.
  await page.waitForFunction(() => !document.querySelector("[data-refreshing]"), null, { timeout: 15000 }).catch(() => {});
  await page.addScriptTag({ content: axe.source });
  const result = await page.evaluate(async () => {
    const css = getComputedStyle(document.documentElement);
    const luminance = (hex) => {
      const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
      const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
    };
    const surface = luminance(css.getPropertyValue("--ec-surface").trim());
    const chartColors = ["blue", "red", "green", "amber", "slate", "gray", "cyan", "comparator"];
    const lowContrastSeries = chartColors.filter((name) => {
      const value = luminance(css.getPropertyValue(`--ec-chart-${name}`).trim());
      return (Math.max(value, surface) + 0.05) / (Math.min(value, surface) + 0.05) < 3;
    });
    const report = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    });
    return {
      violations: report.violations.map((item) => ({
        id: item.id,
        targets: item.nodes.map((node) => node.target.join(" ")),
      })),
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
      mainOverflow: document.querySelector("main").scrollWidth > document.querySelector("main").clientWidth,
      h1Count: document.querySelectorAll("main h1").length,
      language: document.documentElement.lang,
      theme: document.documentElement.dataset.theme,
      title: document.title,
      errors: [...document.querySelectorAll("[role=alert]")].map((node) => node.textContent?.trim()),
      visualCharts: document.querySelectorAll(".recharts-responsive-container").length,
      exposedCharts: [...document.querySelectorAll(".recharts-responsive-container")]
        .filter((node) => !node.closest('[aria-hidden="true"]')).length,
      focusableHiddenCharts: document.querySelectorAll('[aria-hidden="true"] .recharts-surface[tabindex="0"]').length,
      // Every chart needs a data table: the figure tables (.chart-data-table) or the collapsible card tables (.data-table).
      chartTables: document.querySelectorAll(".chart-data-table, table.data-table").length,
      maps: document.querySelectorAll("svg[aria-label*='provincia'], svg[aria-label*='province']").length,
      mapAlternatives: document.querySelectorAll(".map-data-details").length,
      smallTargets: [...document.querySelectorAll("button, select, summary, nav a, .kpi-card-link, .not-found-link")]
        .filter((node) => {
          const rect = node.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && (rect.width < 24 || rect.height < 24);
        })
        .map((node) => node.outerHTML.slice(0, 120)),
      lowContrastSeries,
    };
  });
  audited += 1;
  if (result.violations.length || result.horizontalOverflow || result.mainOverflow || result.h1Count !== 1 ||
      result.language !== language || result.theme !== theme || !result.title || result.errors.length ||
      result.visualCharts > result.chartTables || result.exposedCharts || result.focusableHiddenCharts || result.maps > result.mapAlternatives ||
      result.smallTargets.length || result.lowContrastSeries.length) {
    failures.push({ label, ...result });
  }
}

try {
  // A11Y_LANGS / A11Y_THEMES (comma separated) split the matrix so it can run in parallel.
  for (const language of (process.env.A11Y_LANGS || "es,en").split(",")) {
    for (const theme of (process.env.A11Y_THEMES || "light,dark").split(",")) {
      for (const width of widths) {
        const context = await browser.newContext({ viewport: { width, height: 800 } });
        await context.addInitScript(({ language: lang, theme: mode }) => {
          localStorage.setItem("brecha-language", lang);
          localStorage.setItem("theme", mode);
        }, { language, theme });
        const page = await context.newPage();
        for (const route of routes) {
          await page.goto(new URL(route, baseUrl).href, { waitUntil: "networkidle" });
          // Same-document hash changes re-render the slide without a network round trip.
          if (route.startsWith("/defensa")) await page.waitForTimeout(900);
          await audit(page, `${language}/${theme}/${width}${route}`, language, theme);
          console.log(`Checked ${language}/${theme}/${width}${route}`);

          if (width === 1280 && language === "es") {
            const details = page.locator("main details");
            if (await details.count()) {
              await details.evaluateAll((nodes) => nodes.forEach((node) => { node.open = true; }));
              await audit(page, `${language}/${theme}/${width}${route} all data opened`, language, theme);
            }
            const buttons = page.locator("main button");
            const buttonCount = await buttons.count();
            for (let index = 0; index < buttonCount; index += 1) {
              // Earlier clicks can collapse or hide later buttons (e.g. a card's own "close"); skip those.
              const button = buttons.nth(index);
              if (!(await button.isVisible()) || !(await button.isEnabled())) continue;
              await button.click({ timeout: 5000 });
              await audit(page, `${language}/${theme}/${width}${route} button ${index + 1}`, language, theme);
            }
            const selects = page.locator("main select");
            const selectCount = await selects.count();
            for (let index = 0; index < selectCount; index += 1) {
              const select = selects.nth(index);
              const options = await select.locator("option").count();
              if (options > 1) {
                const value = await select.locator("option").last().getAttribute("value");
                await select.selectOption(value);
                await audit(page, `${language}/${theme}/${width}${route} select ${index + 1}`, language, theme);
              }
            }
          }
        }
        await page.goto(baseUrl, { waitUntil: "networkidle" });
        await page.locator(".sidebar-toggle").click();
        await audit(page, `${language}/${theme}/${width}/ collapsed menu`, language, theme);
        await context.close();
      }
    }
  }
  const keyboardContext = await browser.newContext({ colorScheme: "dark" });
  const keyboardPage = await keyboardContext.newPage();
  await keyboardPage.goto(baseUrl, { waitUntil: "networkidle" });
  if (await keyboardPage.locator("html").getAttribute("data-theme") !== "dark") {
    failures.push({ label: "system dark preference", reason: "Theme did not follow the operating system" });
  }
  await keyboardPage.keyboard.press("Tab");
  if (await keyboardPage.evaluate(() => document.activeElement?.getAttribute("href")) !== "#main-content") {
    failures.push({ label: "skip link", reason: "Skip link is not first in keyboard order" });
  }
  await keyboardPage.keyboard.press("Enter");
  if (await keyboardPage.evaluate(() => document.activeElement?.id) !== "main-content") {
    failures.push({ label: "skip link", reason: "Skip link did not move focus to main" });
  }
  await keyboardPage.locator('nav a[href="/brechas"]').click();
  await keyboardPage.waitForFunction(() =>
    document.activeElement?.id === "main-content" && /Brechas/.test(document.title));
  if (await keyboardPage.evaluate(() => document.activeElement?.id) !== "main-content" ||
      !/Brechas/.test(await keyboardPage.title())) {
    failures.push({ label: "route navigation", reason: "Route change did not update focus and title" });
  }
  await keyboardPage.getByRole("button", { name: "EN", exact: true }).click();
  await keyboardPage.waitForFunction(() =>
    document.documentElement.lang === "en" && /Digital gaps/.test(document.title));
  if (await keyboardPage.locator("html").getAttribute("lang") !== "en" ||
      !/Digital gaps/.test(await keyboardPage.title())) {
    failures.push({ label: "language control", reason: "Language choice did not update document language and title" });
  }
  const themeButton = keyboardPage.locator(".theme-button");
  await themeButton.focus();
  await keyboardPage.keyboard.press("Space");
  // The theme change runs inside a View Transition, so it lands a frame after the key press.
  await keyboardPage.waitForFunction(() => document.documentElement.dataset.theme === "light").catch(() => {});
  await keyboardPage.reload({ waitUntil: "networkidle" });
  if (await keyboardPage.locator("html").getAttribute("data-theme") !== "light") {
    failures.push({ label: "theme control", reason: "Keyboard choice was not saved after reload" });
  }
  const sidebar = keyboardPage.locator("nav.sidebar");
  const expandedWidth = await sidebar.evaluate((node) => node.getBoundingClientRect().width);
  await keyboardPage.getByRole("button", { name: "Collapse menu" }).click();
  // The rail animates its width; measure once the transition has finished.
  await keyboardPage.waitForFunction((width) => document.querySelector("nav.sidebar").getBoundingClientRect().width < width, expandedWidth).catch(() => {});
  const collapsedWidth = await sidebar.evaluate((node) => node.getBoundingClientRect().width);
  if (collapsedWidth >= expandedWidth || await keyboardPage.getByRole("link", { name: "Digital gaps" }).count() !== 1) {
    failures.push({ label: "sidebar collapse", reason: "Desktop sidebar did not become a labelled icon rail" });
  }
  await keyboardPage.reload({ waitUntil: "networkidle" });
  if (!await sidebar.evaluate((node) => node.classList.contains("sidebar-collapsed"))) {
    failures.push({ label: "sidebar collapse", reason: "Collapsed choice was not saved after reload" });
  }
  await keyboardPage.setViewportSize({ width: 390, height: 800 });
  if (await keyboardPage.locator("#sidebar-navigation").isVisible()) {
    failures.push({ label: "sidebar collapse", reason: "Mobile navigation stayed visible when collapsed" });
  }
  await keyboardPage.getByRole("button", { name: "Expand menu" }).click();
  if (!await keyboardPage.locator("#sidebar-navigation").isVisible()) {
    failures.push({ label: "sidebar collapse", reason: "Mobile navigation did not expand" });
  }
  await keyboardContext.close();
} finally {
  await browser.close();
}

console.log(`Audited ${audited} page and control states; ${failures.length} failures.`);
for (const failure of failures) console.error(JSON.stringify(failure));
if (failures.length) process.exitCode = 1;
