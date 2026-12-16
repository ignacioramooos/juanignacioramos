import { test, expect, type Page } from "@playwright/test";

const failed = new WeakMap<Page, string[]>();
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  failed.set(page, errors);
  page.on("pageerror", (e) => errors.push(e.message));
  // All interactions are local. Exercise publication filters and protected flows with fixtures.
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (["127.0.0.1", "gallery.localhost"].includes(url.hostname)) return route.continue();
    const table = url.pathname.split("/").pop();
    if (table === "gallery_images") {
      expect(url.searchParams.get("published")).toBe("eq.true");
      return route.fulfill({
        json: ["01-saturn-v-hall", "02-shuttle", "03-rocketdyne-f1", "04-saturnv"].map((file, i) => ({
          id: String(i),
          title: "Plate " + (i + 1),
          description: "Test caption " + (i + 1),
          published_at: "2026-06-02T00:00:00Z",
          image_url: "/articles/space-camp-anniversary/" + file + ".jpg",
        })),
      });
    }
    if (table === "lab_entries") {
      expect(url.searchParams.get("published")).toBe("eq.true");
      return route.fulfill({
        json: [{ id: "n", title: "Public test note", content: "Example", tags: ["test"], date: "2026-12-01" }],
      });
    }
    if (table === "projects")
      return route.fulfill({
        json: [{ title: "Archive fixture", tags: [], description: "Details", category: "design" }],
      });
    if (table === "resume-access") return route.fulfill({ json: { ok: true } });
    if (table === "private-documents")
      return route.fulfill({ json: { ok: true, tree: { id: "d", name: "Example", files: [], folders: [] } } });
    return route.abort();
  });
});
test.afterEach(async ({ page }) => {
  expect(failed.get(page)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(
    1,
  );
});

test("globe, sound, language, waypoints and keyboard", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".atlas canvas:not(.software-earth)")).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  await expect(page.locator(".enter")).toBeInViewport();
  await button(page, "Next location").click();
  await expect(page.locator(".station")).toContainText("Huntsville");
  await page.locator(".atlas").press("ArrowRight");
  await expect(page.locator(".station")).toContainText("Cannes");
  await expect(page.locator(".signature h1")).toBeInViewport();
  await button(page, "Previous location").click();
  await button(page, "Sound").click();
  await expect(button(page, "Sound")).toHaveAttribute("aria-pressed", "true");
  await button(page, "Sound").click();
  await page.locator('.site-nav button[title="Language"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.locator(".enter").click();
  await expect(page).toHaveURL(/#about$/);
  await page.locator(".stops button").first().click();
  await button(page, "Mimosa").click();
  await expect(page.locator(".sky-readout")).toContainText("Mimosa");
  await page.locator(".waypoints input").press("End");
  await expect(page.locator(".journal-entry a")).toHaveAttribute("href", "/lab?experiment=pendulum");
  await page.locator(".journal-entry a").click();
  await expect(button(page, "Soltar")).toBeVisible();
  await expect(page.locator(".bench h1")).toBeInViewport();
});

test("flight playback, preset, controls, graphs and filter", async ({ page }) => {
  await page.goto("/projects");
  await button(page, "Launch").click();
  await button(page, "Pause").click();
  await page.locator(".transport input").press("End");
  await expect(page.getByRole("status")).toContainText("330");
  await button(page, "Replay").click();
  await button(page, "Reset").click();
  await button(page, "Side view ↗").click();
  await expect(button(page, "Perspective ↗")).toBeVisible();
  await page.getByText("Parameters and presets").click();
  await button(page, "Conservative").click();
  await page.locator("details input").first().press("ArrowRight");
  await page.getByText("Flight data and graphs").click();
  await expect(page.locator(".flight figure")).toHaveCount(4);
  await button(page, "Design").click();
  await expect(page.getByText("Archive fixture")).toBeVisible();
  await button(page, "Software").click();
  await expect(page.getByText("Active development")).toBeVisible();
  await expect(page.locator(".flight")).toHaveCount(0);
});

