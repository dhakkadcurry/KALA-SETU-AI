import path from "path";
import { expect, Page, test } from "@playwright/test";

async function selectLanguage(page: Page, code: string) {
  const trigger = page
    .locator('[data-testid="language-dropdown-trigger"]:visible')
    .first();
  await trigger.click();
  await page
    .locator(`[data-testid="language-option-${code}"]:visible`)
    .first()
    .click();
}

test.describe("KalaSetu AI End-to-End Flow", () => {
  test("1. seeds 4 Sellers & 2 Buyers on first load, renders 5-language UI, open Studio & Seller Gate", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/", { waitUntil: "domcontentloaded" });

    // Single Login button (no separate Buyer/Seller login buttons)
    await expect(page.getByTestId("navbar-login-btn")).toBeVisible();
    await expect(page.getByRole("link", { name: /Buyer Login/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Seller Login/i })).toHaveCount(0);

    // Logo check
    const logoImg = page.getByAltText("KalaSetu AI Emblem");
    await expect(logoImg).toBeVisible();
    const loaded = await logoImg.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
    );
    expect(loaded).toBe(true);

    await selectLanguage(page, "en");
    await expect(
      page.getByRole("tab", { name: /Explore Shops/i })
    ).toHaveAttribute("aria-selected", "true");

    // 4 Seeded Sellers & their artworks appear immediately in both sliders
    const shopsSlider = page.getByTestId("horizontal-shops-slider");
    const verticalSlider = page.getByTestId("vertical-artworks-slider");
    await expect(verticalSlider).toBeVisible();
    await expect(shopsSlider).toBeVisible();

    for (const storeName of [
      "Kutch Loom Collective",
      "Bankura Terracotta Studio",
      "Swamimalai Brass Works",
      "Mithila Heritage Arts",
    ]) {
      await expect(shopsSlider.getByText(storeName).first()).toBeVisible();
    }

    await expect(
      verticalSlider
        .getByText("Handwoven Kutchi Kala-Cotton Festive Shawl")
        .first()
    ).toBeVisible();
    await expect(
      verticalSlider
        .getByText("Panchmura Hand-Coiled Bankura Terracotta Horse")
        .first()
    ).toBeVisible();

    // Full-page 6-language translation
    await selectLanguage(page, "hi");
    await expect(
      page.getByRole("tab", { name: /खरीदार बाज़ार/ })
    ).toBeVisible();
    await expect(page.getByTestId("navbar-login-btn")).toContainText("लॉगिन");

    await selectLanguage(page, "bn");
    await expect(page.getByRole("tab", { name: /ক্রেতা বাজার/ })).toBeVisible();

    await selectLanguage(page, "mr");
    await expect(
      page.getByRole("tab", { name: /खरेदीदार बाजार/ })
    ).toBeVisible();

    await selectLanguage(page, "ta");
    await expect(
      page.getByRole("tab", { name: /வாங்குபவர் சந்தை/ })
    ).toBeVisible();

    await selectLanguage(page, "gu");
    await expect(
      page.getByRole("tab", { name: /દુકાનો જુઓ/ })
    ).toBeVisible();

    await selectLanguage(page, "en");

    // Guest can explore Artisan Studio and hits Seller Gate on Publish
    await page.getByRole("tab", { name: /Artisan Studio/i }).click();
    await page.getByRole("button", { name: /Embroidered Potli/i }).click();
    await page.getByRole("button", { name: /Create My Storefront/i }).click();

    await expect(
      page.getByText(/Fair-Pricing Co-Pilot/i).first()
    ).toBeVisible({ timeout: 20_000 });

    await page.getByTestId("studio-publish-btn").click();
    const gateModal = page.getByTestId("seller-gate-modal");
    await expect(gateModal).toBeVisible();
    await expect(
      gateModal.getByRole("link", { name: /Register as New Seller/i })
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("2. pre-populates 6 seeded accounts in Quick Account Switch and supports Buyer Profile Account Removal Danger Zone", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");

    const switchPanel = page.getByTestId("quick-account-switch");
    for (const seededEmail of [
      "meera@kalasetu.in",
      "ramesh@kalasetu.in",
      "lakshmi@kalasetu.in",
      "sita@kalasetu.in",
      "ananya@kalasetu.in",
      "rohan@kalasetu.in",
    ]) {
      await expect(
        switchPanel.getByTestId(`saved-account-${seededEmail}`)
      ).toBeVisible();
    }

    // 1-click Switch to Seeded Buyer Ananya Sharma -> sees pre-seeded Order Tracking
    await switchPanel
      .getByTestId("saved-account-ananya@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();

    await expect(page).toHaveURL(/\/profile/);
    await expect(page.locator("#profile-email")).toHaveValue(
      "ananya@kalasetu.in"
    );
    await expect(page.locator("#profile-state")).toHaveValue("Maharashtra");
    await expect(page.getByTestId("order-card-KS-ORD-91402A")).toBeVisible();
    await expect(page.getByTestId("order-card-KS-ORD-90218C")).toBeVisible();

    // Switch via Navbar Quick Switch to Buyer Rohan Verma -> sees Uttar Pradesh + Order KS-ORD-92511B
    const visibleAccountBtn = page.locator(
      '[data-testid="navbar-account-button"]:visible'
    );
    await visibleAccountBtn.click();
    await page
      .locator('[data-testid="navbar-account-menu"]:visible')
      .getByTestId("navbar-switch-rohan@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();

    await expect(page.locator("#profile-email")).toHaveValue(
      "rohan@kalasetu.in"
    );
    await expect(page.locator("#profile-state")).toHaveValue("Uttar Pradesh");
    await expect(page.getByTestId("order-card-KS-ORD-92511B")).toBeVisible();

    // Danger Zone at bottom of Buyer Profile -> Check Hindi translation then switch back to EN & remove Rohan
    const dangerZone = page.getByTestId("buyer-danger-zone");
    await dangerZone.scrollIntoViewIfNeeded();
    await selectLanguage(page, "hi");
    await expect(
      page.getByTestId("remove-buyer-account-btn")
    ).toContainText("उपयोगकर्ता खाता हटाएं");
    await selectLanguage(page, "en");

    await page.getByTestId("remove-buyer-account-btn").click();
    const modal = page.getByTestId("remove-buyer-modal");
    await expect(modal).toBeVisible();
    await expect(modal).toContainText(
      "Are you sure you want to permanently remove your buyer account and order history? This action cannot be undone."
    );
    await page.getByTestId("confirm-remove-buyer-btn").click();

    // Redirects to Buyers landing page as guest + shows toast
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId("kalasetu-flash-toast")).toContainText(
      "Your account has been removed"
    );
    await expect(
      page.locator('[data-testid="navbar-login-btn"]:visible')
    ).toBeVisible();

    // Reloading does NOT re-seed deleted account & Sign In fails
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await expect(
      page
        .getByTestId("quick-account-switch")
        .getByTestId("saved-account-rohan@kalasetu.in")
    ).toHaveCount(0);
    await expect(
      page
        .getByTestId("quick-account-switch")
        .getByTestId("saved-account-ananya@kalasetu.in")
    ).toBeVisible();

    await page.locator("#auth-email").fill("rohan@kalasetu.in");
    await page.locator("#auth-password").fill("buyer123");
    await page.getByRole("button", { name: "Sign In", exact: true }).click();
    await expect(
      page.getByText(/Invalid email or password/i)
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("3. removes seeded Seller Store & Artworks via Artisan Studio Danger Zone immediately from sliders & catalog", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    // Quick-switch to Seeded Seller Ramesh Prajapati (Bankura Terracotta Studio)
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");
    await page
      .getByTestId("quick-account-switch")
      .getByTestId("saved-account-ramesh@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();

    await expect(page).toHaveURL(/\/\?tab=studio/);
    const visibleAccountBtn = page.locator(
      '[data-testid="navbar-account-button"]:visible'
    );
    await expect(visibleAccountBtn).toContainText("Bankura Terracotta Studio");

    // Scroll to Seller Danger Zone at bottom of Artisan Studio
    const sellerDanger = page.getByTestId("seller-danger-zone");
    await sellerDanger.scrollIntoViewIfNeeded();
    await expect(sellerDanger).toBeVisible();

    // Verify localized Bengali Danger Zone label works then switch back to EN
    await selectLanguage(page, "bn");
    await expect(
      page.getByTestId("remove-seller-account-btn")
    ).toContainText("দোকান ও বিক্রেতা অ্যাকাউন্ট মুছুন");
    await selectLanguage(page, "en");

    await page.getByTestId("remove-seller-account-btn").click();
    const modal = page.getByTestId("remove-seller-modal");
    await expect(modal).toBeVisible();
    await expect(modal).toContainText(
      "Are you sure you want to permanently remove your store, all published artworks, and your seller account? This action cannot be undone."
    );
    await page.getByTestId("confirm-remove-seller-btn").click();

    // Toast + redirected to Buyers Landing Page as Guest
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId("kalasetu-flash-toast")).toContainText(
      "Your store and seller account have been removed"
    );
    await expect(
      page.locator('[data-testid="navbar-login-btn"]:visible')
    ).toBeVisible();
    await expect(
      page.getByRole("tab", { name: /Explore Shops/i })
    ).toHaveAttribute("aria-selected", "true");

    // Store and all linked artworks immediately gone from sliders and catalog
    const shopsSlider = page.getByTestId("horizontal-shops-slider");
    const verticalSlider = page.getByTestId("vertical-artworks-slider");
    await expect(
      shopsSlider.getByText("Bankura Terracotta Studio")
    ).toHaveCount(0);
    await expect(
      verticalSlider.getByText("Panchmura Hand-Coiled Bankura Terracotta Horse")
    ).toHaveCount(0);
    await expect(
      page.getByText("Bankura Burnished Festive Clay Diya Set (12 pcs)")
    ).toHaveCount(0);

    // Other seeded sellers stay intact
    await expect(
      shopsSlider.getByText("Kutch Loom Collective").first()
    ).toBeVisible();

    // Reload keeps deleted store permanently removed & gone from Quick Account Switch
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(
      page
        .getByTestId("horizontal-shops-slider")
        .getByText("Bankura Terracotta Studio")
    ).toHaveCount(0);

    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await expect(
      page
        .getByTestId("quick-account-switch")
        .getByTestId("saved-account-ramesh@kalasetu.in")
    ).toHaveCount(0);

    expect(pageErrors).toEqual([]);
  });

  test("4. dynamically registers new Buyer with prefilled Place Order and live Order Tracking", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/login?tab=register-buyer", {
      waitUntil: "domcontentloaded",
    });
    await selectLanguage(page, "en");
    await page.locator("#buyer-full-name").fill("Meera Patel");
    await page.locator("#buyer-email").fill("meera.patel@example.com");
    await page.locator("#buyer-password").fill("pass1234");
    await page.locator("#buyer-phone").fill("9811223344");
    await page.locator("#buyer-state").selectOption("Gujarat");
    await page.locator("#buyer-address").fill("14 Lotus Enclave, Ahmedabad");
    await page.getByRole("button", { name: "Register as New Buyer" }).click();
    await expect(page).toHaveURL(/\/$/);

    await page.goto("/place-order?item=art-kutch-shawl", {
      waitUntil: "domcontentloaded",
    });
    await expect(page.locator("#checkout-full-name")).toHaveValue("Meera Patel");
    await expect(page.locator("#checkout-state")).toHaveValue("Gujarat");
    await page.getByRole("button", { name: /Confirm Order/i }).click();
    const orderId = (
      await page.getByTestId("confirmed-order-id").textContent()
    )?.trim();
    expect(orderId).toContain("KS-ORD-");

    await page
      .getByRole("link", { name: /Track Order Live in My Profile/i })
      .click();
    await expect(page).toHaveURL(/\/profile/);
    await expect(page.getByTestId(`order-card-${orderId}`)).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("5. dynamically registers new Seller, publishes craft live, and removes custom Seller store & artworks", async ({
    page,
  }) => {
    test.setTimeout(150_000);
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/login?tab=register-seller", {
      waitUntil: "domcontentloaded",
    });
    await selectLanguage(page, "en");
    await page.locator("#seller-full-name").fill("Arjun Kumbhar");
    await page.locator("#seller-store-name").fill("Arjun Clay Works");
    await page.locator("#seller-email").fill("arjun.kumbhar@example.com");
    await page.locator("#seller-password").fill("sell1234");
    await page.locator("#seller-workpiece-name").fill("Earthen Heritage Lamps");
    await expect(page.locator("#seller-city")).toHaveValue("");
    await expect(page.locator("#seller-state")).toHaveValue("");
    await page.locator("#seller-city").fill("Khurja");
    await page.locator("#seller-state").selectOption("Uttar Pradesh");

    const sampleImg = path.join(
      process.cwd(),
      "public",
      "samples",
      "terracotta-diya.jpg"
    );
    const secondImg = path.join(
      process.cwd(),
      "public",
      "samples",
      "blue-pottery.jpg"
    );
    await page.locator("#seller-shop-photo").setInputFiles(sampleImg);
    await page.locator("#seller-workplace-photo").setInputFiles(secondImg);
    await page
      .locator("#seller-workpieces-photo")
      .setInputFiles([sampleImg, secondImg]);
    await page.locator("#seller-aadhaar").fill("123456789012");
    await page.locator("#seller-phone").fill("9876543210");
    await page.locator("#seller-upi").fill("arjun@upi");
    await page
      .getByRole("button", { name: /Register Store & Continue to Studio/i })
      .click();

    await expect(page).toHaveURL(/\/\?tab=studio/);
    await page.getByRole("button", { name: /Embroidered Potli/i }).click();
    await page.getByRole("button", { name: /Create My Storefront/i }).click();
    await expect(
      page.getByText(/Fair-Pricing Co-Pilot/i).first()
    ).toBeVisible({ timeout: 20_000 });
    await page.getByTestId("studio-publish-btn").click();
    await expect(page.getByTestId("studio-publish-success")).toBeVisible();
    await page.getByRole("button", { name: /Explore in Marketplace/i }).click();

    await expect(
      page
        .getByTestId("horizontal-shops-slider")
        .getByText("Arjun Clay Works")
        .first()
    ).toBeVisible();

    // Return to Studio & delete Arjun Clay Works -> both custom store and custom published artwork vanish
    await page.getByRole("tab", { name: /Artisan Studio/i }).click();
    await page.getByTestId("seller-danger-zone").scrollIntoViewIfNeeded();
    await page.getByTestId("remove-seller-account-btn").click();
    await page.getByTestId("confirm-remove-seller-btn").click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId("kalasetu-flash-toast")).toContainText(
      "Your store and seller account have been removed"
    );
    await expect(
      page.getByTestId("horizontal-shops-slider").getByText("Arjun Clay Works")
    ).toHaveCount(0);

    expect(pageErrors).toEqual([]);
  });

  test("6. opens Seller Your Store dashboard, toggles 7D/30D/12M analytics, edits Shop Details to Buyers page, and manages Store Items", async ({
    page,
  }) => {
    test.setTimeout(150_000);
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    // Switch to seeded Seller Meera Devi -> click navbar "Your Store"
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");
    await page
      .getByTestId("quick-account-switch")
      .getByTestId("saved-account-meera@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();

    await expect(page).toHaveURL(/\/\?tab=studio/);
    const yourStoreLink = page.locator(
      '[data-testid="navbar-your-store-link"]:visible'
    );
    await expect(yourStoreLink).toBeVisible();
    await yourStoreLink.click();

    await expect(page).toHaveURL(/\/seller\/store/);
    await expect(page.getByTestId("seller-dashboard-store-name")).toHaveText(
      "Kutch Loom Collective"
    );

    // 4 KPI cards & Week / Month / Year timeframe toggle
    const revText7d = (
      await page.getByTestId("kpi-total-revenue").textContent()
    )?.trim();
    await page.getByTestId("chart-timeframe-30d").click();
    await expect(page.getByTestId("sales-chart-tooltip")).toContainText("Wk 4");
    const revText30d = (
      await page.getByTestId("kpi-total-revenue").textContent()
    )?.trim();
    expect(revText30d).not.toEqual(revText7d);

    await page.getByTestId("chart-timeframe-12m").click();
    await expect(page.getByTestId("sales-chart-tooltip")).toContainText("Dec");

    // 5-language support on /seller/store
    await selectLanguage(page, "hi");
    await expect(page.getByTestId("go-to-studio-btn")).toContainText(
      "स्टूडियो पर जाएं"
    );
    await selectLanguage(page, "en");

    // Edit Shop Details modal -> reflects on Buyers page immediately
    await page.getByTestId("edit-shop-details-btn").click();
    await expect(page.getByTestId("edit-shop-modal")).toBeVisible();
    await page
      .locator("#edit-store-name")
      .fill("Kutch Loom Heritage Studio Edited");
    await page.getByTestId("save-shop-details-btn").click();
    await expect(page.getByTestId("seller-dashboard-store-name")).toHaveText(
      "Kutch Loom Heritage Studio Edited"
    );

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page
        .getByTestId("horizontal-shops-slider")
        .getByText("Kutch Loom Heritage Studio Edited")
        .first()
    ).toBeVisible();

    // Go back to /seller/store -> manage item price & stock -> Go to Studio -> publish -> appears in Store Items for Sale
    await page
      .locator('[data-testid="navbar-your-store-link"]:visible')
      .click();
    await expect(page).toHaveURL(/\/seller\/store/);

    await page.getByTestId("toggle-stock-art-kutch-shawl").click();
    await expect(
      page.getByTestId("seller-item-status-art-kutch-shawl")
    ).toContainText("Out of Stock");

    await page.getByTestId("edit-price-art-kutch-shawl").click();
    await page.getByTestId("price-input-art-kutch-shawl").fill("2990");
    await page.getByTestId("save-price-art-kutch-shawl").click();
    await expect(
      page.getByTestId("seller-item-price-art-kutch-shawl")
    ).toContainText("2,990");

    // Click Go to Studio -> publish new artwork -> returns & appears in Store Items for Sale
    await page.getByTestId("go-to-studio-btn").click();
    await expect(page).toHaveURL(/\/\?tab=studio/);
    await page.getByRole("button", { name: /Embroidered Potli/i }).click();
    await page.getByRole("button", { name: /Create My Storefront/i }).click();
    await expect(
      page.getByText(/Fair-Pricing Co-Pilot/i).first()
    ).toBeVisible({ timeout: 20_000 });
    await page.getByTestId("studio-publish-btn").click();
    await expect(page.getByTestId("studio-publish-success")).toBeVisible();

    await page.getByTestId("studio-view-in-store-link").click();
    await expect(page).toHaveURL(/\/seller\/store/);
    await expect(
      page
        .getByTestId("seller-store-items")
        .getByText(/Embroidered|Potli/i)
        .first()
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("7. marks pending Order as Completed in Your Store, syncs live to Buyer Tracking, and supports Your Store Danger Zone removal", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    // Log in as Ramesh Prajapati (Bankura Terracotta Studio -> has Ananya's pending order KS-ORD-91402A)
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");
    await page
      .getByTestId("quick-account-switch")
      .getByTestId("saved-account-ramesh@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();
    await expect(page).toHaveURL(/\/\?tab=studio/);

    await page
      .locator('[data-testid="navbar-your-store-link"]:visible')
      .click();
    await expect(page).toHaveURL(/\/seller\/store/);

    // Mark Pending order KS-ORD-91402A as Completed -> moves to Completed tab
    await expect(
      page.getByTestId("seller-order-card-KS-ORD-91402A")
    ).toBeVisible();
    await page.getByTestId("mark-completed-KS-ORD-91402A").click();

    await expect(
      page.getByTestId("seller-order-card-KS-ORD-91402A")
    ).toHaveCount(0);
    await page.getByTestId("orders-tab-completed").click();
    await expect(
      page.getByTestId("seller-order-card-KS-ORD-91402A")
    ).toBeVisible();

    // Quick-switch to Buyer Ananya Sharma -> confirms KS-ORD-91402A shows Delivered (4/4 steps active)
    await page.locator('[data-testid="navbar-account-button"]:visible').click();
    await page
      .locator('[data-testid="navbar-account-menu"]:visible')
      .getByTestId("navbar-switch-ananya@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();
    await expect(page).toHaveURL(/\/profile/);
    await expect(
      page
        .getByTestId("order-card-KS-ORD-91402A")
        .locator('[data-step-active="true"]')
    ).toHaveCount(4);

    // Switch back to Ramesh -> verify /seller/store Danger Zone deletes store cleanly
    await page.locator('[data-testid="navbar-account-button"]:visible').click();
    await page
      .locator('[data-testid="navbar-account-menu"]:visible')
      .getByTestId("navbar-switch-ramesh@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();
    await expect(page).toHaveURL(/\/\?tab=studio/);
    await page
      .locator('[data-testid="navbar-your-store-link"]:visible')
      .click();
    await expect(page).toHaveURL(/\/seller\/store/);

    const storeDangerZone = page.getByTestId("seller-store-danger-zone");
    await storeDangerZone.scrollIntoViewIfNeeded();
    await expect(
      storeDangerZone.getByTestId("remove-seller-account-btn")
    ).toContainText("Delete Store & Seller Account");
    await storeDangerZone.getByTestId("remove-seller-account-btn").click();
    const confirmDeleteBtn = page.locator(
      '[data-testid="confirm-remove-seller-btn"]:visible'
    );
    await expect(confirmDeleteBtn).toBeDisabled();
    await page
      .getByTestId("confirm-delete-store-input")
      .fill("Bankura Terracotta Studio");
    await expect(confirmDeleteBtn).toBeEnabled();
    await confirmDeleteBtn.click();

    await expect(page).toHaveURL(/\/$/);
    await expect(
      page
        .getByTestId("horizontal-shops-slider")
        .getByText("Bankura Terracotta Studio")
    ).toHaveCount(0);

    expect(pageErrors).toEqual([]);
  });

  test("8. passes zero runtime console/HTTP errors across all routes including /seller/store", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("response", (res) => {
      if (res.status() >= 400) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    const routesToCheck = [
      "/",
      "/?tab=studio",
      "/studio",
      "/login",
      "/buyer-login",
      "/seller-login",
      "/seller/store",
      "/profile",
      "/orders",
      "/place-order?item=art-kutch-shawl",
      "/store/art-kutch-shawl",
      "/store/store-kutch-loom",
    ];

    for (const route of routesToCheck) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toBeVisible();
    }

    await page.goto("/place-order?item=art-kutch-shawl", {
      waitUntil: "domcontentloaded",
    });
    const prompt = page.getByTestId("guest-checkout-auth-prompt");
    await expect(prompt).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test("9. Adaptics 2026 polish: deduplicated 36-item count, unique brass media, ceramics/embroidery taxonomy, filter chips, slider controls, fair pricing drawer, trust strip & low-data mode", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");

    // 1. Dynamic listing counter matches rendered grid article count (36 unique SKUs, zero "Set of 12" duplicate)
    const countBanner = page.getByTestId("listings-count");
    await expect(countBanner).toContainText(/Showing\s+36\s+handcrafted listings/i);
    await expect(page.locator("article")).toHaveCount(36);
    await expect(
      page.getByText("Handcrafted Terracotta Diya Set (Set of 12)")
    ).toHaveCount(0);

    // 2. Brass/puja items use unique media URLs and scroll into view so lazy images load with naturalWidth > 0
    const brassArticles = page.locator("article").filter({
      hasText:
        /Swamimalai Chola-Style|Thanjavur Hand-Chased Brass|Swamimalai Annapakshi/i,
    });
    const brassCount = await brassArticles.count();
    expect(brassCount).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < brassCount; i++) {
      await brassArticles.nth(i).scrollIntoViewIfNeeded();
    }
    await expect(async () => {
      const brassImages = await brassArticles.locator("img").evaluateAll((imgs) =>
        imgs.map((el) => ({
          alt: (el as HTMLImageElement).alt,
          src: (el as HTMLImageElement).getAttribute("src"),
          complete: (el as HTMLImageElement).complete,
          naturalWidth: (el as HTMLImageElement).naturalWidth,
        }))
      );
      const uniqueBrassSrcs = new Set(brassImages.map((img) => img.src));
      expect(uniqueBrassSrcs.size).toBe(brassImages.length);
      for (const img of brassImages) {
        expect(img.complete).toBe(true);
        expect(img.naturalWidth).toBeGreaterThan(0);
      }
    }).toPass({ timeout: 10_000 });

    // 3. Ceramics taxonomy + multi-tag Embroidery support + active filter chips & Clear all
    await page.getByTestId("category-chip-ceramics").click();
    await expect(countBanner).toContainText(/Showing\s+7\s+handcrafted listings/i);
    await expect(page.locator("article")).toHaveCount(7);
    await expect(
      page.getByText("Khurja Indigo Floral Ceramic Chai Kettle & 2 Kulhads").first()
    ).toBeVisible();
    await expect(
      page.getByText("Hand-Glazed Persian-Motif Amphora Vase").first()
    ).toBeVisible();
    await expect(
      page.getByText("Turquoise Lattice Hand-Glazed Ceramic Planter Pair").first()
    ).toBeVisible();
    await expect(page.getByTestId("active-filter-chips")).toBeVisible();

    await page.getByTestId("category-chip-embroidery").click();
    await expect(countBanner).toContainText(/Showing\s+7\s+handcrafted listings/i);
    await expect(page.locator("article")).toHaveCount(7);
    await expect(
      page.getByText("Kutchi Soof & Shisha Mirror Embroidered Pouch").first()
    ).toBeVisible();

    await page.getByTestId("clear-all-filters").click();
    await expect(countBanner).toContainText(/Showing\s+36\s+handcrafted listings/i);
    await expect(page.locator("article")).toHaveCount(36);

    // 4. Slider explicit controls (Previous/Next/Pause)
    const verticalSlider = page.getByTestId("vertical-artworks-slider");
    const nextArtBtn = verticalSlider.getByRole("button", {
      name: "Next showcase item",
    });
    await nextArtBtn.click();
    await expect(
      verticalSlider.getByRole("button", { name: "Resume" })
    ).toHaveAttribute("aria-pressed", "true");

    // 5. Direct-Order Trust Strip & Fair-Pricing Co-Pilot inside Quick View Drawer
    await expect(page.getByTestId("direct-order-trust-strip").first()).toBeVisible();
    await page
      .getByRole("button", { name: /Quick View: Swamimalai Chola-Style/i })
      .click();
    await expect(
      page.getByTestId("fair-pricing-transparency-card").first()
    ).toBeVisible();
    await page.getByRole("button", { name: "Close" }).click();

    // 6. Low-Data mode status pill & vernacular switching of categories/trust strip
    await page.locator('[data-testid="low-data-toggle"]:visible').click();
    await expect(page.getByTestId("marketplace-low-data-pill")).toBeVisible();
    await page.locator('[data-testid="low-data-toggle"]:visible').click();

    await selectLanguage(page, "hi");
    await expect(page.getByTestId("category-chip-ceramics")).toContainText(
      "ग्लेज़्ड सिरेमिक"
    );
    await selectLanguage(page, "en");

    // 7. Place Order Checkout includes collapsible Fair-Pricing Co-Pilot drawer & Trust Strip
    await page.goto("/place-order?item=art-khurja-kulhad-set", {
      waitUntil: "domcontentloaded",
    });
    await selectLanguage(page, "en");
    await expect(page.getByTestId("direct-order-trust-strip")).toBeVisible();
    const breakdownCard = page.getByTestId("fair-pricing-transparency-card");
    await expect(breakdownCard).toBeVisible();
    await breakdownCard
      .getByRole("button", { name: /Fair-Pricing Co-Pilot Breakdown/i })
      .click();
    await expect(breakdownCard.getByText(/Raw Materials Est/i)).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("10. Seller Store Dashboard upgrades: single-row Navbar, 11-to-11 synced orders, Fair-Price Check, Optimize Price, Simulate Demo Order, Pause Store & 5-language analytics", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");
    await page
      .getByTestId("quick-account-switch")
      .getByTestId("saved-account-meera@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();

    await expect(page).toHaveURL(/\/\?tab=studio/);
    await page
      .locator('[data-testid="navbar-your-store-link"]:visible')
      .click();
    await expect(page).toHaveURL(/\/seller\/store/);

    // 1. Single-row Navbar without overlapping Store Identity Header & Next.js portal absent
    const navBox = await page.locator("header:visible").first().boundingBox();
    const storeHeaderBox = await page
      .getByTestId("seller-store-header")
      .boundingBox();
    expect(navBox).not.toBeNull();
    expect(storeHeaderBox).not.toBeNull();
    expect(navBox!.height).toBeLessThan(82);
    expect(navBox!.y + navBox!.height).toBeLessThanOrEqual(storeHeaderBox!.y);
    await expect(page.locator("nextjs-portal")).toHaveCount(0);

    // 2. Payout settlement note + 4th KPI alignment + Artisan Payout sub-metric & fee breakdown
    await expect(page.getByTestId("payout-settlement-badge")).toContainText(
      /UPI \/ SHG Direct Payout · Bank payout in 2 days/i
    );
    await expect(page.getByTestId("kpi-artisan-payout")).toContainText(
      /92% direct to SHG/i
    );
    await expect(page.getByTestId("kpi-payout-breakdown")).toContainText(
      /5% logistics · 3% UPI & platform upkeep/i
    );
    const kpi1Box = await page.getByTestId("kpi-total-revenue").boundingBox();
    const kpi4Box = await page.getByTestId("kpi-seller-health").boundingBox();
    expect(Math.abs(kpi1Box!.height - kpi4Box!.height)).toBeLessThanOrEqual(4);
    await expect(page.getByTestId("kpi-seller-health")).toContainText(
      /4\.9\s*★/
    );

    // 3. Total Orders KPI matches Orders Received 1-to-1 (11 === 11) & Shop Visitors / Conversion math exact (11 / 229 = 4.8%)
    await expect(page.getByTestId("kpi-total-orders")).toContainText("11");
    await expect(page.getByTestId("orders-tab-all")).toContainText("11");
    await expect(page.getByTestId("kpi-store-views")).toContainText(
      "Shop Visitors & Buyers"
    );
    await expect(page.getByTestId("kpi-store-views")).toContainText("229");
    await expect(page.getByTestId("kpi-store-views")).toContainText("4.8%");

    // 4. Right-hand card Active badge unclipped + Fair-Price Verified badge + Fair-Price Check Modal + Voice Co-Pilot + Optimize Price
    const stoleCardBox = await page
      .getByTestId("seller-item-card-art-kutch-stole")
      .boundingBox();
    const stoleStatusBox = await page
      .getByTestId("seller-item-status-art-kutch-stole")
      .boundingBox();
    expect(stoleCardBox).not.toBeNull();
    expect(stoleStatusBox).not.toBeNull();
    expect(stoleStatusBox!.x + stoleStatusBox!.width).toBeLessThanOrEqual(
      stoleCardBox!.x + stoleCardBox!.width
    );
    await expect(
      page.getByTestId("ai-price-health-art-kutch-shawl")
    ).toContainText(/Fair-Price Verified · \+\d+% vs\. Middleman Rate/i);

    await page.getByTestId("fair-price-check-btn-art-kutch-shawl").click();
    const priceModal = page.getByTestId("fair-price-check-modal");
    await expect(priceModal).toBeVisible();
    await expect(priceModal).toContainText(/Raw Materials Est/i);
    await expect(priceModal).toContainText(/Craft Labor Est/i);
    await expect(priceModal).toContainText(/Packaging & Direct Shipping/i);
    await expect(priceModal).toContainText(/Recommended Fair Price/i);
    await expect(priceModal).toContainText(/Typical Middleman Payout/i);
    await priceModal.getByRole("button", { name: "Close" }).first().click();
    await expect(priceModal).toHaveCount(0);

    // Voice Co-Pilot Listen button toggles Playing... / Stop
    const listenBtn = page.getByTestId("seller-insight-listen-btn");
    await listenBtn.click();
    await expect(listenBtn).toHaveAttribute("aria-pressed", "true");
    await listenBtn.click();
    await expect(listenBtn).toHaveAttribute("aria-pressed", "false");

    // One-click Optimize Price in Seller Insight updates store price & shows exact toast
    await page.getByTestId("seller-insight-optimize-btn").click();
    await expect(page.getByTestId("kalasetu-flash-toast")).toContainText(
      /Price updated to ₹2,860 · Est\. \+14% order value/i
    );

    // 5. Simulate Demo Order -> Pending -> Dispatched -> Completed live KPI bump (11 -> 12, 229 -> 230, 4.8% -> 5.2%)
    await page.getByTestId("simulate-demo-order-btn").click();
    await expect(page.getByTestId("kpi-total-orders")).toContainText("12");
    await expect(page.getByTestId("orders-tab-all")).toContainText("12");
    await expect(page.getByTestId("kpi-store-views")).toContainText("230");
    await expect(page.getByTestId("kpi-store-views")).toContainText("5.2%");

    // Advance newest simulated order from Pending -> Dispatched -> Completed
    const demoDispatchBtn = page
      .locator('[data-testid^="mark-shipped-KS-DEMO-"]')
      .first();
    await demoDispatchBtn.click();
    const demoCompleteBtn = page
      .locator('[data-testid^="mark-completed-KS-DEMO-"]')
      .first();
    await demoCompleteBtn.click();

    // 6. Hover Revenue Curve point triggers floating tooltip with vs prev comparison
    await page
      .locator('[data-testid="seller-analytics-section"] svg g[tabindex="0"]')
      .nth(2)
      .focus();
    await expect(
      page.getByTestId("sales-chart-floating-tooltip")
    ).toBeVisible();

    // 7. Pause Store hides store from Buyers until Resumed
    await page.locator('[data-testid="pause-store-btn"]:visible').click();
    await expect(
      page.locator('[data-testid="store-paused-banner"]:visible')
    ).toBeVisible();
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");
    await expect(
      page
        .getByTestId("horizontal-shops-slider")
        .getByText("Kutch Loom Collective")
    ).toHaveCount(0);

    await page
      .locator('[data-testid="navbar-your-store-link"]:visible')
      .click();
    await page.locator('[data-testid="pause-store-btn"]:visible').click();
    await expect(
      page.locator('[data-testid="store-paused-banner"]:visible')
    ).toHaveCount(0);

    // 8. Outdoor High-Contrast Light Mode toggle + Low-Data mode pill + 6-language (including Gujarati) i18n check
    await page.locator('[data-testid="theme-toggle"]:visible').click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.locator('[data-testid="theme-toggle"]:visible').click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.locator('[data-testid="low-data-toggle"]:visible').click();
    await expect(
      page.locator('[data-testid="seller-low-data-pill"]:visible')
    ).toBeVisible();
    await page.locator('[data-testid="low-data-toggle"]:visible').click();

    await selectLanguage(page, "gu");
    await expect(
      page.locator('[data-testid="kpi-total-revenue"]:visible')
    ).toContainText("કુલ આવક");
    await expect(
      page.locator('[data-testid="seller-insight-listen-btn"]:visible')
    ).toContainText("સાંભળો");
    await expect(
      page.locator('[data-testid="simulate-demo-order-btn"]:visible')
    ).toContainText("ડેમો ઓર્ડર ઉમેરો");

    await selectLanguage(page, "hi");
    await expect(
      page.locator('[data-testid="kpi-total-revenue"]:visible')
    ).toContainText("कुल राजस्व");
    await expect(
      page.locator('[data-testid="simulate-demo-order-btn"]:visible')
    ).toContainText("डेमो ऑर्डर जोड़ें");
    await expect(
      page.locator('[data-testid="pause-store-btn"]:visible')
    ).toContainText("दुकान रोकें");

    await selectLanguage(page, "ta");
    await expect(
      page.locator('[data-testid="kpi-total-revenue"]:visible')
    ).toContainText("மொத்த வருவாய்");
    await selectLanguage(page, "en");

    expect(pageErrors).toEqual([]);
  });

  test("11. Homepage polish & Artisan Studio centerpiece: no duplicate banner, Seller Demo navbar pill, hero value prop, line-clamp-2 slider, /studio Kutchi Shawl 1-click flow, 3 backdrops, Side-by-Side, 3-line pricing & closed-loop publish", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");

    // 1. Single-row Navbar with Seller Demo pill & no duplicate 2-card banner below navbar
    const navBox = await page.locator("header:visible").first().boundingBox();
    expect(navBox).not.toBeNull();
    expect(navBox!.height).toBeLessThan(82);
    await expect(page.getByTestId("navbar-seller-demo-group")).toBeVisible();
    await expect(page.getByTestId("navbar-seller-demo-group")).toContainText(
      /Seller Demo/i
    );
    await expect(
      page.getByText(
        "Discover verified rural craft collectives & place direct orders"
      )
    ).toHaveCount(0);
    await expect(
      page.getByText(
        "Zero-typing AI storefront & fair-price co-pilot for sellers"
      )
    ).toHaveCount(0);

    // 2. Hero AI & 3D value prop + Low-Data tradeoff pill
    await expect(page.getByTestId("hero-value-prop")).toContainText(
      /AI Fair-Price Verified · Zero-Typing Vernacular Storefronts · 92% Direct to SHG/i
    );
    await page.locator('[data-testid="low-data-toggle"]:visible').click();
    await expect(page.getByTestId("marketplace-low-data-pill")).toContainText(
      /Low-Data Active \(~1\.8 MB saved\) · Turn off for 3D Craft View/i
    );
    await page.locator('[data-testid="low-data-toggle"]:visible').click();

    // 3. Vertical slider uses line-clamp-2 and py-4 inner track padding
    const verticalSlider = page.getByTestId("vertical-artworks-slider");
    const firstTitleClass = await verticalSlider
      .locator("h4")
      .first()
      .getAttribute("class");
    expect(firstTitleClass).toContain("line-clamp-2");
    const trackClass = await verticalSlider
      .locator(".animate-marquee-vertical")
      .getAttribute("class");
    expect(trackClass).toContain("py-4");

    // 4. Sign in as Kutch Loom Collective (Meera Devi) and open /studio
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");
    await page
      .getByTestId("quick-account-switch")
      .getByTestId("saved-account-meera@kalasetu.in")
      .getByRole("button", { name: "Switch" })
      .click();
    await expect(page).toHaveURL(/\/\?tab=studio/);

    // Verify Seller Demo pill groups Artisan Studio + Your Store + Kutch Loom Collective
    const sellerDemoPill = page.locator(
      '[data-testid="navbar-seller-demo-group"]:visible'
    );
    await expect(sellerDemoPill).toContainText(/Artisan Studio/i);
    await expect(sellerDemoPill).toContainText(/Your Store/i);
    await expect(sellerDemoPill).toContainText(/Kutch Loom Collective/i);
    const sellerNavBox = await page
      .locator("header:visible")
      .first()
      .boundingBox();
    expect(sellerNavBox!.height).toBeLessThan(82);

    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await selectLanguage(page, "en");

    // 5. Publishing context + Try Sample Craft (Kutchi Shawl) 1-click auto-run
    await expect(
      page.locator('[data-testid="studio-publishing-context"]:visible')
    ).toContainText(/Publishing as: Kutch Loom Collective/i);
    await expect(
      page.locator('[data-testid="studio-publishing-context"]:visible')
    ).toContainText(/SHG Verified/i);
    await page
      .locator('[data-testid="try-sample-kutchi-shawl-btn"]:visible')
      .click();

    // 6. Auto-generated title, GI-Tag badge, Care Instructions
    await expect(
      page.locator('[data-testid="studio-gi-tag-badge"]:visible')
    ).toBeVisible({
      timeout: 20_000,
    });
    await expect(
      page.locator('[data-testid="studio-gi-tag-badge"]:visible')
    ).toContainText(/GI-Tag/i);
    await expect(
      page.locator('[data-testid="studio-care-instructions"]:visible')
    ).toBeVisible();

    // 7. Step 2: 3 studio backdrops + Side-by-Side toggle + authenticity badge
    await expect(
      page.locator('[data-testid="studio-authenticity-badge"]:visible')
    ).toContainText(/Preserves handwoven texture & natural imperfections/i);
    await page.locator('[data-testid="backdrop-toggle-linen"]:visible').click();
    await expect(
      page.locator('[data-testid="backdrop-toggle-linen"]:visible')
    ).toHaveAttribute("aria-pressed", "true");
    await page
      .locator('[data-testid="backdrop-toggle-daylight"]:visible')
      .click();
    await expect(
      page.locator('[data-testid="backdrop-toggle-daylight"]:visible')
    ).toHaveAttribute("aria-pressed", "true");
    await page
      .locator('[data-testid="backdrop-toggle-terracotta"]:visible')
      .click();
    await page
      .locator('[data-testid="studio-view-side-by-side"]:visible')
      .click();
    await expect(
      page.locator('[data-testid="studio-side-by-side-grid"]:visible')
    ).toBeVisible();
    await page.locator('[data-testid="studio-view-slider"]:visible').click();

    // 8. Step 3: 3-line breakdown + -₹50 / +₹50 + Accept Fair Price
    const breakdown = page.locator(
      '[data-testid="fair-price-3line-breakdown"]:visible'
    );
    await expect(breakdown).toContainText(/Raw Materials \+ Artisan Labor/i);
    await expect(breakdown).toContainText(
      /Direct Shipping & Platform Upkeep \(8%\)/i
    );
    await expect(breakdown).toContainText(/Artisan Direct Take-Home \(92%\)/i);
    await page.locator('[data-testid="price-plus-50"]:visible').click();
    await page.locator('[data-testid="price-minus-50"]:visible').click();
    await page.locator('[data-testid="accept-fair-price-btn"]:visible').click();
    await expect(
      page.locator('[data-testid="accept-fair-price-btn"]:visible')
    ).toContainText(/Fair Price Accepted/i);

    // 9. Closed-loop Publish to Marketplace -> Live on KalaSetu AI! -> View in Your Store -> appears on /seller/store
    await page.locator('[data-testid="studio-publish-btn"]:visible').click();
    const successCard = page.locator(
      '[data-testid="studio-publish-success"]:visible'
    );
    await expect(successCard).toBeVisible();
    await expect(successCard).toContainText(/Live on KalaSetu AI!/i);
    await expect(
      page.locator('[data-testid="studio-share-whatsapp-success"]:visible')
    ).toBeVisible();
    await page
      .locator('[data-testid="studio-view-in-store-link"]:visible')
      .click();
    await expect(page).toHaveURL(/\/seller\/store/);
    await expect(
      page
        .locator('[data-testid="seller-store-items"]:visible')
        .getByText(/Kutchi Kala-Cotton/i)
        .first()
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("12. custom LanguageDropdown, 100% Gujarati coverage with localized AI reviews across views, and required blank Seller City/State registration", async ({
    page,
  }) => {
    test.setTimeout(150_000);
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // 1. Custom LanguageDropdown UX: Escape & click-outside close, native script label, active check
    const trigger = page
      .locator('[data-testid="language-dropdown-trigger"]:visible')
      .first();
    await trigger.click();
    const menu = page.locator('[data-testid="language-dropdown-menu"]:visible');
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);

    await trigger.click();
    await expect(menu).toBeVisible();
    await page.locator("h1").first().click();
    await expect(menu).toHaveCount(0);

    // Switch to Gujarati via custom dropdown
    await selectLanguage(page, "gu");
    await expect(trigger).toContainText("ગુજરાતી");

    // 2. Homepage Gujarati copy + localized AI review in Quick View Drawer
    await expect(page.getByRole("tab", { name: /દુકાનો જુઓ/ })).toBeVisible();
    await expect(page.getByTestId("hero-value-prop")).toContainText(
      "AI યોગ્ય કિંમત ચકાસાયેલ"
    );
    await expect(page.getByTestId("listings-count")).toContainText(
      /હસ્તનિર્મિત કૃતિઓ/
    );
    await page
      .getByRole("button", { name: /ઝડપી દૃશ્ય:/ })
      .first()
      .click();
    const aiReviewDrawer = page.getByTestId("ai-review-card");
    await expect(aiReviewDrawer).toBeVisible();
    await expect(aiReviewDrawer).toContainText("AI ગુણવત્તા અને યોગ્ય કિંમત સમીક્ષા");
    await expect(aiReviewDrawer).toContainText(/[\u0A80-\u0AFF]{4,}/);
    await page.getByRole("button", { name: "બંધ કરો" }).click();

    // 3. Studio Gujarati AI Review, Care Instructions, GI-Tag badge & zero duplicate Hindi tab
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(
      page.locator('[data-testid="try-sample-kutchi-shawl-btn"]:visible')
    ).toContainText("નમૂના કૃતિ જુઓ");
    await page
      .locator('[data-testid="try-sample-kutchi-shawl-btn"]:visible')
      .click();
    const studioAiReview = page.locator(
      '[data-testid="studio-ai-review-card"]:visible'
    );
    await expect(studioAiReview).toBeVisible({ timeout: 20_000 });
    await expect(studioAiReview).toContainText(/[\u0A80-\u0AFF]{4,}/);
    await expect(
      page.locator('[data-testid="studio-care-instructions"]:visible')
    ).toContainText(/[\u0A80-\u0AFF]{4,}/);
    await expect(
      page.locator('[data-testid="studio-gi-tag-badge"]:visible')
    ).toContainText("GI-ટેગ");

    // 4. Seller Dashboard Gujarati KPIs + localized chart axis labels (સોમ..રવિ)
    await page.goto("/login", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("quick-account-switch")).toContainText(
      "ઝડપી ખાતું બદલો"
    );
    await page
      .getByTestId("quick-account-switch")
      .getByTestId("saved-account-meera@kalasetu.in")
      .getByRole("button", { name: /બદલો/ })
      .click();
    await expect(page).toHaveURL(/\/\?tab=studio/);
    await page
      .locator('[data-testid="navbar-your-store-link"]:visible')
      .click();
    await expect(page).toHaveURL(/\/seller\/store/);
    await expect(page.getByTestId("kpi-total-revenue")).toContainText("કુલ આવક");
    await expect(page.getByTestId("kpi-store-views")).toContainText(
      "દુકાન મુલાકાતીઓ અને ખરીદદારો"
    );
    await expect(
      page.locator('[data-testid="seller-analytics-section"] svg[role="img"]')
    ).toContainText("સોમ");
    await expect(page.getByTestId("sales-chart-tooltip")).toContainText("રવિ");

    // 5. Buyer Profile & Place Order Gujarati checks
    await page.locator('[data-testid="navbar-account-button"]:visible').click();
    await page
      .locator('[data-testid="navbar-account-menu"]:visible')
      .getByTestId("navbar-switch-ananya@kalasetu.in")
      .getByRole("button", { name: /બદલો/ })
      .click();
    await expect(page).toHaveURL(/\/profile/);
    await expect(page.getByTestId("buyer-danger-zone")).toContainText(
      "ખરીદદાર ખાતું દૂર કરો"
    );
    await page.goto("/place-order?item=art-kutch-shawl", {
      waitUntil: "domcontentloaded",
    });
    await expect(page.getByRole("button", { name: /ઓર્ડર પાક્કો કરો/ })).toBeVisible();

    // 6. Explicit blank Seller Location registration & validation
    await page.goto("/login?tab=register-seller", {
      waitUntil: "domcontentloaded",
    });
    const cityInput = page.locator("#seller-city");
    const stateSelect = page.locator("#seller-state");
    await expect(cityInput).toHaveValue("");
    await expect(stateSelect).toHaveValue("");

    await page.locator("#seller-full-name").fill("Devika Solanki");
    await page.locator("#seller-store-name").fill("Patan Patola Loom");
    await page.locator("#seller-email").fill("devika.patan@example.com");
    await page.locator("#seller-password").fill("patola123");
    await page.locator("#seller-workpiece-name").fill("Double Ikat Patola Silk");
    await page.locator("#seller-aadhaar").fill("987654321098");
    await page.locator("#seller-phone").fill("9825012345");
    await page.locator("#seller-upi").fill("devika@upi");

    const sampleImg = path.join(
      process.cwd(),
      "public",
      "samples",
      "kutch-shawl.jpg"
    );
    await page.locator("#seller-shop-photo").setInputFiles(sampleImg);
    await page.locator("#seller-workplace-photo").setInputFiles(sampleImg);
    await page.locator("#seller-workpieces-photo").setInputFiles([sampleImg]);

    // Native required check or form error blocks empty City/State
    await page
      .locator('button[type="submit"]')
      .click();
    await expect(page).toHaveURL(/\/login/);

    // Fill exact location "Patan" + "Gujarat"
    await cityInput.fill("Patan");
    await stateSelect.selectOption("Gujarat");
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/\?tab=studio/);

    // Exact location renders on /seller/store header & edit modal
    await page
      .locator('[data-testid="navbar-your-store-link"]:visible')
      .click();
    await expect(page).toHaveURL(/\/seller\/store/);
    await expect(page.getByTestId("seller-store-header")).toContainText(
      "Patan, Gujarat"
    );
    await page.getByTestId("edit-shop-details-btn").click();
    await expect(page.locator("#edit-city")).toHaveValue("Patan");
    await expect(page.locator("#edit-state")).toHaveValue("Gujarat");
    await page.locator("#edit-city").fill("Udaipur");
    await page.locator("#edit-state").selectOption("Rajasthan");
    await page.getByTestId("save-shop-details-btn").click();
    await expect(page.getByTestId("seller-store-header")).toContainText(
      "Udaipur, Rajasthan"
    );

    // Exact edited location renders live on Homepage Shops Slider
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page
        .getByTestId("horizontal-shops-slider")
        .getByText("Udaipur, Rajasthan")
        .first()
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });
});
