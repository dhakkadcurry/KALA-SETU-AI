import { ShopCategory, SupportedLanguage } from "@/lib/types";

export interface TranslationDictionary {
  nav: {
    brandMain: string;
    brandAi: string;
    eventBadge: string;
    tabStudio: string;
    tabStudioSub: string;
    tabShops: string;
    tabShopsSub: string;
    howItWorks: string;
    sampleStorefront: string;
    languageLabel: string;
    ctaPrototype: string;
    verifiedShopsCount: string;
    mode3dOn: string;
    modeLowData: string;
    buyerLogin: string;
    buyerLabel: string;
    sellerLogin: string;
    sellerLabel: string;
    editProfile: string;
    logout: string;
    login: string;
    myProfile: string;
    openStudio: string;
    yourStore: string;
    roleBuyer: string;
    roleSeller: string;
    addAccountBtn: string;
    activeBadge: string;
    sellerDemoLabel: string;
    lowDataTooltipOn: string;
    lowDataTooltipOff: string;
  };
  auth: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabSignIn: string;
    tabRegisterBuyer: string;
    tabRegisterSeller: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    signInBtn: string;
    signInHint: string;
    registerBuyerBtn: string;
    registerSellerBtn: string;
    quickSwitchTitle: string;
    quickSwitchSubtitle: string;
    quickSwitchEmpty: string;
    quickSwitchBtn: string;
    quickSwitchRemoveAria: string;
    errorInvalidCreds: string;
    errorEmailExists: string;
    errorEmailPasswordRequired: string;
    sellerGateTitle: string;
    sellerGateDesc: string;
    sellerGateRegisterBtn: string;
    sellerGateSignInBtn: string;
    sellerGateCloseBtn: string;
  };
  buyerProfile: {
    eyebrow: string;
    title: string;
    subtitle: string;
    guardTitle: string;
    guardDesc: string;
    guardLoginBtn: string;
    detailsHeading: string;
    emailReadonlyHint: string;
    saveChangesBtn: string;
    savedToast: string;
    ordersHeading: string;
    ordersEmptyTitle: string;
    ordersEmptyDesc: string;
    exploreCta: string;
    simulateNextBtn: string;
    orderDateLabel: string;
    trackingSteps: [string, string, string, string];
  };
  dangerZone: {
    title: string;
    buyerSectionDesc: string;
    removeBuyerBtn: string;
    buyerModalTitle: string;
    buyerModalDesc: string;
    confirmRemoveBuyerBtn: string;
    buyerRemovedToast: string;
    sellerSectionDesc: string;
    removeSellerBtn: string;
    sellerModalTitle: string;
    sellerModalDesc: string;
    confirmRemoveSellerBtn: string;
    sellerRemovedToast: string;
    cancelBtn: string;
    dismissToastAria: string;
  };
  yourStore: {
    eyebrow: string;
    guardTitle: string;
    guardDesc: string;
    guardLoginBtn: string;
    guardRegisterBtn: string;
    verifiedSellerBadge: string;
    editShopBtn: string;
    goToStudioBtn: string;
    outOfStockLabel: string;
    inStockLabel: string;
    editModalTitle: string;
    editModalSave: string;
    editModalCancel: string;
    editSuccessToast: string;
    locationLabel: string;
    locationPlaceholder: string;
    analyticsHeading: string;
    timeframeWeek: string;
    timeframeMonth: string;
    timeframeYear: string;
    kpiRevenueTitle: string;
    kpiOrdersTitle: string;
    kpiViewsTitle: string;
    kpiHealthTitle: string;
    conversionLabel: string;
    fulfillmentLabel: string;
    ratingLabel: string;
    vsPrevPeriod: string;
    ordersTooltipSuffix: string;
    revenueTooltipLabel: string;
    insightsPrefix: string;
    insightsAwaitingSuffix: string;
    insightsUpPrefix: string;
    insightsTopItemSuffix: string;
    itemsHeading: string;
    statusActive: string;
    statusOutOfStock: string;
    toggleOutOfStock: string;
    toggleInStock: string;
    quickEditPrice: string;
    savePrice: string;
    removeItem: string;
    emptyItemsTitle: string;
    emptyItemsDesc: string;
    publishFirstBtn: string;
    ordersHeading: string;
    tabPending: string;
    tabCompleted: string;
    tabAll: string;
    emptyOrdersTitle: string;
    emptyOrdersDesc: string;
    buyerLabel: string;
    qtyLabel: string;
    markShippedBtn: string;
    markCompletedBtn: string;
    orderStatusLabels: [string, string, string, string];
    deleteStoreBtn: string;
    payoutSettlementBadge: string;
    artisanPayoutSub: string;
    pendingLabel: string;
    completedLabel: string;
    tooltipVsPrev: string;
    tooltipNoPrev: string;
    actionOptimizePrice: string;
    actionOptimizedToast: string;
    actionRestockHint: string;
    actionBundleHint: string;
    fairPriceCheckBtn: string;
    priceHealthFair: string;
    priceHealthMarginSuffix: string;
    priceHealthBoost: string;
    aiSuggestedRangeLabel: string;
    rawVsLaborLabel: string;
    netPayoutPerSaleLabel: string;
    applyCoPilotPriceBtn: string;
    simulateOrderBtn: string;
    simulateOrderToast: string;
    pauseStoreBtn: string;
    resumeStoreBtn: string;
    pausedBadge: string;
    pausedBannerTitle: string;
    pausedBannerDesc: string;
    storePausedToast: string;
    storeResumedToast: string;
    typeToConfirmLabel: string;
    typeToConfirmPlaceholder: string;
    payoutFeeBreakdown: string;
    voiceListenBtn: string;
    voiceStopBtn: string;
    voiceUnsupportedToast: string;
    priceUpdatedToastPrefix: string;
    priceUpdatedToastSuffix: string;
    packagingShippingLabel: string;
    middlemanPayoutLabel: string;
    recommendedFairPriceLabel: string;
    extraEarningsLabel: string;
    themeLightAria: string;
    themeDarkAria: string;
    hoursShortLabel: string;
    fairWageLabel: string;
  };
  switcher: {
    eyebrow: string;
    studioTitle: string;
    studioDesc: string;
    shopsTitle: string;
    shopsDesc: string;
    liveCountSuffix: string;
  };
  sliders: {
    heroEyebrow: string;
    heroHeadlineStart: string;
    heroHeadlineAccent: string;
    heroSubtitle: string;
    verticalTitle: string;
    verticalSubtitle: string;
    shopsTitle: string;
    shopsSubtitle: string;
    pauseHint: string;
    placeOrder: string;
    viewArtwork: string;
    visitShop: string;
    customStoreBadge: string;
    workplacePhotoLabel: string;
    workPiecesLabel: string;
    aadhaarVerifiedBadge: string;
    materialSpecialtyLabel: string;
    artworksCountSuffix: string;
    storeArtworksHeading: string;
    heroValueProp: string;
    lowDataTradeoffHint: string;
  };
  sellerLogin: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    storeNameLabel: string;
    storeNamePlaceholder: string;
    workPieceNameLabel: string;
    workPieceNamePlaceholder: string;
    shopPhotoLabel: string;
    workplacePhotoLabel: string;
    workPiecesPhotoLabel: string;
    uploadTap: string;
    uploadMultiTap: string;
    filesSelectedSuffix: string;
    aadhaarLabel: string;
    aadhaarPlaceholder: string;
    aadhaarHint: string;
    phoneLabel: string;
    phonePlaceholder: string;
    upiLabel: string;
    upiPlaceholder: string;
    submitBtn: string;
    goToStudioBtn: string;
    validationRequired: string;
    validationAadhaar: string;
    validationPhotos: string;
    cityLabel: string;
    cityPlaceholder: string;
    stateLabel: string;
    statePlaceholder: string;
    validationLocation: string;
  };
  buyerLogin: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    stateLabel: string;
    statePlaceholder: string;
    submitBtn: string;
    validationRequired: string;
  };
  placeOrder: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backToBuyers: string;
    summaryTitle: string;
    quantityLabel: string;
    unitPriceLabel: string;
    totalLabel: string;
    deliveryTitle: string;
    prefilledBadge: string;
    editableHint: string;
    fullNameLabel: string;
    phoneLabel: string;
    addressLabel: string;
    stateLabel: string;
    statePlaceholder: string;
    paymentTitle: string;
    paymentUpiTitle: string;
    paymentUpiDesc: string;
    paymentCodTitle: string;
    paymentCodDesc: string;
    paymentCardTitle: string;
    paymentCardDesc: string;
    confirmBtn: string;
    validationRequired: string;
    confirmedBadge: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    orderIdLabel: string;
    deliverToLabel: string;
    paymentUsedLabel: string;
    returnToBuyers: string;
    viewStorefront: string;
    guestPromptTitle: string;
    guestPromptDesc: string;
    guestLoginBtn: string;
    guestOrDemoLabel: string;
    duplicateGuardNote: string;
    trackOrdersBtn: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    languagePrompt: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: Array<{ value: string; label: string }>;
  };
  story: {
    eyebrow: string;
    headlineStart: string;
    headlineHighlight: string;
    subtitle: string;
    cards: Array<{
      step: string;
      title: string;
      description: string;
      badge: string;
    }>;
  };
  studio: {
    eyebrow: string;
    headlineStart: string;
    headlineHighlight: string;
    subtitle: string;
    sampleTitle: string;
    artisanLangTitle: string;
    samples: Record<
      | "sample-kutchi-shawl"
      | "sample-terracotta-diya"
      | "sample-handloom-saree"
      | "sample-embroidered-potli",
      { label: string; subtitle: string }
    >;
    step1Title: string;
    badgeSampleReady: string;
    badgeRuralCompressed: string;
    badgeImageReady: string;
    changePhoto: string;
    uploadTap: string;
    uploadSub: string;
    localCutoutToggle: string;
    step2Title: string;
    voiceNoteLength: string;
    recordingPrefix: string;
    recordingHint: string;
    voiceRecordedPrefix: string;
    deleteAudio: string;
    tapMicPrefix: string;
    voiceExample: string;
    micUnavailable: string;
    micDenied: string;
    textNoteLabel: string;
    textNotePlaceholder: string;
    artisanNameLabel: string;
    artisanNamePlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    upiLabel: string;
    upiPlaceholder: string;
    voiceHeardLabel: string;
    errorNoPhoto: string;
    errorInvalidFile: string;
    errorReadImage: string;
    errorGenerate: string;
    ctaGenerate: string;
    progressStages: [string, string, string];
    modeLiveGemini: string;
    modeDemoGrounded: string;
    clusterPrefix: string;
    regenerate: string;
    listingTitle: string;
    listingSubtitle: string;
    tabEnglish: string;
    tabHindi: string;
    publishHeading: string;
    publishSubheading: string;
    copyLink: string;
    copiedLink: string;
    btnPublishShops: string;
    btnPublishedShops: string;
    btnViewInShops: string;
    btnOpenStorefront: string;
    btnShareWhatsapp: string;
    btnExportOndc: string;
    publishingAsPrefix: string;
    previewPublishingPrefix: string;
    shgVerifiedBadge: string;
    tryKutchiShawlBtn: string;
    speechListeningLive: string;
    speechLiveFallback: string;
    careInstructionsTitle: string;
    smartTagsTitle: string;
    giTagEligibleBadge: string;
    clusterTagLabel: string;
    techniqueTagLabel: string;
    materialTagLabel: string;
    publishToMarketplaceBtn: string;
    liveSuccessTitle: string;
    liveSuccessSubtitle: string;
    viewInYourStoreBtn: string;
    shareWhatsappBtn: string;
    exploreMarketplaceBtn: string;
  };
  slider: {
    heading: string;
    whiteCatalog: string;
    warmStudio: string;
    rawBadge: string;
    removeBgBadge: string;
    localAiCutoutBadge: string;
    studioEnhancedBadge: string;
    before: string;
    after: string;
    backdropTerracotta: string;
    backdropLinen: string;
    backdropDaylight: string;
    viewSlider: string;
    viewSideBySide: string;
    authenticityBadge: string;
  };
  fairPrice: {
    heading: string;
    recommendedFloorSuffix: string;
    fairUpliftSuffix: string;
    localPriceLabel: string;
    kalasetuFloorLabel: string;
    urbanBenchmarkLabel: string;
    materialsLabel: string;
    perHourSuffix: string;
    fairFloorLabel: string;
    seasonalTipPrefix: string;
    listenBtnPrefix: string;
    stopBtnPrefix: string;
    ttsUnsupported: string;
    ttsUnavailable: string;
    adjustHoursLabel: string;
    askingPriceLabel: string;
    belowFloorWarning: string;
    resetRecommended: string;
    neuralTtsBadge: string;
    line1Label: string;
    line1SubPrefix: string;
    line2Label: string;
    line2Sub: string;
    line3Label: string;
    line3VsMiddleman: string;
    acceptFairPriceBtn: string;
    fairPriceAcceptedBadge: string;
  };
  ondcModal: {
    title: string;
    subtitle: string;
    downloadBtn: string;
    copyBtn: string;
    copiedBtn: string;
  };
  shops: {
    eyebrow: string;
    headlineStart: string;
    headlineHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    fairVerifiedOnly: string;
    priceAll: string;
    priceUnder1000: string;
    price1000to2500: string;
    priceAbove2500: string;
    showingPrefix: string;
    showingSuffix: string;
    publishedToastTitle: string;
    publishedToastDesc: string;
    clearAll: string;
    activeFiltersLabel: string;
    tagChipSearchPrefix: string;
    tagChipCategoryPrefix: string;
    tagChipPricePrefix: string;
    tagChipTagPrefix: string;
    quickTagHeading: string;
    sliderPrev: string;
    sliderNext: string;
    sliderPause: string;
    sliderResume: string;
    lowDataActivePill: string;
    trustTitle: string;
    trustPillars: Array<{ title: string; desc: string }>;
    categories: Record<ShopCategory, string>;
    badgeNew: string;
    badgeFairVerified: string;
    visitShop: string;
    placeOrder: string;
    quickPreview: string;
    noResultsTitle: string;
    noResultsDesc: string;
    resetFilters: string;
    drawerTitle: string;
    drawerStoryHeading: string;
    drawerMaterialsHeading: string;
    drawerWhatsappCta: string;
    drawerFullPageCta: string;
    drawerClose: string;
    aiReviewHeading: string;
  };
  fairPricingDrawer: {
    badgeAiDrafted: string;
    aiDraftDescLive: string;
    aiDraftDescGrounded: string;
    payoutShareTitle: string;
    payoutDirectBadge: string;
    middlemanCompare: string;
    rawMaterialLabel: string;
    craftLaborLabel: string;
    recommendedFloorLabel: string;
    urbanCompareLabel: string;
    toggleBreakdownOpen: string;
  };
  storefront: {
    backToBuyers: string;
    backToStudio: string;
    exploreShops: string;
    verifiedHeader: string;
    shareLink: string;
    copiedLink: string;
    loadingText: string;
    notFoundTitle: string;
    notFoundDesc: string;
    createInStudio: string;
    handmadeBadge: string;
    photoWarm: string;
    photoWhite: string;
    photoRaw: string;
    craftedByPrefix: string;
    directBadge: string;
    heritageHeading: string;
    listenStory: string;
    stopAudio: string;
    placeOrderCta: string;
    whatsappCta: string;
    shippingFootnotePrefix: string;
  };
  footer: {
    clusters: string[];
    creditTitle: string;
    creditDesc: string;
    diyaLink: string;
    sareeLink: string;
    potliLink: string;
  };
}

const EN_BASE: TranslationDictionary = {
    nav: {
      brandMain: "KalaSetu",
      brandAi: "AI",
      eventBadge: "ADAPTICS 2026",
      tabStudio: "Artisan Studio",
      tabStudioSub: "For Rural Artisans",
      tabShops: "Explore Shops",
      tabShopsSub: "For Buyers",
      howItWorks: "How It Works",
      sampleStorefront: "Sample Storefront",
      languageLabel: "Language",
      ctaPrototype: "Try Live Prototype",
      verifiedShopsCount: "Shops",
      mode3dOn: "3D Studio",
      modeLowData: "Low-Data",
      buyerLogin: "Buyer Login",
      buyerLabel: "Buyer",
      sellerLogin: "Seller Login",
      sellerLabel: "Store",
      editProfile: "Edit",
      logout: "Logout",
      login: "Login",
      myProfile: "Profile & Orders",
      openStudio: "Open Artisan Studio",
      yourStore: "Your Store",
      roleBuyer: "Buyer",
      roleSeller: "Seller",
      addAccountBtn: "Add or Sign In Account",
      activeBadge: "Active",
      sellerDemoLabel: "Seller Demo",
      lowDataTooltipOn: "Low-Data Active (~1.8 MB saved) · Turn off for 3D Craft View",
      lowDataTooltipOff: "3D Craft View active · Turn on Low-Data Mode to save ~1.8 MB",
    },
    auth: {
      eyebrow: "UNIFIED ACCOUNT ACCESS · BUYERS & SELLERS",
      title: "Sign In or Register on KalaSetu AI",
      subtitle:
        "Sign in with email & password to load your Buyer or Seller workspace, or register a new Buyer or Artisan Store account.",
      tabSignIn: "Sign In",
      tabRegisterBuyer: "Register as New Buyer",
      tabRegisterSeller: "Register as New Seller",
      emailLabel: "Email Address",
      emailPlaceholder: "e.g., ananya@example.com",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter password (min 4 chars)",
      signInBtn: "Sign In",
      signInHint:
        "Automatically detects whether your email belongs to a Buyer or Seller account.",
      registerBuyerBtn: "Register as New Buyer",
      registerSellerBtn: "Register Store & Continue to Studio",
      quickSwitchTitle: "Quick Account Switch",
      quickSwitchSubtitle:
        "Accounts registered or signed in on this browser appear here for instant one-click switching.",
      quickSwitchEmpty:
        "No saved accounts yet. Register or sign in to add an account here for one-click switching.",
      quickSwitchBtn: "Switch",
      quickSwitchRemoveAria: "Remove saved account",
      errorInvalidCreds:
        "Invalid email or password. Register a new Buyer or Seller account to get started.",
      errorEmailExists:
        "An account with this email already exists. Switch to Sign In to access it.",
      errorEmailPasswordRequired:
        "Please enter a valid email address and password (minimum 4 characters).",
      sellerGateTitle: "Seller Account Required to Publish",
      sellerGateDesc:
        "Anyone can test the AI Photo Studio & Fair-Pricing Co-Pilot freely! To publish live shops or crafts to the marketplace, register or sign in as a Seller.",
      sellerGateRegisterBtn: "Register as New Seller",
      sellerGateSignInBtn: "Sign In to Seller Account",
      sellerGateCloseBtn: "Keep Previewing Studio",
    },
    buyerProfile: {
      eyebrow: "BUYER PROFILE & LIVE ORDER TRACKING",
      title: "My Account & Order Tracking",
      subtitle:
        "Manage your saved delivery address and watch each handcrafted parcel move from workshop packing to delivery.",
      guardTitle: "Buyer-Only Account & Order Tracking",
      guardDesc:
        "Order history and saved buyer delivery profiles are strictly visible when signed in as a Buyer. Switch or sign in to a Buyer account below.",
      guardLoginBtn: "Sign In or Register as Buyer",
      detailsHeading: "Saved Delivery Details",
      emailReadonlyHint: "Unique email ID linked to all your orders",
      saveChangesBtn: "Save Delivery Updates",
      savedToast: "Buyer delivery profile updated successfully!",
      ordersHeading: "My Orders & 4-Step Dispatch Timeline",
      ordersEmptyTitle: "No orders placed yet",
      ordersEmptyDesc:
        "Place your first handcrafted order from any verified artisan shop to track dispatch live.",
      exploreCta: "Explore Handwritten & Handcrafted Shops",
      simulateNextBtn: "Simulate Next Status",
      orderDateLabel: "Placed on",
      trackingSteps: [
        "Order Confirmed",
        "Artisan Crafting / Packing",
        "Shipped via India Post / Partner",
        "Delivered",
      ],
    },
    dangerZone: {
      title: "Danger Zone",
      buyerSectionDesc:
        "Permanently delete your buyer profile, order history, and quick-switch entry from this browser.",
      removeBuyerBtn: "Remove User Account",
      buyerModalTitle: "Remove Buyer Account?",
      buyerModalDesc:
        "Are you sure you want to permanently remove your buyer account and order history? This action cannot be undone.",
      confirmRemoveBuyerBtn: "Confirm Remove Account",
      buyerRemovedToast: "Your account has been removed",
      sellerSectionDesc:
        "Permanently delete your artisan store, every linked artwork from buyers' sliders, and your seller login.",
      removeSellerBtn: "Remove Store & Seller Account",
      sellerModalTitle: "Remove Store & Seller Account?",
      sellerModalDesc:
        "Are you sure you want to permanently remove your store, all published artworks, and your seller account? This action cannot be undone.",
      confirmRemoveSellerBtn: "Confirm Remove Store & Account",
      sellerRemovedToast: "Your store and seller account have been removed",
      cancelBtn: "Cancel",
      dismissToastAria: "Dismiss notification",
    },
    yourStore: {
      eyebrow: "SELLER STORE DASHBOARD · ARTISAN ANALYTICS",
      guardTitle: "Seller Store Dashboard",
      guardDesc:
        "Manage your craft listings, view live sales analytics, and dispatch incoming customer orders. Sign in or register a Seller Store to access your dashboard.",
      guardLoginBtn: "Sign In as Seller",
      guardRegisterBtn: "Register a Seller Store",
      verifiedSellerBadge: "Verified Seller",
      editShopBtn: "Edit Shop Details",
      goToStudioBtn: "Go to Studio",
      outOfStockLabel: "Out of Stock",
      inStockLabel: "Active",
      editModalTitle: "Edit Shop Details",
      editModalSave: "Save Shop Details",
      editModalCancel: "Cancel",
      editSuccessToast: "Shop details updated and synced to Buyers Marketplace!",
      locationLabel: "Village / Town & State",
      locationPlaceholder: "e.g., Bhuj, Gujarat",
      analyticsHeading: "Sales & Performance Studio",
      timeframeWeek: "This Week (7D)",
      timeframeMonth: "This Month (30D)",
      timeframeYear: "This Year (12M)",
      kpiRevenueTitle: "Total Revenue (₹)",
      kpiOrdersTitle: "Total Orders",
      kpiViewsTitle: "Shop Visitors & Buyers",
      kpiHealthTitle: "Seller Health / Rating",
      conversionLabel: "Conversion",
      fulfillmentLabel: "On-time dispatch",
      ratingLabel: "Seller Rating",
      vsPrevPeriod: "vs previous period",
      ordersTooltipSuffix: "orders",
      revenueTooltipLabel: "Revenue",
      insightsPrefix: "Seller Insight:",
      insightsAwaitingSuffix: "new orders awaiting dispatch",
      insightsUpPrefix: "Your sales are up",
      insightsTopItemSuffix: "is your top-performing item",
      itemsHeading: "Store Items for Sale",
      statusActive: "Active",
      statusOutOfStock: "Out of Stock",
      toggleOutOfStock: "Mark Out of Stock",
      toggleInStock: "Mark In Stock",
      quickEditPrice: "Quick Edit Price",
      savePrice: "Save",
      removeItem: "Remove Item",
      emptyItemsTitle: "No artworks listed in your store yet",
      emptyItemsDesc:
        "Use Artisan Studio's camera & voice flow to generate studio photos and publish your first craft online.",
      publishFirstBtn: "Publish Your First Artwork",
      ordersHeading: "Orders Received",
      tabPending: "New / Pending Orders",
      tabCompleted: "Completed / Done Orders",
      tabAll: "All Orders",
      emptyOrdersTitle: "No orders in this filter yet",
      emptyOrdersDesc:
        "Incoming buyer purchases from KalaSetu Shops appear here in real time.",
      buyerLabel: "Buyer",
      qtyLabel: "Qty",
      markShippedBtn: "Mark Dispatched",
      markCompletedBtn: "Mark as Completed",
      orderStatusLabels: ["Order Placed", "Packed", "Dispatched", "Delivered"],
      deleteStoreBtn: "Delete Store & Seller Account",
      payoutSettlementBadge: "UPI / SHG Direct Payout · Bank payout in 2 days",
      artisanPayoutSub: "92% direct to SHG · Zero middlemen",
      pendingLabel: "pending",
      completedLabel: "completed",
      tooltipVsPrev: "vs prev",
      tooltipNoPrev: "Baseline start",
      actionOptimizePrice: "Optimize Price",
      actionOptimizedToast: "Co-Pilot fair price applied across Store & Marketplace!",
      actionRestockHint: "Restock out-of-stock crafts to capture festive demand.",
      actionBundleHint: "Pair your top item into a festive duo bundle (+14% order value).",
      fairPriceCheckBtn: "Fair-Price Check",
      priceHealthFair: "Fair-Price Verified",
      priceHealthMarginSuffix: "vs. Middleman Rate",
      priceHealthBoost: "Below Fair Floor",
      aiSuggestedRangeLabel: "AI Fair Price Range",
      rawVsLaborLabel: "Materials vs. SHG Labor",
      netPayoutPerSaleLabel: "Est. Net Payout per Sale (92%)",
      applyCoPilotPriceBtn: "Apply Co-Pilot Price",
      simulateOrderBtn: "Simulate Demo Order",
      simulateOrderToast: "Simulated new buyer order added to Pending!",
      pauseStoreBtn: "Pause Store",
      resumeStoreBtn: "Resume Store",
      pausedBadge: "Store Paused",
      pausedBannerTitle: "Your store is currently paused",
      pausedBannerDesc:
        "Listings are temporarily hidden from Explore Shops. All items, orders, and analytics remain safely preserved.",
      storePausedToast: "Store paused — hidden from buyers until resumed.",
      storeResumedToast: "Store resumed — your listings are live to buyers again!",
      typeToConfirmLabel: "Type your exact store name to confirm deletion",
      typeToConfirmPlaceholder: "Type exact store name",
      payoutFeeBreakdown: "5% logistics · 3% UPI & platform upkeep",
      voiceListenBtn: "Listen",
      voiceStopBtn: "Playing... / Stop",
      voiceUnsupportedToast:
        "Voice playback is not supported on this browser.",
      priceUpdatedToastPrefix: "Price updated to",
      priceUpdatedToastSuffix: "· Est. +14% order value",
      packagingShippingLabel: "Packaging & Direct Shipping (8%)",
      middlemanPayoutLabel: "Typical Middleman Payout",
      recommendedFairPriceLabel: "Recommended Fair Price",
      extraEarningsLabel: "Extra Earnings vs. Middleman",
      themeLightAria: "Switch to outdoor light mode",
      themeDarkAria: "Switch to dark studio mode",
      hoursShortLabel: "hrs",
      fairWageLabel: "fair wage",
    },
    switcher: {
      eyebrow: "DUAL-MODE ECOSYSTEM",
      studioTitle: "Artisan Studio",
      studioDesc: "Zero-typing AI storefront & fair-price co-pilot for sellers",
      shopsTitle: "Explore Shops",
      shopsDesc: "Discover verified rural craft collectives & place direct orders",
      liveCountSuffix: "Verified Shops",
    },
    sliders: {
      heroEyebrow: "DIRECT FROM RURAL INDIA · 3D ARTISAN MARKETPLACE",
      heroHeadlineStart: "Discover Authentic",
      heroHeadlineAccent: "Handmade Crafts",
      heroSubtitle:
        "Browse live handcrafted artworks and verified village studios from across India. Hover any slider to pause, inspect heritage stories, and place direct orders.",
      verticalTitle: "Live Handmade Artworks",
      verticalSubtitle: "Auto-scrolling studio showcase · Hover to pause",
      shopsTitle: "Verified Rural Artisan Shops",
      shopsSubtitle: "Continuous collective showcase · Click any store to visit",
      pauseHint: "Paused on hover",
      placeOrder: "Place Order",
      viewArtwork: "View Details",
      visitShop: "Visit Shop",
      customStoreBadge: "New Seller Store",
      workplacePhotoLabel: "Artisan Workplace",
      workPiecesLabel: "Featured Work Pieces",
      aadhaarVerifiedBadge: "Artisan ID Verified",
      materialSpecialtyLabel: "Material Specialty",
      artworksCountSuffix: "Artworks",
      storeArtworksHeading: "Handcrafted Artworks from This Shop",
      heroValueProp: "AI Fair-Price Verified · Zero-Typing Vernacular Storefronts · 92% Direct to SHG",
      lowDataTradeoffHint: "Low-Data Active (~1.8 MB saved) · Turn off for 3D Craft View",
    },
    sellerLogin: {
      eyebrow: "SELLER ONBOARDING · CREATE STORE",
      title: "Register Your Artisan Store",
      subtitle:
        "Set up your rural workshop storefront with shop photos, Aadhaar verification, and UPI payout—then jump straight into the AI Studio to list crafts.",
      fullNameLabel: "Artisan Full Name",
      fullNamePlaceholder: "e.g., Kamla Devi Prajapati",
      storeNameLabel: "Store / Collective Name",
      storeNamePlaceholder: "e.g., Bankura Heritage Clay Studio",
      workPieceNameLabel: "Primary Work Piece / Craft Specialty",
      workPieceNamePlaceholder: "e.g., Hand-Painted Terracotta Diyas",
      shopPhotoLabel: "1. Photo of the Shop",
      workplacePhotoLabel: "2. Photo of the Workplace",
      workPiecesPhotoLabel: "3. Photos of Work Pieces (Multiple)",
      uploadTap: "Upload Photo",
      uploadMultiTap: "Upload Work Pieces",
      filesSelectedSuffix: "photo(s) ready",
      aadhaarLabel: "Aadhaar ID Number (12 Digits)",
      aadhaarPlaceholder: "XXXX XXXX 1234",
      aadhaarHint: "Masked automatically after verification for artisan privacy.",
      phoneLabel: "Phone / WhatsApp Number",
      phonePlaceholder: "10-digit mobile e.g. 9876543210",
      upiLabel: "UPI ID (Direct Payouts)",
      upiPlaceholder: "e.g., kamladevi@upi",
      submitBtn: "Create Store & Continue",
      goToStudioBtn: "Go to Artisan Studio",
      validationRequired:
        "Please fill in your full name, store name, work piece specialty, phone number, and UPI ID.",
      validationAadhaar: "Please enter a valid 12-digit Aadhaar ID number.",
      validationPhotos:
        "Please upload a shop photo, a workplace photo, and at least one work piece photo.",
      cityLabel: "City / Village / Town",
      cityPlaceholder: "Enter your city, village, or town",
      stateLabel: "State / Union Territory",
      statePlaceholder: "Select State",
      validationLocation:
        "Please enter your city/village/town and select your state before registering.",
    },
    buyerLogin: {
      eyebrow: "BUYER PROFILE · FAST CHECKOUT",
      title: "Buyer Login & Delivery Profile",
      subtitle:
        "Save your delivery address once so every Place Order checkout is prefilled and effortless across all Indian states.",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g., Ananya Sharma",
      phoneLabel: "Phone Number",
      phonePlaceholder: "10-digit mobile e.g. 9811223344",
      addressLabel: "Full Delivery Address",
      addressPlaceholder: "House / Flat No., Street, Landmark, City, PIN Code",
      stateLabel: "State / Union Territory",
      statePlaceholder: "Select Indian State or UT",
      submitBtn: "Save & Continue Shopping",
      validationRequired:
        "Please complete your full name, 10-digit phone number, delivery address, and state.",
    },
    placeOrder: {
      eyebrow: "DIRECT ARTISAN CHECKOUT",
      title: "Place Your Order",
      subtitle:
        "Review your selected craft, confirm or edit your delivery details on the spot, and choose a payment method.",
      backToBuyers: "Back to Buyers Page",
      summaryTitle: "Order Summary",
      quantityLabel: "Quantity",
      unitPriceLabel: "Unit Price",
      totalLabel: "Total Payable",
      deliveryTitle: "Customer Delivery Details",
      prefilledBadge: "Prefilled from Buyer Profile",
      editableHint: "All fields are editable on the spot before confirming.",
      fullNameLabel: "Full Name",
      phoneLabel: "Phone Number",
      addressLabel: "Full Delivery Address",
      stateLabel: "State / Union Territory",
      statePlaceholder: "Select State or UT",
      paymentTitle: "Select Payment Method",
      paymentUpiTitle: "UPI (GPay / PhonePe / Paytm)",
      paymentUpiDesc: "Instant zero-fee UPI transfer upon confirmation",
      paymentCodTitle: "Cash on Delivery (COD)",
      paymentCodDesc: "Pay in cash when your handcrafted parcel arrives",
      paymentCardTitle: "Debit / Credit Card / NetBanking",
      paymentCardDesc: "Standard encrypted card & bank checkout",
      confirmBtn: "Confirm Order",
      validationRequired:
        "Please enter recipient name, phone number, full delivery address, and state.",
      confirmedBadge: "ORDER CONFIRMED",
      confirmedTitle: "Thank You! Your Order is Confirmed",
      confirmedSubtitle:
        "Your handcrafted order has been registered directly with the artisan collective.",
      orderIdLabel: "Order ID",
      deliverToLabel: "Delivering To",
      paymentUsedLabel: "Payment Method",
      returnToBuyers: "Return to Buyers Page",
      viewStorefront: "View Craft Storefront",
      guestPromptTitle: "Sign In with Buyer Email to Protect Your Order",
      guestPromptDesc:
        "Sign in with your Buyer Email & Password (or switch to a saved Buyer account below) so your order history is saved permanently for live tracking.",
      guestLoginBtn: "Open Buyer Login / Register",
      guestOrDemoLabel: "Or switch immediately to a saved Buyer account:",
      duplicateGuardNote: "Duplicate-order & double-click protection active",
      trackOrdersBtn: "Track Order Live in My Profile",
    },
    hero: {
      eyebrow: "Vernacular AI Storefront & Fair-Pricing Co-Pilot",
      headlinePrefix: "KalaSetu",
      headlineAccent: "AI",
      subtitle:
        "Empowering India's 7 million rural artisans to transform one raw smartphone photo and a 20-second voice note into a studio storefront with fair living-wage pricing.",
      languagePrompt: "Choose Voice & Full-App Language",
      ctaPrimary: "Try Live Prototype",
      ctaSecondary: "Explore Buyer Shops",
      stats: [
        { value: "7M+ Artisans", label: "64% women-led SHGs" },
        { value: "Zero Typing", label: "Voice + camera first" },
        { value: "2.5× Uplift", label: "Fair living-wage floor" },
        { value: "30 Crafts", label: "Cluster pricing matrix" },
      ],
    },
    story: {
      eyebrow: "HOW KALASETU WORKS",
      headlineStart: "From Village Courtyard to",
      headlineHighlight: "National D2C",
      subtitle:
        "Scroll down as handcrafted terracotta, brass, silk, and mandala forms glide beside three effortless steps built for rural sellers.",
      cards: [
        {
          step: "1. Snap & Speak",
          title: "One Photo + 20s Voice Note",
          description:
            "Artisans capture a single smartphone photo and speak naturally in Hindi, Bengali, Marathi, Tamil, or English—zero forms or typing required.",
          badge: "Zero Digital Friction",
        },
        {
          step: "2. AI Studio & Fair Price",
          title: "Studio Polish + Living-Wage Math",
          description:
            "Gemini multimodal AI generates studio catalog backdrops, craft heritage stories, and transparent fair-price floors grounded in 30 craft clusters.",
          badge: "2.5x Margin Uplift",
        },
        {
          step: "3. One-Tap Publish",
          title: "Shops, WhatsApp & ONDC",
          description:
            "Publish directly to KalaSetu Shops, open a verified storefront link, share formatted catalog cards on WhatsApp, or export ONDC Beckn JSON.",
          badge: "Ready Under 30s",
        },
      ],
    },
    studio: {
      eyebrow: "ZERO-TYPING ARTISAN WORKSPACE",
      headlineStart: "Snap, Speak & Publish in",
      headlineHighlight: "Under 30 Seconds",
      subtitle:
        "Upload any smartphone photo of your craft or test one of the sample clusters below. Works immediately with live Gemini AI or zero-key Demo Mode.",
      sampleTitle: "Try Sample Craft (1-Click Demo)",
      artisanLangTitle: "Artisan Language",
      samples: {
        "sample-kutchi-shawl": {
          label: "Kutchi Kala-Cotton Shawl",
          subtitle: "Extra-weft Bhujodi loom weave · Kutch",
        },
        "sample-terracotta-diya": {
          label: "Terracotta Diya Set",
          subtitle: "12 hand-painted clay diyas · Pokhran cluster",
        },
        "sample-handloom-saree": {
          label: "Handloom Cotton Saree",
          subtitle: "Pit-loom Jamdani weave · Phulia cluster",
        },
        "sample-embroidered-potli": {
          label: "Embroidered Potli",
          subtitle: "Mirror & zari work silk pouch · Kutch cluster",
        },
      },
      step1Title: "1. Snap or Upload Craft Photo",
      badgeSampleReady: "Sample craft photo ready",
      badgeRuralCompressed: "Compressed for rural mobile",
      badgeImageReady: "Image ready",
      changePhoto: "Change Photo",
      uploadTap: "Tap to take photo or upload image",
      uploadSub: "Auto-compressed client-side for low-bandwidth rural networks",
      localCutoutToggle: "In-Browser AI Cutout (Zero-Key Studio Isolation)",
      step2Title: "2. Speak About Your Craft",
      voiceNoteLength: "15–30s Voice Note",
      recordingPrefix: "Recording...",
      recordingHint:
        "Say what you made, materials used, hours spent, and your local selling price. Tap stop when done.",
      voiceRecordedPrefix: "Voice Note Recorded",
      deleteAudio: "Delete",
      tapMicPrefix: "Tap mic to record in",
      voiceExample:
        'Example: "I made 12 clay diyas using river clay in 4.5 hours and sell locally for ₹220."',
      micUnavailable:
        "Microphone recording is unavailable in this browser. Use the optional craft note box below.",
      micDenied:
        "Microphone access was declined. You can type or edit your craft note below instead.",
      textNoteLabel:
        "Voice Transcript / Optional Craft Note (Zero typing needed with mic or sample craft)",
      textNotePlaceholder:
        "Optional: describe materials, hours spent, and local selling price...",
      artisanNameLabel: "Artisan / SHG Collective Name (Optional)",
      artisanNamePlaceholder: "e.g., Kamla Devi Prajapati (Maa Durga SHG)",
      whatsappLabel: "Artisan WhatsApp Number (For Direct Orders)",
      whatsappPlaceholder: "10-digit mobile e.g. 9876543210",
      upiLabel: "UPI ID (Optional, for Direct Payouts)",
      upiPlaceholder: "e.g. kamladevi@okaxis",
      voiceHeardLabel: "AI Heard from Voice / Note",
      errorNoPhoto:
        "Please upload a craft photo or tap one of the Sample Craft buttons.",
      errorInvalidFile: "Please upload a JPG, PNG, or WebP craft photo.",
      errorReadImage: "Could not read image file. Please try another photo.",
      errorGenerate:
        "Something went wrong generating your storefront. Please try again.",
      ctaGenerate: "Create My Storefront",
      progressStages: [
        "Listening to voice note & detecting craft...",
        "Isolating craft & cleaning studio backdrop...",
        "Calculating fair-trade price floor...",
      ],
      modeLiveGemini: "Gemini 4 Hydrogen · Live Multimodal AI",
      modeDemoGrounded: "Demo Mode · Grounded Craft Benchmark",
      clusterPrefix: "Cluster",
      regenerate: "Regenerate",
      listingTitle: "Multilingual Buyer Catalog Listing",
      listingSubtitle:
        "Auto-translated product copy, heritage craft story & SEO keywords",
      tabEnglish: "English",
      tabHindi: "हिन्दी (Hindi)",
      publishHeading: "One-Tap Publish & Share",
      publishSubheading:
        "Publish live to KalaSetu Shops, launch your buyer storefront, or export to WhatsApp & ONDC",
      copyLink: "Copy Storefront Link",
      copiedLink: "Storefront URL Copied!",
      btnPublishShops: "Publish to KalaSetu Shops",
      btnPublishedShops: "Published Live! Open Shops",
      btnViewInShops: "View in Explore Shops",
      btnOpenStorefront: "Open Public Storefront",
      btnShareWhatsapp: "Share to WhatsApp",
      btnExportOndc: "Export ONDC JSON",
      publishingAsPrefix: "Publishing as:",
      previewPublishingPrefix: "Preview Mode · Demo Publishing as:",
      shgVerifiedBadge: "SHG Verified",
      tryKutchiShawlBtn: "Try Sample Craft (Kutchi Shawl)",
      speechListeningLive: "Live speech transcription active — speak naturally...",
      speechLiveFallback: "Using audio recorder fallback — you can edit transcript below.",
      careInstructionsTitle: "Care Instructions",
      smartTagsTitle: "Smart Auto-Tags",
      giTagEligibleBadge: "GI-Tag Eligible",
      clusterTagLabel: "Cluster",
      techniqueTagLabel: "Technique",
      materialTagLabel: "Material",
      publishToMarketplaceBtn: "Publish to Marketplace",
      liveSuccessTitle: "Live on KalaSetu AI!",
      liveSuccessSubtitle:
        "Your craft is now published to Explore Shops and Your Store.",
      viewInYourStoreBtn: "View in Your Store →",
      shareWhatsappBtn: "Share on WhatsApp",
      exploreMarketplaceBtn: "Explore in Marketplace →",
    },
    slider: {
      heading: "AI Photo Studio",
      whiteCatalog: "Pure White Catalog",
      warmStudio: "Warm Studio Backdrop",
      rawBadge: "RAW PHONE PHOTO",
      removeBgBadge: "REMOVE.BG + AI STUDIO",
      localAiCutoutBadge: "BROWSER AI CUTOUT + STUDIO",
      studioEnhancedBadge: "AI STUDIO ENHANCED",
      before: "Before",
      after: "After",
      backdropTerracotta: "Warm Terracotta",
      backdropLinen: "Minimal Linen",
      backdropDaylight: "Natural Daylight",
      viewSlider: "Slider",
      viewSideBySide: "Side-by-Side",
      authenticityBadge: "Preserves handwoven texture & natural imperfections",
    },
    fairPrice: {
      heading: "Fair-Pricing Co-Pilot",
      recommendedFloorSuffix: "recommended fair floor",
      fairUpliftSuffix: "Fair Uplift",
      localPriceLabel: "Typical Local Haat / Middleman Price",
      kalasetuFloorLabel: "KalaSetu Fair-Price Floor (Materials + Living Wage)",
      urbanBenchmarkLabel: "Urban D2C & Festival Benchmark",
      materialsLabel: "Materials",
      perHourSuffix: "/hr",
      fairFloorLabel: "Fair Floor",
      seasonalTipPrefix: "Seasonal Demand Tip",
      listenBtnPrefix: "Listen in My Language",
      stopBtnPrefix: "Stop Voice Summary",
      ttsUnsupported: "Voice playback is unsupported in this browser.",
      ttsUnavailable: "Audio preview unavailable on this device voice pack.",
      adjustHoursLabel: "Adjust Labor Hours",
      askingPriceLabel: "Your Asking Price",
      belowFloorWarning: "Below fair living-wage floor — consider at least",
      resetRecommended: "Reset Floor",
      neuralTtsBadge: "Gemini Neural Voice",
      line1Label: "Raw Materials + Artisan Labor",
      line1SubPrefix: "regional living-wage benchmark",
      line2Label: "Direct Shipping & Platform Upkeep (8%)",
      line2Sub: "5% logistics · 3% UPI & platform",
      line3Label: "Artisan Direct Take-Home (92%)",
      line3VsMiddleman: "vs. Middleman Rate",
      acceptFairPriceBtn: "Accept Fair Price",
      fairPriceAcceptedBadge: "Fair Price Accepted",
    },
    ondcModal: {
      title: "ONDC Beckn Catalog JSON",
      subtitle: "Open Network for Digital Commerce v1.2.0 seller payload",
      downloadBtn: "Download .json",
      copyBtn: "Copy ONDC JSON",
      copiedBtn: "Copied ONDC Payload",
    },
    shops: {
      eyebrow: "ALL ARTWORKS & SHOPS DIRECTORY",
      headlineStart: "Browse & Search",
      headlineHighlight: "Artisan Crafts",
      subtitle:
        "Filter by craft category, price range, or search by village cluster, material, or artisan store name.",
      searchPlaceholder:
        "Search craft, artisan/SHG name, material, or state/cluster...",
      clearSearch: "Clear",
      fairVerifiedOnly: "100% Authentic Handmade",
      priceAll: "All Prices",
      priceUnder1000: "Under ₹1,000",
      price1000to2500: "₹1,000 – ₹2,500",
      priceAbove2500: "Above ₹2,500",
      showingPrefix: "Showing",
      showingSuffix: "handcrafted listings",
      publishedToastTitle: "Your craft is live in KalaSetu Shops!",
      publishedToastDesc:
        "Buyers can now discover your craft and place orders directly.",
      clearAll: "Clear all",
      activeFiltersLabel: "Active filters:",
      tagChipSearchPrefix: "Search:",
      tagChipCategoryPrefix: "Category:",
      tagChipPricePrefix: "Price:",
      tagChipTagPrefix: "Tag:",
      quickTagHeading: "Craft Tags",
      sliderPrev: "Previous showcase item",
      sliderNext: "Next showcase item",
      sliderPause: "Pause",
      sliderResume: "Resume",
      lowDataActivePill:
        "Low-Data Mode Active · Light assets · ~1.8 MB saved",
      trustTitle: "How Direct Orders Work",
      trustPillars: [
        {
          title: "Village Origin & Direct Dispatch",
          desc: "Crafted and packed straight from the verified rural workshop or women SHG cluster.",
        },
        {
          title: "GI & Living-Wage Verified",
          desc: "Fair price floor grounded in material cost and fair hourly artisan labor.",
        },
        {
          title: "UPI & Cash on Delivery Ready",
          desc: "Zero-fee UPI, Card, or Cash on Delivery with 4-step India Post live tracking.",
        },
      ],
      categories: {
        all: "All Crafts",
        terracotta: "Terracotta & Pottery",
        ceramics: "Glazed Ceramics",
        handloom: "Handloom & Silk",
        brass: "Brass & Dhokra",
        embroidery: "Embroidery",
        bamboo: "Bamboo & Cane",
        folk: "Folk Art",
      },
      badgeNew: "NEW",
      badgeFairVerified: "Authentic Handmade",
      visitShop: "Visit Shop",
      placeOrder: "Place Order",
      quickPreview: "Quick View",
      noResultsTitle: "No matching artisan crafts found",
      noResultsDesc:
        "Try clearing your search or switching to another craft category.",
      resetFilters: "Reset Filters",
      drawerTitle: "Verified Artisan Storefront",
      drawerStoryHeading: "Craft Heritage & Story",
      drawerMaterialsHeading: "Authentic Craft Materials",
      drawerWhatsappCta: "Chat on WhatsApp",
      drawerFullPageCta: "Open Full Storefront Page",
      drawerClose: "Close",
      aiReviewHeading: "AI Quality & Fair-Pricing Review",
    },
    fairPricingDrawer: {
      badgeAiDrafted: "How AI drafted this listing",
      aiDraftDescLive:
        "Drafted via Gemini multimodal craft inspection & regional voice notes.",
      aiDraftDescGrounded:
        "Grounded via KalaSetu AI against verified 30-cluster material & living-wage data.",
      payoutShareTitle: "Estimated Artisan Payout Share",
      payoutDirectBadge: "Direct to Artisan SHG",
      middlemanCompare: "vs ~38% in middleman retail",
      rawMaterialLabel: "Raw Materials Est.",
      craftLaborLabel: "Craft Labor Est.",
      recommendedFloorLabel: "Fair Floor",
      urbanCompareLabel: "Urban D2C Benchmark",
      toggleBreakdownOpen: "Fair-Pricing Co-Pilot Breakdown",
    },
    storefront: {
      backToBuyers: "Back to Buyers Page",
      backToStudio: "Back to Studio",
      exploreShops: "Explore Shops",
      verifiedHeader: "Verified KalaSetu Artisan Storefront",
      shareLink: "Share Link",
      copiedLink: "Copied Link",
      loadingText: "Loading verified artisan storefront...",
      notFoundTitle: "Storefront Not Found",
      notFoundDesc:
        "This craft listing may have expired from temporary demo storage. Create a fresh storefront in under 30 seconds.",
      createInStudio: "Create in KalaSetu Studio",
      handmadeBadge: "100% Handmade Authentic",
      photoWarm: "Warm Studio",
      photoWhite: "Catalog White",
      photoRaw: "Artisan Original",
      craftedByPrefix: "Crafted by",
      directBadge: "Direct from Artisan Store",
      heritageHeading: "Craft Heritage & Story",
      listenStory: "Listen Story",
      stopAudio: "Stop Audio",
      placeOrderCta: "Place Order",
      whatsappCta: "Ask Artisan on WhatsApp",
      shippingFootnotePrefix: "Direct from rural workshop · Ships from",
    },
    footer: {
      clusters: [
        "Pokhran Terracotta",
        "Khurja Glazed Ceramics",
        "Chanderi Zari Silk",
        "Pochampally Ikat",
        "Moradabad Brassware",
        "Barmer Mirror Embroidery",
        "Barpeta Bamboo Cane",
        "Raghurajpur Folk Art",
      ],
      creditTitle: "KalaSetu AI",
      creditDesc:
        "Built for Adaptics 2026 Open Innovation Hackathon (AI in Rural Development & Economic Empowerment)",
      diyaLink: "Diya Storefront",
      sareeLink: "Saree Storefront",
      potliLink: "Potli Storefront",
    },
};