test("3D lab and double pendulum coexist with notebook", async ({ page }) => {
  await page.goto("/lab");
  await expect(page.getByText("Public test note")).toBeVisible();
  await button(page, "Cutaway").click();
  await expect(button(page, "Cutaway")).toHaveAttribute("aria-pressed", "true");
  await button(page, "Cutaway").click();
  await page.locator("#dhsc-explode").press("ArrowRight");
  await page.locator(".dhsc-canvas").press("ArrowRight");
  await page.locator(".layers .dhsc-layer-trigger").first().click();
  await expect(page.locator(".layers p")).toContainText("Droplets");
  await button(page, "Reset view").click();
  await page.getByRole("tab", { name: "Water path (04)" }).click();
  await expect(page.getByRole("status")).toContainText("Water path 01/04");
  await button(page, "Restore assembly").click();
  await button(page, "Simulate R2 states (05)").click();
  await expect(page.getByText("05 · Active condensation")).toBeVisible();
  await page.locator(".work-filters button").last().click();
  await button(page, "Release").click();
  await button(page, "Pause").click();
  await page.locator(".transport input").press("End");
  await expect(page.locator(".flight-note")).toContainText("Tip separation");
  await page.locator(".pendulum-settings input").press("Home");
  await page.locator(".transport input").press("End");
  await expect(page.locator(".flight-note")).toContainText("0.000 m");
  await button(page, "Reset").click();
});

test("DHS-C deep links, lightbox magnification, and dossier cross-links flow seamlessly", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "R2 PCB inspector" }).click();
  await expect(page).toHaveURL(/\/lab\?part=board#pcb$/);
  await expect(page.getByRole("status")).toContainText("Control PCB");
  await page.locator(".dhsc-plate-thumb").first().click();
  const dialog = page.locator("dialog.dhsc-lightbox");
  await expect(dialog).toBeVisible();
  const stage = dialog.getByRole("button", { name: "Magnify photograph" });
  await stage.click();
  await expect(stage).toHaveAttribute("aria-pressed", "true");
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await button(page, "Share view").click();
  await expect(page.getByText("Link copied")).toBeVisible();
});

test("reduced motion and no WebGL", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (id: string, ...args: unknown[]) {
        return id.startsWith("webgl") ? null : Reflect.apply(original, this, [id, ...args]);
      },
    });
  });
  await page.goto("/");
  await expect(page.locator(".atlas-flat .software-earth")).toBeVisible();
  await button(page, "Next location").click();
  await expect(page.locator(".station")).toContainText("Huntsville");
  await page.goto("/lab");
  await expect(page.getByText("2D schematic")).toBeVisible();
  await page.locator(".layers button").first().click();
  await expect(page.locator(".layers p")).toContainText("Droplets");
});

test("gallery strip, keyboard, grid, captions and isolated routes", async ({ page }) => {
  await page.goto("http://gallery.localhost:4173/");
  await expect(page.locator(".filmstrip button")).toHaveCount(4);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await button(page, "Next").click();
  await page.locator(".filmstrip button").nth(1).click();
  await expect(page.getByRole("dialog")).toContainText("Test caption 2");
  const print = button(page, "Magnify photograph");
  await print.click();
  await expect(print).toHaveAttribute("aria-pressed", "true");
  await expect(print.locator("img")).toHaveCSS("transform", "matrix(2.5, 0, 0, 2.5, 0, 0)");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("Test caption 3");
  await expect(print).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Escape");
  await button(page, "Grid").click();
  await page.locator(".contact-sheet button").last().click();
  await button(page, "Close").click();
  await page.goto("/gallery");
  await expect(page).toHaveURL(/4173\/$/);
});

test("an empty gallery shows the published essay and keeps the article portrait out", async ({ page }) => {
  await page.route("**/rest/v1/gallery_images?*", (route) => route.fulfill({ json: [] }));
  await page.goto("http://gallery.localhost:4173/");
  await expect(page.getByText("From the journal", { exact: false })).toBeVisible();
  await expect(page.locator(".filmstrip button")).toHaveCount(4);
  await expect(page.locator("img[src*='05-yo-de-chico']")).toHaveCount(0);
  await expect(page.locator(".journal-link")).toHaveAttribute("href", /blog\/space-camp-un-ano$/);
  await expect(page.locator(".filmstrip [aria-current=true]")).toBeInViewport({ ratio: 0.95 });
  await button(page, "ES").click();
  await expect(page.getByText("Del blog", { exact: false })).toBeVisible();
  await button(page, "Siguiente").click();
  await expect(page.locator(".gallery-line h2")).toHaveText(
    page.viewportSize()!.width < 700 ? "Motor Rocketdyne F-1 en exhibición" : "Cohete Saturn V en exhibición",
  );
});

test("protected view only requests decks on demand, locks and forgets the key", async ({ page }) => {
  const requests: string[] = [];
  const referrers: string[] = [];
  page.on("request", (r) => {
    requests.push(r.url());
    referrers.push(r.headers().referer || "");
  });
  await page.goto("/resume/private?k=example-for-local-fixture");
  const password = page.locator("input[type=password]");
  await expect(password).toHaveValue("example-for-local-fixture");
  await expect(page).toHaveURL(/\/resume\/private$/);
  expect(referrers.join(" ")).not.toContain("example-for-local-fixture");
  await button(page, "Enter").click();
  await expect(button(page, "Presentations")).toBeVisible();
  expect(requests.some((url) => url.includes("PrivateDecks"))).toBe(false);
  expect(await page.evaluate(() => sessionStorage.getItem("resume-private-pass"))).toBeNull();
  await button(page, "Presentations").click();
  await expect(page.getByText(/slides$/).first()).toBeVisible();
  await button(page, "Lock").click();
  await expect(password).toHaveValue("");
  await page.reload();
  await expect(password).toHaveValue("");
});

