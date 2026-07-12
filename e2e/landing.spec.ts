import { type ConsoleMessage, expect, type Page, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/tipe",
  "/tipe/tipe-36-72",
  "/kpr",
  "/galeri",
  "/tentang",
  "/kontak",
];

const MOBILE = { width: 390, height: 844 };

function collectErrors(page: Page): string[] {
  const collected: string[] = [];
  page.on("console", (msg: ConsoleMessage) => {
    if (msg.type() === "error") collected.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => collected.push(`pageerror: ${err.message}`));
  return collected;
}

/**
 * Every image on the page is remote (Unsplash), so waiting for the `load`
 * event makes navigation hostage to a third-party CDN and turns the whole
 * suite flaky under parallel workers. Wait for the DOM instead and assert on
 * image loading explicitly where it matters.
 *
 * `domcontentloaded` alone returns before React hydrates, and clicks landing
 * before hydration are silently dropped, so gate on React having attached to
 * the DOM. React only sets `__reactFiber$…` on nodes once hydration runs.
 */
async function goto(page: Page, route: string) {
  const res = await page.goto(route, { waitUntil: "domcontentloaded" });
  expect(res?.status()).toBeLessThan(400);
  await page.waitForFunction(() =>
    Object.keys(document.body).some((k) => k.startsWith("__reactFiber$")),
  );
  return res;
}

/**
 * Submitting the lead form has two waits worth being explicit about:
 *
 * 1. The button ships disabled and an effect enables it once the island
 *    hydrates, so `toBeEnabled` is what proves React's handler is attached.
 * 2. The form sits inside <Reveal>, which transforms it for 0.6s as it enters
 *    the viewport. Clicking mid-transition lets the browser hit-test against a
 *    stale position and swallow the click, so wait until the button stops
 *    moving.
 */
async function submitLeadForm(page: Page) {
  const submit = page.getByRole("button", { name: /Kirim via WhatsApp/ });
  await expect(submit).toBeEnabled();

  let previous = "";
  await expect
    .poll(
      async () => {
        const box = await submit.boundingBox();
        const current = box ? `${Math.round(box.x)},${Math.round(box.y)}` : "";
        const settled = current !== "" && current === previous;
        previous = current;
        return settled;
      },
      { message: "submit button never stopped moving", timeout: 5_000 },
    )
    .toBe(true);

  await submit.click();
}

test.describe("Landing template — smoke + flows", () => {
  for (const route of ROUTES) {
    test(`route ${route} renders without console/page errors`, async ({
      page,
    }) => {
      const errors = collectErrors(page);
      await goto(page, route);
      await expect(page.locator("main, section").first()).toBeVisible();
      await expect(page.locator("h1")).toHaveCount(1);
      expect(errors).toEqual([]);
    });
  }

  test("KPR calculator updates and exposes a WhatsApp link", async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await goto(page, "/kpr");
    await page.fill("#kpr-harga", "750000000");
    await expect(
      page.locator("section#kpr").getByText("Estimasi Cicilan").first(),
    ).toBeVisible();
    const wa = page
      .locator(
        'section#kpr a[href*="wa.me"], section#kpr a[href*="api.whatsapp.com"]',
      )
      .first();
    await expect(wa).toHaveAttribute("href", /wa\.me|api\.whatsapp\.com/);
    expect(errors).toEqual([]);
  });

  test("lead form builds a WhatsApp deep link on submit", async ({
    page,
    context,
  }) => {
    const errors = collectErrors(page);
    await goto(page, "/");
    await page.fill('input[placeholder="cth. Budi Santoso"]', "Budi Santoso");
    await page.fill('input[placeholder="cth. 081234567890"]', "081234567890");
    await page.getByText("Pilih tipe unit…").click();
    await page.getByRole("option").first().click();

    const popupPromise = context.waitForEvent("page", { timeout: 8_000 });
    await submitLeadForm(page);
    const popup = await popupPromise;
    await expect(popup).toHaveURL(/wa\.me|api\.whatsapp\.com/);
    expect(popup.url()).toContain("Budi");
    expect(errors).toEqual([]);
  });

  test("floating WhatsApp button is present site-wide", async ({ page }) => {
    // Target the floating button itself: a bare `wa.me` selector also matches
    // the header pill, which is deliberately hidden below the sm breakpoint.
    for (const route of ROUTES) {
      await goto(page, route);
      // getByRole would also match the header pill, which carries the same
      // accessible name; only the floating button has the aria-label.
      const floating = page.getByLabel("Chat WhatsApp");
      await expect(floating, `floating WA button on ${route}`).toBeVisible();
      await expect(floating).toHaveAttribute("href", /wa\.me/);
    }
  });

  test("gallery lightbox opens on image click", async ({ page }) => {
    await goto(page, "/galeri");
    await page.locator(".gallery-tile").first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("every unit type has a reachable detail page", async ({ page }) => {
    await goto(page, "/tipe");
    const links = await page
      .locator('a[href^="/tipe/"]')
      .evaluateAll((els) => [
        ...new Set(els.map((e) => e.getAttribute("href"))),
      ]);
    expect(links.length).toBeGreaterThan(0);
    for (const href of links) {
      const res = await page.goto(href as string, {
        waitUntil: "domcontentloaded",
      });
      expect(res?.status(), `${href} should resolve`).toBeLessThan(400);
      await expect(page.locator("h1")).toHaveCount(1);
    }
  });
});

test.describe("Lead form validation", () => {
  test("blocks an empty submit and reports every field", async ({ page }) => {
    await goto(page, "/kontak");
    await submitLeadForm(page);
    await expect(page.getByText("Nama wajib diisi.")).toBeVisible();
    await expect(
      page.getByText("No. HP tidak valid (min. 9 digit)."),
    ).toBeVisible();
    await expect(page.getByText("Pilih tipe unit.")).toBeVisible();
  });

  test("rejects a phone number that is too short", async ({ page }) => {
    await goto(page, "/kontak");
    await page.fill('input[placeholder="cth. Budi Santoso"]', "Budi");
    await page.fill('input[placeholder="cth. 081234567890"]', "0812");
    await submitLeadForm(page);
    await expect(
      page.getByText("No. HP tidak valid (min. 9 digit)."),
    ).toBeVisible();
  });
});

test.describe("UI/UX regressions", () => {
  /* These drive specific viewports, so they only need to run once — the
     cross-browser projects cover the real user flows above instead. */
  // biome-ignore lint/correctness/noEmptyPattern: Playwright requires a fixtures object pattern here, even with no fixture used.
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium",
      "viewport-driven checks run on the desktop chromium project only",
    );
  });

  test("images are served through the Next image optimizer", async ({
    page,
  }) => {
    // Regression: raw <img> tags pointed straight at Unsplash, shipping
    // unoptimized full-size JPEGs and making the site depend on a third-party
    // CDN at render time.
    await goto(page, "/");
    await page.waitForTimeout(2_000);
    const unoptimized = await page
      .locator("img")
      .evaluateAll((els) =>
        els
          .map((i) => (i as HTMLImageElement).currentSrc)
          .filter((src) => src && !src.includes("/_next/image")),
      );
    expect(unoptimized).toEqual([]);
  });

  test("no placeholder or empty links ship to production", async ({ page }) => {
    for (const route of ROUTES) {
      await goto(page, route);
      const dead = await page.locator("a").evaluateAll((els) =>
        els
          .filter((e) => {
            const h = e.getAttribute("href");
            return !h || h === "#";
          })
          .map((e) => e.textContent?.trim() || e.getAttribute("aria-label")),
      );
      expect(dead, `dead links on ${route}`).toEqual([]);
    }
  });

  test("all images resolve (no broken assets)", async ({ page }) => {
    for (const route of ROUTES) {
      await goto(page, route);
      // Poll rather than sleep: in dev the image optimizer transcodes on
      // demand, so a fixed wait is a race under parallel workers.
      await expect
        .poll(
          () =>
            page.locator("img").evaluateAll((els) =>
              els
                .filter((img) => {
                  const i = img as HTMLImageElement;
                  return i.complete && i.naturalWidth === 0;
                })
                .map((i) => (i as HTMLImageElement).currentSrc),
            ),
          { message: `broken images on ${route}`, timeout: 20_000 },
        )
        .toEqual([]);
    }
  });

  test("every image has alt text", async ({ page }) => {
    await goto(page, "/");
    const missing = await page
      .locator("img")
      .evaluateAll((els) =>
        els
          .filter((i) => !i.getAttribute("alt"))
          .map((i) => i.getAttribute("src")),
      );
    expect(missing).toEqual([]);
  });

  test("no horizontal overflow on mobile", async ({ page }) => {
    await page.setViewportSize(MOBILE);
    for (const route of ROUTES) {
      await goto(page, route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `horizontal scroll on ${route}`).toBeLessThanOrEqual(0);
    }
  });

  test("header WhatsApp pill is hidden on mobile, shown on desktop", async ({
    page,
  }) => {
    // Regression: the .btn-* classes used to hardcode `display: inline-flex`,
    // which beat the `hidden` utility and left the pill crowding the mobile
    // header next to the hamburger.
    await page.setViewportSize(MOBILE);
    await goto(page, "/");
    const pill = page.locator('header a[href*="wa.me"]').first();
    await expect(pill).toBeHidden();

    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(pill).toBeVisible();
  });

  test("mobile menu opens, navigates and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize(MOBILE);
    await goto(page, "/");

    const burger = page.getByRole("button", { name: "Buka menu" });
    await expect(burger).toBeVisible();
    await burger.click();

    const menu = page.locator("a.mobilelink");
    await expect(menu.first()).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Tutup menu" }),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menu.first()).toBeHidden();

    await burger.click();
    await page.locator("a.mobilelink", { hasText: "Simulasi KPR" }).click();
    await expect(page).toHaveURL(/\/kpr$/);
    await expect(menu.first()).toBeHidden();
  });

  test("page heading is not repeated by the section below it", async ({
    page,
  }) => {
    // Regression: route pages introduce a section with <PageHeader>, and the
    // section used to render the same title/subtitle again right underneath.
    for (const route of ROUTES) {
      await goto(page, route);
      const h1 = (await page.locator("h1").innerText()).trim();
      const repeated = await page
        .locator("h2")
        .evaluateAll(
          (els, heading) =>
            els
              .map((e) => e.textContent?.trim() ?? "")
              .filter((t) => t === heading),
          h1,
        );
      expect(repeated, `"${h1}" repeated as an h2 on ${route}`).toEqual([]);
    }
  });

  test("interactive controls meet a minimum tap-target size on mobile", async ({
    page,
  }) => {
    await page.setViewportSize(MOBILE);
    await goto(page, "/");
    const tiny = await page
      .locator("footer a.social-ic, header button")
      .evaluateAll((els) =>
        els
          .map((e) => {
            const r = e.getBoundingClientRect();
            return {
              label: e.getAttribute("aria-label"),
              w: r.width,
              h: r.height,
            };
          })
          .filter((m) => m.w > 0 && (m.w < 40 || m.h < 40)),
      );
    expect(tiny).toEqual([]);
  });
});