export const TRANSLATIONS: Record<SupportedLanguage, TranslationDictionary> = {
  en: EN_BASE,
  hi: {
    nav: {
      brandMain: "कलासेतु",
      brandAi: "AI",
      eventBadge: "ADAPTICS 2026",
      tabStudio: "कारीगर स्टूडियो",
      tabStudioSub: "ग्रामीण कारीगरों के लिए",
      tabShops: "खरीदार बाज़ार",
      tabShopsSub: "खरीदारों के लिए",
      howItWorks: "कैसे काम करता है",
      sampleStorefront: "नमूना दुकान",
      languageLabel: "भाषा",
      ctaPrototype: "लाइव प्रोटोटाइप आज़माएं",
      verifiedShopsCount: "दुकानें",
      mode3dOn: "3D स्टूडियो",
      modeLowData: "लो-डेटा",
      buyerLogin: "खरीदार लॉगिन",
      buyerLabel: "खरीदार",
      sellerLogin: "विक्रेता लॉगिन",
      sellerLabel: "दुकान",
      editProfile: "बदलें",
      logout: "लॉगआउट",
      login: "लॉगिन",
      myProfile: "प्रोफ़ाइल और ऑर्डर",
      openStudio: "कारीगर स्टूडियो खोलें",
      yourStore: "आपकी दुकान",
      roleBuyer: "खरीदार",
      roleSeller: "विक्रेता",
      addAccountBtn: "नया खाता जोड़ें / साइन इन करें",
      activeBadge: "सक्रिय",
      sellerDemoLabel: "विक्रेता डेमो",
      lowDataTooltipOn: "लो-डेटा सक्रिय (~1.8 MB बचत) · 3D दृश्य के लिए बंद करें",
      lowDataTooltipOff: "3D दृश्य सक्रिय · ~1.8 MB बचाने के लिए लो-डेटा चालू करें",
    },
    auth: {
      eyebrow: "एकल खाता प्रवेश · खरीदार और विक्रेता",
      title: "कलासेतु AI पर साइन इन या पंजीकरण करें",
      subtitle:
        "अपने खरीदार या विक्रेता खाते में प्रवेश के लिए ईमेल व पासवर्ड से साइन इन करें, या नया खाता पंजीकृत करें।",
      tabSignIn: "साइन इन",
      tabRegisterBuyer: "नए खरीदार के रूप में पंजीकरण",
      tabRegisterSeller: "नए विक्रेता के रूप में पंजीकरण",
      emailLabel: "ईमेल पता",
      emailPlaceholder: "उदा. ananya@example.com",
      passwordLabel: "पासवर्ड",
      passwordPlaceholder: "पासवर्ड दर्ज करें (न्यूनतम 4 अक्षर)",
      signInBtn: "साइन इन करें",
      signInHint: "आपका ईमेल खरीदार या विक्रेता खाते से स्वतः पहचाना जाएगा।",
      registerBuyerBtn: "नए खरीदार के रूप में पंजीकृत करें",
      registerSellerBtn: "दुकान पंजीकृत करें और स्टूडियो पर जाएं",
      quickSwitchTitle: "त्वरित खाता स्विच",
      quickSwitchSubtitle:
        "इस ब्राउज़र पर पंजीकृत या लॉगिन किए गए सभी खाते 1-क्लिक स्विच के लिए यहाँ दिखते हैं।",
      quickSwitchEmpty:
        "अभी कोई सहेजा गया खाता नहीं है। 1-क्लिक स्विच के लिए नया खाता पंजीकृत करें या साइन इन करें।",
      quickSwitchBtn: "स्विच करें",
      quickSwitchRemoveAria: "सहेजा गया खाता हटाएं",
      errorInvalidCreds: "गलत ईमेल या पासवर्ड। कृपया नया खरीदार या विक्रेता खाता पंजीकृत करें।",
      errorEmailExists: "इस ईमेल से खाता पहले से मौजूद है। कृपया साइन इन चुनें।",
      errorEmailPasswordRequired: "कृपया मान्य ईमेल और कम से कम 4 अक्षरों का पासवर्ड दर्ज करें।",
      sellerGateTitle: "प्रकाशित करने के लिए विक्रेता खाता आवश्यक है",
      sellerGateDesc:
        "कोई भी अतिथि AI फोटो स्टूडियो और उचित मूल्य सह-पायलट का अनुभव ले सकता है! बाज़ार में लाइव दुकान जोड़ने के लिए विक्रेता के रूप में पंजीकरण करें।",
      sellerGateRegisterBtn: "नए विक्रेता के रूप में पंजीकरण",
      sellerGateSignInBtn: "विक्रेता खाते से साइन इन करें",
      sellerGateCloseBtn: "स्टूडियो देखना जारी रखें",
    },
    buyerProfile: {
      eyebrow: "खरीदार प्रोफ़ाइल और लाइव ऑर्डर ट्रैकिंग",
      title: "मेरा खाता और ऑर्डर ट्रैकिंग",
      subtitle:
        "अपना डिलीवरी पता अपडेट करें और कार्यशाला पैकिंग से डिलीवरी तक प्रत्येक पार्सल को ट्रैक करें।",
      guardTitle: "केवल खरीदार प्रोफ़ाइल व ऑर्डर ट्रैकिंग",
      guardDesc:
        "ऑर्डर इतिहास और सहेजा गया पता केवल खरीदार लॉगिन के बाद दिखाई देता है। कृपया खरीदार खाते से साइन इन करें।",
      guardLoginBtn: "खरीदार के रूप में साइन इन करें",
      detailsHeading: "सहेजा गया डिलीवरी विवरण",
      emailReadonlyHint: "आपके सभी ऑर्डर से जुड़ा अद्वितीय ईमेल",
      saveChangesBtn: "डिलीवरी विवरण सहेजें",
      savedToast: "खरीदार डिलीवरी विवरण सफलतापूर्वक अपडेट हुआ!",
      ordersHeading: "मेरे ऑर्डर और 4-चरणीय ट्रैकिंग टाइमलाइन",
      ordersEmptyTitle: "अभी कोई ऑर्डर नहीं है",
      ordersEmptyDesc:
        "लाइव ट्रैकिंग देखने के लिए किसी भी सत्यापित कारीगर दुकान से अपना पहला ऑर्डर करें।",
      exploreCta: "कारीगरों की दुकानें देखें",
      simulateNextBtn: "अगली स्थिति दिखाएं",
      orderDateLabel: "ऑर्डर तिथि",
      trackingSteps: [
        "ऑर्डर पक्का हुआ",
        "कारीगर द्वारा निर्माण / पैकिंग",
        "इंडिया पोस्ट / पार्टनर द्वारा भेजा गया",
        "डिलीवर हो गया",
      ],
    },
    dangerZone: {
      title: "डेंजर ज़ोन (ख़तरा क्षेत्र)",
      buyerSectionDesc:
        "इस ब्राउज़र से अपनी खरीदार प्रोफ़ाइल, ऑर्डर इतिहास और क्विक-स्विच प्रविष्टि को स्थायी रूप से हटाएं।",
      removeBuyerBtn: "उपयोगकर्ता खाता हटाएं",
      buyerModalTitle: "खरीदार खाता हटाएं?",
      buyerModalDesc:
        "क्या आप वाकई अपना खरीदार खाता और ऑर्डर इतिहास स्थायी रूप से हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।",
      confirmRemoveBuyerBtn: "खाता हटाने की पुष्टि करें",
      buyerRemovedToast: "आपका खाता हटा दिया गया है",
      sellerSectionDesc:
        "खरीदारों की सूची से अपनी कारीगर दुकान, सभी प्रकाशित कलाकृतियाँ और विक्रेता लॉगिन को स्थायी रूप से हटाएं।",
      removeSellerBtn: "दुकान और विक्रेता खाता हटाएं",
      sellerModalTitle: "दुकान और विक्रेता खाता हटाएं?",
      sellerModalDesc:
        "क्या आप वाकई अपनी दुकान, सभी प्रकाशित कलाकृतियाँ और विक्रेता खाता स्थायी रूप से हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।",
      confirmRemoveSellerBtn: "दुकान व खाता हटाने की पुष्टि करें",
      sellerRemovedToast: "आपकी दुकान और विक्रेता खाता हटा दिया गया है",
      cancelBtn: "रद्द करें",
      dismissToastAria: "सूचना बंद करें",
    },
    yourStore: {
      eyebrow: "विक्रेता स्टोर डैशबोर्ड · कारीगर एनालिटिक्स",
      guardTitle: "विक्रेता स्टोर डैशबोर्ड",
      guardDesc:
        "अपनी कलाकृतियाँ प्रबंधित करें, बिक्री ग्राफ देखें और ग्राहक ऑर्डर भेजें। डैशबोर्ड खोलने के लिए विक्रेता के रूप में साइन इन करें।",
      guardLoginBtn: "विक्रेता साइन इन",
      guardRegisterBtn: "नई दुकान पंजीकृत करें",
      verifiedSellerBadge: "सत्यापित विक्रेता",
      editShopBtn: "दुकान विवरण संपादित करें",
      goToStudioBtn: "स्टूडियो पर जाएं",
      outOfStockLabel: "स्टॉक समाप्त",
      inStockLabel: "उपलब्ध",
      editModalTitle: "दुकान विवरण संपादित करें",
      editModalSave: "दुकान विवरण सहेजें",
      editModalCancel: "रद्द करें",
      editSuccessToast: "दुकान विवरण अपडेट होकर खरीदार बाज़ार में लाइव हो गया!",
      locationLabel: "गाँव / शहर व राज्य",
      locationPlaceholder: "उदा., भुज, गुजरात",
      analyticsHeading: "बिक्री और प्रदर्शन स्टूडियो",
      timeframeWeek: "यह सप्ताह (7D)",
      timeframeMonth: "यह महीना (30D)",
      timeframeYear: "यह वर्ष (12M)",
      kpiRevenueTitle: "कुल राजस्व (₹)",
      kpiOrdersTitle: "कुल ऑर्डर",
      kpiViewsTitle: "दुकान दर्शक व खरीदार",
      kpiHealthTitle: "विक्रेता स्वास्थ्य / रेटिंग",
      conversionLabel: "रूपांतरण दर",
      fulfillmentLabel: "समय पर डिस्पैच",
      ratingLabel: "रेटिंग",
      vsPrevPeriod: "पिछली अवधि की तुलना में",
      ordersTooltipSuffix: "ऑर्डर",
      revenueTooltipLabel: "राजस्व",
      insightsPrefix: "स्टोर अंतर्दृष्टि:",
      insightsAwaitingSuffix: "नए ऑर्डर भेजने की प्रतीक्षा में",
      insightsUpPrefix: "आपकी बिक्री बढ़ी है",
      insightsTopItemSuffix: "आपका शीर्ष प्रदर्शन करने वाला शिल्प है",
      itemsHeading: "बिक्री के लिए दुकान आइटम",
      statusActive: "सक्रिय",
      statusOutOfStock: "स्टॉक समाप्त",
      toggleOutOfStock: "स्टॉक समाप्त चिह्नित करें",
      toggleInStock: "स्टॉक में उपलब्ध करें",
      quickEditPrice: "कीमत बदलें",
      savePrice: "सहेजें",
      removeItem: "आइटम हटाएं",
      emptyItemsTitle: "अभी आपकी दुकान में कोई कलाकृति नहीं है",
      emptyItemsDesc:
        "स्टूडियो फ़ोटो और फेयर-प्राइस के साथ अपना पहला शिल्प प्रकाशित करने के लिए कारीगर स्टूडियो खोलें।",
      publishFirstBtn: "अपनी पहली कलाकृति प्रकाशित करें",
      ordersHeading: "प्राप्त ऑर्डर",
      tabPending: "नए / लंबित ऑर्डर",
      tabCompleted: "पूर्ण ऑर्डर",
      tabAll: "सभी ऑर्डर",
      emptyOrdersTitle: "इस श्रेणी में अभी कोई ऑर्डर नहीं है",
      emptyOrdersDesc: "खरीदारों के सभी नए ऑर्डर यहाँ तुरंत दिखाई देते हैं।",
      buyerLabel: "खरीदार",
      qtyLabel: "मात्रा",
      markShippedBtn: "भेजा गया / डिस्पैच करें",
      markCompletedBtn: "पूर्ण चिह्नित करें",
      orderStatusLabels: ["ऑर्डर प्राप्त", "पैक्ड", "डिस्पैच किया गया", "डिलीवर हुआ"],
      deleteStoreBtn: "दुकान और विक्रेता खाता हटाएं",
      payoutSettlementBadge: "UPI / SHG सीधा भुगतान · 2 दिन में बैंक भुगतान",
      artisanPayoutSub: "92% सीधे कारीगर समूह को · कोई बिचौलिया नहीं",
      pendingLabel: "लंबित",
      completedLabel: "पूर्ण",
      tooltipVsPrev: "पिछले से तुलना",
      tooltipNoPrev: "प्रारंभिक आधार",
      actionOptimizePrice: "कीमत ऑप्टिमाइज़ करें",
      actionOptimizedToast: "को-पायलट फेयर-प्राइस दुकान और बाज़ार में लागू हो गया!",
      actionRestockHint: "त्योहारी मांग के लिए स्टॉक समाप्त शिल्प दोबारा जोड़ें।",
      actionBundleHint: "शीर्ष शिल्प को त्योहारी बंडल में जोड़कर औसत ऑर्डर बढ़ाएं।",
      fairPriceCheckBtn: "फेयर-प्राइस जांच",
      priceHealthFair: "फेयर-प्राइस सत्यापित",
      priceHealthMarginSuffix: "बिचौलिया दर की तुलना में",
      priceHealthBoost: "फेयर फ़्लोर से कम",
      aiSuggestedRangeLabel: "AI उचित मूल्य सीमा",
      rawVsLaborLabel: "कच्चा माल बनाम SHG श्रम",
      netPayoutPerSaleLabel: "अनुमानित शुद्ध भुगतान (92%)",
      applyCoPilotPriceBtn: "को-पायलट मूल्य लागू करें",
      simulateOrderBtn: "डेमो ऑर्डर जोड़ें",
      simulateOrderToast: "नया डेमो खरीदार ऑर्डर लंबित सूची में जोड़ा गया!",
      pauseStoreBtn: "दुकान रोकें (Pause)",
      resumeStoreBtn: "दुकान फिर शुरू करें",
      pausedBadge: "दुकान रुकी हुई है",
      pausedBannerTitle: "आपकी दुकान अभी अस्थायी रूप से रुकी हुई है",
      pausedBannerDesc:
        "खरीदार बाज़ार में उत्पाद अस्थायी रूप से छिपे हैं; आपके सभी ऑर्डर और आइटम सुरक्षित हैं।",
      storePausedToast: "दुकान रोक दी गई — फिर शुरू करने तक खरीदारों को नहीं दिखेगी।",
      storeResumedToast: "दुकान फिर से लाइव हो गई है!",
      typeToConfirmLabel: "हटाने की पुष्टि के लिए अपनी दुकान का सटीक नाम लिखें",
      typeToConfirmPlaceholder: "दुकान का नाम लिखें",
      payoutFeeBreakdown: "5% लॉजिस्टिक्स · 3% UPI व प्लेटफ़ॉर्म रखरखाव",
      voiceListenBtn: "सुनें",
      voiceStopBtn: "चल रहा है... / रोकें",
      voiceUnsupportedToast: "इस ब्राउज़र में वॉइस प्लेबैक उपलब्ध नहीं है।",
      priceUpdatedToastPrefix: "कीमत अपडेट हुई:",
      priceUpdatedToastSuffix: "· अनुमानित +14% ऑर्डर मूल्य",
      packagingShippingLabel: "पैकेजिंग और सीधी शिपिंग (8%)",
      middlemanPayoutLabel: "सामान्य बिचौलिया भुगतान",
      recommendedFairPriceLabel: "अनुशंसित उचित मूल्य",
      extraEarningsLabel: "बिचौलिया दर से अतिरिक्त कमाई",
      themeLightAria: "आउटडोर लाइट मोड चालू करें",
      themeDarkAria: "डार्क स्टूडियो मोड चालू करें",
      hoursShortLabel: "घंटे",
      fairWageLabel: "उचित मज़दूरी",
    },
    switcher: {
      eyebrow: "दो-मोड डिजिटल बाज़ार",
      studioTitle: "कारीगर स्टूडियो",
      studioDesc: "बिना टाइपिंग एआई स्टोरफ्रंट और उचित दाम सह-पायलट",
      shopsTitle: "दुकानें और कलाकृतियाँ",
      shopsDesc: "सत्यापित ग्रामीण शिल्प समूह खोजें और सीधे ऑर्डर करें",
      liveCountSuffix: "सत्यापित दुकानें",
    },
    sliders: {
      heroEyebrow: "सीधे ग्रामीण भारत से · 3D हस्तशिल्प बाज़ार",
      heroHeadlineStart: "असली हस्तनिर्मित",
      heroHeadlineAccent: "कलाकृतियाँ खोजें",
      heroSubtitle:
        "भारत भर के ग्रामीण कारीगरों की लाइव कलाकृतियाँ और प्रमाणित दुकानें देखें। किसी भी स्लाइडर पर कर्सर ले जाकर रोकें और सीधे ऑर्डर करें।",
      verticalTitle: "लाइव हस्तनिर्मित कलाकृतियाँ",
      verticalSubtitle: "स्वतः चलता वर्टिकल शोकेस · रोकने के लिए होवर करें",
      shopsTitle: "सत्यापित ग्रामीण कारीगर दुकानें",
      shopsSubtitle: "दुकानें स्लाइडर · दुकान देखने के लिए क्लिक करें",
      pauseHint: "होवर पर रुका हुआ",
      placeOrder: "ऑर्डर करें",
      viewArtwork: "विवरण देखें",
      visitShop: "दुकान देखें",
      customStoreBadge: "नई कारीगर दुकान",
      workplacePhotoLabel: "कार्यशाला की फोटो",
      workPiecesLabel: "मुख्य हस्तशिल्प नमूने",
      aadhaarVerifiedBadge: "आधार सत्यापित कारीगर",
      materialSpecialtyLabel: "मुख्य शिल्प सामग्री",
      artworksCountSuffix: "कलाकृतियाँ",
      storeArtworksHeading: "इस दुकान की हस्तनिर्मित कलाकृतियाँ",
      heroValueProp: "AI उचित मूल्य प्रमाणित · बिना टाइप किए स्थानीय स्टोर · 92% सीधे SHG को",
      lowDataTradeoffHint: "लो-डेटा सक्रिय (~1.8 MB बचत) · 3D शिल्प दृश्य के लिए बंद करें",
    },
    sellerLogin: {
      eyebrow: "विक्रेता पंजीकरण · दुकान बनाएं",
      title: "अपनी कारीगर दुकान पंजीकृत करें",
      subtitle:
        "दुकान की फोटो, आधार सत्यापन और UPI आईडी के साथ अपना स्टोर बनाएं—और सीधे कारीगर स्टूडियो में अपने शिल्प जोड़ें।",
      fullNameLabel: "कारीगर का पूरा नाम",
      fullNamePlaceholder: "जैसे: कमला देवी प्रजापति",
      storeNameLabel: "दुकान / समूह का नाम",
      storeNamePlaceholder: "जैसे: बांकुरा विरासत मिट्टी स्टूडियो",
      workPieceNameLabel: "मुख्य कलाकृति / शिल्प विशेषता",
      workPieceNamePlaceholder: "जैसे: हाथ से रंगे टेराकोटा दीये",
      shopPhotoLabel: "1. दुकान की फोटो",
      workplacePhotoLabel: "2. कार्यशाला (वर्कप्लेस) की फोटो",
      workPiecesPhotoLabel: "3. शिल्प / कलाकृतियों की फोटो (एक से अधिक)",
      uploadTap: "फोटो अपलोड करें",
      uploadMultiTap: "कलाकृतियों की फोटो चुनें",
      filesSelectedSuffix: "फोटो तैयार",
      aadhaarLabel: "आधार आईडी नंबर (12 अंक)",
      aadhaarPlaceholder: "XXXX XXXX 1234",
      aadhaarHint: "कारीगर की गोपनीयता के लिए स्वतः मास्क किया जाता है।",
      phoneLabel: "फोन / व्हाट्सएप नंबर",
      phonePlaceholder: "10 अंकों का मोबाइल जैसे 9876543210",
      upiLabel: "UPI आईडी (सीधे भुगतान के लिए)",
      upiPlaceholder: "जैसे: kamladevi@upi",
      submitBtn: "दुकान बनाएं और आगे बढ़ें",
      goToStudioBtn: "कारीगर स्टूडियो खोलें",
      validationRequired:
        "कृपया पूरा नाम, दुकान का नाम, शिल्प का नाम, फोन नंबर और UPI आईडी भरें।",
      validationAadhaar: "कृपया सही 12-अंकों का आधार नंबर दर्ज करें।",
      validationPhotos:
        "कृपया दुकान की फोटो, कार्यशाला की फोटो और कम से कम एक कलाकृति की फोटो अपलोड करें।",
      cityLabel: "शहर / गाँव / कस्बा",
      cityPlaceholder: "अपना शहर, गाँव या कस्बा लिखें",
      stateLabel: "राज्य / केंद्र शासित प्रदेश",
      statePlaceholder: "राज्य चुनें",
      validationLocation:
        "कृपया पंजीकरण से पहले अपना शहर/गाँव और राज्य अवश्य चुनें।",
    },
    buyerLogin: {
      eyebrow: "खरीदार प्रोफ़ाइल · तेज़ चेकआउट",
      title: "खरीदार लॉगिन और डिलीवरी पता",
      subtitle:
        "अपना डिलीवरी पता एक बार सहेजें ताकि हर ऑर्डर में सभी विवरण अपने आप भर जाएं।",
      fullNameLabel: "पूरा नाम",
      fullNamePlaceholder: "जैसे: अनन्या शर्मा",
      phoneLabel: "फोन नंबर",
      phonePlaceholder: "10 अंकों का मोबाइल जैसे 9811223344",
      addressLabel: "पूरा डिलीवरी पता",
      addressPlaceholder: "मकान/फ्लैट नंबर, गली, शहर, पिन कोड",
      stateLabel: "राज्य / केंद्र शासित प्रदेश",
      statePlaceholder: "भारतीय राज्य चुनें",
      submitBtn: "सहेजें और खरीदारी जारी रखें",
      validationRequired:
        "कृपया अपना पूरा नाम, 10-अंकों का फोन नंबर, डिलीवरी पता और राज्य भरें।",
    },
    placeOrder: {
      eyebrow: "सीधा कारीगर चेकआउट",
      title: "अपना ऑर्डर पक्का करें",
      subtitle:
        "अपनी चुनी हुई कलाकृति देखें, डिलीवरी विवरण जांचें या मौके पर बदलें और भुगतान का तरीका चुनें।",
      backToBuyers: "खरीदार पेज पर वापस जाएं",
      summaryTitle: "ऑर्डर सारांश",
      quantityLabel: "मात्रा",
      unitPriceLabel: "प्रति पीस कीमत",
      totalLabel: "कुल देय राशि",
      deliveryTitle: "ग्राहक डिलीवरी विवरण",
      prefilledBadge: "खरीदार प्रोफ़ाइल से स्वतः भरा गया",
      editableHint: "ऑर्डर पक्का करने से पहले सभी विवरण यहीं बदले जा सकते हैं।",
      fullNameLabel: "पूरा नाम",
      phoneLabel: "फोन नंबर",
      addressLabel: "पूरा डिलीवरी पता",
      stateLabel: "राज्य / केंद्र शासित प्रदेश",
      statePlaceholder: "राज्य चुनें",
      paymentTitle: "भुगतान का तरीका चुनें",
      paymentUpiTitle: "UPI (GPay / PhonePe / Paytm)",
      paymentUpiDesc: "पुष्टि के बाद तुरंत शून्य-शुल्क UPI भुगतान",
      paymentCodTitle: "कैश ऑन डिलीवरी (COD)",
      paymentCodDesc: "पार्सल घर पहुँचने पर नकद भुगतान करें",
      paymentCardTitle: "डेबिट / क्रेडिट कार्ड / नेटबैंकिंग",
      paymentCardDesc: "सुरक्षित कार्ड एवं बैंक भुगतान",
      confirmBtn: "ऑर्डर पक्का करें",
      validationRequired:
        "कृपया प्राप्तकर्ता का नाम, फोन नंबर, पूरा पता और राज्य दर्ज करें।",
      confirmedBadge: "ऑर्डर पक्का हुआ",
      confirmedTitle: "धन्यवाद! आपका ऑर्डर पक्का हो गया है",
      confirmedSubtitle:
        "आपका हस्तशिल्प ऑर्डर सीधे कारीगर समूह के पास दर्ज हो गया है।",
      orderIdLabel: "ऑर्डर आईडी",
      deliverToLabel: "डिलीवरी पता",
      paymentUsedLabel: "भुगतान माध्यम",
      returnToBuyers: "खरीदार पेज पर लौटें",
      viewStorefront: "दुकान पृष्ठ देखें",
      guestPromptTitle: "अपना ऑर्डर सुरक्षित करने के लिए खरीदार ईमेल से जुड़ें",
      guestPromptDesc:
        "लाइव ऑर्डर ट्रैकिंग और डिलीवरी इतिहास सहेजने के लिए अपने ईमेल से साइन इन करें या सहेजे गए खरीदार खाते पर स्विच करें।",
      guestLoginBtn: "खरीदार लॉगिन / पंजीकरण खोलें",
      guestOrDemoLabel: "या तुरंत किसी सहेजे गए खरीदार खाते पर स्विच करें:",
      duplicateGuardNote: "डुप्लीकेट-ऑर्डर और डबल-क्लिक सुरक्षा सक्रिय",
      trackOrdersBtn: "मेरी प्रोफ़ाइल में लाइव ट्रैक करें",
    },
    hero: {
      eyebrow: "मातृभाषा एआई स्टोरफ्रंट और उचित मूल्य सह-पायलट",
      headlinePrefix: "कलासेतु",
      headlineAccent: "AI",
      subtitle:
        "भारत के 70 लाख ग्रामीण कारीगरों को सशक्त बनाना—एक स्मार्टफोन फोटो और 20 सेकंड के वॉइस नोट से 30 सेकंड में स्टूडियो स्टोरफ्रंट और उचित मज़दूरी का दाम पाएं।",
      languagePrompt: "आवाज़ और पूरे ऐप की भाषा चुनें",
      ctaPrimary: "लाइव प्रोटोटाइप आज़माएं",
      ctaSecondary: "कारीगरों की दुकानें देखें",
      stats: [
        { value: "70 लाख+ कारीगर", label: "64% महिला स्व-सहायता समूह" },
        { value: "बिना टाइपिंग", label: "आवाज़ और कैमरे से आसान" },
        { value: "2.5× अधिक आय", label: "उचित श्रम-आधारित न्यूनतम दाम" },
        { value: "30+ हस्तशिल्प", label: "क्लस्टर मूल्य बेंचमार्क" },
      ],
    },
    story: {
      eyebrow: "कलासेतु कैसे काम करता है",
      headlineStart: "गाँव के आँगन से",
      headlineHighlight: "सीधे ऑनलाइन बाज़ार तक",
      subtitle:
        "नीचे स्क्रॉल करें—मिट्टी के दीये, पीतल का कलश, रेशम और मंडला के बीच ग्रामीण कारीगरों के लिए बने तीन आसान कदम देखें।",
      cards: [
        {
          step: "1. फोटो और आवाज़",
          title: "1 फोटो + 20 सेकंड की आवाज़",
          description:
            "कारीगर सिर्फ एक फोन फोटो लेते हैं और अपनी भाषा (हिन्दी, बांग्ला, मराठी, तमिल या अंग्रेज़ी) में बोलते हैं—कोई फॉर्म या टाइपिंग नहीं।",
          badge: "शून्य डिजिटल झंझट",
        },
        {
          step: "2. एआई स्टूडियो और उचित दाम",
          title: "साफ स्टूडियो फोटो + सही मज़दूरी",
          description:
            "जेमिनी एआई साफ बैकग्राउंड फोटो, शिल्प की कहानी और 30 शिल्प क्लस्टर के आधार पर उचित न्यूनतम कीमत का हिसाब देता है।",
          badge: "2.5x बेहतर मुनाफा",
        },
        {
          step: "3. एक टैप में पब्लिश",
          title: "दुकान, व्हाट्सएप और ONDC",
          description:
            "तुरंत कलासेतु शॉप्स पर पब्लिश करें, स्टोरफ्रंट लिंक खोलें, व्हाट्सएप पर कैटलॉग भेजें या ONDC JSON एक्सपोर्ट करें।",
          badge: "30 सेकंड से कम में तैयार",
        },
      ],
    },
    studio: {
      eyebrow: "बिना टाइपिंग कारीगर कार्यशाला",
      headlineStart: "फोटो खींचें, बोलें और पब्लिश करें",
      headlineHighlight: "30 सेकंड में",
      subtitle:
        "अपनी कारीगरी की कोई भी फोटो अपलोड करें या नीचे दिए नमूना शिल्प में से एक चुनें। बिना API कुंजी के भी डेमो मोड में तुरंत काम करता है।",
      sampleTitle: "नमूना शिल्प आज़माएं (1-क्लिक डेमो)",
      artisanLangTitle: "कारीगर की भाषा",
      samples: {
        "sample-kutchi-shawl": {
          label: "कच्छी काला-कॉटन शॉल",
          subtitle: "भुजोडी पिट-लूम बुनाई · कच्छ",
        },
        "sample-terracotta-diya": {
          label: "मिट्टी के दीयों का सेट",
          subtitle: "12 हाथ से रंगे दीये · पोखरण क्लस्टर",
        },
        "sample-handloom-saree": {
          label: "हैंडलूम सूती साड़ी",
          subtitle: "पिट-लूम जामदानी बुनाई · फुलिया क्लस्टर",
        },
        "sample-embroidered-potli": {
          label: "कढ़ाई वाली पोटली",
          subtitle: "शीशे और ज़री काम की रेशमी पोटली · कच्छ",
        },
      },
      step1Title: "1. शिल्प की फोटो खींचें या अपलोड करें",
      badgeSampleReady: "नमूना फोटो तैयार है",
      badgeRuralCompressed: "कम डेटा के लिए कंप्रेस की गई",
      badgeImageReady: "फोटो तैयार",
      changePhoto: "फोटो बदलें",
      uploadTap: "फोटो खींचने या अपलोड करने के लिए टैप करें",
      uploadSub: "ग्रामीण मोबाइल नेटवर्क के लिए कम डेटा में स्वतः कंप्रेस होती है",
      localCutoutToggle: "ब्राउज़र एआई कटआउट (निःशुल्क बैकग्राउंड हटाएं)",
      step2Title: "2. अपने शिल्प के बारे में बोलें",
      voiceNoteLength: "15–30 सेकंड वॉइस नोट",
      recordingPrefix: "रिकॉर्डिंग जारी...",
      recordingHint:
        "बताएं आपने क्या बनाया, क्या सामग्री लगी, कितने घंटे लगे और स्थानीय दाम क्या है। पूरा होने पर स्टॉप दबाएं।",
      voiceRecordedPrefix: "वॉइस नोट रिकॉर्ड हुआ",
      deleteAudio: "हटाएं",
      tapMicPrefix: "बोलकर रिकॉर्ड करने के लिए माइक दबाएं",
      voiceExample:
        'उदाहरण: "मैंने 4.5 घंटे में नदी की मिट्टी से 12 दीये बनाए और मेले में ₹220 में बेचती हूँ।"',
      micUnavailable:
        "इस ब्राउज़र में माइक उपलब्ध नहीं है। नीचे दिए बॉक्स में लिखकर आज़माएं।",
      micDenied:
        "माइक की अनुमति नहीं मिली। आप नीचे दिए बॉक्स में अपना विवरण लिख सकते हैं।",
      textNoteLabel:
        "वॉइस ट्रांसक्रिप्ट / वैकल्पिक विवरण (माइक या नमूने के साथ टाइपिंग की ज़रूरत नहीं)",
      textNotePlaceholder:
        "वैकल्पिक: सामग्री, लगे घंटे और स्थानीय कीमत बताएं...",
      artisanNameLabel: "कारीगर / स्व-सहायता समूह का नाम (वैकल्पिक)",
      artisanNamePlaceholder: "जैसे: कमला देवी प्रजापति (माँ दुर्गा SHG)",
      whatsappLabel: "कारीगर व्हाट्सएप नंबर (सीधे ऑर्डर के लिए)",
      whatsappPlaceholder: "10 अंकों का मोबाइल जैसे 9876543210",
      upiLabel: "UPI आईडी (वैकल्पिक, सीधे भुगतान हेतु)",
      upiPlaceholder: "जैसे: kamladevi@okaxis",
      voiceHeardLabel: "एआई ने यह सुना / पढ़ा",
      errorNoPhoto:
        "कृपया कोई फोटो अपलोड करें या नमूना शिल्प बटन चुनें।",
      errorInvalidFile: "कृपया JPG, PNG या WebP फोटो अपलोड करें।",
      errorReadImage: "फोटो पढ़ी नहीं जा सकी। कृपया दूसरी फोटो चुनें।",
      errorGenerate: "स्टोरफ्रंट बनाने में समस्या आई। कृपया पुनः प्रयास करें।",
      ctaGenerate: "मेरा स्टोरफ्रंट बनाएं",
      progressStages: [
        "वॉइस नोट सुनकर शिल्प पहचान रहे हैं...",
        "शिल्प अलग करके स्टूडियो फोटो साफ कर रहे हैं...",
        "उचित मूल्य और मज़दूरी का हिसाब हो रहा है...",
      ],
      modeLiveGemini: "जेमिनी 4 हाइड्रोजन · लाइव मल्टीमॉडल एआई",
      modeDemoGrounded: "डेमो मोड · प्रमाणित शिल्प डेटा",
      clusterPrefix: "क्लस्टर",
      regenerate: "दोबारा बनाएं",
      listingTitle: "बहुभाषी खरीदार कैटलॉग विवरण",
      listingSubtitle:
        "स्वचालित अनुवादित शीर्षक, शिल्प की विरासत कहानी और SEO टैग",
      tabEnglish: "English",
      tabHindi: "हिन्दी (Hindi)",
      publishHeading: "एक-टैप पब्लिश और शेयर",
      publishSubheading:
        "कलासेतु शॉप्स पर लाइव पब्लिश करें, स्टोरफ्रंट खोलें या व्हाट्सएप व ONDC पर भेजें",
      copyLink: "स्टोरफ्रंट लिंक कॉपी करें",
      copiedLink: "लिंक कॉपी हो गया!",
      btnPublishShops: "कलासेतु शॉप्स में पब्लिश करें",
      btnPublishedShops: "लाइव पब्लिश! शॉप्स खोलें",
      btnViewInShops: "दुकानें देखें टैब खोलें",
      btnOpenStorefront: "पब्लिक स्टोरफ्रंट खोलें",
      btnShareWhatsapp: "व्हाट्सएप पर शेयर करें",
      btnExportOndc: "ONDC JSON एक्सपोर्ट",
      publishingAsPrefix: "प्रकाशित हो रहा है:",
      previewPublishingPrefix: "प्रीव्यू मोड · डेमो प्रकाशन:",
      shgVerifiedBadge: "SHG सत्यापित",
      tryKutchiShawlBtn: "नमूना शिल्प आज़माएँ (कच्छी शॉल)",
      speechListeningLive: "लाइव आवाज़ पहचान चालू है — आराम से बोलें...",
      speechLiveFallback: "ऑडियो रिकॉर्डिंग बैकअप चालू — नीचे लिखकर सुधार सकते हैं।",
      careInstructionsTitle: "देखभाल निर्देश",
      smartTagsTitle: "स्मार्ट ऑटो-टैग",
      giTagEligibleBadge: "GI-टैग योग्य",
      clusterTagLabel: "क्लस्टर",
      techniqueTagLabel: "तकनीक",
      materialTagLabel: "सामग्री",
      publishToMarketplaceBtn: "मार्केटप्लेस पर प्रकाशित करें",
      liveSuccessTitle: "कलासेतु AI पर लाइव हो गया!",
      liveSuccessSubtitle:
        "आपकी कलाकृति अब खरीदार बाज़ार और आपकी दुकान में उपलब्ध है।",
      viewInYourStoreBtn: "अपनी दुकान में देखें →",
      shareWhatsappBtn: "WhatsApp पर शेयर करें",
      exploreMarketplaceBtn: "बाज़ार में देखें →",
    },
    slider: {
      heading: "एआई फोटो स्टूडियो",
      whiteCatalog: "सफेद कैटलॉग बैकग्राउंड",
      warmStudio: "वॉर्म स्टूडियो बैकग्राउंड",
      rawBadge: "असली फोन फोटो",
      removeBgBadge: "REMOVE.BG + एआई स्टूडियो",
      localAiCutoutBadge: "एआई कटआउट + स्टूडियो",
      studioEnhancedBadge: "एआई स्टूडियो उन्नत",
      before: "पहले",
      after: "बाद में",
      backdropTerracotta: "वॉर्म टेराकोटा",
      backdropLinen: "मिनिमल लिनेन",
      backdropDaylight: "प्राकृतिक दिन की रोशनी",
      viewSlider: "स्लाइडर",
      viewSideBySide: "आमने-सामने",
      authenticityBadge: "हाथ की बुनाई की बनावट और प्राकृतिक सौंदर्य को सुरक्षित रखता है",
    },
    fairPrice: {
      heading: "उचित-मूल्य सह-पायलट",
      recommendedFloorSuffix: "अनुशंसित न्यूनतम उचित दाम",
      fairUpliftSuffix: "उचित मूल्य वृद्धि",
      localPriceLabel: "स्थानीय हाट / बिचौलिया कीमत",
      kalasetuFloorLabel: "कलासेतु उचित न्यूनतम दाम (सामग्री + मज़दूरी)",
      urbanBenchmarkLabel: "शहरी D2C और त्योहार बाज़ार कीमत",
      materialsLabel: "कच्चा माल",
      perHourSuffix: "/घंटा",
      fairFloorLabel: "उचित दाम",
      seasonalTipPrefix: "मौसमी मांग सुझाव",
      listenBtnPrefix: "मेरी भाषा में सुनें",
      stopBtnPrefix: "आवाज़ रोकें",
      ttsUnsupported: "इस ब्राउज़र में वॉइस प्लेबैक समर्थित नहीं है।",
      ttsUnavailable: "इस डिवाइस पर इस भाषा की आवाज़ उपलब्ध नहीं है।",
      adjustHoursLabel: "मेहनत के घंटे बदलें",
      askingPriceLabel: "आपकी बिक्री कीमत",
      belowFloorWarning: "उचित मज़दूरी से कम — कम से कम रखें:",
      resetRecommended: "उचित दाम सेट करें",
      neuralTtsBadge: "जेमिनी न्यूरल वॉइस",
      line1Label: "कच्चा माल + कारीगर श्रम",
      line1SubPrefix: "क्षेत्रीय उचित मज़दूरी मानक",
      line2Label: "सीधी शिपिंग व प्लेटफ़ॉर्म खर्च (8%)",
      line2Sub: "5% लॉजिस्टिक्स · 3% UPI व प्लेटफ़ॉर्म",
      line3Label: "कारीगर की सीधी कमाई (92%)",
      line3VsMiddleman: "बिचौलिया दर से अधिक",
      acceptFairPriceBtn: "उचित मूल्य स्वीकार करें",
      fairPriceAcceptedBadge: "उचित मूल्य स्वीकार किया गया",
    },
    ondcModal: {
      title: "ONDC बेकन कैटलॉग JSON",
      subtitle: "ओपन नेटवर्क फॉर डिजिटल कॉमर्स v1.2.0 विक्रेता डेटा",
      downloadBtn: ".json डाउनलोड करें",
      copyBtn: "ONDC JSON कॉपी करें",
      copiedBtn: "ONDC पेलोड कॉपी हुआ",
    },
    shops: {
      eyebrow: "सभी हस्तशिल्प और दुकानें",
      headlineStart: "खोजें और चुनें",
      headlineHighlight: "कारीगर शिल्प",
      subtitle:
        "हस्तशिल्प श्रेणी, कीमत या गाँव/राज्य के नाम से अपनी पसंदीदा कलाकृति खोजें और सीधे ऑर्डर करें।",
      searchPlaceholder:
        "शिल्प, कारीगर/SHG नाम, सामग्री या राज्य खोजें...",
      clearSearch: "साफ करें",
      fairVerifiedOnly: "100% प्रामाणिक हस्तनिर्मित",
      priceAll: "सभी कीमतें",
      priceUnder1000: "₹1,000 से कम",
      price1000to2500: "₹1,000 – ₹2,500",
      priceAbove2500: "₹2,500 से अधिक",
      showingPrefix: "दिखा रहे हैं",
      showingSuffix: "हस्तनिर्मित उत्पाद",
      publishedToastTitle: "आपका शिल्प कलासेतु शॉप्स पर लाइव है!",
      publishedToastDesc:
        "खरीदार अब आपका उत्पाद देख सकते हैं और सीधे ऑर्डर कर सकते हैं।",
      clearAll: "सभी हटाएं",
      activeFiltersLabel: "सक्रिय फ़िल्टर:",
      tagChipSearchPrefix: "खोज:",
      tagChipCategoryPrefix: "श्रेणी:",
      tagChipPricePrefix: "कीमत:",
      tagChipTagPrefix: "टैग:",
      quickTagHeading: "शिल्प टैग",
      sliderPrev: "पिछला शिल्प देखें",
      sliderNext: "अगला शिल्प देखें",
      sliderPause: "रोकें",
      sliderResume: "चलाएं",
      lowDataActivePill:
        "लो-डेटा मोड सक्रिय · हल्की फ़ोटो · ~1.8 MB डेटा बचत",
      trustTitle: "सीधे ऑर्डर कैसे काम करते हैं",
      trustPillars: [
        {
          title: "गाँव से सीधा डिस्पैच",
          desc: "सत्यापित ग्रामीण कार्यशाला या महिला स्व-सहायता समूह से सीधे पैकिंग व भेजना।",
        },
        {
          title: "GI व उचित मज़दूरी प्रमाणित",
          desc: "सामग्री की लागत और कारीगर के श्रम घंटों के आधार पर पारदर्शी उचित मूल्य।",
        },
        {
          title: "UPI और कैश ऑन डिलीवरी",
          desc: "सीधे कारीगर को UPI, कार्ड या COD भुगतान और 4-चरणीय लाइव ट्रैकिंग।",
        },
      ],
      categories: {
        all: "सभी शिल्प",
        terracotta: "टेराकोटा और मिट्टी",
        ceramics: "ग्लेज़्ड सिरेमिक",
        handloom: "हैंडलूम और रेशम",
        brass: "पीतल और ढोकरा",
        embroidery: "कढ़ाई और पोटली",
        bamboo: "बांस और बेंत",
        folk: "लोक कला",
      },
      badgeNew: "नया",
      badgeFairVerified: "असली हस्तनिर्मित",
      visitShop: "दुकान देखें",
      placeOrder: "ऑर्डर करें",
      quickPreview: "त्वरित विवरण",
      noResultsTitle: "कोई मेल खाती कलाकृति नहीं मिली",
      noResultsDesc:
        "खोज शब्द बदलें या कोई दूसरी शिल्प श्रेणी चुनें।",
      resetFilters: "फिल्टर रीसेट करें",
      drawerTitle: "सत्यापित कारीगर दुकान",
      drawerStoryHeading: "शिल्प विरासत और कहानी",
      drawerMaterialsHeading: "प्रामाणिक शिल्प सामग्री",
      drawerWhatsappCta: "व्हाट्सएप पर बात करें",
      drawerFullPageCta: "पूरा स्टोरफ्रंट पेज खोलें",
      drawerClose: "बंद करें",
      aiReviewHeading: "AI गुणवत्ता और उचित मूल्य समीक्षा",
    },
    fairPricingDrawer: {
      badgeAiDrafted: "AI ने यह सूची कैसे बनाई",
      aiDraftDescLive:
        "जेमिनी मल्टीमॉडल शिल्प पहचान और आवाज़ नोट से तैयार विवरण।",
      aiDraftDescGrounded:
        "कलासेतु AI द्वारा 30 शिल्प क्लस्टर के सामग्री और उचित श्रम डेटा से प्रमाणित।",
      payoutShareTitle: "कारीगर को मिलने वाला अनुमानित हिस्सा",
      payoutDirectBadge: "सीधे कारीगर समूह को",
      middlemanCompare: "बिचौलियों में ~38% की तुलना में",
      rawMaterialLabel: "कच्चा माल अनुमान",
      craftLaborLabel: "हस्तशिल्प श्रम",
      recommendedFloorLabel: "उचित न्यूनतम मूल्य",
      urbanCompareLabel: "शहरी D2C तुलना",
      toggleBreakdownOpen: "उचित मूल्य को-पायलट विवरण",
    },
    storefront: {
      backToBuyers: "खरीदार पेज पर लौटें",
      backToStudio: "स्टूडियो पर वापस जाएं",
      exploreShops: "दुकानें देखें",
      verifiedHeader: "सत्यापित कलासेतु कारीगर स्टोरफ्रंट",
      shareLink: "लिंक शेयर करें",
      copiedLink: "लिंक कॉपी हुआ",
      loadingText: "सत्यापित कारीगर स्टोरफ्रंट लोड हो रहा है...",
      notFoundTitle: "स्टोरफ्रंट नहीं मिला",
      notFoundDesc:
        "यह शिल्प सूची अस्थायी डेमो संग्रह से हट गई हो सकती है। 30 सेकंड में नया स्टोरफ्रंट बनाएं।",
      createInStudio: "कलासेतु स्टूडियो में बनाएं",
      handmadeBadge: "100% हाथ से निर्मित प्रामाणिक",
      photoWarm: "वॉर्म स्टूडियो",
      photoWhite: "कैटलॉग सफेद",
      photoRaw: "असली फोटो",
      craftedByPrefix: "निर्माता:",
      directBadge: "सीधे कारीगर की दुकान से",
      heritageHeading: "शिल्प विरासत और कहानी",
      listenStory: "कहानी सुनें",
      stopAudio: "ऑडियो रोकें",
      placeOrderCta: "ऑर्डर करें",
      whatsappCta: "व्हाट्सएप पर पूछें",
      shippingFootnotePrefix: "सीधे ग्रामीण कार्यशाला से · भेजा जाएगा:",
    },
    footer: {
      clusters: [
        "पोखरण टेराकोटा",
        "खुर्जा ग्लेज़्ड सिरेमिक्स",
        "चंदेरी ज़री सिल्क",
        "पोचमपल्ली इकत",
        "मुरादाबाद पीतल शिल्प",
        "बाड़मेर मिरर कढ़ाई",
        "बरपेटा बाँस शिल्प",
        "रघुराजपुर लोक चित्रकला",
      ],
      creditTitle: "कलासेतु AI",
      creditDesc:
        "Adaptics 2026 ओपन इनोवेशन हैकाथॉन (ग्रामीण विकास और आर्थिक सशक्तिकरण में एआई) के लिए निर्मित",
      diyaLink: "दीया स्टोरफ्रंट",
      sareeLink: "साड़ी स्टोरफ्रंट",
      potliLink: "पोटली स्टोरफ्रंट",
    },
  },
  bn: {
    nav: {
      brandMain: "কলাসেতু",
      brandAi: "AI",
      eventBadge: "ADAPTICS 2026",
      tabStudio: "কারিগর স্টুডিও",
      tabStudioSub: "গ্রামীণ কারিগরদের জন্য",
      tabShops: "ক্রেতা বাজার",
      tabShopsSub: "ক্রেতাদের জন্য",
      howItWorks: "কীভাবে কাজ করে",
      sampleStorefront: "নমুনা দোকান",
      languageLabel: "ভাষা",
      ctaPrototype: "লাইভ প্রোটোটাইপ দেখুন",
      verifiedShopsCount: "দোকান",
      mode3dOn: "3D স্টুডিও",
      modeLowData: "লো-ডেটা",
      buyerLogin: "ক্রেতা লগইন",
      buyerLabel: "ক্রেতা",
      sellerLogin: "বিক্রেতা লগইন",
      sellerLabel: "দোকান",
      editProfile: "সম্পাদনা",
      logout: "লগআউট",
      login: "লগইন",
      myProfile: "প্রোফাইল ও অর্ডার",
      openStudio: "কারিগর স্টুডিও খুলুন",
      yourStore: "আপনার দোকান",
      roleBuyer: "ক্রেতা",
      roleSeller: "বিক্রেতা",
      addAccountBtn: "অ্যাকাউন্ট যোগ বা সাইন ইন করুন",
      activeBadge: "সক্রিয়",
      sellerDemoLabel: "বিক্রেতা ডেমো",
      lowDataTooltipOn: "লো-ডেটা চালু (~1.8 MB সাশ্রয়) · 3D দৃশ্যের জন্য বন্ধ করুন",
      lowDataTooltipOff: "3D দৃশ্য চালু · ~1.8 MB বাঁচাতে লো-ডেটা চালু করুন",
    },
    auth: {
      eyebrow: "একক অ্যাকাউন্ট প্রবেশ · ক্রেতা ও বিক্রেতা",
      title: "কলাসেতু AI-তে সাইন ইন বা নিবন্ধন করুন",
      subtitle:
        "আপনার ক্রেতা বা বিক্রেতা অ্যাকাউন্টে প্রবেশ করতে ইমেইল ও পাসওয়ার্ড দিন, অথবা নতুন অ্যাকাউন্ট নিবন্ধন করুন।",
      tabSignIn: "সাইন ইন",
      tabRegisterBuyer: "নতুন ক্রেতা হিসেবে নিবন্ধন",
      tabRegisterSeller: "নতুন বিক্রেতা হিসেবে নিবন্ধন",
      emailLabel: "ইমেইল ঠিকানা",
      emailPlaceholder: "যেমন ananya@example.com",
      passwordLabel: "পাসওয়ার্ড",
      passwordPlaceholder: "পাসওয়ার্ড লিখুন (ন্যূনতম ৪ অক্ষর)",
      signInBtn: "সাইন ইন করুন",
      signInHint: "আপনার ইমেইল ক্রেতা না বিক্রেতা অ্যাকাউন্ট তা স্বয়ংক্রিয়ভাবে শনাক্ত হবে।",
      registerBuyerBtn: "নতুন ক্রেতা হিসেবে নিবন্ধন করুন",
      registerSellerBtn: "দোকান নিবন্ধন করে স্টুডিওতে যান",
      quickSwitchTitle: "দ্রুত অ্যাকাউন্ট পরিবর্তন",
      quickSwitchSubtitle:
        "এই ব্রাউজারে নিবন্ধিত বা সাইন ইন করা অ্যাকাউন্টগুলো এক ক্লিকে পরিবর্তনের জন্য এখানে দেখানো হয়।",
      quickSwitchEmpty:
        "এখনও কোনো অ্যাকাউন্ট সংরক্ষিত নেই। এক-ক্লিক পরিবর্তনের জন্য নিবন্ধন বা সাইন ইন করুন।",
      quickSwitchBtn: "পরিবর্তন",
      quickSwitchRemoveAria: "সংরক্ষিত অ্যাকাউন্ট সরান",
      errorInvalidCreds: "ভুল ইমেইল বা পাসওয়ার্ড। শুরু করতে নতুন ক্রেতা বা বিক্রেতা অ্যাকাউন্ট নিবন্ধন করুন।",
      errorEmailExists: "এই ইমেইলে ইতিমধ্যেই অ্যাকাউন্ট রয়েছে। সাইন ইন করুন।",
      errorEmailPasswordRequired: "অনুগ্রহ করে সঠিক ইমেইল ও ন্যূনতম ৪ অক্ষরের পাসওয়ার্ড দিন।",
      sellerGateTitle: "প্রকাশ করার জন্য বিক্রেতা অ্যাকাউন্ট প্রয়োজন",
      sellerGateDesc:
        "যে কেউ বিনামূল্যে AI ফটো স্টুডিও ও ন্যায্য দাম সহায়ক পরীক্ষা করতে পারেন! বাজারে লাইভ দোকান যোগ করতে বিক্রেতা হিসেবে নিবন্ধন করুন।",
      sellerGateRegisterBtn: "নতুন বিক্রেতা হিসেবে নিবন্ধন",
      sellerGateSignInBtn: "বিক্রেতা অ্যাকাউন্টে সাইন ইন করুন",
      sellerGateCloseBtn: "স্টুডিও প্রিভিউ চালিয়ে যান",
    },
    buyerProfile: {
      eyebrow: "ক্রেতা প্রোফাইল ও লাইভ অর্ডার ট্র্যাকিং",
      title: "আমার অ্যাকাউন্ট ও অর্ডার ট্র্যাকিং",
      subtitle:
        "সংরক্ষিত ডেলিভারি ঠিকানা পরিবর্তন করুন এবং কারিগরের কর্মশালা থেকে ডেলিভারি পর্যন্ত পার্সেল ট্র্যাক করুন।",
      guardTitle: "শুধুমাত্র ক্রেতা অ্যাকাউন্ট ও অর্ডার ট্র্যাকিং",
      guardDesc:
        "অর্ডার ইতিহাস ও ঠিকানা শুধুমাত্র ক্রেতা হিসেবে সাইন ইন করলেই দেখা যাবে।",
      guardLoginBtn: "ক্রেতা হিসেবে সাইন ইন করুন",
      detailsHeading: "সংরক্ষিত ডেলিভারি বিবরণ",
      emailReadonlyHint: "আপনার সব অর্ডারের সাথে যুক্ত ইমেইল",
      saveChangesBtn: "তথ্য সংরক্ষণ করুন",
      savedToast: "ক্রেতার ডেলিভারি তথ্য সফলভাবে আপডেট হয়েছে!",
      ordersHeading: "আমার অর্ডার ও ৪-ধাপের ট্র্যাকিং টাইমলাইন",
      ordersEmptyTitle: "এখনও কোনো অর্ডার নেই",
      ordersEmptyDesc:
        "লাইভ ডিসপ্যাচ ট্র্যাক করতে যাচাইকৃত কারিগর দোকান থেকে প্রথম অর্ডার দিন।",
      exploreCta: "হস্তশিল্প দোকান দেখুন",
      simulateNextBtn: "পরবর্তী ধাপ দেখুন",
      orderDateLabel: "অর্ডারের তারিখ",
      trackingSteps: [
        "অর্ডার নিশ্চিত হয়েছে",
        "কারিগর তৈরি ও প্যাকিং",
        "ইন্ডিয়া পোস্ট / পার্টনারে প্রেরিত",
        "ডেলিভারি সম্পন্ন",
      ],
    },
    dangerZone: {
      title: "ডেঞ্জার জোন",
      buyerSectionDesc:
        "এই ব্রাউজার থেকে আপনার ক্রেতা প্রোফাইল, অর্ডার ইতিহাস এবং কুইক-সুইচ অ্যাকাউন্ট স্থায়ীভাবে মুছে ফেলুন।",
      removeBuyerBtn: "ব্যবহারকারীর অ্যাকাউন্ট মুছুন",
      buyerModalTitle: "ক্রেতা অ্যাকাউন্ট মুছবেন?",
      buyerModalDesc:
        "আপনি কি নিশ্চিত যে আপনি আপনার ক্রেতা অ্যাকাউন্ট এবং অর্ডারের ইতিহাস স্থায়ীভাবে মুছে ফেলতে চান? এই কাজটি আর ফিরিয়ে আনা যাবে না।",
      confirmRemoveBuyerBtn: "অ্যাকাউন্ট মোছা নিশ্চিত করুন",
      buyerRemovedToast: "আপনার অ্যাকাউন্ট মুছে ফেলা হয়েছে",
      sellerSectionDesc:
        "ক্রেতাদের তালিকা থেকে আপনার কারিগর দোকান, সমস্ত প্রকাশিত শিল্পকর্ম এবং বিক্রেতা লগইন স্থায়ীভাবে মুছে ফেলুন।",
      removeSellerBtn: "দোকান ও বিক্রেতা অ্যাকাউন্ট মুছুন",
      sellerModalTitle: "দোকান ও বিক্রেতা অ্যাকাউন্ট মুছবেন?",
      sellerModalDesc:
        "আপনি কি নিশ্চিত যে আপনি আপনার দোকান, সমস্ত প্রকাশিত শিল্পকর্ম এবং বিক্রেতা অ্যাকাউন্ট স্থায়ীভাবে মুছে ফেলতে চান? এই কাজটি আর ফিরিয়ে আনা যাবে না।",
      confirmRemoveSellerBtn: "দোকান ও অ্যাকাউন্ট মোছা নিশ্চিত করুন",
      sellerRemovedToast: "আপনার দোকান এবং বিক্রেতা অ্যাকাউন্ট মুছে ফেলা হয়েছে",
      cancelBtn: "বাতিল করুন",
      dismissToastAria: "বিজ্ঞপ্তি বন্ধ করুন",
    },
    yourStore: {
      eyebrow: "বিক্রেতা স্টোর ড্যাশবোর্ড · অ্যানালিটিক্স",
      guardTitle: "বিক্রেতা স্টোর ড্যাশবোর্ড",
      guardDesc:
        "আপনার দোকানের শিল্পকর্ম পরিচালনা করুন, বিক্রির গ্রাফ দেখুন এবং ক্রেতাদের অর্ডার পাঠান।",
      guardLoginBtn: "বিক্রেতা সাইন ইন",
      guardRegisterBtn: "নতুন দোকান নিবন্ধন",
      verifiedSellerBadge: "যাচাইকৃত বিক্রেতা",
      editShopBtn: "দোকানের তথ্য সম্পাদনা",
      goToStudioBtn: "স্টুডিওতে যান",
      outOfStockLabel: "স্টক শেষ",
      inStockLabel: "সক্রিয়",
      editModalTitle: "দোকানের তথ্য সম্পাদনা করুন",
      editModalSave: "তথ্য সংরক্ষণ করুন",
      editModalCancel: "বাতিল করুন",
      editSuccessToast: "দোকানের তথ্য আপডেট ও লাইভ মার্কেটে সিঙ্ক হয়েছে!",
      locationLabel: "গ্রাম / শহর ও রাজ্য",
      locationPlaceholder: "যেমন, ভুজ, গুজরাট",
      analyticsHeading: "বিক্রয় ও পারফরম্যান্স স্টুডিও",
      timeframeWeek: "এই সপ্তাহ (7D)",
      timeframeMonth: "এই মাস (30D)",
      timeframeYear: "এই বছর (12M)",
      kpiRevenueTitle: "মোট আয় (₹)",
      kpiOrdersTitle: "মোট অর্ডার",
      kpiViewsTitle: "দোকানের দর্শক ও ক্রেতা",
      kpiHealthTitle: "বিক্রেতা স্বাস্থ্য / রেটিং",
      conversionLabel: "রূপান্তর",
      fulfillmentLabel: "সময়মতো প্রেরণ",
      ratingLabel: "রেটিং",
      vsPrevPeriod: "পূর্ববর্তী সময়ের তুলনায়",
      ordersTooltipSuffix: "অর্ডার",
      revenueTooltipLabel: "আয়",
      insightsPrefix: "বিক্রেতা পরামর্শ:",
      insightsAwaitingSuffix: "নতুন অর্ডার পাঠানোর অপেক্ষায়",
      insightsUpPrefix: "আপনার বিক্রি বেড়েছে",
      insightsTopItemSuffix: "আপনার সবচেয়ে জনপ্রিয় পণ্য",
      itemsHeading: "বিক্রির জন্য দোকানের পণ্য",
      statusActive: "সক্রিয়",
      statusOutOfStock: "স্টক শেষ",
      toggleOutOfStock: "স্টক শেষ চিহ্নিত করুন",
      toggleInStock: "স্টকে আছে চিহ্নিত করুন",
      quickEditPrice: "মূল্য পরিবর্তন",
      savePrice: "সংরক্ষণ",
      removeItem: "পণ্য সরান",
      emptyItemsTitle: "দোকানে এখনও কোনো শিল্পকর্ম নেই",
      emptyItemsDesc:
        "আপনার প্রথম হস্তশিল্প প্রকাশ করতে কারিগর স্টুডিওতে যান।",
      publishFirstBtn: "প্রথম শিল্পকর্ম প্রকাশ করুন",
      ordersHeading: "প্রাপ্ত অর্ডার",
      tabPending: "নতুন / পেন্ডিং অর্ডার",
      tabCompleted: "সম্পন্ন অর্ডার",
      tabAll: "সব অর্ডার",
      emptyOrdersTitle: "এই বিভাগে এখনও কোনো অর্ডার নেই",
      emptyOrdersDesc: "ক্রেতাদের নতুন অর্ডার এখানে সাথে সাথে দেখা যাবে।",
      buyerLabel: "ক্রেতা",
      qtyLabel: "পরিমাণ",
      markShippedBtn: "ডিসপ্যাচ চিহ্নিত করুন",
      markCompletedBtn: "সম্পন্ন হিসেবে চিহ্নিত করুন",
      orderStatusLabels: ["অর্ডার গৃহীত", "প্যাক করা হয়েছে", "ডিসপ্যাচ হয়েছে", "ডেলিভারি সম্পন্ন"],
      deleteStoreBtn: "দোকান ও বিক্রেতা অ্যাকাউন্ট মুছুন",
      payoutSettlementBadge: "UPI / SHG সরাসরি পেআউট · ২ দিনে ব্যাঙ্ক পেমেন্ট",
      artisanPayoutSub: "৯২% সরাসরি কারিগর গোষ্ঠীতে · কোনো মধ্যস্থতাকারী নেই",
      pendingLabel: "বাকি",
      completedLabel: "সম্পন্ন",
      tooltipVsPrev: "আগের তুলনায়",
      tooltipNoPrev: "প্রাথমিক স্তর",
      actionOptimizePrice: "দাম অপ্টিমাইজ করুন",
      actionOptimizedToast: "কো-পাইলট ন্যায্য দাম দোকান ও বাজারে প্রয়োগ হয়েছে!",
      actionRestockHint: "উৎসবের চাহিদা ধরতে স্টক-শেষ পণ্য আবার যোগ করুন।",
      actionBundleHint: "সেরা শিল্পকর্ম দিয়ে উৎসবের বান্ডেল তৈরি করুন (+১৪% অর্ডার মূল্য)।",
      fairPriceCheckBtn: "ন্যায্য দাম যাচাই",
      priceHealthFair: "ন্যায্য মূল্য যাচাইকৃত",
      priceHealthMarginSuffix: "মধ্যস্থতাকারী দরের তুলনায়",
      priceHealthBoost: "ন্যূনতম দামের নিচে",
      aiSuggestedRangeLabel: "AI ন্যায্য মূল্যের পরিসর",
      rawVsLaborLabel: "কাঁচামাল বনাম SHG শ্রম",
      netPayoutPerSaleLabel: "প্রতি বিক্রয়ে আনুমানিক পেআউট (৯২%)",
      applyCoPilotPriceBtn: "কো-পাইলট দাম প্রয়োগ করুন",
      simulateOrderBtn: "ডেমো অর্ডার যোগ করুন",
      simulateOrderToast: "নতুন ডেমো অর্ডার পেন্ডিং তালিকায় যোগ হয়েছে!",
      pauseStoreBtn: "দোকান সাময়িক থামান",
      resumeStoreBtn: "দোকান পুনরায় চালু করুন",
      pausedBadge: "দোকান বিরতিতে",
      pausedBannerTitle: "আপনার দোকানটি সাময়িকভাবে বিরতিতে আছে",
      pausedBannerDesc:
        "ক্রেতা বাজারে পণ্য সাময়িকভাবে লুকানো রয়েছে; আপনার সব অর্ডার ও তথ্য সুরক্ষিত আছে।",
      storePausedToast: "দোকান থামানো হয়েছে — পুনরায় চালু করা পর্যন্ত ক্রেতারা দেখতে পাবেন না।",
      storeResumedToast: "দোকান পুনরায় ক্রেতাদের জন্য লাইভ হয়েছে!",
      typeToConfirmLabel: "স্থায়ীভাবে মুছতে দোকানের সঠিক নাম লিখুন",
      typeToConfirmPlaceholder: "দোকানের নাম লিখুন",
      payoutFeeBreakdown: "৫% লজিস্টিকস · ৩% UPI ও প্ল্যাটফর্ম রক্ষণাবেক্ষণ",
      voiceListenBtn: "শুনুন",
      voiceStopBtn: "চলছে... / থামান",
      voiceUnsupportedToast: "এই ব্রাউজারে ভয়েস প্লেব্যাক সমর্থিত নয়।",
      priceUpdatedToastPrefix: "দাম আপডেট হয়েছে:",
      priceUpdatedToastSuffix: "· আনুমানিক +১৪% অর্ডার মূল্য",
      packagingShippingLabel: "প্যাকেজিং ও সরাসরি শিপিং (৮%)",
      middlemanPayoutLabel: "সাধারণ মধ্যস্থতাকারী পেআউট",
      recommendedFairPriceLabel: "প্রস্তাবিত ন্যায্য মূল্য",
      extraEarningsLabel: "মধ্যস্থতাকারীর চেয়ে অতিরিক্ত আয়",
      themeLightAria: "আউটডোর লাইট মোড চালু করুন",
      themeDarkAria: "ডার্ক স্টুডিও মোড চালু করুন",
      hoursShortLabel: "ঘণ্টা",
      fairWageLabel: "ন্যায্য মজুরি",
    },
    switcher: {
      eyebrow: "দ্বিমুখী ডিজিটাল বাজার",
      studioTitle: "কারিগর স্টুডিও",
      studioDesc: "টাইপিং ছাড়া এআই স্টোরফ্রন্ট ও ন্যায্য মূল্যের সহায়ক",
      shopsTitle: "দোকান ও শিল্পকর্ম",
      shopsDesc: "যাচাইকৃত গ্রামীণ শিল্পীদের দোকান খুঁজুন ও সরাসরি অর্ডার করুন",
      liveCountSuffix: "যাচাইকৃত দোকান",
    },
    sliders: {
      heroEyebrow: "সরাসরি গ্রামীণ ভারত থেকে · 3D হস্তশিল্প বাজার",
      heroHeadlineStart: "আসল হাতে তৈরি",
      heroHeadlineAccent: "শিল্পকর্ম খুঁজুন",
      heroSubtitle:
        "ভারতের গ্রামীণ শিল্পীদের লাইভ হস্তশিল্প এবং যাচাইকৃত দোকান দেখুন। থামাতে যেকোনো স্লাইডারে হোভার করুন এবং সরাসরি অর্ডার দিন।",
      verticalTitle: "লাইভ হাতে তৈরি শিল্পকর্ম",
      verticalSubtitle: "স্বয়ংক্রিয় ভার্টিকাল শোকেস · থামাতে হোভার করুন",
      shopsTitle: "যাচাইকৃত গ্রামীণ কারিগর দোকান",
      shopsSubtitle: "দোকান স্লাইডার · ভিজিট করতে ক্লিক করুন",
      pauseHint: "হোভারে থামানো হয়েছে",
      placeOrder: "অর্ডার করুন",
      viewArtwork: "বিস্তারিত দেখুন",
      visitShop: "দোকান দেখুন",
      customStoreBadge: "নতুন কারিগর দোকান",
      workplacePhotoLabel: "কর্মশালার ছবি",
      workPiecesLabel: "হস্তশিল্পের নমুনা",
      aadhaarVerifiedBadge: "আধার যাচাইকৃত কারিগর",
      materialSpecialtyLabel: "শিল্পের উপাদান",
      artworksCountSuffix: "টি শিল্পকর্ম",
      storeArtworksHeading: "এই দোকানের হাতে তৈরি শিল্পকর্ম",
      heroValueProp: "AI ন্যায্য মূল্য যাচাইকৃত · টাইপিং ছাড়া স্থানীয় দোকান · ৯২% সরাসরি SHG-তে",
      lowDataTradeoffHint: "লো-ডেটা চালু (~1.8 MB সাশ্রয়) · 3D দৃশ্যের জন্য বন্ধ করুন",
    },
    sellerLogin: {
      eyebrow: "বিক্রেতা নিবন্ধন · দোকান তৈরি করুন",
      title: "আপনার কারিগর দোকান নিবন্ধন করুন",
      subtitle:
        "দোকানের ছবি, আধার যাচাই এবং UPI আইডি দিয়ে আপনার স্টোর খুলুন—এবং সরাসরি কারিগর স্টুডিওতে যান।",
      fullNameLabel: "কারিগরের সম্পূর্ণ নাম",
      fullNamePlaceholder: "যেমন: রতন বসাক",
      storeNameLabel: "দোকান / সমবায়ের নাম",
      storeNamePlaceholder: "যেমন: ফুলিয়া তাঁত স্টুডিও",
      workPieceNameLabel: "প্রধান শিল্পকর্ম / বিশেষত্ব",
      workPieceNamePlaceholder: "যেমন: হাতে বোনা জামদানি শাড়ি",
      shopPhotoLabel: "১. দোকানের ছবি",
      workplacePhotoLabel: "২. কর্মশালার (ওয়ার্কপ্লেস) ছবি",
      workPiecesPhotoLabel: "৩. শিল্পকর্মের ছবি (একাধিক)",
      uploadTap: "ছবি আপলোড করুন",
      uploadMultiTap: "শিল্পকর্মের ছবি বাছুন",
      filesSelectedSuffix: "টি ছবি প্রস্তুত",
      aadhaarLabel: "আধার আইডি নম্বর (১২ সংখ্যা)",
      aadhaarPlaceholder: "XXXX XXXX 1234",
      aadhaarHint: "গোপনীয়তার জন্য স্বয়ংক্রিয়ভাবে মাস্ক করা হয়।",
      phoneLabel: "ফোন / হোয়াটসঅ্যাপ নম্বর",
      phonePlaceholder: "১০ সংখ্যার মোবাইল যেমন 9876543210",
      upiLabel: "UPI আইডি (সরাসরি পেমেন্টের জন্য)",
      upiPlaceholder: "যেমন: ratan@upi",
      submitBtn: "দোকান তৈরি করুন ও এগিয়ে যান",
      goToStudioBtn: "কারিগর স্টুডিওতে যান",
      validationRequired:
        "অনুগ্রহ করে সম্পূর্ণ নাম, দোকানের নাম, শিল্পকর্ম, ফোন নম্বর এবং UPI আইডি দিন।",
      validationAadhaar: "অনুগ্রহ করে সঠিক ১২-সংখ্যার আধার নম্বর লিখুন।",
      validationPhotos:
        "অনুগ্রহ করে দোকানের ছবি, কর্মশালার ছবি এবং অন্তত একটি শিল্পকর্মের ছবি আপলোড করুন।",
      cityLabel: "শহর / গ্রাম / অঞ্চল",
      cityPlaceholder: "আপনার শহর বা গ্রামের নাম লিখুন",
      stateLabel: "রাজ্য / কেন্দ্রশাসিত অঞ্চল",
      statePlaceholder: "রাজ্য নির্বাচন করুন",
      validationLocation:
        "অনুগ্রহ করে নিবন্ধনের আগে আপনার শহর/গ্রাম ও রাজ্য নির্বাচন করুন।",
    },
    buyerLogin: {
      eyebrow: "ক্রেতা প্রোফাইল · দ্রুত চেকআউট",
      title: "ক্রেতা লগইন ও ডেলিভারি ঠিকানা",
      subtitle:
        "একবার আপনার ঠিকানা সংরক্ষণ করুন যাতে প্রতিটি অর্ডারে তথ্য স্বয়ংক্রিয়ভাবে পূরণ হয়।",
      fullNameLabel: "সম্পূর্ণ নাম",
      fullNamePlaceholder: "যেমন: অদিতি সেন",
      phoneLabel: "ফোন নম্বর",
      phonePlaceholder: "১০ সংখ্যার মোবাইল যেমন 9811223344",
      addressLabel: "সম্পূর্ণ ডেলিভারি ঠিকানা",
      addressPlaceholder: "বাড়ি/ফ্ল্যাট নং, রাস্তা, শহর, পিন কোড",
      stateLabel: "রাজ্য / কেন্দ্রশাসিত অঞ্চল",
      statePlaceholder: "ভারতীয় রাজ্য নির্বাচন করুন",
      submitBtn: "সংরক্ষণ করুন ও কেনাকাটা চালিয়ে যান",
      validationRequired:
        "অনুগ্রহ করে নাম, ১০-সংখ্যার ফোন, ডেলিভারি ঠিকানা এবং রাজ্য পূরণ করুন।",
    },
    placeOrder: {
      eyebrow: "সরাসরি কারিগর চেকআউট",
      title: "আপনার অর্ডার সম্পন্ন করুন",
      subtitle:
        "নির্বাচিত শিল্পকর্ম পর্যালোচনা করুন, ডেলিভারির তথ্য যাচাই বা পরিবর্তন করুন এবং পেমেন্ট মাধ্যম বাছুন।",
      backToBuyers: "ক্রেতা পেজে ফিরুন",
      summaryTitle: "অর্ডার সারাংশ",
      quantityLabel: "পরিমাণ",
      unitPriceLabel: "একক মূল্য",
      totalLabel: "মোট প্রদেয়",
      deliveryTitle: "গ্রাহক ডেলিভারি বিবরণ",
      prefilledBadge: "ক্রেতা প্রোফাইল থেকে পূরণকৃত",
      editableHint: "নিশ্চিত করার আগে সব তথ্য এখানে পরিবর্তন করা যাবে।",
      fullNameLabel: "সম্পূর্ণ নাম",
      phoneLabel: "ফোন নম্বর",
      addressLabel: "সম্পূর্ণ ডেলিভারি ঠিকানা",
      stateLabel: "রাজ্য / কেন্দ্রশাসিত অঞ্চল",
      statePlaceholder: "রাজ্য নির্বাচন করুন",
      paymentTitle: "পেমেন্ট পদ্ধতি নির্বাচন করুন",
      paymentUpiTitle: "UPI (GPay / PhonePe / Paytm)",
      paymentUpiDesc: "নিশ্চিতকরণের পর তাৎক্ষণিক শূন্য-ফি UPI পেমেন্ট",
      paymentCodTitle: "ক্যাশ অন ডেলিভারি (COD)",
      paymentCodDesc: "পার্সেল হাতে পেয়ে নগদ পরিশোধ করুন",
      paymentCardTitle: "ডেবিট / ক্রেডিট কার্ড / নেটব্যাংকিং",
      paymentCardDesc: "নিরাপদ কার্ড ও ব্যাংকিং পেমেন্ট",
      confirmBtn: "অর্ডার নিশ্চিত করুন",
      validationRequired:
        "অনুগ্রহ করে নাম, ফোন নম্বর, ডেলিভারি ঠিকানা এবং রাজ্য লিখুন।",
      confirmedBadge: "অর্ডার নিশ্চিত হয়েছে",
      confirmedTitle: "ধন্যবাদ! আপনার অর্ডার নিশ্চিত হয়েছে",
      confirmedSubtitle:
        "আপনার হস্তশিল্পের অর্ডার সরাসরি কারিগর সমবায়ের কাছে পাঠানো হয়েছে।",
      orderIdLabel: "অর্ডার আইডি",
      deliverToLabel: "ডেলিভারি ঠিকানা",
      paymentUsedLabel: "পেমেন্ট পদ্ধতি",
      returnToBuyers: "ক্রেতা পেজে ফিরুন",
      viewStorefront: "স্টোরফ্রন্ট দেখুন",
      guestPromptTitle: "অর্ডার সংরক্ষণের জন্য ক্রেতা ইমেইলে সাইন ইন করুন",
      guestPromptDesc:
        "লাইভ অর্ডার ট্র্যাকিংয়ের জন্য ইমেইল ও পাসওয়ার্ড দিয়ে সাইন ইন করুন বা সংরক্ষিত ক্রেতা অ্যাকাউন্টে পরিবর্তন করুন।",
      guestLoginBtn: "ক্রেতা লগইন / নিবন্ধন খুলুন",
      guestOrDemoLabel: "অথবা সংরক্ষিত ক্রেতা অ্যাকাউন্টে পরিবর্তন করুন:",
      duplicateGuardNote: "ডুপ্লিকেট-অর্ডার ও ডাবল-ক্লিক সুরক্ষা সক্রিয়",
      trackOrdersBtn: "প্রোফাইলে লাইভ অর্ডার ট্র্যাক করুন",
    },
    hero: {
      eyebrow: "মাতৃভাষায় এআই স্টোরফ্রন্ট ও ন্যায্য মূল্য সহায়ক",
      headlinePrefix: "কলাসেতু",
      headlineAccent: "AI",
      subtitle:
        "ভারতের ৭০ লক্ষ গ্রামীণ কারিগরের ক্ষমতায়ন—একটি স্মার্টফোন ছবি ও ২০ সেকেন্ডের ভয়েস নোট থেকেই ৩০ সেকেন্ডের মধ্যে স্টুডিও স্টোরফ্রন্ট এবং ন্যায্য মজুরির দাম পান।",
      languagePrompt: "ভয়েস ও সম্পূর্ণ অ্যাপের ভাষা বেছে নিন",
      ctaPrimary: "লাইভ প্রোটোটাইপ দেখুন",
      ctaSecondary: "কারিগরদের দোকান দেখুন",
      stats: [
        { value: "৭০ লক্ষ+ কারিগর", label: "৬৪% নারী-নেতৃত্বাধীন গোষ্ঠী" },
        { value: "শূন্য টাইপিং", label: "কণ্ঠ ও ক্যামেরা প্রথম" },
        { value: "২.৫× বেশি আয়", label: "ন্যায্য মজুরির সর্বনিম্ন দাম" },
        { value: "৩০টি হস্তশিল্প", label: "ক্লাস্টার মূল্য সূচক" },
      ],
    },
    story: {
      eyebrow: "কলাসেতু যেভাবে কাজ করে",
      headlineStart: "গ্রামের উঠোন থেকে",
      headlineHighlight: "সরাসরি জাতীয় বাজারে",
      subtitle:
        "নিচে স্ক্রল করুন—পোড়ামাটি, পিতল, রেশম ও মণ্ডলার মাঝেই গ্রামীণ কারিগরদের জন্য তৈরি তিনটি সহজ ধাপ দেখুন।",
      cards: [
        {
          step: "১. ছবি ও কণ্ঠ",
          title: "১টি ছবি + ২০ সেকেন্ডের কথা",
          description:
            "কারিগররা একটি ফোনের ছবি তোলেন এবং বাংলা, হিন্দি, মারাঠি, তামিল বা ইংরেজিতে কথা বলেন—কোনো ফর্ম বা টাইপিং লাগবে না।",
          badge: "শূন্য ডিজিটাল জটিলতা",
        },
        {
          step: "২. এআই স্টুডিও ও ন্যায্য দাম",
          title: "স্টুডিও ছবি + ন্যায্য মজুরির হিসাব",
          description:
            "জেমিনি এআই পরিচ্ছন্ন স্টুডিও ব্যাকগ্রাউন্ড, শিল্পের গল্প এবং ৩০টি হস্তশিল্প ক্লাস্টার অনুযায়ী ন্যায্য সর্বনিম্ন দাম তৈরি করে।",
          badge: "২.৫x আয় বৃদ্ধি",
        },
        {
          step: "৩. এক-ট্যাপে প্রকাশ",
          title: "দোকান, হোয়াটসঅ্যাপ ও ONDC",
          description:
            "সরাসরি কলাসেতু শপসে প্রকাশ করুন, স্টোরফ্রন্ট লিংক খুলুন, হোয়াটসঅ্যাপে ক্যাটালগ পাঠান বা ONDC JSON ডাউনলোড করুন।",
          badge: "৩০ সেকেন্ডের কম সময়ে",
        },
      ],
    },
    studio: {
      eyebrow: "টাইপিং-বিহীন কারিগর ওয়ার্কস্পেস",
      headlineStart: "ছবি তুলুন, বলুন ও প্রকাশ করুন",
      headlineHighlight: "৩০ সেকেন্ডের মধ্যে",
      subtitle:
        "আপনার হস্তশিল্পের যেকোনো ছবি আপলোড করুন অথবা নিচের নমুনা শিল্পগুলো পরীক্ষা করুন। API কী ছাড়াই ডেমো মোডে কাজ করে।",
      sampleTitle: "নমুনা শিল্প পরীক্ষা করুন (১-ক্লিক ডেমো)",
      artisanLangTitle: "কারিগরের ভাষা",
      samples: {
        "sample-kutchi-shawl": {
          label: "কচ্ছি কালা-কটন শাল",
          subtitle: "ভুজোডি তাঁতের বুনন · কচ্ছ",
        },
        "sample-terracotta-diya": {
          label: "পোড়ামাটির প্রদীপ সেট",
          subtitle: "১২টি হাতে আঁকা প্রদীপ · পোখরান ক্লাস্টার",
        },
        "sample-handloom-saree": {
          label: "তাঁতের সুতির শাড়ি",
          subtitle: "গর্ত-তাঁতের জামদানি · ফুলিয়া ক্লাস্টার",
        },
        "sample-embroidered-potli": {
          label: "নকশিকরা পোটলি ব্যাগ",
          subtitle: "আয়না ও জরির কাজ করা সিল্ক · কচ্ছ",
        },
      },
      step1Title: "১. শিল্পের ছবি তুলুন বা আপলোড করুন",
      badgeSampleReady: "নমুনা ছবি প্রস্তুত",
      badgeRuralCompressed: "গ্রামীণ নেটওয়ার্কের জন্য কমপ্রেসড",
      badgeImageReady: "ছবি প্রস্তুত",
      changePhoto: "ছবি বদলান",
      uploadTap: "ছবি তুলতে বা আপলোড করতে ট্যাপ করুন",
      uploadSub: "গ্রামীণ ধীর ইন্টারনেটের জন্য স্বয়ংক্রিয়ভাবে সাইজ ছোট হয়",
      localCutoutToggle: "ব্রাউজার এআই কাটআউট (বিনামূল্যে ব্যাকগ্রাউন্ড রিমুভ)",
      step2Title: "২. আপনার শিল্প সম্পর্কে বলুন",
      voiceNoteLength: "১৫–৩০ সেকেন্ড ভয়েস নোট",
      recordingPrefix: "রেকর্ডিং চলছে...",
      recordingHint:
        "কী তৈরি করেছেন, কী উপকরণ লেগেছে, কত ঘণ্টা সময় লেগেছে এবং স্থানীয় দাম কত তা বলুন।",
      voiceRecordedPrefix: "ভয়েস নোট রেকর্ড হয়েছে",
      deleteAudio: "মুছুন",
      tapMicPrefix: "রেকর্ড করতে মাইকে ট্যাপ করুন",
      voiceExample:
        'উদাহরণ: "আমি ৪.৫ ঘণ্টায় নদীর মাটি দিয়ে ১২টি প্রদীপ বানিয়েছি এবং মেলায় ₹২২০ টাকায় বিক্রি করি।"',
      micUnavailable:
        "এই ব্রাউজারে মাইক্রোফোন পাওয়া যায়নি। নিচের নোট বক্সটি ব্যবহার করুন।",
      micDenied:
        "মাইক্রোফোন অনুমতি দেওয়া হয়নি। আপনি নিচের বক্সে বিবরণ লিখতে পারেন।",
      textNoteLabel:
        "ভয়েস ট্রান্সক্রিপ্ট / ঐচ্ছিক বিবরণ (মাইক বা নমুনায় টাইপিং লাগে না)",
      textNotePlaceholder:
        "ঐচ্ছিক: উপকরণ, শ্রম ঘণ্টা এবং স্থানীয় বিক্রয় মূল্য লিখুন...",
      artisanNameLabel: "কারিগর / স্বনির্ভর গোষ্ঠীর নাম (ঐচ্ছিক)",
      artisanNamePlaceholder: "যেমন: রতন ও অঞ্জলি বসাক (ফুলিয়া গোষ্ঠী)",
      whatsappLabel: "কারিগর হোয়াটসঅ্যাপ নম্বর (সরাসরি অর্ডারের জন্য)",
      whatsappPlaceholder: "১০ সংখ্যার নম্বর যেমন 9876543210",
      upiLabel: "UPI আইডি (ঐচ্ছিক, সরাসরি পেমেন্টের জন্য)",
      upiPlaceholder: "যেমন: kamladevi@okaxis",
      voiceHeardLabel: "এআই যা শুনেছে / পড়েছে",
      errorNoPhoto:
        "অনুগ্রহ করে একটি ছবি আপলোড করুন অথবা নমুনা শিল্প বাছাই করুন।",
      errorInvalidFile: "অনুগ্রহ করে JPG, PNG বা WebP ছবি আপলোড করুন।",
      errorReadImage: "ছবিটি পড়া যায়নি। অন্য একটি ছবি চেষ্টা করুন।",
      errorGenerate: "স্টোরফ্রন্ট তৈরিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।",
      ctaGenerate: "আমার স্টোরফ্রন্ট তৈরি করুন",
      progressStages: [
        "ভয়েস নোট শুনে শিল্প শনাক্ত করা হচ্ছে...",
        "শিল্প আলাদা করে স্টুডিও আলো পরিষ্কার হচ্ছে...",
        "ন্যায্য মজুরি ও মূল্য হিসাব করা হচ্ছে...",
      ],
      modeLiveGemini: "জেমিনি ৪ হাইড্রোজেন · লাইভ মাল্টিমডাল এআই",
      modeDemoGrounded: "ডেমো মোড · যাচাইকৃত হস্তশিল্প ডেটা",
      clusterPrefix: "ক্লাস্টার",
      regenerate: "আবার তৈরি করুন",
      listingTitle: "বহুভাষিক ক্রেতা ক্যাটালগ",
      listingSubtitle:
        "স্বয়ংক্রিয়ভাবে অনূদিত শিরোনাম, শিল্পের ইতিহাস ও SEO ট্যাগ",
      tabEnglish: "English",
      tabHindi: "हिन्दी (Hindi)",
      publishHeading: "এক-ট্যাপে প্রকাশ ও শেয়ার",
      publishSubheading:
        "কলাসেতু শপসে প্রকাশ করুন, পাবলিক দোকান খুলুন বা হোয়াটসঅ্যাপ ও ONDC-তে পাঠান",
      copyLink: "স্টোরফ্রন্ট লিংক কপি করুন",
      copiedLink: "লিংক কপি হয়েছে!",
      btnPublishShops: "কলাসেতু শপসে প্রকাশ করুন",
      btnPublishedShops: "প্রকাশিত! দোকানগুলো দেখুন",
      btnViewInShops: "দোকান দেখুন ট্যাবে যান",
      btnOpenStorefront: "পাবলিক স্টোরফ্রন্ট খুলুন",
      btnShareWhatsapp: "হোয়াটসঅ্যাপে শেয়ার করুন",
      btnExportOndc: "ONDC JSON এক্সপোর্ট",
      publishingAsPrefix: "প্রকাশ করা হচ্ছে:",
      previewPublishingPrefix: "প্রিভিউ মোড · ডেমো প্রকাশনা:",
      shgVerifiedBadge: "SHG যাচাইকৃত",
      tryKutchiShawlBtn: "নমুনা শিল্প দেখুন (কচ্ছি শাল)",
      speechListeningLive: "লাইভ কণ্ঠস্বর লিখন চলছে...",
      speechLiveFallback: "অডিও রেকর্ডার ব্যাকআপ — নিচে সম্পাদনা করুন।",
      careInstructionsTitle: "যত্ন নির্দেশনা",
      smartTagsTitle: "স্মার্ট অটো-ট্যাগ",
      giTagEligibleBadge: "GI-ট্যাগ যোগ্য",
      clusterTagLabel: "ক্লাস্টার",
      techniqueTagLabel: "কৌশল",
      materialTagLabel: "উপাদান",
      publishToMarketplaceBtn: "মার্কেটপ্লেসে প্রকাশ করুন",
      liveSuccessTitle: "কলাসেতু AI-তে লাইভ!",
      liveSuccessSubtitle: "আপনার শিল্পকর্ম এখন ক্রেতা বাজার ও আপনার দোকানে দেখা যাচ্ছে।",
      viewInYourStoreBtn: "আপনার দোকানে দেখুন →",
      shareWhatsappBtn: "WhatsApp-এ শেয়ার করুন",
      exploreMarketplaceBtn: "বাজারে দেখুন →",
    },
    slider: {
      heading: "এআই ফটো স্টুডিও",
      whiteCatalog: "সাদা ক্যাটালগ ব্যাকগ্রাউন্ড",
      warmStudio: "উষ্ণ স্টুডিও ব্যাকগ্রাউন্ড",
      rawBadge: "আসল ফোনের ছবি",
      removeBgBadge: "REMOVE.BG + এআই স্টুডিও",
      localAiCutoutBadge: "ব্রাউজার এআই কাটআউট + স্টুডিও",
      studioEnhancedBadge: "এআই স্টুডিও উন্নত",
      before: "আগে",
      after: "পরে",
      backdropTerracotta: "ওয়ার্ম টেরাকোটা",
      backdropLinen: "মিনিমাল লিনেন",
      backdropDaylight: "স্বাভাবিক দিনের আলো",
      viewSlider: "স্লাইডার",
      viewSideBySide: "পাশাপাশি",
      authenticityBadge: "হাতে বোনা বুনন ও প্রাকৃতিক বৈশিষ্ট্য অক্ষুণ্ণ রাখে",
    },
    fairPrice: {
      heading: "ন্যায্য মূল্য কো-পাইলট",
      recommendedFloorSuffix: "প্রস্তাবিত ন্যায্য সর্বনিম্ন দাম",
      fairUpliftSuffix: "ন্যায্য বৃদ্ধি",
      localPriceLabel: "স্থানীয় হাট / পাইকার দাম",
      kalasetuFloorLabel: "কলাসেতু ন্যায্য দাম (উপকরণ + শ্রম)",
      urbanBenchmarkLabel: "শহুরে D2C ও উৎসবের বাজার দাম",
      materialsLabel: "কাঁচামাল",
      perHourSuffix: "/ঘণ্টা",
      fairFloorLabel: "ন্যায্য দাম",
      seasonalTipPrefix: "মৌসুমি চাহিদার পরামর্শ",
      listenBtnPrefix: "আমার ভাষায় শুনুন",
      stopBtnPrefix: "কণ্ঠ থামান",
      ttsUnsupported: "এই ব্রাউজারে ভয়েস প্লেব্যাক সমর্থিত নয়।",
      ttsUnavailable: "এই ডিভাইসে এই ভাষার ভয়েস প্যাক নেই।",
      adjustHoursLabel: "শ্রম ঘণ্টা পরিবর্তন করুন",
      askingPriceLabel: "আপনার বিক্রয় মূল্য",
      belowFloorWarning: "ন্যায্য মজুরির চেয়ে কম — অন্তত রাখুন:",
      resetRecommended: "সর্বনিম্ন দাম সেট করুন",
      neuralTtsBadge: "জেমিনি নিউরাল ভয়েস",
      line1Label: "কাঁচামাল + কারিগরের শ্রম",
      line1SubPrefix: "আঞ্চলিক ন্যায্য মজুরি মানদণ্ড",
      line2Label: "সরাসরি শিপিং ও প্ল্যাটফর্ম খরচ (8%)",
      line2Sub: "5% লজিস্টিকস · 3% UPI ও প্ল্যাটফর্ম",
      line3Label: "কারিগরের সরাসরি আয় (92%)",
      line3VsMiddleman: "মধ্যস্থতাকারী হারের তুলনায়",
      acceptFairPriceBtn: "ন্যায্য মূল্য গ্রহণ করুন",
      fairPriceAcceptedBadge: "ন্যায্য মূল্য গৃহীত",
    },
    ondcModal: {
      title: "ONDC বেকন ক্যাটালগ JSON",
      subtitle: "ওপেন নেটওয়ার্ক ফর ডিজিটাল কমার্স v1.2.0 পেলোড",
      downloadBtn: ".json ডাউনলোড করুন",
      copyBtn: "ONDC JSON কপি করুন",
      copiedBtn: "ONDC পেলোড কপি হয়েছে",
    },
    shops: {
      eyebrow: "সকল হস্তশিল্প ও দোকান",
      headlineStart: "খুঁজুন ও কিনুন",
      headlineHighlight: "কারিগর শিল্প",
      subtitle:
        "শিল্পের বিভাগ, মূল্য বা গ্রাম ও রাজ্যের নাম অনুযায়ী অনুসন্ধান করে সরাসরি অর্ডার দিন।",
      searchPlaceholder:
        "শিল্প, কারিগর/গোষ্ঠী, উপকরণ বা রাজ্য খুঁজুন...",
      clearSearch: "মুছুন",
      fairVerifiedOnly: "১০০% আসল হাতে তৈরি",
      priceAll: "সব দাম",
      priceUnder1000: "₹১,০০০-এর নিচে",
      price1000to2500: "₹১,০০০ – ₹২,৫০০",
      priceAbove2500: "₹২,৫০০-এর উপরে",
      showingPrefix: "দেখানো হচ্ছে",
      showingSuffix: "টি হাতে তৈরি শিল্প",
      publishedToastTitle: "আপনার শিল্প কলাসেতু শপসে লাইভ হয়েছে!",
      publishedToastDesc:
        "ক্রেতারা এখন আপনার পণ্য দেখতে এবং সরাসরি অর্ডার করতে পারবেন।",
      clearAll: "সব মুছুন",
      activeFiltersLabel: "সক্রিয় ফিল্টার:",
      tagChipSearchPrefix: "অনুসন্ধান:",
      tagChipCategoryPrefix: "বিভাগ:",
      tagChipPricePrefix: "মূল্য:",
      tagChipTagPrefix: "ট্যাগ:",
      quickTagHeading: "শিল্প ট্যাগ",
      sliderPrev: "পূর্ববর্তী শিল্প দেখুন",
      sliderNext: "পরবর্তী শিল্প দেখুন",
      sliderPause: "থামান",
      sliderResume: "চালান",
      lowDataActivePill:
        "লো-ডেটা মোড সক্রিয় · হালকা ছবি · ~1.8 MB সাশ্রয়",
      trustTitle: "সরাসরি অর্ডার কীভাবে কাজ করে",
      trustPillars: [
        {
          title: "গ্রাম থেকে সরাসরি ডিসপ্যাচ",
          desc: "যাচাইকৃত গ্রামীণ কর্মশালা ও নারী সমবায় থেকে সরাসরি প্যাকিং ও প্রেরণ।",
        },
        {
          title: "GI ও ন্যায্য মজুরি যাচাইকৃত",
          desc: "কাঁচামাল ও কারিগরের শ্রমঘণ্টার ভিত্তিতে স্বচ্ছ ন্যায্য মূল্য নির্ধারণ।",
        },
        {
          title: "UPI ও ক্যাশ অন ডেলিভারি",
          desc: "শূন্য-ফি UPI, কার্ড বা COD পেমেন্ট এবং ৪-ধাপের ইন্ডিয়া পোস্ট ট্র্যাকিং।",
        },
      ],
      categories: {
        all: "সব হস্তশিল্প",
        terracotta: "টেরাকোটা ও মৃৎশিল্প",
        ceramics: "গ্লেজড সিরামিক",
        handloom: "তাঁত ও রেশম",
        brass: "পিতল ও ডোকরা",
        embroidery: "সূচিকর্ম ও পোটলি",
        bamboo: "বাঁশ ও বেত",
        folk: "লোকশিল্প",
      },
      badgeNew: "নতুন",
      badgeFairVerified: "আসল হাতে তৈরি",
      visitShop: "দোকান দেখুন",
      placeOrder: "অর্ডার করুন",
      quickPreview: "দ্রুত দেখুন",
      noResultsTitle: "কোনো মিল পাওয়া যায়নি",
      noResultsDesc: "অনুসন্ধান পরিবর্তন করুন বা অন্য বিভাগ বেছে নিন।",
      resetFilters: "ফিল্টার রিসেট করুন",
      drawerTitle: "যাচাইকৃত কারিগর স্টোরফ্রন্ট",
      drawerStoryHeading: "শিল্পের ঐতিহ্য ও গল্প",
      drawerMaterialsHeading: "আসল হস্তশিল্প উপকরণ",
      drawerWhatsappCta: "হোয়াটসঅ্যাপে কথা বলুন",
      drawerFullPageCta: "সম্পূর্ণ স্টোরফ্রন্ট খুলুন",
      drawerClose: "বন্ধ করুন",
      aiReviewHeading: "AI মান ও ন্যায্য মূল্য পর্যালোচনা",
    },
    fairPricingDrawer: {
      badgeAiDrafted: "AI কীভাবে তালিকা তৈরি করেছে",
      aiDraftDescLive:
        "জেমিনি মাল্টিমোডাল শিল্প বিশ্লেষণ ও ভয়েস নোট থেকে প্রস্তুত।",
      aiDraftDescGrounded:
        "কলাসেতু AI দ্বারা ৩০টি ক্লাস্টারের উপকরণ ও ন্যায্য মজুরি তথ্যে যাচাইকৃত।",
      payoutShareTitle: "কারিগরের আনুমানিক আয় অংশ",
      payoutDirectBadge: "সরাসরি কারিগর গোষ্ঠীতে",
      middlemanCompare: "মধ্যস্বত্বভোগীদের ~৩৮% আয়ের তুলনায়",
      rawMaterialLabel: "কাঁচামালের খরচ",
      craftLaborLabel: "শিল্পশ্রম মূল্য",
      recommendedFloorLabel: "ন্যায্য মূল্য",
      urbanCompareLabel: "শহুরে ব্র্যান্ড মূল্য",
      toggleBreakdownOpen: "ন্যায্য মূল্য কো-পাইলট বিশ্লেষণ",
    },
    storefront: {
      backToBuyers: "ক্রেতা পেজে ফিরুন",
      backToStudio: "স্টুডিওতে ফিরুন",
      exploreShops: "দোকান দেখুন",
      verifiedHeader: "যাচাইকৃত কলাসেতু কারিগর স্টোরফ্রন্ট",
      shareLink: "লিংক শেয়ার করুন",
      copiedLink: "লিংক কপি হয়েছে",
      loadingText: "যাচাইকৃত কারিগর স্টোরফ্রন্ট লোড হচ্ছে...",
      notFoundTitle: "স্টোরফ্রন্ট পাওয়া যায়নি",
      notFoundDesc:
        "এই তালিকাটি অস্থায়ী ডেমো স্টোরেজ থেকে সরে গিয়ে থাকতে পারে। ৩০ সেকেন্ডে নতুন দোকান তৈরি করুন।",
      createInStudio: "কলাসেতু স্টুডিওতে তৈরি করুন",
      handmadeBadge: "১০০% হাতে তৈরি আসল",
      photoWarm: "উষ্ণ স্টুডিও",
      photoWhite: "সাদা ক্যাটালগ",
      photoRaw: "আসল ছবি",
      craftedByPrefix: "তৈরি করেছেন:",
      directBadge: "সরাসরি কারিগরের দোকান থেকে",
      heritageHeading: "শিল্প ঐতিহ্য ও গল্প",
      listenStory: "গল্প শুনুন",
      stopAudio: "অডিও থামান",
      placeOrderCta: "অর্ডার করুন",
      whatsappCta: "হোয়াটসঅ্যাপে জিজ্ঞাসা করুন",
      shippingFootnotePrefix: "সরাসরি গ্রামীণ কর্মশালা থেকে · পাঠানো হবে:",
    },
    footer: {
      clusters: [
        "পোখরান টেরাকোটা",
        "খুর্জা গ্লেজড সিরামিকস",
        "চান্দেরি জরি সিল্ক",
        "পোচমপল্লী ইকত",
        "মোরাদাবাদ পিতল শিল্প",
        "বাড়মের মিরর এমব্রয়ডারি",
        "বরপেটা বাঁশ ও বেত",
        "রঘুরাজপুর লোকচিত্র",
      ],
      creditTitle: "কলাসেতু AI",
      creditDesc:
        "Adaptics 2026 ওপেন ইনोভেশন হ্যাকাথনের জন্য নির্মিত (গ্রামীণ উন্নয়ন ও অর্থনৈতিক ক্ষমতায়নে এআই)",
      diyaLink: "প্রদীপ স্টোরফ্রন্ট",
      sareeLink: "শাড়ি স্টোরফ্রন্ট",
      potliLink: "পোটলি স্টোরফ্রন্ট",
    },
  },
  mr: {
    nav: {
      brandMain: "कलासेतू",
      brandAi: "AI",
      eventBadge: "ADAPTICS 2026",
      tabStudio: "कारागीर स्टुडिओ",
      tabStudioSub: "ग्रामीण कारागिरांसाठी",
      tabShops: "खरेदीदार बाजार",
      tabShopsSub: "खरेदीदारांसाठी",
      howItWorks: "हे कसे चालते",
      sampleStorefront: "नमुना दुकान",
      languageLabel: "भाषा",
      ctaPrototype: "लाईव्ह प्रोटोटाइप पहा",
      verifiedShopsCount: "दुकाने",
      mode3dOn: "3D स्टुडिओ",
      modeLowData: "लो-डेटा",
      buyerLogin: "खरेदीदार लॉगिन",
      buyerLabel: "खरेदीदार",
      sellerLogin: "विक्रेता लॉगिन",
      sellerLabel: "दुकान",
      editProfile: "बदला",
      logout: "लॉगआउट",
      login: "लॉगिन",
      myProfile: "प्रोफाइल आणि ऑर्डर",
      openStudio: "कारागीर स्टुडिओ उघडा",
      yourStore: "तुमचे दुकान",
      roleBuyer: "खरेदीदार",
      roleSeller: "विक्रेता",
      addAccountBtn: "नवीन खाते जोडा किंवा साइन इन करा",
      activeBadge: "सक्रिय",
      sellerDemoLabel: "विक्रेता डेमो",
      lowDataTooltipOn: "लो-डेटा सुरू (~1.8 MB बचत) · 3D दृश्यासाठी बंद करा",
      lowDataTooltipOff: "3D दृश्य सुरू · ~1.8 MB वाचवण्यासाठी लो-डेटा सुरू करा",
    },
    auth: {
      eyebrow: "एकत्रित खाते प्रवेश · खरेदीदार आणि विक्रेते",
      title: "कलासेतू AI वर साइन इन किंवा नोंदणी करा",
      subtitle:
        "तुमचे खरेदीदार किंवा विक्रेता खाते उघडण्यासाठी ईमेल व पासवर्डने साइन इन करा, किंवा नवीन खाते नोंदवा.",
      tabSignIn: "साइन इन",
      tabRegisterBuyer: "नवीन खरेदीदार म्हणून नोंदणी",
      tabRegisterSeller: "नवीन विक्रेता म्हणून नोंदणी",
      emailLabel: "ईमेल पत्ता",
      emailPlaceholder: "उदा. ananya@example.com",
      passwordLabel: "पासवर्ड",
      passwordPlaceholder: "पासवर्ड टाका (किमान ४ अक्षरे)",
      signInBtn: "साइन इन करा",
      signInHint: "तुमचा ईमेल खरेदीदार किंवा विक्रेता खात्याशी आपोआप ओळखला जाईल.",
      registerBuyerBtn: "नवीन खरेदीदार म्हणून नोंदणी करा",
      registerSellerBtn: "दुकान नोंदवा आणि स्टुडिओमध्ये जा",
      quickSwitchTitle: "झटपट खाते बदला",
      quickSwitchSubtitle:
        "या ब्राउझरवर नोंदणी किंवा लॉगिन केलेली सर्व खाती १-क्लिक स्विचसाठी येथे दिसतात.",
      quickSwitchEmpty:
        "अद्याप कोणतीही खाती जतन केलेली नाहीत. एक-क्लिक स्विचिंगसाठी येथे खाते जोडण्यासाठी नोंदणी किंवा साइन इन करा.",
      quickSwitchBtn: "स्विच",
      quickSwitchRemoveAria: "जतन केलेले खाते काढा",
      errorInvalidCreds: "चुकीचा ईमेल किंवा पासवर्ड. नवीन खरेदीदार किंवा विक्रेता खाते नोंदवा.",
      errorEmailExists: "या ईमेलवर आधीच खाते आहे. कृपया साइन इन निवडा.",
      errorEmailPasswordRequired: "कृपया वैध ईमेल आणि किमान 4 अक्षरांचा पासवर्ड टाका.",
      sellerGateTitle: "प्रकाशित करण्यासाठी विक्रेता खाते आवश्यक",
      sellerGateDesc:
        "कोणीही AI फोटो स्टुडिओ आणि योग्य दर सह-पायलट मोफत वापरून पाहू शकते! बाजारात दुकान जोडण्यासाठी विक्रेता म्हणून नोंदणी करा.",
      sellerGateRegisterBtn: "नवीन विक्रेता म्हणून नोंदणी",
      sellerGateSignInBtn: "विक्रेता खात्यात साइन इन करा",
      sellerGateCloseBtn: "स्टुडिओ पाहणे सुरू ठेवा",
    },
    buyerProfile: {
      eyebrow: "खरेदीदार प्रोफाइल आणि लाईव्ह ऑर्डर ट्रॅकिंग",
      title: "माझे खाते आणि ऑर्डर ट्रॅकिंग",
      subtitle:
        "जतन केलेला डिलिव्हरी पत्ता बदला आणि कारागिराच्या कार्यशाळेपासून डिलिव्हरीपर्यंत पार्सल ट्रॅक करा.",
      guardTitle: "फक्त खरेदीदार प्रोफाइल आणि ऑर्डर ट्रॅकिंग",
      guardDesc:
        "ऑर्डर इतिहास आणि पत्ता फक्त खरेदीदार म्हणून साइन इन केल्यावरच दिसतो.",
      guardLoginBtn: "खरेदीदार म्हणून साइन इन करा",
      detailsHeading: "जतन केलेले डिलिव्हरी तपशील",
      emailReadonlyHint: "तुमच्या सर्व ऑर्डरशी जोडलेला अद्वितीय ईमेल",
      saveChangesBtn: "डिलिव्हरी तपशील जतन करा",
      savedToast: "खरेदीदार डिलिव्हरी तपशील यशस्वीरित्या अद्यतनित झाला!",
      ordersHeading: "माझ्या ऑर्डर्स आणि 4-टप्प्यांची ट्रॅकिंग टाइमलाइन",
      ordersEmptyTitle: "अद्याप कोणतीही ऑर्डर नाही",
      ordersEmptyDesc:
        "लाईव्ह ट्रॅकिंग पाहण्यासाठी कोणत्याही प्रमाणित कारागीर दुकानातून पहिली ऑर्डर द्या.",
      exploreCta: "हस्तकला दुकाने पहा",
      simulateNextBtn: "पुढील टप्पा दाखवा",
      orderDateLabel: "ऑर्डर दिनांक",
      trackingSteps: [
        "ऑर्डर निश्चित झाली",
        "कारागीर निर्मिती आणि पॅकिंग",
        "इंडिया पोस्ट / पार्टनरद्वारे रवाना",
        "डिलिव्हर झाले",
      ],
    },
    dangerZone: {
      title: "धोक्याचा विभाग (Danger Zone)",
      buyerSectionDesc:
        "या ब्राउझरमधून तुमचे खरेदीदार प्रोफाइल, ऑर्डर इतिहास आणि क्विक-स्विच नोंद कायमची काढून टाका.",
      removeBuyerBtn: "वापरकर्ता खाते काढा",
      buyerModalTitle: "खरेदीदार खाते काढायचे का?",
      buyerModalDesc:
        "तुम्हाला खात्री आहे का की तुम्ही तुमचे खरेदीदार खाते आणि ऑर्डर इतिहास कायमचा काढून टाकू इच्छिता? ही क्रिया पुन्हा पूर्ववत करता येणार नाही.",
      confirmRemoveBuyerBtn: "खाते काढण्याची पुष्टी करा",
      buyerRemovedToast: "तुमचे खाते काढून टाकले आहे",
      sellerSectionDesc:
        "खरेदीदारांच्या यादीतून तुमचे कारागीर दुकान, सर्व प्रकाशित कलाकृती आणि विक्रेता लॉगिन कायमचे काढून टाका.",
      removeSellerBtn: "दुकान व विक्रेता खाते काढा",
      sellerModalTitle: "दुकान व विक्रेता खाते काढायचे का?",
      sellerModalDesc:
        "तुम्हाला खात्री आहे का की तुम्ही तुमचे दुकान, सर्व प्रकाशित कलाकृती आणि विक्रेता खाते कायमचे काढून टाकू इच्छिता? ही क्रिया पुन्हा पूर्ववत करता येणार नाही.",
      confirmRemoveSellerBtn: "दुकान व खाते काढण्याची पुष्टी करा",
      sellerRemovedToast: "तुमचे दुकान आणि विक्रेता खाते काढून टाकले आहे",
      cancelBtn: "रद्द करा",
      dismissToastAria: "सूचना बंद करा",
    },
    yourStore: {
      eyebrow: "विक्रेता स्टोअर डॅशबोर्ड · कारागीर विश्लेषण",
      guardTitle: "विक्रेता स्टोअर डॅशबोर्ड",
      guardDesc:
        "तुमची हस्तकला उत्पादने व्यवस्थापित करा, विक्री आलेख पहा आणि आलेल्या ऑर्डर्स पाठवा.",
      guardLoginBtn: "विक्रेता साइन इन",
      guardRegisterBtn: "नवीन दुकान नोंदवा",
      verifiedSellerBadge: "प्रमाणित विक्रेता",
      editShopBtn: "दुकान तपशील संपादित करा",
      goToStudioBtn: "स्टुडिओकडे जा",
      outOfStockLabel: "स्टॉक संपला",
      inStockLabel: "सक्रिय",
      editModalTitle: "दुकान तपशील संपादित करा",
      editModalSave: "दुकान तपशील जतन करा",
      editModalCancel: "रद्द करा",
      editSuccessToast: "दुकान तपशील अद्यतनित झाले आणि बाजारपेठेत दिसू लागले!",
      locationLabel: "गाव / शहर व राज्य",
      locationPlaceholder: "उदा., भुज, गुजरात",
      analyticsHeading: "विक्री आणि कामगिरी स्टुडिओ",
      timeframeWeek: "हा आठवडा (7D)",
      timeframeMonth: "हा महिना (30D)",
      timeframeYear: "हे वर्ष (12M)",
      kpiRevenueTitle: "एकूण महसूल (₹)",
      kpiOrdersTitle: "एकूण ऑर्डर्स",
      kpiViewsTitle: "दुकान प्रेक्षक व खरेदीदार",
      kpiHealthTitle: "विक्रेता आरोग्य / रेटिंग",
      conversionLabel: "रूपांतरण",
      fulfillmentLabel: "वेळेवर डिस्पॅच",
      ratingLabel: "रेटिंग",
      vsPrevPeriod: "मागील कालावधीपेक्षा",
      ordersTooltipSuffix: "ऑर्डर्स",
      revenueTooltipLabel: "महसूल",
      insightsPrefix: "स्टोअर सूचना:",
      insightsAwaitingSuffix: "नवीन ऑर्डर्स पाठवण्याची प्रतीक्षा",
      insightsUpPrefix: "तुमची विक्री वाढली आहे",
      insightsTopItemSuffix: "तुमची सर्वाधिक विक्री होणारी कलाकृती आहे",
      itemsHeading: "विक्रीसाठी उपलब्ध कलाकृती",
      statusActive: "सक्रिय",
      statusOutOfStock: "स्टॉक संपला",
      toggleOutOfStock: "स्टॉक संपल्याचे चिन्हांकित करा",
      toggleInStock: "स्टॉक उपलब्ध करा",
      quickEditPrice: "किंमत बदला",
      savePrice: "जतन करा",
      removeItem: "वस्तू काढा",
      emptyItemsTitle: "तुमच्या दुकानात अद्याप कोणतीही कलाकृती नाही",
      emptyItemsDesc:
        "तुमची पहिली हस्तकला प्रकाशित करण्यासाठी कारागीर स्टुडिओ उघडा.",
      publishFirstBtn: "तुमची पहिली कलाकृती प्रकाशित करा",
      ordersHeading: "प्राप्त ऑर्डर्स",
      tabPending: "नवीन / प्रलंबित ऑर्डर्स",
      tabCompleted: "पूर्ण झालेल्या ऑर्डर्स",
      tabAll: "सर्व ऑर्डर्स",
      emptyOrdersTitle: "या विभागात अद्याप ऑर्डर नाही",
      emptyOrdersDesc: "खरेदीदारांच्या सर्व ऑर्डर्स येथे थेट दिसतील.",
      buyerLabel: "खरेदीदार",
      qtyLabel: "नग",
      markShippedBtn: "रवाना (Dispatched) चिन्हांकित करा",
      markCompletedBtn: "पूर्ण झाले चिन्हांकित करा",
      orderStatusLabels: ["ऑर्डर नोंदवली", "पॅक केले", "रवाना झाले", "डिलिव्हर झाले"],
      deleteStoreBtn: "दुकान व विक्रेता खाते काढा",
      payoutSettlementBadge: "UPI / SHG थेट पेमेंट · २ दिवसांत बँक पेमेंट",
      artisanPayoutSub: "९२% थेट कारागीर गटाकडे · शून्य मध्यस्थ",
      pendingLabel: "प्रलंबित",
      completedLabel: "पूर्ण",
      tooltipVsPrev: "मागील तुलनेत",
      tooltipNoPrev: "सुरुवातीची पातळी",
      actionOptimizePrice: "किंमत ऑप्टिमाइझ करा",
      actionOptimizedToast: "को-पायलट रास्त किंमत दुकान व बाजारपेठेत लागू झाली!",
      actionRestockHint: "सणासुदीच्या मागणीसाठी संपलेल्या वस्तूंचा साठा पुन्हा भरा.",
      actionBundleHint: "शीर्ष कलाकृतीचा उत्सव बंडल तयार करून ऑर्डर मूल्य वाढवा.",
      fairPriceCheckBtn: "रास्त किंमत तपासणी",
      priceHealthFair: "रास्त किंमत सत्यापित",
      priceHealthMarginSuffix: "मध्यस्थ दरापेक्षा",
      priceHealthBoost: "रास्त मर्यादेपेक्षा कमी",
      aiSuggestedRangeLabel: "AI रास्त किंमत श्रेणी",
      rawVsLaborLabel: "कच्चा माल विरुद्ध SHG श्रम",
      netPayoutPerSaleLabel: "अंदाजे निव्वळ मोबदला (९२%)",
      applyCoPilotPriceBtn: "को-पायलट किंमत लागू करा",
      simulateOrderBtn: "डेमो ऑर्डर जोडा",
      simulateOrderToast: "नवीन डेमो ऑर्डर प्रलंबित यादीत जोडली!",
      pauseStoreBtn: "दुकान तात्पुरते थांबवा",
      resumeStoreBtn: "दुकान पुन्हा सुरू करा",
      pausedBadge: "दुकान थांबलेले",
      pausedBannerTitle: "तुमचे दुकान सध्या तात्पुरते थांबवले आहे",
      pausedBannerDesc:
        "खरेदीदारांच्या यादीतून वस्तू तात्पुरत्या लपवल्या आहेत; तुमचे सर्व ऑर्डर्स आणि डेटा सुरक्षित आहेत.",
      storePausedToast: "दुकान तात्पुरते थांबवले — पुन्हा सुरू करेपर्यंत खरेदीदारांना दिसणार नाही.",
      storeResumedToast: "दुकान पुन्हा खरेदीदारांसाठी लाइव्ह झाले आहे!",
      typeToConfirmLabel: "कायमचे काढण्यासाठी दुकानाचे अचूक नाव टाइप करा",
      typeToConfirmPlaceholder: "दुकानाचे नाव लिहा",
      payoutFeeBreakdown: "५% लॉजिस्टिक्स · ३% UPI व प्लॅटफॉर्म देखभाल",
      voiceListenBtn: "ऐका",
      voiceStopBtn: "सुरू आहे... / थांबवा",
      voiceUnsupportedToast: "या ब्राउझरवर व्हॉइस प्लेबॅक उपलब्ध नाही.",
      priceUpdatedToastPrefix: "किंमत अद्ययावत झाली:",
      priceUpdatedToastSuffix: "· अंदाजे +१४% ऑर्डर मूल्य",
      packagingShippingLabel: "पॅकेजिंग व थेट शिपिंग (८%)",
      middlemanPayoutLabel: "सामान्य मध्यस्थ मोबदला",
      recommendedFairPriceLabel: "शिफारस केलेली रास्त किंमत",
      extraEarningsLabel: "मध्यस्थापेक्षा अतिरिक्त कमाई",
      themeLightAria: "आउटडोअर लाइट मोड सुरू करा",
      themeDarkAria: "डार्क स्टुडिओ मोड सुरू करा",
      hoursShortLabel: "तास",
      fairWageLabel: "योग्य मजुरी",
    },
    switcher: {
      eyebrow: "दुहेरी-मोड डिजिटल बाजारपेठ",
      studioTitle: "कारागीर स्टुडिओ",
      studioDesc: "टायपिंगशिवाय एआय स्टोअरफ्रंट आणि योग्य दर सह-पायलट",
      shopsTitle: "दुकाने आणि कलाकृती",
      shopsDesc: "प्रमाणित ग्रामीण हस्तकला गट शोधा आणि थेट ऑर्डर करा",
      liveCountSuffix: "प्रमाणित दुकाने",
    },
    sliders: {
      heroEyebrow: "थेट ग्रामीण भारतातून · 3D हस्तकला बाजारपेठ",
      heroHeadlineStart: "अस्सल हाताने बनवलेल्या",
      heroHeadlineAccent: "कलाकृती पहा",
      heroSubtitle:
        "संपूर्ण भारतातील ग्रामीण कारागिरांच्या कलाकृती आणि दुकाने पहा. थांबवण्यासाठी स्लायडरवर होवर करा आणि थेट ऑर्डर द्या.",
      verticalTitle: "लाईव्ह हस्तकला कलाकृती",
      verticalSubtitle: "स्वयंचलित उभा शोकेस · थांबवण्यासाठी होवर करा",
      shopsTitle: "प्रमाणित ग्रामीण कारागीर दुकाने",
      shopsSubtitle: "दुकान स्लायडर · पाहण्यासाठी क्लिक करा",
      pauseHint: "होवरवर थांबलेले",
      placeOrder: "ऑर्डर करा",
      viewArtwork: "तपशील पहा",
      visitShop: "दुकान पहा",
      customStoreBadge: "नवीन कारागीर दुकान",
      workplacePhotoLabel: "कार्यशाळेचा फोटो",
      workPiecesLabel: "मुख्य कलाकृतींचे नमुने",
      aadhaarVerifiedBadge: "आधार प्रमाणित कारागीर",
      materialSpecialtyLabel: "हस्तकलेचे साहित्य",
      artworksCountSuffix: "कलाकृती",
      storeArtworksHeading: "या दुकानातील हाताने बनवलेल्या कलाकृती",
      heroValueProp: "AI योग्य किंमत प्रमाणित · टाइप न करता स्थानिक दुकान · ९२% थेट SHG ला",
      lowDataTradeoffHint: "लो-डेटा सुरू (~1.8 MB बचत) · 3D दृश्यासाठी बंद करा",
    },
    sellerLogin: {
      eyebrow: "विक्रेता नोंदणी · दुकान तयार करा",
      title: "तुमचे कारागीर दुकान नोंदवा",
      subtitle:
        "दुकानाचे फोटो, आधार पडताळणी आणि UPI आयडीसह तुमचे स्टोअर तयार करा—आणि थेट कारागीर स्टुडिओमध्ये जा.",
      fullNameLabel: "कारागिराचे पूर्ण नाव",
      fullNamePlaceholder: "उदा. कमला देवी प्रजापती",
      storeNameLabel: "दुकान / गटाचे नाव",
      storeNamePlaceholder: "उदा. बांकुरा मातीकाम स्टुडिओ",
      workPieceNameLabel: "मुख्य कलाकृती / हस्तकला प्रकार",
      workPieceNamePlaceholder: "उदा. हाताने रंगवलेले टेराकोटा दिवे",
      shopPhotoLabel: "१. दुकानाचा फोटो",
      workplacePhotoLabel: "२. कार्यशाळेचा (वर्कप्लेस) फोटो",
      workPiecesPhotoLabel: "३. कलाकृतींचे फोटो (अनेक)",
      uploadTap: "फोटो अपलोड करा",
      uploadMultiTap: "कलाकृतींचे फोटो निवडा",
      filesSelectedSuffix: "फोटो तयार",
      aadhaarLabel: "आधार आयडी क्रमांक (१२ अंक)",
      aadhaarPlaceholder: "XXXX XXXX 1234",
      aadhaarHint: "गोपनीयतेसाठी आपोआप मास्क केला जातो.",
      phoneLabel: "फोन / व्हॉट्सअ‍ॅप नंबर",
      phonePlaceholder: "१० अंकी नंबर उदा. 9876543210",
      upiLabel: "UPI आयडी (थेट पेमेंटसाठी)",
      upiPlaceholder: "उदा. kamladevi@upi",
      submitBtn: "दुकान तयार करा आणि पुढे जा",
      goToStudioBtn: "कारागीर स्टुडिओ उघडा",
      validationRequired:
        "कृपया पूर्ण नाव, दुकानाचे नाव, कलाकृती, फोन नंबर आणि UPI आयडी भरा.",
      validationAadhaar: "कृपया वैध १२-अंकी आधार क्रमांक प्रविष्ट करा.",
      validationPhotos:
        "कृपया दुकानाचा फोटो, कार्यशाळेचा फोटो आणि किमान एक कलाकृतीचा फोटो अपलोड करा.",
      cityLabel: "शहर / गाव / तालुका",
      cityPlaceholder: "तुमचे शहर किंवा गाव लिहा",
      stateLabel: "राज्य / केंद्रशासित प्रदेश",
      statePlaceholder: "राज्य निवडा",
      validationLocation:
        "कृपया नोंदणीपूर्वी तुमचे शहर/गाव आणि राज्य निवडा.",
    },
    buyerLogin: {
      eyebrow: "खरेदीदार प्रोफाइल · जलद चेकआउट",
      title: "खरेदीदार लॉगिन आणि डिलिव्हरी पत्ता",
      subtitle:
        "तुमचा पत्ता एकदाच जतन करा जेणेकरून प्रत्येक ऑर्डरमध्ये माहिती आपोआप भरली जाईल.",
      fullNameLabel: "पूर्ण नाव",
      fullNamePlaceholder: "उदा. अनन्या शर्मा",
      phoneLabel: "फोन नंबर",
      phonePlaceholder: "१० अंकी नंबर उदा. 9811223344",
      addressLabel: "पूर्ण डिलिव्हरी पत्ता",
      addressPlaceholder: "घर/फ्लॅट क्र., रस्ता, शहर, पिन कोड",
      stateLabel: "राज्य / केंद्रशासित प्रदेश",
      statePlaceholder: "भारतीय राज्य निवडा",
      submitBtn: "जतन करा आणि खरेदी सुरू ठेवा",
      validationRequired:
        "कृपया नाव, १०-अंकी फोन, डिलिव्हरी पत्ता आणि राज्य भरा.",
    },
    placeOrder: {
      eyebrow: "थेट कारागीर चेकआउट",
      title: "तुमची ऑर्डर पूर्ण करा",
      subtitle:
        "निवडलेली कलाकृती पहा, डिलिव्हरी तपशील तपासा किंवा जागेवरच बदला आणि पेमेंट पद्धत निवडा.",
      backToBuyers: "खरेदीदार पेजवर परत जा",
      summaryTitle: "ऑर्डर सारांश",
      quantityLabel: "संख्या",
      unitPriceLabel: "प्रति नग किंमत",
      totalLabel: "एकूण देय रक्कम",
      deliveryTitle: "ग्राहक डिलिव्हरी तपशील",
      prefilledBadge: "खरेदीदार प्रोफाइलमधून भरलेले",
      editableHint: "पुष्टी करण्यापूर्वी सर्व तपशील येथे बदलता येतात.",
      fullNameLabel: "पूर्ण नाव",
      phoneLabel: "फोन नंबर",
      addressLabel: "पूर्ण डिलिव्हरी पत्ता",
      stateLabel: "राज्य / केंद्रशासित प्रदेश",
      statePlaceholder: "राज्य निवडा",
      paymentTitle: "पेमेंट पद्धत निवडा",
      paymentUpiTitle: "UPI (GPay / PhonePe / Paytm)",
      paymentUpiDesc: "पुष्टीनंतर त्वरित शून्य-शुल्क UPI पेमेंट",
      paymentCodTitle: "कॅश ऑन डिलिव्हरी (COD)",
      paymentCodDesc: "पार्सल मिळाल्यावर रोख रक्कम द्या",
      paymentCardTitle: "डेबिट / क्रेडिट कार्ड / नेटबँकिंग",
      paymentCardDesc: "सुरक्षित कार्ड आणि बँक पेमेंट",
      confirmBtn: "ऑर्डर पक्की करा",
      validationRequired:
        "कृपया ग्राहकाचे नाव, फोन नंबर, पूर्ण पत्ता आणि राज्य भरा.",
      confirmedBadge: "ऑर्डर पक्की झाली",
      confirmedTitle: "धन्यवाद! तुमची ऑर्डर पक्की झाली आहे",
      confirmedSubtitle:
        "तुमची हस्तकला ऑर्डर थेट कारागीर गटाकडे नोंदवली गेली आहे.",
      orderIdLabel: "ऑर्डर आयडी",
      deliverToLabel: "डिलिव्हरी पत्ता",
      paymentUsedLabel: "पेमेंट पद्धत",
      returnToBuyers: "खरेदीदार पेजवर परत जा",
      viewStorefront: "स्टोअरफ्रंट पहा",
      guestPromptTitle: "ऑर्डर जतन करण्यासाठी खरेदीदार ईमेलने साइन इन करा",
      guestPromptDesc:
        "लाईव्ह ऑर्डर ट्रॅकिंगसाठी तुमच्या ईमेल व पासवर्डने साइन इन करा किंवा जतन केलेल्या खरेदीदार खात्यावर स्विच करा.",
      guestLoginBtn: "खरेदीदार लॉगिन / नोंदणी उघडा",
      guestOrDemoLabel: "किंवा जतन केलेल्या खरेदीदार खात्यावर स्विच करा:",
      duplicateGuardNote: "डुप्लिकेट-ऑर्डर आणि डबल-क्लिक संरक्षण सक्रिय",
      trackOrdersBtn: "माझ्या प्रोफाइलमध्ये ऑर्डर ट्रॅक करा",
    },
    hero: {
      eyebrow: "मातृभाषेतील एआय स्टोअरफ्रंट आणि योग्य दर सह-पायलट",
      headlinePrefix: "कलासेतू",
      headlineAccent: "AI",
      subtitle:
        "भारतातील ७० लाख ग्रामीण कारागिरांना सक्षम करणे—फक्त एक स्मार्टफोन फोटो आणि २० सेकंदांच्या व्हॉइस नोटमधून ३० सेकंदांत स्टुडिओ स्टोअरफ्रंट आणि योग्य मजुरीचा दर मिळवा.",
      languagePrompt: "आवाज आणि संपूर्ण अ‍ॅपची भाषा निवडा",
      ctaPrimary: "लाईव्ह प्रोटोटाइप पहा",
      ctaSecondary: "कारागिरांची दुकाने पहा",
      stats: [
        { value: "७० लाख+ कारागीर", label: "६४% महिला बचत गट" },
        { value: "टायपिंगशिवाय", label: "आवाज आणि कॅमेरा प्रथम" },
        { value: "२.५× अधिक कमाई", label: "योग्य मजुरीवर आधारित दर" },
        { value: "३०+ हस्तकला", label: "क्लस्टर किंमत बेंचमार्क" },
      ],
    },
    story: {
      eyebrow: "कलासेतू कसे कार्य करते",
      headlineStart: "गावाच्या अंगणातून",
      headlineHighlight: "थेट राष्ट्रीय बाजारात",
      subtitle:
        "खाली स्क्रोल करा—मातीचे दिवे, पितळी कलश, रेशीम आणि मंडलासोबत ग्रामीण कारागिरांसाठी बनवलेले तीन सोपे टप्पे पहा.",
      cards: [
        {
          step: "१. फोटो आणि आवाज",
          title: "१ फोटो + २० सेकंदांचा आवाज",
          description:
            "कारागीर फक्त एक फोटो काढतात आणि मराठी, हिंदी, बंगाली, तमिळ किंवा इंग्रजीत बोलतात—कोणताही फॉर्म किंवा टायपिंग नाही.",
          badge: "शून्य डिजिटल अडचण",
        },
        {
          step: "२. एआय स्टुडिओ आणि योग्य दर",
          title: "स्टुडिओ लूक + योग्य मजुरीचे गणित",
          description:
            "जेमिनी एआय स्वच्छ स्टुडिओ बॅकग्राउंड, हस्तकलेची गोष्ट आणि ३० कला क्लस्टर्सनुसार किमान योग्य किंमत ठरवते.",
          badge: "२.५x नफा वाढ",
        },
        {
          step: "३. एका टॅपमध्ये प्रसिद्धी",
          title: "दुकाने, व्हॉट्सअ‍ॅप आणि ONDC",
          description:
            "थेट कलासेतू शॉप्समध्ये प्रसिद्ध करा, स्टोअरफ्रंट उघडा, व्हॉट्सअ‍ॅपवर शेअर करा किंवा ONDC JSON एक्सपोर्ट करा.",
          badge: "३० सेकंदांपेक्षा कमी वेळेत",
        },
      ],
    },
    studio: {
      eyebrow: "टायपिंग-मुक्त कारागीर स्टुडिओ",
      headlineStart: "फोटो काढा, बोला आणि प्रसिद्ध करा",
      headlineHighlight: "३० सेकंदांत",
      subtitle:
        "तुमच्या हस्तकलेचा कोणताही फोटो अपलोड करा किंवा खालील नमुना कला निवडा. API की शिवायही डेमो मोडमध्ये लगेच काम करते.",
      sampleTitle: "नमुना हस्तकला पहा (१-क्लिक डेमो)",
      artisanLangTitle: "कारागिराची भाषा",
      samples: {
        "sample-kutchi-shawl": {
          label: "कच्छी काला-कॉटन शाल",
          subtitle: "भुजोडी हातमाग विणकाम · कच्छ",
        },
        "sample-terracotta-diya": {
          label: "मातीच्या दिव्यांचा संच",
          subtitle: "१२ हाताने रंगवलेले दिवे · पोखरण क्लस्टर",
        },
        "sample-handloom-saree": {
          label: "हातमाग सुती साडी",
          subtitle: "खड्डा-मागावरील जामदानी · फुलिया क्लस्टर",
        },
        "sample-embroidered-potli": {
          label: "भरतकामाची पोटली",
          subtitle: "आरसा व जरी कामाची रेशमी पोटली · कच्छ",
        },
      },
      step1Title: "१. हस्तकलेचा फोटो काढा किंवा अपलोड करा",
      badgeSampleReady: "नमुना फोटो तयार आहे",
      badgeRuralCompressed: "ग्रामीण नेटवर्कसाठी कंप्रेस केलेला",
      badgeImageReady: "फोटो तयार",
      changePhoto: "फोटो बदला",
      uploadTap: "फोटो काढण्यासाठी किंवा अपलोड करण्यासाठी टॅप करा",
      uploadSub: "ग्रामीण मोबाइल नेटवर्कसाठी डेटा बचतीसह आपोआप लहान होते",
      localCutoutToggle: "ब्राउझर एआय कटआउट (विनामूल्य बॅकग्राउंड काढा)",
      step2Title: "२. तुमच्या कलेबद्दल बोला",
      voiceNoteLength: "१५–३० सेकंद व्हॉइस नोट",
      recordingPrefix: "रेकॉर्डिंग सुरू...",
      recordingHint:
        "काय बनवले, कोणते साहित्य वापरले, किती तास लागले आणि स्थानिक किंमत काय आहे ते सांगा.",
      voiceRecordedPrefix: "व्हॉइस नोट रेकॉर्ड झाली",
      deleteAudio: "हटवा",
      tapMicPrefix: "बोलून रेकॉर्ड करण्यासाठी माइक दाबा",
      voiceExample:
        'उदाहरण: "मी ४.५ तासांत नदीच्या मातीपासून १२ दिवे बनवले आणि बाजारात ₹२२० ला विकते."',
      micUnavailable:
        "या ब्राउझरमध्ये माइक उपलब्ध नाही. खालील नमुना बॉक्स वापरा.",
      micDenied:
        "माइक परवानगी नाकारली गेली. तुम्ही खालील बॉक्समध्ये माहिती लिहू शकता.",
      textNoteLabel:
        "व्हॉइस मजकूर / वैकल्पिक नोंद (माइक किंवा नमुन्यात टायपिंगची गरज नाही)",
      textNotePlaceholder:
        "वैकल्पिक: साहित्य, लागलेले तास आणि स्थानिक किंमत लिहा...",
      artisanNameLabel: "कारागीर / बचत गटाचे नाव (वैकल्पिक)",
      artisanNamePlaceholder: "उदा. कमला देवी प्रजापती (माँ दुर्गा बचत गट)",
      whatsappLabel: "कारागीर व्हॉट्सअ‍ॅप नंबर (थेट ऑर्डरसाठी)",
      whatsappPlaceholder: "१० अंकी मोबाइल उदा. 9876543210",
      upiLabel: "UPI आयडी (वैकल्पिक, थेट पेमेंटसाठी)",
      upiPlaceholder: "उदा. kamladevi@okaxis",
      voiceHeardLabel: "एआयने ऐकलेला / वाचलेला संदेश",
      errorNoPhoto:
        "कृपया फोटो अपलोड करा किंवा नमुना कला बटण निवडा.",
      errorInvalidFile: "कृपया JPG, PNG किंवा WebP फोटो अपलोड करा.",
      errorReadImage: "फोटो वाचता आला नाही. कृपया दुसरा फोटो निवडा.",
      errorGenerate: "स्टोअरफ्रंट तयार करताना अडचण आली. पुन्हा प्रयत्न करा.",
      ctaGenerate: "माझे स्टोअरफ्रंट तयार करा",
      progressStages: [
        "व्हॉइस नोट ऐकून हस्तकला ओळखत आहे...",
        "कला वेगळी करून स्टुडिओ प्रकाश सुधारत आहे...",
        "योग्य मजुरी व किमान किंमत मोजत आहे...",
      ],
      modeLiveGemini: "जेमिनी ४ हायड्रोजन · लाईव्ह मल्टीमॉडल एआय",
      modeDemoGrounded: "डेमो मोड · प्रमाणित हस्तकला डेटा",
      clusterPrefix: "क्लस्टर",
      regenerate: "पुन्हा तयार करा",
      listingTitle: "बहुभाषिक खरेदीदार यादी",
      listingSubtitle:
        "आपोआप भाषांतरित शीर्षक, कलेची परंपरा कथा आणि SEO टॅग",
      tabEnglish: "English",
      tabHindi: "हिन्दी (Hindi)",
      publishHeading: "एका टॅपमध्ये प्रसिद्धी आणि शेअर",
      publishSubheading:
        "कलासेतू शॉप्सवर लाईव्ह प्रसिद्ध करा, पब्लिक स्टोअर उघडा किंवा व्हॉट्सअ‍ॅप व ONDC वर पाठवा",
      copyLink: "स्टोअरफ्रंट लिंक कॉपी करा",
      copiedLink: "लिंक कॉपी झाली!",
      btnPublishShops: "कलासेतू शॉप्सवर प्रसिद्ध करा",
      btnPublishedShops: "प्रसिद्ध झाले! दुकाने पहा",
      btnViewInShops: "दुकाने पहा टॅब उघडा",
      btnOpenStorefront: "पब्लिक स्टोअरफ्रंट उघडा",
      btnShareWhatsapp: "व्हॉट्सअ‍ॅपवर शेअर करा",
      btnExportOndc: "ONDC JSON एक्सपोर्ट",
      publishingAsPrefix: "प्रकाशित होत आहे:",
      previewPublishingPrefix: "प्रीव्ह्यू मोड · डेमो प्रकाशन:",
      shgVerifiedBadge: "SHG प्रमाणित",
      tryKutchiShawlBtn: "नमुना कला पहा (कच्छी शाल)",
      speechListeningLive: "थेट आवाज लेखन सुरू आहे...",
      speechLiveFallback: "ऑडिओ रेकॉर्डर बॅकअप — खाली संपादित करू शकता.",
      careInstructionsTitle: "काळजीच्या सूचना",
      smartTagsTitle: "स्मार्ट ऑटो-टॅग्स",
      giTagEligibleBadge: "GI-टॅग पात्र",
      clusterTagLabel: "क्लस्टर",
      techniqueTagLabel: "तंत्र",
      materialTagLabel: "साहित्य",
      publishToMarketplaceBtn: "मार्केटप्लेसवर प्रकाशित करा",
      liveSuccessTitle: "कलासेतू AI वर लाईव्ह!",
      liveSuccessSubtitle: "तुमची कलाकृती आता खरेदीदार बाजार आणि तुमच्या दुकानात दिसत आहे.",
      viewInYourStoreBtn: "तुमच्या दुकानात पहा →",
      shareWhatsappBtn: "WhatsApp वर शेअर करा",
      exploreMarketplaceBtn: "बाजारात पहा →",
    },
    slider: {
      heading: "एआय फोटो स्टुडिओ",
      whiteCatalog: "पांढरा कॅटलॉग बॅकग्राउंड",
      warmStudio: "वॉर्म स्टुडिओ बॅकग्राउंड",
      rawBadge: "मूळ फोन फोटो",
      removeBgBadge: "REMOVE.BG + एआय स्टुडिओ",
      localAiCutoutBadge: "एआय कटआउट + स्टुडिओ",
      studioEnhancedBadge: "एआय स्टुडिओ सुधारित",
      before: "पूर्वी",
      after: "नंतर",
      backdropTerracotta: "वॉर्म टेराकोटा",
      backdropLinen: "मिनिमल लिनेन",
      backdropDaylight: "नैसर्गिक सूर्यप्रकाश",
      viewSlider: "स्लायडर",
      viewSideBySide: "बाजूला-बाजूला",
      authenticityBadge: "हाताच्या विणकामाची पोत आणि नैसर्गिक सौंदर्य जपते",
    },
    fairPrice: {
      heading: "योग्य-किंमत सह-पायलट",
      recommendedFloorSuffix: "शिफारस केलेली किमान योग्य किंमत",
      fairUpliftSuffix: "योग्य वाढ",
      localPriceLabel: "स्थानिक बाजार / दलाल दर",
      kalasetuFloorLabel: "कलासेतू योग्य दर (साहित्य + मजुरी)",
      urbanBenchmarkLabel: "शहरी D2C आणि सणासुदीचा दर",
      materialsLabel: "साहित्य",
      perHourSuffix: "/तास",
      fairFloorLabel: "योग्य दर",
      seasonalTipPrefix: "हंगामी मागणी सल्ला",
      listenBtnPrefix: "माझ्या भाषेत ऐका",
      stopBtnPrefix: "आवाज थांबवा",
      ttsUnsupported: "या ब्राउझरमध्ये आवाज प्लेबॅक उपलब्ध नाही.",
      ttsUnavailable: "या डिव्हाइसवर या भाषेचा आवाज पॅक उपलब्ध नाही.",
      adjustHoursLabel: "श्रमाचे तास बदला",
      askingPriceLabel: "तुमची विक्री किंमत",
      belowFloorWarning: "योग्य मजुरीपेक्षा कमी — किमान ठेवा:",
      resetRecommended: "योग्य दर सेट करा",
      neuralTtsBadge: "जेमिनी न्यूरल आवाज",
      line1Label: "कच्चा माल + कारागीर मजुरी",
      line1SubPrefix: "प्रादेशिक योग्य मजुरी मानक",
      line2Label: "थेट शिपिंग व प्लॅटफॉर्म खर्च (8%)",
      line2Sub: "5% लॉजिस्टिक्स · 3% UPI व प्लॅटफॉर्म",
      line3Label: "कारागिराची थेट कमाई (92%)",
      line3VsMiddleman: "मध्यस्थांच्या दरापेक्षा",
      acceptFairPriceBtn: "योग्य किंमत स्वीकारा",
      fairPriceAcceptedBadge: "योग्य किंमत स्वीकारली",
    },
    ondcModal: {
      title: "ONDC बेकन कॅटलॉग JSON",
      subtitle: "ओपन नेटवर्क फॉर डिजिटल कॉमर्स v1.2.0 विक्रेता पेलोड",
      downloadBtn: ".json डाउनलोड करा",
      copyBtn: "ONDC JSON कॉपी करा",
      copiedBtn: "ONDC पेलोड कॉपी झाला",
    },
    shops: {
      eyebrow: "सर्व हस्तकला आणि दुकाने",
      headlineStart: "शोधा आणि खरेदी करा",
      headlineHighlight: "कारीगर कला",
      subtitle:
        "हस्तकला श्रेणी, किंमत किंवा गाव/राज्यानुसार शोधून थेट ऑर्डर करा.",
      searchPlaceholder:
        "हस्तकला, कारागीर/गट नाव, साहित्य किंवा राज्य शोधा...",
      clearSearch: "साफ करा",
      fairVerifiedOnly: "१००% अस्सल हाताने बनवलेले",
      priceAll: "सर्व दर",
      priceUnder1000: "₹१,००० खाली",
      price1000to2500: "₹१,००० – ₹२,५००",
      priceAbove2500: "₹२,५०० वरील",
      showingPrefix: "दाखवत आहे",
      showingSuffix: "हस्तनिर्मित उत्पादने",
      publishedToastTitle: "तुमची कला कलासेतू शॉप्सवर लाईव्ह झाली आहे!",
      publishedToastDesc:
        "खरेदीदार आता तुमचे उत्पादन पाहू शकतात आणि थेट ऑर्डर करू शकतात.",
      clearAll: "सर्व काढा",
      activeFiltersLabel: "सक्रिय फिल्टर:",
      tagChipSearchPrefix: "शोध:",
      tagChipCategoryPrefix: "श्रेणी:",
      tagChipPricePrefix: "किंमत:",
      tagChipTagPrefix: "टॅग:",
      quickTagHeading: "हस्तकला टॅग्स",
      sliderPrev: "मागील कलाकृती",
      sliderNext: "पुढील कलाकृती",
      sliderPause: "थांबवा",
      sliderResume: "सुरू करा",
      lowDataActivePill:
        "लो-डेटा मोड सक्रिय · हलके फोटो · ~1.8 MB डेटा बचत",
      trustTitle: "थेट ऑर्डर्स कसे काम करतात",
      trustPillars: [
        {
          title: "गावातून थेट पाठवणी",
          desc: "प्रमाणित ग्रामीण कार्यशाळा आणि महिला गटांकडून थेट पॅकिंग व रवाना.",
        },
        {
          title: "GI आणि योग्य मजुरी प्रमाणित",
          desc: "कच्चा माल आणि कारागिराच्या मेहनतीवर आधारित पारदर्शक योग्य किंमत.",
        },
        {
          title: "UPI व कॅश ऑन डिलिव्हरी",
          desc: "शून्य-शुल्क UPI, कार्ड किंवा COD पेमेंट आणि ४-टप्प्यांची लाईव्ह ट्रॅकिंग.",
        },
      ],
      categories: {
        all: "सर्व कला",
        terracotta: "टेराकोटा आणि मातीकाम",
        ceramics: "ग्लेझ्ड सिरॅमिक",
        handloom: "हातमाग आणि रेशीम",
        brass: "पितळ आणि ढोकरा",
        embroidery: "भरतकाम आणि पोटली",
        bamboo: "बांबू आणि वेत",
        folk: "लोककला",
      },
      badgeNew: "नवीन",
      badgeFairVerified: "अस्सल हस्तनिर्मित",
      visitShop: "दुकान पहा",
      placeOrder: "ऑर्डर करा",
      quickPreview: "झटपट पहा",
      noResultsTitle: "जुळणारी कलाकृती सापडली नाही",
      noResultsDesc: "शोध बदला किंवा दुसरी हस्तकला श्रेणी निवडा.",
      resetFilters: "फिल्टर रीसेट करा",
      drawerTitle: "प्रमाणित कारागीर दुकान",
      drawerStoryHeading: "कलेची परंपरा आणि गोष्ट",
      drawerMaterialsHeading: "अस्सल हस्तकला साहित्य",
      drawerWhatsappCta: "व्हॉट्सअ‍ॅपवर बोला",
      drawerFullPageCta: "पूर्ण स्टोअरफ्रंट पेज उघडा",
      drawerClose: "बंद करा",
      aiReviewHeading: "AI गुणवत्ता व योग्य किंमत आढावा",
    },
    fairPricingDrawer: {
      badgeAiDrafted: "AI ने ही यादी कशी तयार केली",
      aiDraftDescLive:
        "जेमिनी मल्टीमोडल कला ओळख आणि आवाज नोंदीवरून तयार तपशील.",
      aiDraftDescGrounded:
        "कलासेतू AI द्वारे ३० क्लस्टरच्या साहित्य आणि योग्य मजुरी माहितीवर आधारित.",
      payoutShareTitle: "कारागिराला मिळणारा अंदाजे वाटा",
      payoutDirectBadge: "थेट कारागीर गटाला",
      middlemanCompare: "मध्यस्थांमधील ~३८% च्या तुलनेत",
      rawMaterialLabel: "कच्चा माल अंदाज",
      craftLaborLabel: "हस्तकला मजुरी",
      recommendedFloorLabel: "योग्य किमान दर",
      urbanCompareLabel: "शहरी D2C तुलना",
      toggleBreakdownOpen: "योग्य दर सह-पायलट तपशील",
    },
    storefront: {
      backToBuyers: "खरेदीदार पेजवर जा",
      backToStudio: "स्टुडिओकडे परत जा",
      exploreShops: "दुकाने पहा",
      verifiedHeader: "प्रमाणित कलासेतू कारागीर स्टोअरफ्रंट",
      shareLink: "लिंक शेअर करा",
      copiedLink: "लिंक कॉपी झाली",
      loadingText: "प्रमाणित कारागीर स्टोअरफ्रंट लोड होत आहे...",
      notFoundTitle: "स्टोअरफ्रंट सापडले नाही",
      notFoundDesc:
        "ही यादी तात्पुरत्या डेमो स्टोरेजमधून निघून गेली असू शकते. ३० सेकंदांत नवीन स्टोअरफ्रंट बनवा.",
      createInStudio: "कलासेतू स्टुडिओमध्ये बनवा",
      handmadeBadge: "१००% हाताने बनवलेले अस्सल",
      photoWarm: "वॉर्म स्टुडिओ",
      photoWhite: "कॅटलॉग पांढरा",
      photoRaw: "मूळ फोटो",
      craftedByPrefix: "निर्माते:",
      directBadge: "थेट कारागिराच्या दुकानातून",
      heritageHeading: "कलेची परंपरा आणि गोष्ट",
      listenStory: "गोष्ट ऐका",
      stopAudio: "ऑडियो थांबवा",
      placeOrderCta: "ऑर्डर करा",
      whatsappCta: "व्हॉट्सअ‍ॅपवर विचारा",
      shippingFootnotePrefix: "थेट ग्रामीण कार्यशाळेतून · पाठवले जाईल:",
    },
    footer: {
      clusters: [
        "पोखरण टेराकोटा",
        "खुर्जा ग्लेझ्ड सिरॅमिक्स",
        "चंदेरी जरी रेशीम",
        "पोचमपल्ली इकत",
        "मुरादाबाद पितळ कला",
        "बाडमेर आरसा भरतकाम",
        "बरपेटा बांबू व वेत",
        "रघुराजपूर लोकचित्रकला",
      ],
      creditTitle: "कलासेतू AI",
      creditDesc:
        "Adaptics 2026 ओपन इनोव्हेशन हॅकाथॉन (ग्रामीण विकास आणि आर्थिक सक्षमीकरण) साठी निर्मित",
      diyaLink: "दिवे स्टोअरफ्रंट",
      sareeLink: "साडी स्टोअरफ्रंट",
      potliLink: "पोटली स्टोअरफ्रंट",
    },
  },
  ta: {
    nav: {
      brandMain: "கலாசேது",
      brandAi: "AI",
      eventBadge: "ADAPTICS 2026",
      tabStudio: "கைவினை ஸ்டுடியோ",
      tabStudioSub: "கிராமப்புற கலைஞர்களுக்கு",
      tabShops: "வாங்குபவர் சந்தை",
      tabShopsSub: "வாங்குபவர்களுக்கு",
      howItWorks: "எப்படி இயங்குகிறது",
      sampleStorefront: "மாதிரி கடை",
      languageLabel: "மொழி",
      ctaPrototype: "நேரடி டெமோ பார்",
      verifiedShopsCount: "கடைகள்",
      mode3dOn: "3D ஸ்டுடியோ",
      modeLowData: "குறைந்த டேட்டா",
      buyerLogin: "வாங்குபவர் உள்நுழைவு",
      buyerLabel: "வாங்குபவர்",
      sellerLogin: "விற்பனையாளர் உள்நுழைவு",
      sellerLabel: "கடை",
      editProfile: "திருத்து",
      logout: "வெளியேறு",
      login: "உள்நுழைக",
      myProfile: "சுயவிவரம் & ஆர்டர்கள்",
      openStudio: "கைவினை ஸ்டுடியோ திற",
      yourStore: "உங்கள் கடை",
      roleBuyer: "வாங்குபவர்",
      roleSeller: "விற்பனையாளர்",
      addAccountBtn: "கணக்கைச் சேர் அல்லது உள்நுழை",
      activeBadge: "செயலில்",
      sellerDemoLabel: "விற்பனையாளர் டெமோ",
      lowDataTooltipOn: "குறைந்த டேட்டா (~1.8 MB சேமிப்பு) · 3D காட்சிக்கு அணைக்கவும்",
      lowDataTooltipOff: "3D காட்சி செயலில் · ~1.8 MB சேமிக்க குறைந்த டேட்டாவை இயக்கவும்",
    },
    auth: {
      eyebrow: "ஒருங்கிணைந்த கணக்கு அணுகல் · வாங்குபவர் & விற்பனையாளர்",
      title: "கலாசேது AI-இல் உள்நுழையவும் அல்லது பதிவு செய்யவும்",
      subtitle:
        "உங்கள் வாங்குபவர் அல்லது விற்பனையாளர் கணக்கிற்கு மின்னஞ்சல் & கடவுச்சொல் மூலம் உள்நுழையுங்கள், அல்லது புதிய கணக்கைத் தொடங்குங்கள்.",
      tabSignIn: "உள்நுழைக",
      tabRegisterBuyer: "புதிய வாங்குபவராக பதிவு செய்க",
      tabRegisterSeller: "புதிய விற்பனையாளராக பதிவு செய்க",
      emailLabel: "மின்னஞ்சல் முகவரி",
      emailPlaceholder: "எ.கா. ananya@example.com",
      passwordLabel: "கடவுச்சொல்",
      passwordPlaceholder: "கடவுச்சொல்லை உள்ளிடவும் (குறைந்தது 4 எழுத்துகள்)",
      signInBtn: "உள்நுழைக",
      signInHint: "உங்கள் மின்னஞ்சல் வாங்குபவர் அல்லது விற்பனையாளர் கணக்கா என்பது தானாகக் கண்டறியப்படும்.",
      registerBuyerBtn: "புதிய வாங்குபவராக பதிவு செய்க",
      registerSellerBtn: "கடையைப் பதிவு செய்து ஸ்டுடியோ செல்லவும்",
      quickSwitchTitle: "விரைவு கணக்கு மாற்றம்",
      quickSwitchSubtitle:
        "இந்த உலாவியில் பதிவு செய்த அல்லது உள்நுழைந்த கணக்குகள் 1-கிளிக் மாற்றத்திற்காக இங்கே காட்டப்படும்.",
      quickSwitchEmpty:
        "சேமிக்கப்பட்ட கணக்குகள் இல்லை. ஒரு-கிளிக் மாற்றத்திற்கு இங்கே கணக்கைச் சேர்க்க பதிவு செய்யவும் அல்லது உள்நுழையவும்.",
      quickSwitchBtn: "மாற்று",
      quickSwitchRemoveAria: "சேமித்த கணக்கை அகற்று",
      errorInvalidCreds: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல். புதிய கணக்கைப் பதிவு செய்யவும்.",
      errorEmailExists: "இந்த மின்னஞ்சலில் ஏற்கனவே கணக்கு உள்ளது. உள்நுழையவும்.",
      errorEmailPasswordRequired: "சரியான மின்னஞ்சல் மற்றும் குறைந்தது 4 எழுத்து கடவுச்சொல்லை உள்ளிடவும்.",
      sellerGateTitle: "வெளியிட விற்பனையாளர் கணக்கு தேவை",
      sellerGateDesc:
        "யாரும் AI புகைப்பட ஸ்டுடியோ & நியாய விலை உதவியாளரை இலவசமாகச் சோதிக்கலாம்! சந்தையில் நேரடி கடையைச் சேர்க்க விற்பனையாளராகப் பதிவு செய்யவும்.",
      sellerGateRegisterBtn: "புதிய விற்பனையாளராக பதிவு செய்க",
      sellerGateSignInBtn: "விற்பனையாளர் கணக்கில் உள்நுழைக",
      sellerGateCloseBtn: "ஸ்டுடியோ முன்னோட்டத்தைத் தொடரவும்",
    },
    buyerProfile: {
      eyebrow: "வாங்குபவர் சுயவிவரம் & நேரடி ஆர்டர் கண்காணிப்பு",
      title: "என் கணக்கு & ஆர்டர் கண்காணிப்பு",
      subtitle:
        "உங்கள் டெலிவரி முகவரியைத் திருத்தி, கலைஞரின் பணிமனையிலிருந்து வீடு சேரும் வரை ஆர்டர்களைக் கண்காணிக்கவும்.",
      guardTitle: "வாங்குபவர் மட்டும் கணக்கு & ஆர்டர் கண்காணிப்பு",
      guardDesc:
        "ஆர்டர் வரலாறு மற்றும் டெலிவரி முகவரி வாங்குபவர் கணக்கிற்கு மட்டுமே தெரியும்.",
      guardLoginBtn: "வாங்குபவராக உள்நுழைக",
      detailsHeading: "சேமித்த டெலிவரி விவரங்கள்",
      emailReadonlyHint: "உங்கள் அனைத்து ஆர்டர்களுடன் இணைந்த மின்னஞ்சல்",
      saveChangesBtn: "மாற்றங்களைச் சேமி",
      savedToast: "வாங்குபவர் டெலிவரி விவரம் வெற்றிகரமாக புதுப்பிக்கப்பட்டது!",
      ordersHeading: "என் ஆர்டர்கள் & 4-படி கண்காணிப்பு காலவரிசை",
      ordersEmptyTitle: "இன்னும் ஆர்டர்கள் இல்லை",
      ordersEmptyDesc:
        "நேரடி கண்காணிப்பைக் காண எந்த கலைஞர் கடையிலிருந்தும் முதல் ஆர்டரை இடுங்கள்.",
      exploreCta: "கைவினை கடைகளைப் பார்",
      simulateNextBtn: "அடுத்த நிலையைக் காட்டு",
      orderDateLabel: "ஆர்டர் தேதி",
      trackingSteps: [
        "ஆர்டர் உறுதி செய்யப்பட்டது",
        "கலைஞர் தயாரிப்பு / பேக்கிங்",
        "இந்தியா போஸ்ட் மூலம் அனுப்பப்பட்டது",
        "டெலிவரி முடிந்தது",
      ],
    },
    dangerZone: {
      title: "அபாயப் பகுதி (Danger Zone)",
      buyerSectionDesc:
        "இந்த உலாவியிலிருந்து உங்கள் வாங்குபவர் சுயவிவரம், ஆர்டர் வரலாறு மற்றும் விரைவு மாற்றி பதிவை நிரந்தரமாக நீக்கவும்.",
      removeBuyerBtn: "பயனர் கணக்கை நீக்கு",
      buyerModalTitle: "வாங்குபவர் கணக்கை நீக்கவா?",
      buyerModalDesc:
        "உங்கள் வாங்குபவர் கணக்கு மற்றும் ஆர்டர் வரலாற்றை நிரந்தரமாக நீக்க விரும்புகிறீர்களா? இந்த செயலைத் திரும்பப் பெற முடியாது.",
      confirmRemoveBuyerBtn: "கணக்கு நீக்கத்தை உறுதிப்படுத்து",
      buyerRemovedToast: "உங்கள் கணக்கு நீக்கப்பட்டது",
      sellerSectionDesc:
        "வாங்குபவர் பட்டியலிலிருந்து உங்கள் கைவினைக் கடை, அனைத்து வெளியிட்ட கலைப்படைப்புகள் மற்றும் விற்பனையாளர் கணக்கை நிரந்தரமாக நீக்கவும்.",
      removeSellerBtn: "கடை & விற்பனையாளர் கணக்கை நீக்கு",
      sellerModalTitle: "கடை & விற்பனையாளர் கணக்கை நீக்கவா?",
      sellerModalDesc:
        "உங்கள் கடை, வெளியிடப்பட்ட அனைத்து கலைப்படைப்புகள் மற்றும் விற்பனையாளர் கணக்கை நிரந்தரமாக நீக்க விரும்புகிறீர்களா? இந்த செயலைத் திரும்பப் பெற முடியாது.",
      confirmRemoveSellerBtn: "கடை & கணக்கு நீக்கத்தை உறுதிப்படுத்து",
      sellerRemovedToast: "உங்கள் கடை மற்றும் விற்பனையாளர் கணக்கு நீக்கப்பட்டது",
      cancelBtn: "ரத்து செய்",
      dismissToastAria: "அறிவிப்பை மூடு",
    },
    yourStore: {
      eyebrow: "விற்பனையாளர் கடை முகப்பு · பகுப்பாய்வு",
      guardTitle: "விற்பனையாளர் கடை முகப்பு",
      guardDesc:
        "உங்கள் கைவினைப் பொருட்கள், விற்பனை வரைபடம் மற்றும் வாங்குபவர் ஆர்டர்களை நிர்வகிக்க விற்பனையாளர் கணக்கில் உள்நுழையவும்.",
      guardLoginBtn: "விற்பனையாளராக உள்நுழைக",
      guardRegisterBtn: "புதிய கடை பதிவு செய்க",
      verifiedSellerBadge: "சரிபார்க்கப்பட்ட விற்பனையாளர்",
      editShopBtn: "கடை விவரங்களைத் திருத்து",
      goToStudioBtn: "ஸ்டுடியோவிற்குச் செல்",
      outOfStockLabel: "கையிருப்பில் இல்லை",
      inStockLabel: "செயலில்",
      editModalTitle: "கடை விவரங்களைத் திருத்து",
      editModalSave: "மாற்றங்களைச் சேமி",
      editModalCancel: "ரத்து செய்",
      editSuccessToast: "கடை விவரங்கள் புதுப்பிக்கப்பட்டு சந்தையில் இணைக்கப்பட்டன!",
      locationLabel: "கிராமம் / நகரம் & மாநிலம்",
      locationPlaceholder: "எ.கா., புஜ், குஜராத்",
      analyticsHeading: "விற்பனை & செயல்திறன் ஸ்டுடியோ",
      timeframeWeek: "இந்த வாரம் (7D)",
      timeframeMonth: "இந்த மாதம் (30D)",
      timeframeYear: "இந்த ஆண்டு (12M)",
      kpiRevenueTitle: "மொத்த வருவாய் (₹)",
      kpiOrdersTitle: "மொத்த ஆர்டர்கள்",
      kpiViewsTitle: "கடை பார்வையாளர்கள் & வாங்குபவர்கள்",
      kpiHealthTitle: "விற்பனையாளர் நலம் / மதிப்பீடு",
      conversionLabel: "மாற்ற விகிதம்",
      fulfillmentLabel: "உரிய நேர அனுப்புதல்",
      ratingLabel: "மதிப்பீடு",
      vsPrevPeriod: "முந்தைய காலத்துடன் ஒப்பிடுகையில்",
      ordersTooltipSuffix: "ஆர்டர்கள்",
      revenueTooltipLabel: "வருவாய்",
      insightsPrefix: "கடை நுண்ணறிவு:",
      insightsAwaitingSuffix: "புதிய ஆர்டர்கள் அனுப்பத் தயாராக உள்ளன",
      insightsUpPrefix: "உங்கள் விற்பனை உயர்ந்துள்ளது",
      insightsTopItemSuffix: "உங்கள் சிறந்த விற்பனைப் பொருள்",
      itemsHeading: "விற்பனைக்கான கடைப் பொருட்கள்",
      statusActive: "செயலில்",
      statusOutOfStock: "கையிருப்பில் இல்லை",
      toggleOutOfStock: "கையிருப்பு இல்லை என மாற்று",
      toggleInStock: "கையிருப்பில் உள்ளது என மாற்று",
      quickEditPrice: "விலை திருத்து",
      savePrice: "சேமி",
      removeItem: "பொருளை நீக்கு",
      emptyItemsTitle: "உங்கள் கடையில் இன்னும் பொருட்கள் இல்லை",
      emptyItemsDesc:
        "உங்கள் முதல் கைவினைப் பொருளை வெளியிட கைவினை ஸ்டுடியோவிற்குச் செல்லவும்.",
      publishFirstBtn: "முதல் கலைப்படைப்பை வெளியிடு",
      ordersHeading: "பெறப்பட்ட ஆர்டர்கள்",
      tabPending: "புதிய / நிலுவை ஆர்டர்கள்",
      tabCompleted: "முடிந்த ஆர்டர்கள்",
      tabAll: "அனைத்து ஆர்டர்கள்",
      emptyOrdersTitle: "இந்தப் பிரிவில் ஆர்டர்கள் இல்லை",
      emptyOrdersDesc: "வாங்குபவர் ஆர்டர்கள் இங்கே உடனடியாகத் தோன்றும்.",
      buyerLabel: "வாங்குபவர்",
      qtyLabel: "எண்ணிக்கை",
      markShippedBtn: "அனுப்பப்பட்டது எனக் குறி",
      markCompletedBtn: "நிறைவடைந்தது எனக் குறி",
      orderStatusLabels: ["ஆர்டர் பதிவு", "பேக்கிங்", "அனுப்பப்பட்டது", "டெலிவரி ஆனது"],
      deleteStoreBtn: "கடை & விற்பனையாளர் கணக்கை நீக்கு",
      payoutSettlementBadge: "UPI / SHG நேரடி பணம் · 2 நாட்களில் வங்கிப் பணம்",
      artisanPayoutSub: "92% நேரடியாக SHG-க்கு · இடைத்தரகர் இல்லை",
      pendingLabel: "நிலுவை",
      completedLabel: "முடிந்தது",
      tooltipVsPrev: "முந்தைய காலத்துடன்",
      tooltipNoPrev: "தொடக்க நிலை",
      actionOptimizePrice: "விலையை மேம்படுத்து",
      actionOptimizedToast: "கோ-பைலட் நியாய விலை கடை & சந்தையில் பயன்படுத்தப்பட்டது!",
      actionRestockHint: "பண்டிகை தேவைக்காக கையிருப்பு இல்லாத பொருட்களை நிரப்பவும்.",
      actionBundleHint: "சிறந்த படைப்பை பண்டிகை தொகுப்பாக வழங்கி ஆர்டர் மதிப்பை உயர்த்தவும்.",
      fairPriceCheckBtn: "நியாய விலை சோதனை",
      priceHealthFair: "நியாய விலை சரிபார்க்கப்பட்டது",
      priceHealthMarginSuffix: "இடைத்தரகர் விலையுடன் ஒப்பிடுகையில்",
      priceHealthBoost: "நியாய விலையை விடக் குறைவு",
      aiSuggestedRangeLabel: "AI நியாய விலை வரம்பு",
      rawVsLaborLabel: "மூலப்பொருள் vs SHG உழைப்பு",
      netPayoutPerSaleLabel: "விற்பனை நிகர வருமானம் (92%)",
      applyCoPilotPriceBtn: "கோ-பைலட் விலையைப் பயன்படுத்து",
      simulateOrderBtn: "மாதிரி ஆர்டர் சேர்",
      simulateOrderToast: "புதிய மாதிரி வாங்குபவர் ஆர்டர் நிலுவையில் சேர்க்கப்பட்டது!",
      pauseStoreBtn: "கடையை தற்காலிக நிறுத்து",
      resumeStoreBtn: "கடையை மீண்டும் தொடங்கு",
      pausedBadge: "கடை நிறுத்தப்பட்டது",
      pausedBannerTitle: "உங்கள் கடை தற்காலிகமாக நிறுத்தப்பட்டுள்ளது",
      pausedBannerDesc:
        "வாங்குபவர் பட்டியலில் இருந்து பொருட்கள் மறைக்கப்பட்டுள்ளன; ஆர்டர்கள் அனைத்தும் பாதுகாப்பாக உள்ளன.",
      storePausedToast: "கடை நிறுத்தப்பட்டது — மீண்டும் தொடங்கும் வரை மறைந்திருக்கும்.",
      storeResumedToast: "கடை மீண்டும் வாங்குபவர்களுக்குத் தெரிகிறது!",
      typeToConfirmLabel: "நிரந்தரமாக நீக்க கடையின் சரியான பெயரை தட்டச்சு செய்க",
      typeToConfirmPlaceholder: "கடையின் பெயரை உள்ளிடவும்",
      payoutFeeBreakdown: "5% போக்குவரத்து · 3% UPI & தளப் பராமரிப்பு",
      voiceListenBtn: "கேள்",
      voiceStopBtn: "இயங்குகிறது... / நிறுத்து",
      voiceUnsupportedToast: "இந்த உலாவியில் குரல் இயக்கம் கிடைக்கவில்லை.",
      priceUpdatedToastPrefix: "விலை புதுப்பிக்கப்பட்டது:",
      priceUpdatedToastSuffix: "· மதிப்பிடப்பட்ட +14% ஆர்டர் மதிப்பு",
      packagingShippingLabel: "பேக்கிங் & நேரடி அனுப்புதல் (8%)",
      middlemanPayoutLabel: "வழக்கமான இடைத்தரகர் வருமானம்",
      recommendedFairPriceLabel: "பரிந்துரைக்கப்பட்ட நியாய விலை",
      extraEarningsLabel: "இடைத்தரகரை விட கூடுதல் வருமானம்",
      themeLightAria: "வெளிப்புற வெளிச்சப் பயன்முறைக்கு மாறு",
      themeDarkAria: "இருண்ட ஸ்டுடியோ பயன்முறைக்கு மாறு",
      hoursShortLabel: "மணி",
      fairWageLabel: "நியாய கூலி",
    },
    switcher: {
      eyebrow: "இரு-முறை டிஜிட்டல் சந்தை",
      studioTitle: "கைவினை ஸ்டுடியோ",
      studioDesc: "டைப்பிங் இல்லாத AI கடை மற்றும் நியாய விலை உதவியாளர்",
      shopsTitle: "கடைகள் & கலைப்பொருட்கள்",
      shopsDesc: "சரிபார்க்கப்பட்ட கிராமப்புற கடைகளில் நேரடியாக ஆர்டர் செய்யுங்கள்",
      liveCountSuffix: "சரிபார்க்கப்பட்ட கடைகள்",
    },
    sliders: {
      heroEyebrow: "கிராமப்புற இந்தியாவிலிருந்து நேரடியாக · 3D கைவினை சந்தை",
      heroHeadlineStart: "உண்மையான கையால் செய்யப்பட்ட",
      heroHeadlineAccent: "கலைகளைக் கண்டறியுங்கள்",
      heroSubtitle:
        "இந்தியா முழுவதிலுமிருந்து நேரடி கைவினைப் பொருட்களையும் கிராமப்புற கடைகளையும் பார்வையிடுங்கள். நிறுத்த ஹோவர் செய்து நேரடியாக ஆர்டர் செய்யுங்கள்.",
      verticalTitle: "நேரடி கைவினைப் படைப்புகள்",
      verticalSubtitle: "தானாக நகரும் செங்குத்து காட்சி · நிறுத்த ஹோவர் செய்யவும்",
      shopsTitle: "சரிபார்க்கப்பட்ட கலைஞர் கடைகள்",
      shopsSubtitle: "கடைகள் ஸ்லைடர் · பார்க்க கிளிக் செய்யவும்",
      pauseHint: "ஹோவரில் நிறுத்தப்பட்டது",
      placeOrder: "ஆர்டர் செய்",
      viewArtwork: "விவரம் பார்",
      visitShop: "கடைக்குச் செல்",
      customStoreBadge: "புதிய கலைஞர் கடை",
      workplacePhotoLabel: "பணிமனை படம்",
      workPiecesLabel: "சிறப்பு கலைப்பொருட்கள்",
      aadhaarVerifiedBadge: "ஆதார் சரிபார்க்கப்பட்ட கலைஞர்",
      materialSpecialtyLabel: "முக்கிய கைவினைப் பொருள்",
      artworksCountSuffix: "படைப்புகள்",
      storeArtworksHeading: "இந்தக் கடையின் கையால் செய்யப்பட்ட படைப்புகள்",
      heroValueProp: "AI நியாய விலை சரிபார்க்கப்பட்டது · தட்டச்சு இல்லா உள்ளூர் கடை · 92% நேரடியாக SHG-க்கு",
      lowDataTradeoffHint: "குறைந்த டேட்டா (~1.8 MB சேமிப்பு) · 3D காட்சிக்கு அணைக்கவும்",
    },
    sellerLogin: {
      eyebrow: "விற்பனையாளர் பதிவு · கடை உருவாக்கு",
      title: "உங்கள் கைவினைக் கடையைப் பதிவு செய்யுங்கள்",
      subtitle:
        "கடைப் படங்கள், ஆதார் சரிபார்ப்பு மற்றும் UPI ஐடியுடன் உங்கள் கடையை உருவாக்கி, நேரடியாக AI ஸ்டுடியோவிற்குச் செல்லுங்கள்.",
      fullNameLabel: "கலைஞர் முழுப் பெயர்",
      fullNamePlaceholder: "எ.கா: கமலா தேவி பிரஜாபதி",
      storeNameLabel: "கடை / குழுவின் பெயர்",
      storeNamePlaceholder: "எ.கா: பாங்குரா சுடுமண் ஸ்டுடியோ",
      workPieceNameLabel: "முதன்மை கலைப்பொருள் / சிறப்பு",
      workPieceNamePlaceholder: "எ.கா: கைவண்ண சுடுமண் அகல் விளக்குகள்",
      shopPhotoLabel: "1. கடையின் புகைப்படம்",
      workplacePhotoLabel: "2. பணிமனையின் புகைப்படம்",
      workPiecesPhotoLabel: "3. கலைப்பொருட்களின் படங்கள் (பல)",
      uploadTap: "படம் பதிவேற்று",
      uploadMultiTap: "படைப்புப் படங்களைத் தேர்ந்தெடு",
      filesSelectedSuffix: "படங்கள் தயார்",
      aadhaarLabel: "ஆதார் எண் (12 இலக்கங்கள்)",
      aadhaarPlaceholder: "XXXX XXXX 1234",
      aadhaarHint: "தனியுரிமைக்காக தானாகவே மறைக்கப்படும்.",
      phoneLabel: "தொலைபேசி / வாட்ஸ்அப் எண்",
      phonePlaceholder: "10 இலக்க எண் எ.கா. 9876543210",
      upiLabel: "UPI ஐடி (நேரடி பணம் பெற)",
      upiPlaceholder: "எ.கா: kamladevi@upi",
      submitBtn: "கடையை உருவாக்கி தொடரவும்",
      goToStudioBtn: "கைவினை ஸ்டுடியோவிற்குச் செல்",
      validationRequired:
        "தயவுசெய்து முழுப் பெயர், கடைப் பெயர், கலைப்பொருள், தொலைபேசி எண் மற்றும் UPI ஐடியை நிரப்பவும்.",
      validationAadhaar: "சரியான 12-இலக்க ஆதார் எண்ணை உள்ளிடவும்.",
      validationPhotos:
        "கடைப் படம், பணிமனைப் படம் மற்றும் குறைந்தபட்சம் ஒரு கலைப்பொருள் படத்தைப் பதிவேற்றவும்.",
      cityLabel: "நகரம் / கிராமம் / ஊர்",
      cityPlaceholder: "உங்கள் நகரம் அல்லது கிராமத்தை உள்ளிடவும்",
      stateLabel: "மாநிலம் / யூனியன் பிரதேசம்",
      statePlaceholder: "மாநிலத்தைத் தேர்ந்தெடுக்கவும்",
      validationLocation:
        "பதிவு செய்வதற்கு முன் உங்கள் நகரம்/கிராமம் மற்றும் மாநிலத்தைத் தேர்ந்தெடுக்கவும்.",
    },
    buyerLogin: {
      eyebrow: "வாங்குபவர் சுயவிவரம் · விரைவு செக்அவுட்",
      title: "வாங்குபவர் உள்நுழைவு & டெலிவரி முகவரி",
      subtitle:
        "உங்கள் முகவரியை ஒருமுறை சேமித்தால் போதும்; ஒவ்வொரு ஆர்டரிலும் விவரங்கள் தானாக நிரப்பப்படும்.",
      fullNameLabel: "முழுப் பெயர்",
      fullNamePlaceholder: "எ.கா: அனன்யா சர்மா",
      phoneLabel: "தொலைபேசி எண்",
      phonePlaceholder: "10 இலக்க எண் எ.கா. 9811223344",
      addressLabel: "முழு டெலிவரி முகவரி",
      addressPlaceholder: "வீடு / எண், தெரு, நகரம், பின் கோடு",
      stateLabel: "மாநிலம் / யூனியன் பிரதேசம்",
      statePlaceholder: "மாநிலத்தைத் தேர்ந்தெடுக்கவும்",
      submitBtn: "சேமித்து ஷாப்பிங் தொடரவும்",
      validationRequired:
        "தயவுசெய்து பெயர், 10-இலக்க எண், முகவரி மற்றும் மாநிலத்தை நிரப்பவும்.",
    },
    placeOrder: {
      eyebrow: "நேரடி கலைஞர் செக்அவுட்",
      title: "உங்கள் ஆர்டரை உறுதி செய்யுங்கள்",
      subtitle:
        "தேர்ந்தெடுத்த கலைப்பொருளைச் சரிபார்த்து, டெலிவரி முகவரியை மாற்றவோ உறுதிப்படுத்தவோ செய்து கட்டண முறையைத் தேர்ந்தெடுக்கவும்.",
      backToBuyers: "வாங்குபவர் பக்கத்திற்குத் திரும்பு",
      summaryTitle: "ஆர்டர் சுருக்கம்",
      quantityLabel: "எண்ணிக்கை",
      unitPriceLabel: "ஒரு பொருள் விலை",
      totalLabel: "மொத்தத் தொகை",
      deliveryTitle: "வாடிக்கையாளர் டெலிவரி விவரங்கள்",
      prefilledBadge: "வாங்குபவர் சுயவிவரத்திலிருந்து நிரப்பப்பட்டது",
      editableHint: "உறுதி செய்வதற்கு முன் அனைத்து விவரங்களையும் இங்கேயே திருத்தலாம்.",
      fullNameLabel: "முழுப் பெயர்",
      phoneLabel: "தொலைபேசி எண்",
      addressLabel: "முழு டெலிவரி முகவரி",
      stateLabel: "மாநிலம் / யூனியன் பிரதேசம்",
      statePlaceholder: "மாநிலத்தைத் தேர்ந்தெடுக்கவும்",
      paymentTitle: "கட்டண முறையைத் தேர்ந்தெடுக்கவும்",
      paymentUpiTitle: "UPI (GPay / PhonePe / Paytm)",
      paymentUpiDesc: "உறுதிப்படுத்திய பின் உடனடி கட்டணம்",
      paymentCodTitle: "டெலிவரிக்குப் பின் பணம் (COD)",
      paymentCodDesc: "பொருள் கைக்கு வந்ததும் பணம் செலுத்துங்கள்",
      paymentCardTitle: "டெபிட் / கிரெடிட் கார்டு / நெட்பேங்கிங்",
      paymentCardDesc: "பாதுகாப்பான கார்டு & வங்கிப் பரிவர்த்தனை",
      confirmBtn: "ஆர்டரை உறுதி செய்",
      validationRequired:
        "தயவுசெய்து பெயர், தொலைபேசி எண், முழு முகவரி மற்றும் மாநிலத்தை உள்ளிடவும்.",
      confirmedBadge: "ஆர்டர் உறுதி செய்யப்பட்டது",
      confirmedTitle: "நன்றி! உங்கள் ஆர்டர் உறுதி செய்யப்பட்டது",
      confirmedSubtitle:
        "உங்கள் கைவினை ஆர்டர் நேரடியாக கலைஞர் குழுவிடம் பதிவு செய்யப்பட்டுள்ளது.",
      orderIdLabel: "ஆர்டர் ஐடி",
      deliverToLabel: "டெலிவரி முகவரி",
      paymentUsedLabel: "கட்டண முறை",
      returnToBuyers: "வாங்குபவர் பக்கத்திற்குத் திரும்பு",
      viewStorefront: "கடைப் பக்கத்தைப் பார்",
      guestPromptTitle: "ஆர்டரைப் பாதுகாக்க வாங்குபவர் மின்னஞ்சலில் உள்நுழையவும்",
      guestPromptDesc:
        "நேரடி ஆர்டர் கண்காணிப்பிற்காக மின்னஞ்சல் & கடவுச்சொல் மூலம் உள்நுழையவும் அல்லது சேமிக்கப்பட்ட வாங்குபவர் கணக்கிற்கு மாறவும்.",
      guestLoginBtn: "வாங்குபவர் உள்நுழைவு / பதிவு திற",
      guestOrDemoLabel: "அல்லது சேமிக்கப்பட்ட வாங்குபவர் கணக்கிற்கு மாறவும்:",
      duplicateGuardNote: "நகல் ஆர்டர் மற்றும் இரட்டை கிளிக் பாதுகாப்பு செயலில் உள்ளது",
      trackOrdersBtn: "என் சுயவிவரத்தில் நேரடியாகக் கண்காணி",
    },
    hero: {
      eyebrow: "தாய்மொழி AI விற்பனைக்கடை மற்றும் நியாய விலை உதவியாளர்",
      headlinePrefix: "கலாசேது",
      headlineAccent: "AI",
      subtitle:
        "இந்தியாவின் 70 லட்சம் கிராமப்புற கைவினைஞர்களுக்கு அதிகாரம்—ஒரு ஸ்மார்ட்போன் புகைப்படம் மற்றும் 20 விநாடி குரல் குறிப்பிலிருந்து 30 விநாடிகளில் ஸ்டுடியோ விற்பனைக்கடையையும் நியாயமான கூலி விலையையும் பெறுங்கள்.",
      languagePrompt: "குரல் மற்றும் முழு தள மொழியைத் தேர்ந்தெடுக்கவும்",
      ctaPrimary: "நேரடி டெமோ பார்",
      ctaSecondary: "கலைஞர் கடைகளைப் பார்",
      stats: [
        { value: "70L+ கலைஞர்கள்", label: "64% மகளிர் சுயஉதவிக் குழுக்கள்" },
        { value: "டைப்பிங் இல்லை", label: "குரல் + கேமரா முதன்மை" },
        { value: "2.5× வருமானம்", label: "நியாய உழைப்பு குறைந்தபட்ச விலை" },
        { value: "30 கைவினைகள்", label: "தொகுப்பு விலை வழிகாட்டி" },
      ],
    },
    story: {
      eyebrow: "கலாசேது எவ்வாறு செயல்படுகிறது",
      headlineStart: "கிராமத்து முற்றத்திலிருந்து",
      headlineHighlight: "நேரடி தேசிய சந்தைக்கு",
      subtitle:
        "கீழே ஸ்க்ரோல் செய்யவும்—சுடுமண், பித்தளை, பட்டு மற்றும் மண்டலா வடிவங்களுடன் கிராமப்புற விற்பனையாளர்களுக்கான 3 எளிய படிகளைப் பாருங்கள்.",
      cards: [
        {
          step: "1. புகைப்படம் & குரல்",
          title: "1 புகைப்படம் + 20 விநாடி குரல்",
          description:
            "கைவினைஞர்கள் ஒரு புகைப்படம் எடுத்து தமிழ், இந்தி, வங்காளம், மராத்தி அல்லது ஆங்கிலத்தில் பேசினால் போதும்—படிவமோ டைப்பிங்கோ இல்லை.",
          badge: "பூஜ்ஜிய டிஜிட்டல் சிரமம்",
        },
        {
          step: "2. AI ஸ்டுடியோ & நியாய விலை",
          title: "ஸ்டுடியோ ஒளி + உழைப்பு கணக்கு",
          description:
            "ஜெமினி AI சுத்தமான பின்னணி புகைப்படம், கைவினைப் பாரம்பரியக் கதை மற்றும் 30 தொகுப்புகளின் அடிப்படையில் நியாய விலையைக் கணக்கிடுகிறது.",
          badge: "2.5x லாப உயர்வு",
        },
        {
          step: "3. ஒரே தட்டில் வெளியீடு",
          title: "கடைகள், வாட்ஸ்அப் & ONDC",
          description:
            "உடனடியாக கலாசேது கடைகளில் வெளியிடவும், கடை இணைப்பைத் திறக்கவும், வாட்ஸ்அப்பில் பகிரவும் அல்லது ONDC JSON பதிவிறக்கவும்.",
          badge: "30 விநாடிகளுக்குள் தயார்",
        },
      ],
    },
    studio: {
      eyebrow: "டைப்பிங் இல்லாத கைவினைஞர் பணியிடம்",
      headlineStart: "படம் எடு, பேசு, வெளியிடு",
      headlineHighlight: "30 விநாடிகளில்",
      subtitle:
        "உங்கள் கைவினைப் பொருளின் புகைப்படத்தைப் பதிவேற்றவும் அல்லது கீழே உள்ள மாதிரிப் பொருட்களைத் தேர்ந்தெடுக்கவும். API சாவி இல்லாமலும் டெமோ முறையில் இயங்கும்.",
      sampleTitle: "மாதிரி கைவினையை முயற்சிக்கவும் (1-கிளிக் டெமோ)",
      artisanLangTitle: "கலைஞர் மொழி",
      samples: {
        "sample-kutchi-shawl": {
          label: "கட்சி காலா-பருத்தி சால்வை",
          subtitle: "புஜோடி கைத்தறி நெசவு · கட்ச்",
        },
        "sample-terracotta-diya": {
          label: "சுடுமண் அகல் விளக்கு தொகுப்பு",
          subtitle: "12 கைவண்ண விளக்குகள் · போக்ரான் தொகுப்பு",
        },
        "sample-handloom-saree": {
          label: "கைத்தறி பருத்தி சேலை",
          subtitle: "குழித்தறி ஜாம்தானி நெசவு · புலியா தொகுப்பு",
        },
        "sample-embroidered-potli": {
          label: "எம்பிராய்டரி பொட்லி பை",
          subtitle: "கண்ணாடி & ஜரிகை பட்டு பை · கட்ச் தொகுப்பு",
        },
      },
      step1Title: "1. கைவினைப் படத்தை எடுக்கவும் / பதிவேற்றவும்",
      badgeSampleReady: "மாதிரிப் படம் தயார்",
      badgeRuralCompressed: "குறைந்த டேட்டாவிற்காக சுருக்கப்பட்டது",
      badgeImageReady: "படம் தயார்",
      changePhoto: "படத்தை மாற்று",
      uploadTap: "புகைப்படம் எடுக்க அல்லது பதிவேற்ற தட்டவும்",
      uploadSub: "கிராமப்புற மொபைல் இணையத்திற்காக தானாக அளவு குறைக்கப்படும்",
      localCutoutToggle: "உலாவி AI பின்னணி நீக்கம் (இலவச ஸ்டுடியோ)",
      step2Title: "2. உங்கள் கைவினைப் பற்றிப் பேசுங்கள்",
      voiceNoteLength: "15–30 விநாடி குரல் குறிப்பு",
      recordingPrefix: "பதிவு செய்யப்படுகிறது...",
      recordingHint:
        "நீங்கள் செய்த பொருள், மூலப்பொருட்கள், எடுத்த மணி நேரம் மற்றும் உள்ளூர் விலையைக் கூறுங்கள்.",
      voiceRecordedPrefix: "குரல் குறிப்பு பதிவு செய்யப்பட்டது",
      deleteAudio: "நீக்கு",
      tapMicPrefix: "பேச மைக்கைத் தட்டவும்",
      voiceExample:
        'உதாரணம்: "நான் 4.5 மணி நேரத்தில் ஆற்று களிமண்ணால் 12 விளக்குகள் செய்து உள்ளூரில் ₹220-க்கு விற்கிறேன்."',
      micUnavailable:
        "இந்த உலாவியில் மைக்ரோஃபோன் இல்லை. கீழே உள்ள குறிப்புப் பெட்டியைப் பயன்படுத்தவும்.",
      micDenied:
        "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. கீழே உள்ள பெட்டியில் விவரங்களைத் தட்டச்சு செய்யலாம்.",
      textNoteLabel:
        "குரல் உரை / விருப்பக் குறிப்பு (மைக் அல்லது மாதிரியில் டைப்பிங் தேவையில்லை)",
      textNotePlaceholder:
        "விருப்பம்: பொருட்கள், உழைப்பு நேரம் மற்றும் உள்ளூர் விலையை எழுதவும்...",
      artisanNameLabel: "கலைஞர் / சுயஉதவிக் குழு பெயர் (விருப்பம்)",
      artisanNamePlaceholder: "எ.கா: கமலா தேவி பிரஜாபதி (மகளிர் குழு)",
      whatsappLabel: "கலைஞர் வாட்ஸ்அப் எண் (நேரடி ஆர்டர்களுக்கு)",
      whatsappPlaceholder: "10 இலக்க எண் எ.கா. 9876543210",
      upiLabel: "UPI ஐடி (விருப்பம், நேரடி பணம் பெற)",
      upiPlaceholder: "எ.கா. kamladevi@okaxis",
      voiceHeardLabel: "AI கேட்ட / படித்த விவரம்",
      errorNoPhoto:
        "தயவுசெய்து ஒரு கைவினைப் படத்தைப் பதிவேற்றவும் அல்லது மாதிரியைத் தேர்ந்தெடுக்கவும்.",
      errorInvalidFile: "JPG, PNG அல்லது WebP படத்தை மட்டும் பதிவேற்றவும்.",
      errorReadImage: "படத்தைப் படிக்க முடியவில்லை. வேறு படத்தை முயற்சிக்கவும்.",
      errorGenerate: "கடை உருவாக்குவதில் சிக்கல். மீண்டும் முயற்சிக்கவும்.",
      ctaGenerate: "என் கடையை உருவாக்கு",
      progressStages: [
        "குரல் குறிப்பைக் கேட்டு கைவினையை அறிகிறது...",
        "பின்னணியை நீக்கி ஸ்டுடியோ ஒளியைச் சீராக்குகிறது...",
        "நியாயமான உழைப்பு விலையைக் கணக்கிடுகிறது...",
      ],
      modeLiveGemini: "ஜெமினி 4 ஹைட்ரஜன் · நேரடி மல்டிமோடல் AI",
      modeDemoGrounded: "டெமோ முறை · சரிபார்க்கப்பட்ட கைவினை தரவு",
      clusterPrefix: "தொகுப்பு",
      regenerate: "மீண்டும் உருவாக்கு",
      listingTitle: "பன்மொழி வாங்குபவர் பட்டியல்",
      listingSubtitle:
        "தானாக மொழிபெயர்க்கப்பட்ட தலைப்பு, பாரம்பரியக் கதை மற்றும் SEO குறிச்சொற்கள்",
      tabEnglish: "English",
      tabHindi: "हिन्दी (Hindi)",
      publishHeading: "ஒரே தட்டில் வெளியீடு & பகிர்வு",
      publishSubheading:
        "கலாசேது கடைகளில் வெளியிடவும், வாங்குபவர் பக்கத்தைத் திறக்கவும் அல்லது வாட்ஸ்அப் & ONDC-க்கு அனுப்பவும்",
      copyLink: "கடை இணைப்பை நகலெடு",
      copiedLink: "இணைப்பு நகலெடுக்கப்பட்டது!",
      btnPublishShops: "கலாசேது கடைகளில் வெளியிடு",
      btnPublishedShops: "வெளியிடப்பட்டது! கடைகளைத் திற",
      btnViewInShops: "கடைகள் தாவலைத் திற",
      btnOpenStorefront: "பொது கடையைத் திற",
      btnShareWhatsapp: "வாட்ஸ்அப்பில் பகிர்",
      btnExportOndc: "ONDC JSON ஏற்றுமதி",
      publishingAsPrefix: "வெளியிடப்படுவது:",
      previewPublishingPrefix: "முன்னோட்ட முறை · டெமோ:",
      shgVerifiedBadge: "SHG சரிபார்க்கப்பட்டது",
      tryKutchiShawlBtn: "மாதிரி கைவினை (கட்சி சால்வை)",
      speechListeningLive: "நேரடி குரல் எழுத்து மாற்றம் செயலில்...",
      speechLiveFallback: "ஆடியோ பதிவு காப்பு — கீழே திருத்தலாம்.",
      careInstructionsTitle: "பராமரிப்பு வழிமுறைகள்",
      smartTagsTitle: "ஸ்மார்ட் தானியங்கி குறிச்சொற்கள்",
      giTagEligibleBadge: "GI-குறிச்சொல் தகுதி",
      clusterTagLabel: "தொகுப்பு",
      techniqueTagLabel: "நுட்பம்",
      materialTagLabel: "பொருள்",
      publishToMarketplaceBtn: "சந்தையில் வெளியிடவும்",
      liveSuccessTitle: "கலாசேது AI-இல் நேரலையில் உள்ளது!",
      liveSuccessSubtitle: "உங்கள் படைப்பு இப்போது சந்தை மற்றும் உங்கள் கடையில் உள்ளது.",
      viewInYourStoreBtn: "உங்கள் கடையில் காண்க →",
      shareWhatsappBtn: "WhatsApp-இல் பகிரவும்",
      exploreMarketplaceBtn: "சந்தையில் காண்க →",
    },
    slider: {
      heading: "AI புகைப்பட ஸ்டுடியோ",
      whiteCatalog: "வெள்ளை கேட்டலாக் பின்னணி",
      warmStudio: "வார்ம் ஸ்டுடியோ பின்னணி",
      rawBadge: "அசல் போன் படம்",
      removeBgBadge: "REMOVE.BG + AI ஸ்டுடியோ",
      localAiCutoutBadge: "AI கட்-அவுட் + ஸ்டுடியோ",
      studioEnhancedBadge: "AI ஸ்டுடியோ மேம்படுத்தல்",
      before: "முன்பு",
      after: "பின்பு",
      backdropTerracotta: "சூடான டெரகோட்டா",
      backdropLinen: "மென்மையான லினன்",
      backdropDaylight: "இயற்கை பகல் ஒளி",
      viewSlider: "ஸ்லைடர்",
      viewSideBySide: "பக்கவாட்டு",
      authenticityBadge: "கைத்தறி அமைப்பு மற்றும் இயற்கை தன்மையைப் பாதுகாக்கிறது",
    },
    fairPrice: {
      heading: "நியாய விலை உதவியாளர்",
      recommendedFloorSuffix: "பரிந்துரைக்கப்பட்ட குறைந்தபட்ச நியாய விலை",
      fairUpliftSuffix: "நியாய உயர்வு",
      localPriceLabel: "உள்ளூர் சந்தை / இடைத்தரகர் விலை",
      kalasetuFloorLabel: "கலாசேது நியாய விலை (பொருட்கள் + உழைப்பு)",
      urbanBenchmarkLabel: "நகர்ப்புற D2C மற்றும் பண்டிகை விலை",
      materialsLabel: "மூலப்பொருட்கள்",
      perHourSuffix: "/மணி",
      fairFloorLabel: "நியாய விலை",
      seasonalTipPrefix: "பருவகால தேவை குறிப்பு",
      listenBtnPrefix: "என் மொழியில் கேள்",
      stopBtnPrefix: "குரலை நிறுத்து",
      ttsUnsupported: "இந்த உலாவியில் குரல் இயக்கம் ஆதரிக்கப்படவில்லை.",
      ttsUnavailable: "இந்த சாதனத்தில் இந்த மொழி குரல் தொகுப்பு இல்லை.",
      adjustHoursLabel: "உழைப்பு நேரத்தை மாற்று",
      askingPriceLabel: "உங்கள் விற்பனை விலை",
      belowFloorWarning: "நியாயக் கூலியை விட குறைவு — குறைந்தபட்சம்:",
      resetRecommended: "நியாய விலை மீட்டமை",
      neuralTtsBadge: "ஜெமினி குரல்",
      line1Label: "மூலப்பொருட்கள் + கலைஞர் உழைப்பு",
      line1SubPrefix: "உள்ளூர் நியாய கூலி அளவுகோல்",
      line2Label: "நேரடி கப்பல் & தளம் (8%)",
      line2Sub: "5% தளவாடங்கள் · 3% UPI & தளம்",
      line3Label: "கலைஞர் நேரடி வருமானம் (92%)",
      line3VsMiddleman: "இடைத்தரகர் விலையை விட",
      acceptFairPriceBtn: "நியாய விலையை ஏற்கவும்",
      fairPriceAcceptedBadge: "நியாய விலை ஏற்கப்பட்டது",
    },
    ondcModal: {
      title: "ONDC பெக்ன் கேட்டலாக் JSON",
      subtitle: "ஓபன் நெட்வொர்க் ஃபார் டிஜிட்டல் காமர்ஸ் v1.2.0 தரவு",
      downloadBtn: ".json பதிவிறக்கு",
      copyBtn: "ONDC JSON நகலெடு",
      copiedBtn: "ONDC தரவு நகலெடுக்கப்பட்டது",
    },
    shops: {
      eyebrow: "அனைத்து கைவினைகள் & கடைகள்",
      headlineStart: "தேடுங்கள் & ஆர்டர் செய்யுங்கள்",
      headlineHighlight: "கைவினைக் கலைகள்",
      subtitle:
        "கைவினை வகை, விலை அல்லது கிராமத்தின் பெயரால் தேடி நேரடியாக ஆர்டர் செய்யுங்கள்.",
      searchPlaceholder:
        "கைவினை, கலைஞர்/குழு, பொருள் அல்லது மாநிலத்தைத் தேடுங்கள்...",
      clearSearch: "அழி",
      fairVerifiedOnly: "100% கையால் செய்யப்பட்ட அசல்",
      priceAll: "அனைத்து விலைகள்",
      priceUnder1000: "₹1,000-க்கு கீழ்",
      price1000to2500: "₹1,000 – ₹2,500",
      priceAbove2500: "₹2,500-க்கு மேல்",
      showingPrefix: "காட்டப்படுவது",
      showingSuffix: "கைவினைப் பொருட்கள்",
      publishedToastTitle: "உங்கள் கைவினை கலாசேது கடைகளில் வெளியிடப்பட்டது!",
      publishedToastDesc:
        "வாங்குபவர்கள் இப்போது உங்கள் பொருளைப் பார்த்து நேரடியாக ஆர்டர் செய்யலாம்.",
      clearAll: "அனைத்தையும் அழி",
      activeFiltersLabel: "செயலில் உள்ள வடிகட்டிகள்:",
      tagChipSearchPrefix: "தேடல்:",
      tagChipCategoryPrefix: "பிரிவு:",
      tagChipPricePrefix: "விலை:",
      tagChipTagPrefix: "குறிச்சொல்:",
      quickTagHeading: "கைவினை குறிச்சொற்கள்",
      sliderPrev: "முந்தைய படைப்பு",
      sliderNext: "அடுத்த படைப்பு",
      sliderPause: "இடைநிறுத்து",
      sliderResume: "தொடர்",
      lowDataActivePill:
        "குறைந்த தரவு பயன்முறை · எளிய படங்கள் · ~1.8 MB சேமிப்பு",
      trustTitle: "நேரடி ஆர்டர்கள் எவ்வாறு செயல்படுகின்றன",
      trustPillars: [
        {
          title: "கிராமத்திலிருந்து நேரடி அனுப்புதல்",
          desc: "சரிபார்க்கப்பட்ட கிராமப்புற பணிமனை மற்றும் மகளிர் சுயஉதவிக் குழுக்களிலிருந்து நேரடி பேக்கிங்.",
        },
        {
          title: "GI & நியாயமான கூலி சான்றளிக்கப்பட்டது",
          desc: "மூலப்பொருள் செலவு மற்றும் கலைஞரின் மணி நேர உழைப்பு அடிப்படையில் வெளிப்படையான விலை.",
        },
        {
          title: "UPI & கேஷ் ஆன் டெலிவரி தயார்",
          desc: "கட்டணமில்லா UPI, கார்டு அல்லது COD மற்றும் 4-படி நேரடி கண்காணிப்பு.",
        },
      ],
      categories: {
        all: "அனைத்தும்",
        terracotta: "சுடுமண் & மண்பாண்டம்",
        ceramics: "பளபளப்பு பீங்கான்",
        handloom: "கைத்தறி & பட்டு",
        brass: "பித்தளை & டோக்ரா",
        embroidery: "எம்பிராய்டரி & பொட்லி",
        bamboo: "மூங்கில் & பிரம்பு",
        folk: "நாட்டுப்புற ஓவியம்",
      },
      badgeNew: "புதியது",
      badgeFairVerified: "கையால் செய்த அசல்",
      visitShop: "கடைக்குச் செல்",
      placeOrder: "ஆர்டர் செய்",
      quickPreview: "விரைவு பார்வை",
      noResultsTitle: "பொருந்தும் கைவினைகள் இல்லை",
      noResultsDesc: "தேடலை மாற்றவும் அல்லது வேறு பிரிவைத் தேர்ந்தெடுக்கவும்.",
      resetFilters: "வடிகட்டிகளை மீட்டமை",
      drawerTitle: "சரிபார்க்கப்பட்ட கலைஞர் கடை",
      drawerStoryHeading: "கைவினைப் பாரம்பரியம் & கதை",
      drawerMaterialsHeading: "உண்மையான கைவினைப் பொருட்கள்",
      drawerWhatsappCta: "வாட்ஸ்அப்பில் பேசு",
      drawerFullPageCta: "முழு கடைப் பக்கத்தைத் திற",
      drawerClose: "மூடு",
      aiReviewHeading: "AI தரம் மற்றும் நியாய விலை மதிப்பாய்வு",
    },
    fairPricingDrawer: {
      badgeAiDrafted: "AI இந்தப் பட்டியலை உருவாக்கிய விதம்",
      aiDraftDescLive:
        "ஜெமினி பன்முக கைவினை ஆய்வு மற்றும் குரல் குறிப்பிலிருந்து உருவாக்கப்பட்டது.",
      aiDraftDescGrounded:
        "கலாசேது AI மூலம் 30 கைவினைக் குழுக்களின் பொருள் மற்றும் நியாயக் கூலித் தரவில் சரிபார்க்கப்பட்டது.",
      payoutShareTitle: "கலைஞருக்குச் செல்லும் மதிப்பிடப்பட்ட பங்கு",
      payoutDirectBadge: "நேரடியாக கலைஞர் குழுவிற்கு",
      middlemanCompare: "இடைத்தரகர்களின் ~38% பங்குடன் ஒப்பிடுகையில்",
      rawMaterialLabel: "மூலப்பொருள் மதிப்பு",
      craftLaborLabel: "கைவினை உழைப்பு",
      recommendedFloorLabel: "நியாய அடிப்படை விலை",
      urbanCompareLabel: "நகர்ப்புற D2C ஒப்பீடு",
      toggleBreakdownOpen: "நியாய விலை கோ-பைலட் விவரம்",
    },
    storefront: {
      backToBuyers: "வாங்குபவர் பக்கத்திற்குத் திரும்பு",
      backToStudio: "ஸ்டுடியோவிற்குத் திரும்பு",
      exploreShops: "கடைகளைப் பார்",
      verifiedHeader: "சரிபார்க்கப்பட்ட கலாசேது கலைஞர் கடை",
      shareLink: "இணைப்பைப் பகிர்",
      copiedLink: "இணைப்பு நகலெடுக்கப்பட்டது",
      loadingText: "சரிபார்க்கப்பட்ட கலைஞர் கடை ஏற்றப்படுகிறது...",
      notFoundTitle: "கடை கிடைக்கவில்லை",
      notFoundDesc:
        "இந்தப் பட்டியல் தற்காலிக டெமோ சேமிப்பிலிருந்து நீக்கப்பட்டிருக்கலாம். 30 விநாடிகளில் புதிய கடையை உருவாக்கவும்.",
      createInStudio: "கலாசேது ஸ்டுடியோவில் உருவாக்கு",
      handmadeBadge: "100% கையால் செய்யப்பட்ட அசல்",
      photoWarm: "வார்ம் ஸ்டுடியோ",
      photoWhite: "வெள்ளை கேட்டலாக்",
      photoRaw: "அசல் படம்",
      craftedByPrefix: "உருவாக்கியவர்:",
      directBadge: "நேரடியாக கலைஞர் கடையிலிருந்து",
      heritageHeading: "கைவினைப் பாரம்பரியம் & கதை",
      listenStory: "கதையைக் கேள்",
      stopAudio: "ஒலியை நிறுத்து",
      placeOrderCta: "ஆர்டர் செய்",
      whatsappCta: "வாட்ஸ்அப்பில் கேளுங்கள்",
      shippingFootnotePrefix: "நேரடியாக கிராமப் பணிமனையிலிருந்து · அனுப்பும் இடம்:",
    },
    footer: {
      clusters: [
        "பொக்ரான் சுடுமண்",
        "குர்ஜா பீங்கான் கலை",
        "சந்தேரி ஜரிகை பட்டு",
        "போச்சம்பள்ளி இக்கத்",
        "மொராதாபாத் பித்தளை",
        "பார்மர் கண்ணாடி கலை",
        "பர்பேட்டா மூங்கில் பிரம்பு",
        "ரகுராஜ்பூர் நாட்டுப்புற ஓவியம்",
      ],
      creditTitle: "கலாசேது AI",
      creditDesc:
        "Adaptics 2026 திறந்த கண்டுபிடிப்பு ஹேக்கத்தானுக்காக (கிராமப்புற வளர்ச்சி & பொருளாதார மேம்பாட்டில் AI) உருவாக்கப்பட்டது",
      diyaLink: "விளக்கு கடை",
      sareeLink: "சேலை கடை",
      potliLink: "பொட்லி கடை",
    },
  },
  gu: {
    nav: {
      brandMain: "કલાસેતુ",
      brandAi: "AI",
      eventBadge: "એડેપ્ટિક્સ 2026",
      tabStudio: "કારીગર સ્ટુડિયો",
      tabStudioSub: "ગ્રામીણ કારીગરો માટે",
      tabShops: "દુકાનો જુઓ",
      tabShopsSub: "ખરીદદારો માટે",
      howItWorks: "કેવી રીતે કામ કરે છે",
      sampleStorefront: "નમૂના દુકાન",
      languageLabel: "ભાષા",
      ctaPrototype: "સ્ટુડિયો ખોલો",
      verifiedShopsCount: "દુકાનો",
      mode3dOn: "3D સ્ટુડિયો",
      modeLowData: "લો-ડેટા",
      buyerLogin: "ખરીદદાર લોગિન",
      buyerLabel: "ખરીદદાર",
      sellerLogin: "વિક્રેતા લોગિન",
      sellerLabel: "વિક્રેતા",
      editProfile: "ફેરફાર",
      logout: "લોગઆઉટ",
      login: "લોગિન",
      myProfile: "મારી પ્રોફાઇલ અને ઓર્ડર",
      openStudio: "કારીગર સ્ટુડિયો ખોલો",
      yourStore: "તમારી દુકાન",
      roleBuyer: "ખરીદદાર",
      roleSeller: "વિક્રેતા",
      addAccountBtn: "નવું ખાતું ઉમેરો / સાઇન ઇન કરો",
      activeBadge: "સક્રિય",
      sellerDemoLabel: "વિક્રેતા ડેમો",
      lowDataTooltipOn: "લો-ડેટા ચાલુ (~1.8 MB બચ્યા) · 3D દૃશ્ય માટે બંધ કરો",
      lowDataTooltipOff: "3D દૃશ્ય ચાલુ · ~1.8 MB બચાવવા લો-ડેટા ચાલુ કરો",
    },
    auth: {
      eyebrow: "એકલ ખાતું પ્રવેશ · ખરીદદાર અને વિક્રેતા",
      title: "કલાસેતુ AI પર સાઇન ઇન અથવા નોંધણી કરો",
      subtitle:
        "તમારા ખરીદદાર અથવા વિક્રેતા ખાતામાં ઇમેઇલ અને પાસવર્ડથી સાઇન ઇન કરો, અથવા નવું ખાતું બનાવો.",
      tabSignIn: "સાઇન ઇન",
      tabRegisterBuyer: "નવા ખરીદદાર તરીકે નોંધણી",
      tabRegisterSeller: "નવા વિક્રેતા તરીકે નોંધણી",
      emailLabel: "ઇમેઇલ સરનામું",
      emailPlaceholder: "દા.ત., ananya@example.com",
      passwordLabel: "પાસવર્ડ",
      passwordPlaceholder: "પાસવર્ડ દાખલ કરો (ઓછામાં ઓછા 4 અક્ષર)",
      signInBtn: "સાઇન ઇન કરો",
      signInHint:
        "તમારું ઇમેઇલ ખરીદદાર કે વિક્રેતા ખાતું છે તે આપમેળે ઓળખાઈ જશે.",
      registerBuyerBtn: "નવા ખરીદદાર તરીકે નોંધણી કરો",
      registerSellerBtn: "દુકાન નોંધો અને સ્ટુડિયોમાં જાઓ",
      quickSwitchTitle: "ઝડપી ખાતું બદલો",
      quickSwitchSubtitle:
        "આ બ્રાઉઝરમાં નોંધાયેલા અથવા લોગિન કરેલા બધા ખાતા અહીં એક-ક્લિકમાં બદલવા માટે દેખાય છે.",
      quickSwitchEmpty:
        "હજુ સુધી કોઈ સાચવેલ ખાતું નથી. એક-ક્લિકમાં બદલવા માટે અહીં ખાતું ઉમેરો અથવા સાઇન ઇન કરો.",
      quickSwitchBtn: "બદલો",
      quickSwitchRemoveAria: "ઝડપી ખાતામાંથી દૂર કરો",
      errorInvalidCreds:
        "ખોટું ઇમેઇલ અથવા પાસવર્ડ. કૃપા કરીને સાચી વિગતો નાખો અથવા નવું ખાતું બનાવો.",
      errorEmailExists:
        "આ ઇમેઇલ સરનામું પહેલેથી નોંધાયેલ છે. કૃપા કરીને સાઇન ઇન કરો અથવા બીજું ઇમેઇલ વાપરો.",
      errorEmailPasswordRequired:
        "કૃપા કરીને માન્ય ઇમેઇલ સરનામું અને ઓછામાં ઓછા 4 અક્ષરનો પાસવર્ડ દાખલ કરો.",
      sellerGateTitle: "પ્રકાશિત કરવા વિક્રેતા તરીકે નોંધણી કરો",
      sellerGateDesc:
        "કોઈપણ વ્યક્તિ કારીગર સ્ટુડિયોનો અનુભવ લઈ શકે છે, પરંતુ બજારમાં કૃતિ પ્રકાશિત કરવા માટે ચકાસાયેલ વિક્રેતા ખાતું જરૂરી છે.",
      sellerGateRegisterBtn: "નવા વિક્રેતા તરીકે નોંધણી કરો",
      sellerGateSignInBtn: "વિક્રેતા ખાતામાં સાઇન ઇન કરો",
      sellerGateCloseBtn: "સ્ટુડિયો જોવાનું ચાલુ રાખો",
    },
    buyerProfile: {
      eyebrow: "ખરીદદાર પ્રોફાઇલ અને લાઇવ ઓર્ડર ટ્રેકિંગ",
      title: "મારું ખાતું અને ઓર્ડર ટ્રેકિંગ",
      subtitle:
        "તમારું સાચવેલું ડિલિવરી સરનામું સંભાળો અને દરેક હસ્તકલા પાર્સલની સ્થિતિ લાઇવ જુઓ.",
      guardTitle: "માત્ર ખરીદદાર પ્રોફાઇલ અને ઓર્ડર ટ્રેકિંગ",
      guardDesc:
        "ઓર્ડર ઇતિહાસ અને ડિલિવરી વિગતો માત્ર ખરીદદાર લોગિન પછી જ દેખાય છે. કૃપા કરીને ખરીદદાર ખાતાથી સાઇન ઇન કરો.",
      guardLoginBtn: "ખરીદદાર તરીકે સાઇન ઇન કરો",
      detailsHeading: "સાચવેલી ડિલિવરી વિગતો",
      emailReadonlyHint: "બધા ઓર્ડર સાથે જોડાયેલ અનન્ય ઇમેઇલ આઈડી",
      saveChangesBtn: "ડિલિવરી ફેરફારો સાચવો",
      savedToast: "તમારી ડિલિવરી વિગતો અપડેટ થઈ ગઈ!",
      ordersHeading: "મારા ઓર્ડર અને 4-તબક્કા ટ્રેકિંગ",
      ordersEmptyTitle: "હજુ સુધી કોઈ ઓર્ડર આપ્યો નથી",
      ordersEmptyDesc:
        "ગ્રામીણ કારીગરોની દુકાનો જુઓ અને તમારો પ્રથમ સીધો ઓર્ડર આપીને અહીં લાઇવ ટ્રેક કરો.",
      exploreCta: "કારીગરોની દુકાનો જુઓ",
      simulateNextBtn: "આગળની સ્થિતિ બતાવો",
      orderDateLabel: "ઓર્ડર તારીખ",
      trackingSteps: [
        "ઓર્ડર પાક્કો થયો",
        "કારીગર પેકિંગ કરી રહ્યા છે",
        "ઇન્ડિયા પોસ્ટ દ્વારા રવાના",
        "પહોંચી ગયું",
      ],
    },
    dangerZone: {
      title: "સાવચેતી વિભાગ",
      buyerSectionDesc:
        "આ બ્રાઉઝરમાંથી તમારી ખરીદદાર પ્રોફાઇલ, ઓર્ડર ઇતિહાસ અને ઝડપી ખાતું કાયમી રીતે દૂર કરો.",
      removeBuyerBtn: "ખરીદદાર ખાતું દૂર કરો",
      buyerModalTitle: "ખરીદદાર ખાતું કાયમી દૂર કરવું છે?",
      buyerModalDesc:
        "શું તમે ખરેખર તમારું ખરીદદાર ખાતું અને ઓર્ડર ઇતિહાસ કાયમી રીતે દૂર કરવા માંગો છો? આ ક્રિયા પાછી લઈ શકાશે નહીં.",
      confirmRemoveBuyerBtn: "ખાતું દૂર કરવાની પુષ્ટિ કરો",
      buyerRemovedToast: "તમારું ખાતું દૂર કરવામાં આવ્યું છે",
      sellerSectionDesc:
        "તમારી દુકાન અસ્થાયી રૂપે થોભાવો અથવા તમામ કૃતિઓ સાથે કાયમી કાઢી નાખો.",
      removeSellerBtn: "દુકાન અને વિક્રેતા ખાતું કાઢી નાખો",
      sellerModalTitle: "દુકાન કાયમી કાઢી નાખવી છે?",
      sellerModalDesc:
        "આ ક્રિયા પાછી લઈ શકાશે નહીં. તમારી તમામ કૃતિઓ, દુકાન અને વિક્રેતા ખાતું કાયમી દૂર થશે.",
      confirmRemoveSellerBtn: "હા, દુકાન કાઢી નાખો",
      sellerRemovedToast: "તમારી દુકાન અને વિક્રેતા ખાતું દૂર કરવામાં આવ્યું.",
      cancelBtn: "રદ કરો",
      dismissToastAria: "સૂચના બંધ કરો",
    },
    yourStore: {
      eyebrow: "વિક્રેતા સ્ટોર ડેશબોર્ડ · કારીગર વિશ્લેષણ",
      guardTitle: "માત્ર વિક્રેતા માટે દુકાન ડેશબોર્ડ",
      guardDesc:
        "તમારી દુકાન, ઓર્ડર અને વેચાણ જોવા માટે વિક્રેતા ખાતાથી સાઇન ઇન કરો.",
      guardLoginBtn: "વિક્રેતા તરીકે સાઇન ઇન કરો",
      guardRegisterBtn: "નવી દુકાન બનાવો",
      verifiedSellerBadge: "ચકાસાયેલ વિક્રેતા",
      editShopBtn: "દુકાનની વિગતો બદલો",
      goToStudioBtn: "સ્ટુડિયો પર જાઓ",
      outOfStockLabel: "સ્ટોક ખાલી",
      inStockLabel: "સ્ટોકમાં છે",
      editModalTitle: "દુકાનની વિગતો સુધારો",
      editModalSave: "ફેરફારો સાચવો",
      editModalCancel: "રદ કરો",
      editSuccessToast: "દુકાનની વિગતો અપડેટ થઈ ગઈ!",
      locationLabel: "ગામ અને રાજ્ય",
      locationPlaceholder: "દા.ત. ભુજ, ગુજરાત",
      analyticsHeading: "વેચાણ અને કામગીરી સ્ટુડિયો",
      timeframeWeek: "આ અઠવાડિયે (7 દિવસ)",
      timeframeMonth: "આ મહિને (30 દિવસ)",
      timeframeYear: "આ વર્ષે (12 મહિના)",
      kpiRevenueTitle: "કુલ આવક",
      kpiOrdersTitle: "કુલ ઓર્ડર",
      kpiViewsTitle: "દુકાન મુલાકાતીઓ અને ખરીદદારો",
      kpiHealthTitle: "વિક્રેતા રેટિંગ",
      conversionLabel: "ખરીદદાર દર",
      fulfillmentLabel: "સમયસર રવાનગી",
      ratingLabel: "વિક્રેતા રેટિંગ",
      vsPrevPeriod: "અગાઉની સરખામણીમાં",
      ordersTooltipSuffix: "ઓર્ડર",
      revenueTooltipLabel: "આવક",
      insightsPrefix: "વિક્રેતા સૂઝ:",
      insightsAwaitingSuffix: "ઓર્ડર મોકલવા બાકી છે",
      insightsUpPrefix: "તમારું વેચાણ વધ્યું છે",
      insightsTopItemSuffix: "તમારી સૌથી વધુ વેચાતી કૃતિ છે",
      itemsHeading: "વેચાણ માટે દુકાનની વસ્તુઓ",
      statusActive: "સક્રિય",
      statusOutOfStock: "સ્ટોક ખાલી",
      toggleOutOfStock: "સ્ટોક ખાલી કરો",
      toggleInStock: "સ્ટોકમાં લાવો",
      quickEditPrice: "કિંમત બદલો",
      savePrice: "સાચવો",
      removeItem: "વસ્તુ દૂર કરો",
      emptyItemsTitle: "હજુ સુધી કોઈ કૃતિ ઉમેરી નથી",
      emptyItemsDesc:
        "તમારી પ્રથમ હસ્તકલા પ્રકાશિત કરવા માટે કારીગર સ્ટુડિયો ખોલો.",
      publishFirstBtn: "પ્રથમ કૃતિ પ્રકાશિત કરો",
      ordersHeading: "મળેલા ઓર્ડર",
      tabPending: "નવા / બાકી ઓર્ડર",
      tabCompleted: "પૂર્ણ ઓર્ડર",
      tabAll: "બધા ઓર્ડર",
      emptyOrdersTitle: "આ ફિલ્ટરમાં હજુ કોઈ ઓર્ડર નથી",
      emptyOrdersDesc:
        "કલાસેતુ દુકાનો પરથી આવતા નવા ઓર્ડર અહીં તરત દેખાશે.",
      buyerLabel: "ખરીદદાર",
      qtyLabel: "જથ્થો",
      markShippedBtn: "મોકલેલ ચિહ્નિત કરો",
      markCompletedBtn: "પૂર્ણ ચિહ્નિત કરો",
      orderStatusLabels: ["ઓર્ડર મળ્યો", "પેક કર્યું", "રવાના થયું", "પહોંચી ગયું"],
      deleteStoreBtn: "દુકાન અને વિક્રેતા ખાતું કાઢી નાખો",
      payoutSettlementBadge: "UPI / SHG સીધું પેમેન્ટ · 2 દિવસમાં બેંકમાં",
      payoutFeeBreakdown: "5% લોજિસ્ટિક્સ · 3% UPI અને પ્લેટફોર્મ ખર્ચ",
      artisanPayoutSub: "92% સીધા કારીગર જૂથને · કોઈ વચેટિયા નહીં",
      pendingLabel: "બાકી",
      completedLabel: "પૂર્ણ",
      tooltipVsPrev: "અગાઉ કરતા",
      tooltipNoPrev: "શરૂઆતી આધાર",
      actionOptimizePrice: "કિંમત સુધારો",
      actionOptimizedToast: "કો-પાયલટ યોગ્ય કિંમત લાગુ થઈ!",
      actionRestockHint: "તહેવારની માંગ માટે ખાલી થયેલ વસ્તુઓ ફરી ઉમેરો.",
      actionBundleHint:
        "શ્રેષ્ઠ કૃતિને તહેવારના બંડલમાં જોડી ઓર્ડર મૂલ્ય વધારો.",
      fairPriceCheckBtn: "યોગ્ય કિંમત તપાસો",
      priceHealthFair: "યોગ્ય કિંમત ચકાસાયેલ",
      priceHealthMarginSuffix: "વચેટિયા દર કરતા",
      priceHealthBoost: "યોગ્ય કિંમત કરતા ઓછી",
      aiSuggestedRangeLabel: "AI યોગ્ય કિંમત શ્રેણી",
      rawVsLaborLabel: "કાચો માલ વિ. SHG મહેનત",
      netPayoutPerSaleLabel: "અંદાજિત ચોખ્ખી આવક (92%)",
      applyCoPilotPriceBtn: "કો-પાયલટ કિંમત લાગુ કરો",
      simulateOrderBtn: "ડેમો ઓર્ડર ઉમેરો",
      simulateOrderToast: "નવો ડેમો ઓર્ડર બાકી યાદીમાં ઉમેરાયો!",
      pauseStoreBtn: "દુકાન થોભાવો",
      resumeStoreBtn: "દુકાન ફરી શરૂ કરો",
      pausedBadge: "દુકાન થોભાવેલી",
      pausedBannerTitle: "તમારી દુકાન હાલ થોભાવેલી છે",
      pausedBannerDesc:
        "ખરીદદારો માટે વસ્તુઓ અસ્થાયી રૂપે છુપાયેલી છે; તમારા બધા ઓર્ડર સુરક્ષિત છે.",
      storePausedToast: "દુકાન થોભાવી દીધી — ફરી શરૂ ન થાય ત્યાં સુધી છુપાયેલી રહેશે.",
      storeResumedToast: "દુકાન ફરીથી લાઇવ થઈ ગઈ છે!",
      typeToConfirmLabel: "કાયમી કાઢી નાખવા દુકાનનું સાચું નામ લખો",
      typeToConfirmPlaceholder: "દુકાનનું નામ લખો",
      voiceListenBtn: "સાંભળો",
      voiceStopBtn: "ચાલુ છે... / રોકો",
      voiceUnsupportedToast: "આ બ્રાઉઝરમાં અવાજ સુવિધા ઉપલબ્ધ નથી.",
      priceUpdatedToastPrefix: "કિંમત અપડેટ થઈ:",
      priceUpdatedToastSuffix: "· અંદાજિત +14% ઓર્ડર મૂલ્ય",
      packagingShippingLabel: "પેકેજિંગ અને સીધી શિપિંગ (8%)",
      middlemanPayoutLabel: "સામાન્ય વચેટિયા ચુકવણી",
      recommendedFairPriceLabel: "ભલામણ કરેલ યોગ્ય કિંમત",
      extraEarningsLabel: "વચેટિયા કરતા વધારાની કમાણી",
      themeLightAria: "બહારના પ્રકાશ મોડ પર સ્વિચ કરો",
      themeDarkAria: "ડાર્ક સ્ટુડિયો મોડ પર સ્વિચ કરો",
      hoursShortLabel: "કલાક",
      fairWageLabel: "યોગ્ય વેતન",
    },
    switcher: {
      eyebrow: "દ્વિ-મોડ ઇકોસિસ્ટમ",
      studioTitle: "કારીગર સ્ટુડિયો",
      studioDesc: "વિક્રેતાઓ માટે ટાઇપિંગ વગર AI દુકાન અને યોગ્ય કિંમત સહાયક",
      shopsTitle: "દુકાનો જુઓ",
      shopsDesc: "ચકાસાયેલ ગ્રામીણ હસ્તકલા જૂથો શોધો અને સીધો ઓર્ડર આપો",
      liveCountSuffix: "ચકાસાયેલ દુકાનો",
    },
    sliders: {
      heroEyebrow: "સીધું ગ્રામીણ ભારતમાંથી · 3D હસ્તકલા બજાર",
      heroHeadlineStart: "શોધો અસલ",
      heroHeadlineAccent: "હાથે બનાવેલી હસ્તકલા",
      heroSubtitle:
        "ભારતભરના ગામડાના કારીગરોની લાઇવ કૃતિઓ અને ચકાસાયેલ દુકાનો જુઓ. કોઈપણ સ્લાઇડર પર કર્સર મૂકી રોકો અને સીધો ઓર્ડર આપો.",
      verticalTitle: "લાઇવ હસ્તનિર્મિત કૃતિઓ",
      verticalSubtitle: "આપમેળે ચાલતું સ્ટુડિયો પ્રદર્શન · રોકવા માટે કર્સર મૂકો",
      shopsTitle: "ચકાસાયેલ ગ્રામીણ કારીગર દુકાનો",
      shopsSubtitle: "દુકાનોનું સતત પ્રદર્શન · જોવા માટે કોઈપણ દુકાન પર ક્લિક કરો",
      pauseHint: "કર્સરથી રોકેલ",
      placeOrder: "ઓર્ડર કરો",
      viewArtwork: "વિગતો જુઓ",
      visitShop: "દુકાન જુઓ",
      customStoreBadge: "નવી વિક્રેતા દુકાન",
      workplacePhotoLabel: "કારીગરની કાર્યશાળા",
      workPiecesLabel: "ખાસ હસ્તકલા કૃતિઓ",
      aadhaarVerifiedBadge: "કારીગર ઓળખ ચકાસાયેલ",
      materialSpecialtyLabel: "મુખ્ય સામગ્રી અને કળા",
      artworksCountSuffix: "કૃતિઓ",
      storeArtworksHeading: "આ દુકાનની હસ્તનિર્મિત કૃતિઓ",
      heroValueProp: "AI યોગ્ય કિંમત ચકાસાયેલ · ટાઇપિંગ વગર સ્થાનિક દુકાન · 92% સીધા SHG ને",
      lowDataTradeoffHint: "લો-ડેટા ચાલુ (~1.8 MB બચ્યા) · 3D દૃશ્ય માટે બંધ કરો",
    },
    sellerLogin: {
      eyebrow: "વિક્રેતા નોંધણી · નવી દુકાન બનાવો",
      title: "તમારી કારીગર દુકાન નોંધાવો",
      subtitle:
        "દુકાનના ફોટા, સ્થાન, આધાર ચકાસણી અને UPI પેમેન્ટ સાથે તમારી ઓનલાઇન દુકાન બનાવો — અને સીધા AI સ્ટુડિયોમાં કૃતિઓ ઉમેરો.",
      fullNameLabel: "કારીગરનું પૂરું નામ",
      fullNamePlaceholder: "દા.ત., કમલા દેવી પ્રજાપતિ",
      storeNameLabel: "દુકાન / જૂથનું નામ",
      storeNamePlaceholder: "દા.ત., બાંકુરા માટીકલા સ્ટુડિયો",
      workPieceNameLabel: "મુખ્ય કૃતિ / હસ્તકલા વિશેષતા",
      workPieceNamePlaceholder: "દા.ત., હાથે રંગેલા માટીના દીવા",
      shopPhotoLabel: "1. દુકાનનો ફોટો",
      workplacePhotoLabel: "2. કાર્યશાળાનો ફોટો",
      workPiecesPhotoLabel: "3. કૃતિઓના ફોટા (એકથી વધુ)",
      uploadTap: "ફોટો અપલોડ કરો",
      uploadMultiTap: "કૃતિઓના ફોટા ઉમેરો",
      filesSelectedSuffix: "ફોટા તૈયાર",
      aadhaarLabel: "આધાર નંબર (12 અંક)",
      aadhaarPlaceholder: "XXXX XXXX 1234",
      aadhaarHint: "કારીગરની ગોપનીયતા માટે ચકાસણી પછી આપમેળે છુપાવવામાં આવે છે.",
      phoneLabel: "ફોન / WhatsApp નંબર",
      phonePlaceholder: "10 અંકનો મોબાઇલ દા.ત. 9876543210",
      upiLabel: "UPI આઈડી (સીધી ચુકવણી માટે)",
      upiPlaceholder: "દા.ત., kamladevi@upi",
      submitBtn: "દુકાન બનાવો અને આગળ વધો",
      goToStudioBtn: "કારીગર સ્ટુડિયોમાં જાઓ",
      validationRequired:
        "કૃપા કરીને પૂરું નામ, દુકાનનું નામ, મુખ્ય કૃતિ, ફોન નંબર અને UPI આઈડી ભરો.",
      validationAadhaar: "કૃપા કરીને સાચો 12 અંકનો આધાર નંબર દાખલ કરો.",
      validationPhotos:
        "કૃપા કરીને દુકાનનો ફોટો, કાર્યશાળાનો ફોટો અને ઓછામાં ઓછો એક કૃતિનો ફોટો અપલોડ કરો.",
      cityLabel: "શહેર / ગામ / નગર",
      cityPlaceholder: "તમારું શહેર, ગામ અથવા નગર લખો",
      stateLabel: "રાજ્ય / કેન્દ્રશાસિત પ્રદેશ",
      statePlaceholder: "રાજ્ય પસંદ કરો",
      validationLocation:
        "કૃપા કરીને નોંધણી પહેલાં તમારું શહેર/ગામ અને રાજ્ય પસંદ કરો.",
    },
    buyerLogin: {
      eyebrow: "ખરીદદાર પ્રોફાઇલ · ઝડપી ચેકઆઉટ",
      title: "ખરીદદાર લોગિન અને ડિલિવરી પ્રોફાઇલ",
      subtitle:
        "તમારું ડિલિવરી સરનામું એકવાર સાચવો જેથી દરેક ઓર્ડર વખતે વિગતો આપમેળે ભરાઈ જાય.",
      fullNameLabel: "પૂરું નામ",
      fullNamePlaceholder: "દા.ત., અનન્યા શર્મા",
      phoneLabel: "ફોન નંબર",
      phonePlaceholder: "10 અંકનો મોબાઇલ દા.ત. 9811223344",
      addressLabel: "પૂરું ડિલિવરી સરનામું",
      addressPlaceholder: "મકાન / ફ્લેટ નં., શેરી, વિસ્તાર, શહેર, પિન કોડ",
      stateLabel: "રાજ્ય / કેન્દ્રશાસિત પ્રદેશ",
      statePlaceholder: "રાજ્ય અથવા કેન્દ્રશાસિત પ્રદેશ પસંદ કરો",
      submitBtn: "સાચવો અને ખરીદી ચાલુ રાખો",
      validationRequired:
        "કૃપા કરીને પૂરું નામ, 10 અંકનો ફોન નંબર, સરનામું અને રાજ્ય ભરો.",
    },
    placeOrder: {
      eyebrow: "સીધું કારીગર ચેકઆઉટ",
      title: "તમારો ઓર્ડર પાક્કો કરો",
      subtitle:
        "તમારી પસંદ કરેલી કૃતિ જુઓ, ડિલિવરી વિગતો ચકાસો કે તરત સુધારો અને ચુકવણીની રીત પસંદ કરો.",
      backToBuyers: "ખરીદદાર પેજ પર પાછા",
      summaryTitle: "ઓર્ડર સારાંશ",
      quantityLabel: "જથ્થો",
      unitPriceLabel: "એકમ કિંમત",
      totalLabel: "કુલ ચૂકવવાની રકમ",
      deliveryTitle: "ગ્રાહક ડિલિવરી વિગતો",
      prefilledBadge: "ખરીદદાર પ્રોફાઇલમાંથી આપમેળે ભરાયેલ",
      editableHint: "પુષ્ટિ કરતા પહેલાં બધી વિગતો અહીં તરત સુધારી શકાય છે.",
      fullNameLabel: "પૂરું નામ",
      phoneLabel: "ફોન નંબર",
      addressLabel: "પૂરું ડિલિવરી સરનામું",
      stateLabel: "રાજ્ય / કેન્દ્રશાસિત પ્રદેશ",
      statePlaceholder: "રાજ્ય પસંદ કરો",
      paymentTitle: "ચુકવણીની રીત પસંદ કરો",
      paymentUpiTitle: "UPI (GPay / PhonePe / Paytm)",
      paymentUpiDesc: "ઓર્ડર પાક્કો થતાં તરત શૂન્ય-ફી UPI ચુકવણી",
      paymentCodTitle: "કેશ ઓન ડિલિવરી (COD)",
      paymentCodDesc: "તમારું પાર્સલ ઘરે આવે ત્યારે રોકડા ચૂકવો",
      paymentCardTitle: "ડેબિટ / ક્રેડિટ કાર્ડ / નેટબેંકિંગ",
      paymentCardDesc: "સુરક્ષિત કાર્ડ અને બેંક ચુકવણી",
      confirmBtn: "ઓર્ડર પાક્કો કરો",
      validationRequired:
        "કૃપા કરીને નામ, ફોન નંબર, પૂરું સરનામું અને રાજ્ય દાખલ કરો.",
      confirmedBadge: "ઓર્ડર પાક્કો થયો",
      confirmedTitle: "આભાર! તમારો ઓર્ડર પાક્કો થઈ ગયો છે",
      confirmedSubtitle:
        "તમારો હસ્તકલા ઓર્ડર સીધો કારીગર જૂથ પાસે નોંધાઈ ગયો છે.",
      orderIdLabel: "ઓર્ડર આઈડી",
      deliverToLabel: "ડિલિવરી સરનામું",
      paymentUsedLabel: "ચુકવણીની રીત",
      returnToBuyers: "ખરીદદાર પેજ પર પાછા જાઓ",
      viewStorefront: "કૃતિની દુકાન જુઓ",
      guestPromptTitle: "ઓર્ડર સુરક્ષિત રાખવા ખરીદદાર ઇમેઇલથી સાઇન ઇન કરો",
      guestPromptDesc:
        "તમારો ઓર્ડર ઇતિહાસ અને લાઇવ ટ્રેકિંગ સાચવવા માટે ઇમેઇલ અને પાસવર્ડથી સાઇન ઇન કરો અથવા નીચેના ખાતા પર સ્વિચ કરો.",
      guestLoginBtn: "ખરીદદાર લોગિન / નોંધણી ખોલો",
      guestOrDemoLabel: "અથવા તરત સાચવેલ ખરીદદાર ખાતા પર સ્વિચ કરો:",
      duplicateGuardNote: "ડુપ્લિકેટ ઓર્ડર અને ડબલ-ક્લિક સુરક્ષા ચાલુ",
      trackOrdersBtn: "મારી પ્રોફાઇલમાં ઓર્ડર લાઇવ ટ્રેક કરો",
    },
    hero: {
      eyebrow: "સ્થાનિક ભાષા AI દુકાન અને યોગ્ય કિંમત સહાયક",
      headlinePrefix: "કલાસેતુ",
      headlineAccent: "AI",
      subtitle:
        "ભારતના 70 લાખ ગ્રામીણ કારીગરોને એક સાદા ફોટા અને 20 સેકન્ડની અવાજ નોંધથી યોગ્ય વેતનવાળી ઓનલાઇન દુકાન બનાવવામાં મદદ.",
      languagePrompt: "અવાજ અને સમગ્ર એપની ભાષા પસંદ કરો",
      ctaPrimary: "લાઇવ ડેમો અજમાવો",
      ctaSecondary: "ખરીદદાર દુકાનો જુઓ",
      stats: [
        { value: "70 લાખ+ કારીગર", label: "64% મહિલા SHG જૂથ" },
        { value: "ટાઇપિંગ વગર", label: "અવાજ + કેમેરા પ્રથમ" },
        { value: "2.5× આવક વધારો", label: "યોગ્ય વેતન આધાર" },
        { value: "30 હસ્તકલા", label: "ક્લસ્ટર કિંમત ડેટા" },
      ],
    },
    story: {
      eyebrow: "કલાસેતુ કેવી રીતે કામ કરે છે",
      headlineStart: "ગામના આંગણેથી",
      headlineHighlight: "રાષ્ટ્રીય બજાર સુધી",
      subtitle:
        "માટી, પિત્તળ, રેશમ અને લોકકલા સાથે ગ્રામીણ વિક્રેતાઓ માટે બનાવેલા ત્રણ સરળ પગલાં.",
      cards: [
        {
          step: "1. ફોટો લો અને બોલો",
          title: "એક ફોટો + 20 સેકન્ડનો અવાજ",
          description:
            "કારીગર એક ફોટો પાડે અને ગુજરાતી, હિન્દી, બંગાળી, મરાઠી, તમિલ કે અંગ્રેજીમાં બોલે — કોઈ ફોર્મ કે ટાઇપિંગ નહીં.",
          badge: "સરળ ડિજિટલ અનુભવ",
        },
        {
          step: "2. AI સ્ટુડિયો અને યોગ્ય કિંમત",
          title: "સ્ટુડિયો ફિનિશ + યોગ્ય વેતન ગણતરી",
          description:
            "AI સ્ટુડિયો બેકગ્રાઉન્ડ, કળાની વાર્તા અને 30 ક્લસ્ટરના ડેટા પર આધારિત પારદર્શક યોગ્ય કિંમત તૈયાર કરે છે.",
          badge: "2.5× આવકમાં વધારો",
        },
        {
          step: "3. એક-ટેપ પ્રકાશન",
          title: "દુકાન, WhatsApp અને ONDC",
          description:
            "સીધા કલાસેતુ દુકાનોમાં પ્રકાશિત કરો, લિંક ખોલો, WhatsApp પર શેર કરો અથવા ONDC JSON ડાઉનલોડ કરો.",
          badge: "30 સેકન્ડમાં તૈયાર",
        },
      ],
    },
    studio: {
      eyebrow: "ટાઇપિંગ વગર કારીગર કાર્યશાળા",
      headlineStart: "ફોટો લો, બોલો અને પ્રકાશિત કરો",
      headlineHighlight: "30 સેકન્ડમાં",
      subtitle:
        "તમારી કૃતિનો ફોટો અપલોડ કરો અથવા નીચેનો નમૂનો અજમાવો. લાઇવ Gemini AI અથવા ડેમો મોડમાં તરત કામ કરે છે.",
      sampleTitle: "નમૂના કૃતિ અજમાવો (1-ક્લિક ડેમો)",
      artisanLangTitle: "કારીગરની ભાષા",
      samples: {
        "sample-kutchi-shawl": {
          label: "કચ્છી કાલા-કોટન શાલ",
          subtitle: "ભુજોડી ખાડા-શાળ વણાટ · કચ્છ",
        },
        "sample-terracotta-diya": {
          label: "ટેરાકોટા દીવા ગિફ્ટ બોક્સ",
          subtitle: "16 હાથે રંગેલા માટીના દીવા · પોખરણ",
        },
        "sample-handloom-saree": {
          label: "હાથશાળ સુતરાઉ સાડી",
          subtitle: "ખાડા-શાળ જામદાની વણાટ · ફુલિયા",
        },
        "sample-embroidered-potli": {
          label: "ભરતકામ કરેલી પોટલી",
          subtitle: "આભલા અને જરીકામ રેશમી પાઉચ · કચ્છ",
        },
      },
      step1Title: "1. કૃતિનો ફોટો પાડો અથવા અપલોડ કરો",
      badgeSampleReady: "નમૂના ફોટો તૈયાર",
      badgeRuralCompressed: "મોબાઇલ માટે કોમ્પ્રેસ કરેલ",
      badgeImageReady: "ફોટો તૈયાર",
      changePhoto: "ફોટો બદલો",
      uploadTap: "ફોટો પાડવા અથવા અપલોડ કરવા ટેપ કરો",
      uploadSub: "ઓછા ઇન્ટરનેટ માટે આપમેળે નાનો ફોટો બને છે",
      localCutoutToggle: "બ્રાઉઝર AI બેકગ્રાઉન્ડ હટાવો (મફત સ્ટુડિયો)",
      step2Title: "2. તમારી કૃતિ વિશે બોલો",
      voiceNoteLength: "15–30 સેકન્ડની અવાજ નોંધ",
      recordingPrefix: "રેકોર્ડિંગ ચાલુ છે...",
      recordingHint:
        "તમે શું બનાવ્યું, કઈ સામગ્રી વાપરી, કેટલા કલાક લાગ્યા અને સ્થાનિક ભાવ બોલો. પૂરું થતાં રોકો પર ટેપ કરો.",
      voiceRecordedPrefix: "અવાજ નોંધ સાચવાઈ",
      deleteAudio: "કાઢી નાખો",
      tapMicPrefix: "બોલવા માટે માઇક દબાવો",
      voiceExample:
        'ઉદાહરણ: "મેં 12 માટીના દીવા 4.5 કલાકમાં બનાવ્યા અને સ્થાનિક બજારમાં ₹220માં વેચું છું."',
      micUnavailable:
        "આ બ્રાઉઝરમાં માઇક ઉપલબ્ધ નથી. નીચેના ખાનામાં લખીને ઉમેરો.",
      micDenied:
        "માઇક પરવાનગી મળી નથી. નીચેના ખાનામાં લખીને સુધારી શકો છો.",
      textNoteLabel:
        "અવાજ લેખન / વૈકલ્પિક નોંધ (માઇક અથવા નમૂના સાથે ટાઇપિંગ જરૂરી નથી)",
      textNotePlaceholder:
        "વૈકલ્પિક: સામગ્રી, લાગેલા કલાક અને સ્થાનિક વેચાણ કિંમત લખો...",
      artisanNameLabel: "કારીગર / SHG જૂથનું નામ (વૈકલ્પિક)",
      artisanNamePlaceholder: "દા.ત., કમલા દેવી પ્રજાપતિ (માઁ દુર્ગા SHG)",
      whatsappLabel: "કારીગર WhatsApp નંબર (સીધા ઓર્ડર માટે)",
      whatsappPlaceholder: "10 અંકનો મોબાઇલ દા.ત. 9876543210",
      upiLabel: "UPI આઈડી (વૈકલ્પિક, સીધી ચુકવણી માટે)",
      upiPlaceholder: "દા.ત. kamladevi@okaxis",
      voiceHeardLabel: "AI એ અવાજ / નોંધમાંથી સાંભળ્યું",
      errorNoPhoto:
        "કૃપા કરીને ફોટો અપલોડ કરો અથવા કોઈ નમૂના કૃતિ બટન દબાવો.",
      errorInvalidFile: "કૃપા કરીને JPG, PNG અથવા WebP ફોટો અપલોડ કરો.",
      errorReadImage: "ફોટો વાંચી શકાયો નથી. બીજો ફોટો અજમાવો.",
      errorGenerate: "દુકાન બનાવવામાં ભૂલ થઈ. કૃપા કરીને ફરી પ્રયાસ કરો.",
      ctaGenerate: "મારી દુકાન બનાવો",
      progressStages: [
        "અવાજ સાંભળીને કૃતિ ઓળખી રહ્યા છીએ...",
        "ફોટો સાફ કરીને સ્ટુડિયો બેકગ્રાઉન્ડ બનાવી રહ્યા છીએ...",
        "યોગ્ય વેતન મુજબ કિંમત ગણી રહ્યા છીએ...",
      ],
      modeLiveGemini: "Gemini 4 Hydrogen · લાઇવ મલ્ટિમોડલ AI",
      modeDemoGrounded: "ડેમો મોડ · ચકાસાયેલ હસ્તકલા બેન્ચમાર્ક",
      clusterPrefix: "ક્લસ્ટર",
      regenerate: "ફરી બનાવો",
      listingTitle: "બહુભાષી ખરીદદાર કેટલોગ વિગત",
      listingSubtitle:
        "આપમેળે અનુવાદિત શીર્ષક, કળા વાર્તા અને SEO કીવર્ડ્સ",
      tabEnglish: "English",
      tabHindi: "हिन्दी",
      publishHeading: "એક-ટેપ પ્રકાશન અને શેર",
      publishSubheading:
        "સીધા કલાસેતુ દુકાનોમાં પ્રકાશિત કરો, લિંક ખોલો અથવા WhatsApp અને ONDC પર શેર કરો",
      copyLink: "દુકાન લિંક કોપી કરો",
      copiedLink: "લિંક કોપી થઈ ગઈ!",
      btnPublishShops: "કલાસેતુ દુકાનોમાં પ્રકાશિત કરો",
      btnPublishedShops: "લાઇવ થયું! દુકાનો જુઓ",
      btnViewInShops: "દુકાનોમાં જુઓ",
      btnOpenStorefront: "પબ્લિક દુકાન ખોલો",
      btnShareWhatsapp: "WhatsApp પર શેર કરો",
      btnExportOndc: "ONDC JSON નિકાસ",
      publishingAsPrefix: "પ્રકાશિત થાય છે:",
      previewPublishingPrefix: "પ્રીવ્યુ મોડ · ડેમો:",
      shgVerifiedBadge: "SHG ચકાસાયેલ",
      tryKutchiShawlBtn: "નમૂના કૃતિ જુઓ (કચ્છી શાલ)",
      speechListeningLive: "લાઇવ અવાજ લેખન ચાલુ છે — સ્વાભાવિક રીતે બોલો...",
      speechLiveFallback: "ઓડિયો રેકોર્ડર બેકઅપ — નીચે સુધારી શકો છો.",
      careInstructionsTitle: "સંભાળ સૂચનાઓ",
      smartTagsTitle: "સ્માર્ટ ઓટો-ટેગ્સ",
      giTagEligibleBadge: "GI-ટેગ પાત્ર",
      clusterTagLabel: "ક્લસ્ટર",
      techniqueTagLabel: "કળા પદ્ધતિ",
      materialTagLabel: "સામગ્રી",
      publishToMarketplaceBtn: "માર્કેટપ્લેસ પર પ્રકાશિત કરો",
      liveSuccessTitle: "કલાસેતુ AI પર લાઇવ થઈ ગયું!",
      liveSuccessSubtitle: "તમારી કૃતિ હવે દુકાનો અને તમારી દુકાનમાં ઉપલબ્ધ છે.",
      viewInYourStoreBtn: "તમારી દુકાનમાં જુઓ →",
      shareWhatsappBtn: "WhatsApp પર શેર કરો",
      exploreMarketplaceBtn: "બજારમાં જુઓ →",
    },
    slider: {
      heading: "AI ફોટો સ્ટુડિયો",
      whiteCatalog: "શુદ્ધ સફેદ કેટલોગ",
      warmStudio: "વોર્મ સ્ટુડિયો બેકગ્રાઉન્ડ",
      rawBadge: "અસલી ફોન ફોટો",
      removeBgBadge: "REMOVE.BG + AI સ્ટુડિયો",
      localAiCutoutBadge: "બ્રાઉઝર AI કટઆઉટ + સ્ટુડિયો",
      studioEnhancedBadge: "AI સ્ટુડિયો ફિનિશ",
      before: "પહેલાં",
      after: "પછી",
      backdropTerracotta: "વોર્મ ટેરાકોટા",
      backdropLinen: "મિનિમલ લિનન",
      backdropDaylight: "કુદરતી દિવસનો પ્રકાશ",
      viewSlider: "સ્લાઇડર",
      viewSideBySide: "બાજુ-બાજુ",
      authenticityBadge: "હાથવણાટની રચના અને કુદરતી સુંદરતા જાળવે છે",
    },
    fairPrice: {
      heading: "યોગ્ય કિંમત કો-પાયલટ",
      recommendedFloorSuffix: "ભલામણ કરેલ યોગ્ય કિંમત",
      fairUpliftSuffix: "યોગ્ય વધારો",
      localPriceLabel: "સામાન્ય સ્થાનિક હાટ / વચેટિયા કિંમત",
      kalasetuFloorLabel: "કલાસેતુ યોગ્ય કિંમત (સામગ્રી + યોગ્ય વેતન)",
      urbanBenchmarkLabel: "શહેરી D2C અને તહેવાર બજાર ભાવ",
      materialsLabel: "સામગ્રી",
      perHourSuffix: "/કલાક",
      fairFloorLabel: "યોગ્ય કિંમત",
      seasonalTipPrefix: "મોસમી માંગ સૂચન",
      listenBtnPrefix: "મારી ભાષામાં સાંભળો",
      stopBtnPrefix: "અવાજ રોકો",
      ttsUnsupported: "આ બ્રાઉઝરમાં અવાજ સુવિધા ઉપલબ્ધ નથી.",
      ttsUnavailable: "આ ઉપકરણમાં ભાષા અવાજ ઉપલબ્ધ નથી.",
      adjustHoursLabel: "મહેનતના કલાક બદલો",
      askingPriceLabel: "તમારી માગેલી કિંમત",
      belowFloorWarning: "યોગ્ય વેતન કરતા ઓછું છે — ઓછામાં ઓછું રાખો",
      resetRecommended: "યોગ્ય ભાવ મૂકો",
      neuralTtsBadge: "જેમિની અવાજ",
      line1Label: "કાચો માલ + કારીગર મહેનત",
      line1SubPrefix: "પ્રાદેશિક યોગ્ય વેતન ધોરણ",
      line2Label: "સીધી શિપિંગ અને પ્લેટફોર્મ ખર્ચ (8%)",
      line2Sub: "5% લોજિસ્ટિક્સ · 3% UPI અને પ્લેટફોર્મ",
      line3Label: "કારીગરની સીધી કમાણી (92%)",
      line3VsMiddleman: "વચેટિયા દર કરતા વધુ",
      acceptFairPriceBtn: "યોગ્ય કિંમત સ્વીકારો",
      fairPriceAcceptedBadge: "યોગ્ય કિંમત સ્વીકારાઈ",
    },
    ondcModal: {
      title: "ONDC Beckn કેટલોગ JSON",
      subtitle: "ઓપન નેટવર્ક ફોર ડિજિટલ કોમર્સ v1.2.0 વિક્રેતા ડેટા",
      downloadBtn: ".json ડાઉનલોડ કરો",
      copyBtn: "ONDC JSON કોપી કરો",
      copiedBtn: "ONDC ડેટા કોપી થયો",
    },
    shops: {
      eyebrow: "બધી હસ્તકલા અને દુકાનોની યાદી",
      headlineStart: "શોધો અને પસંદ કરો",
      headlineHighlight: "કારીગર હસ્તકલા",
      subtitle:
        "શ્રેણી, કિંમત અથવા ગામ, સામગ્રી અને દુકાનના નામથી હસ્તકલા શોધો.",
      searchPlaceholder: "કૃતિ, કારીગર/SHG નામ, સામગ્રી અથવા રાજ્ય શોધો...",
      clearSearch: "સાફ કરો",
      fairVerifiedOnly: "100% અસલ હસ્તકલા",
      priceAll: "બધી કિંમતો",
      priceUnder1000: "₹1,000 થી ઓછી",
      price1000to2500: "₹1,000 – ₹2,500",
      priceAbove2500: "₹2,500 થી વધુ",
      showingPrefix: "બતાવી રહ્યા છીએ",
      showingSuffix: "હસ્તનિર્મિત કૃતિઓ",
      publishedToastTitle: "તમારી કૃતિ કલાસેતુ દુકાનોમાં લાઇવ છે!",
      publishedToastDesc:
        "ખરીદદારો હવે તમારી કૃતિ જોઈને સીધો ઓર્ડર આપી શકે છે.",
      clearAll: "બધું સાફ કરો",
      activeFiltersLabel: "લાગુ ફિલ્ટર:",
      tagChipSearchPrefix: "શોધ:",
      tagChipCategoryPrefix: "શ્રેણી:",
      tagChipPricePrefix: "કિંમત:",
      tagChipTagPrefix: "ટેગ:",
      quickTagHeading: "કળા ટેગ્સ",
      sliderPrev: "અગાઉની કૃતિ",
      sliderNext: "આગળની કૃતિ",
      sliderPause: "રોકો",
      sliderResume: "ચલાવો",
      lowDataActivePill: "લો-ડેટા મોડ ચાલુ · ~1.8 MB બચ્યા",
      trustTitle: "સીધા ઓર્ડર કેવી રીતે કામ કરે છે",
      trustPillars: [
        {
          title: "ગામડામાંથી સીધી રવાનગી",
          desc: "ચકાસાયેલ ગ્રામીણ કાર્યશાળા અથવા મહિલા SHG જૂથમાંથી સીધું પેકિંગ અને શિપિંગ.",
        },
        {
          title: "GI અને યોગ્ય વેતન ચકાસાયેલ",
          desc: "કાચા માલના ખર્ચ અને કારીગરના યોગ્ય મહેનતાણા પર આધારિત પારદર્શક કિંમત.",
        },
        {
          title: "UPI અને કેશ ઓન ડિલિવરી તૈયાર",
          desc: "શૂન્ય-ફી UPI, કાર્ડ અથવા COD સાથે 4-તબક્કા ઇન્ડિયા પોસ્ટ લાઇવ ટ્રેકિંગ.",
        },
      ],
      categories: {
        all: "બધી હસ્તકલા",
        terracotta: "માટીકામ અને ટેરાકોટા",
        ceramics: "ગ્લેઝ્ડ સિરામિક",
        handloom: "હાથશાળ અને રેશમ",
        brass: "પિત્તળ અને ઢોકરા",
        embroidery: "ભરતકામ અને આભલા",
        bamboo: "વાંસ અને નેતર",
        folk: "લોક કલા અને ચિત્ર",
      },
      badgeNew: "નવું",
      badgeFairVerified: "અસલ હસ્તકલા",
      visitShop: "દુકાન જુઓ",
      placeOrder: "ઓર્ડર કરો",
      quickPreview: "ઝડપી દૃશ્ય",
      noResultsTitle: "મેળ ખાતી કોઈ હસ્તકલા મળી નથી",
      noResultsDesc:
        "શોધ સાફ કરીને અથવા બીજી શ્રેણી પસંદ કરીને ફરી પ્રયાસ કરો.",
      resetFilters: "ફિલ્ટર રીસેટ કરો",
      drawerTitle: "ચકાસાયેલ કારીગર દુકાન",
      drawerStoryHeading: "કળા વારસો અને વાર્તા",
      drawerMaterialsHeading: "અસલ હસ્તકલા સામગ્રી",
      drawerWhatsappCta: "WhatsApp પર વાત કરો",
      drawerFullPageCta: "પૂરું દુકાન પેજ ખોલો",
      drawerClose: "બંધ કરો",
      aiReviewHeading: "AI ગુણવત્તા અને યોગ્ય કિંમત સમીક્ષા",
    },
    fairPricingDrawer: {
      badgeAiDrafted: "AI એ આ યાદી કેવી રીતે બનાવી",
      aiDraftDescLive:
        "Gemini મલ્ટિમોડલ કૃતિ તપાસ અને સ્થાનિક અવાજ નોંધમાંથી તૈયાર.",
      aiDraftDescGrounded:
        "30 ક્લસ્ટરની સામગ્રી અને યોગ્ય વેતન ડેટાના આધારે કલાસેતુ AI દ્વારા તૈયાર.",
      payoutShareTitle: "કારીગરને મળતો અંદાજિત હિસ્સો",
      payoutDirectBadge: "સીધા કારીગર SHG ને",
      middlemanCompare: "વચેટિયા બજારમાં ~38% ની સરખામણીમાં",
      rawMaterialLabel: "કાચો માલ અંદાજ",
      craftLaborLabel: "હસ્તકલા મહેનત અંદાજ",
      recommendedFloorLabel: "યોગ્ય કિંમત",
      urbanCompareLabel: "શહેરી D2C સરખામણી",
      toggleBreakdownOpen: "યોગ્ય કિંમત કો-પાયલટ વિગત",
    },
    storefront: {
      backToBuyers: "ખરીદદાર પેજ પર પાછા",
      backToStudio: "સ્ટુડિયો પર પાછા",
      exploreShops: "દુકાનો જુઓ",
      verifiedHeader: "ચકાસાયેલ કલાસેતુ કારીગર દુકાન",
      shareLink: "લિંક શેર કરો",
      copiedLink: "લિંક કોપી થઈ",
      loadingText: "ચકાસાયેલ કારીગર દુકાન લોડ થઈ રહી છે...",
      notFoundTitle: "દુકાન મળી નથી",
      notFoundDesc:
        "આ કૃતિ હંગામી ડેમો સ્ટોરેજમાંથી દૂર થઈ હોઈ શકે છે. 30 સેકન્ડમાં નવી દુકાન બનાવો.",
      createInStudio: "કલાસેતુ સ્ટુડિયોમાં બનાવો",
      handmadeBadge: "100% અસલ હસ્તકલા",
      photoWarm: "વોર્મ સ્ટુડિયો",
      photoWhite: "સફેદ કેટલોગ",
      photoRaw: "અસલી ફોટો",
      craftedByPrefix: "નિર્માતા",
      directBadge: "સીધું કારીગર દુકાનમાંથી",
      heritageHeading: "કળા વારસો અને વાર્તા",
      listenStory: "વાર્તા સાંભળો",
      stopAudio: "અવાજ રોકો",
      placeOrderCta: "ઓર્ડર કરો",
      whatsappCta: "WhatsApp પર કારીગરને પૂછો",
      shippingFootnotePrefix: "સીધું ગ્રામીણ કાર્યશાળામાંથી · રવાનગી:",
    },
    footer: {
      clusters: [
        "પોખરણ ટેરાકોટા",
        "ખુર્જા ગ્લેઝ્ડ સિરામિક",
        "ચંદેરી જરી રેશમ",
        "પોચમપલ્લી ઇકત",
        "મુરાદાબાદ પિત્તળ",
        "બાડમેર આભલા ભરતકામ",
        "બરપેટા વાંસ અને નેતર",
        "રઘુરાજપુર લોક કલા",
      ],
      creditTitle: "કલાસેતુ AI",
      creditDesc:
        "એડેપ્ટિક્સ 2026 ઓપન ઇનોવેશન હેકાથોન માટે નિર્મિત (ગ્રામીણ વિકાસ અને આર્થિક સશક્તિકરણમાં AI)",
      diyaLink: "દીવા દુકાન",
      sareeLink: "સાડી દુકાન",
      potliLink: "પોટલી દુકાન",
    },
  },
};