test("private view rejects a bad key and can lock during a pending document request", async ({ page }) => {
  await page.route("**/resume-access", (route) => route.fulfill({ json: { ok: false } }), { times: 1 });
  await page.route("**/private-documents", (route) => route.fulfill({ json: { ok: false } }), { times: 1 });
  await page.goto("/resume/private");
  const password = page.locator("input[type=password]");
  await password.fill("fixture-rejected");
  await button(page, "Enter").click();
  await expect(page.getByRole("alert")).toHaveText("Incorrect password.");
  await expect(button(page, "Presentations")).toHaveCount(0);
  await password.fill("fixture-accepted");
  await button(page, "Enter").click();
  await expect(page.getByRole("alert")).toHaveText("Documents could not be loaded.");
  // Leave the retry in flight. Locking must cancel it immediately.
  await page.route("**/private-documents", () => {});
  const pending = page.waitForRequest("**/private-documents");
  await button(page, "Retry").click();
  await pending;
  await expect(page.getByText("Loading documents…")).toBeVisible();
  const cancelled = page.waitForEvent("requestfailed", (req) => req.url().endsWith("/private-documents"));
  await button(page, "Lock").click();
  await cancelled;
  await expect(password).toHaveValue("");
  await expect(button(page, "Presentations")).toHaveCount(0);
});

test("theme, menu, anchored sections and the investment Easter egg", async ({ page }, info) => {
  await page.goto("/");
  await page.locator(".site-nav button[title*='Ctrl']").click();
  await expect(page.locator("html")).toHaveClass(/light/);
  const menu = button(page, info.project.name === "phone" ? "Menu" : "Portfolio");
  await menu.click();
  await expect(page.locator("#site-index")).toBeVisible();
  await expect(page.locator("a[href='/colleges']")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await menu.click();
  await page.locator("#site-index a[href='/#athletics']").click();
  await expect(page.locator("#athletics")).toBeInViewport();
  await page.locator("#awards button").last().click();
  await expect(page.locator("#awards button").last()).toHaveAttribute("aria-pressed", "true");
  await page.goto("/services");
  await expect(page.locator('[data-easter-egg="investment-card"]')).toHaveCount(1);
  await page.keyboard.type("bear");
  await expect(page.locator('[data-easter-egg="investment-card"]')).toHaveCSS(
    "filter",
    "brightness(0.7) saturate(2)",
  );
});

test("pointer controls respond, plots stay in sync, contact works without posting", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".atlas-pin")).toHaveCSS("opacity", "1");
  const globe = await page.locator(".atlas").boundingBox();
  const x = globe!.x + globe!.width / 2,
    y = globe!.y + globe!.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + globe!.width * 0.68, y, { steps: 12 });
  await page.mouse.up();
  await expect(page.locator(".atlas-pin")).toHaveCSS("opacity", "0");
  await page.locator(".atlas").press("Home");
  await expect(page.locator(".atlas-pin")).toHaveCSS("opacity", "1");
  await page.goto("/projects");
  await page.getByText("Flight data and graphs").click();
  await page.locator(".flight figure input").first().press("End");
  await expect(button(page, "Replay")).toBeVisible();
  await expect(page.locator(".flight figure input").last()).not.toHaveValue("0");
  await page.goto("/contact");
  await page.getByPlaceholder("Your name").fill("Local preview");
  await page.getByPlaceholder("Your email").focus();
  await page.getByPlaceholder("Your message").focus();
  await button(page, "Ask my AI Assistant").click();
  const panel = page.getByRole("region", { name: "AI Assistant" });
  await expect(panel).toBeVisible();
  await panel.getByRole("button", { name: "Close Chat" }).click();
  await expect(panel).toHaveCount(0);
});

test("landing controls fit compact screens in Spanish", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("lang", "es"));
  await page.goto("/");
  await expect(page.locator(".enter")).toHaveText("Entrar");
  for (const [width, height] of [
    [320, 568],
    [360, 680],
    [810, 430],
    [768, 1024],
    [1024, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator(".enter")).toBeInViewport({ ratio: 0.99 });
    await expect(page.locator(".station")).toBeInViewport({ ratio: 0.99 });
    expect(await page.locator(".opening").evaluate((n) => n.scrollLeft)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
