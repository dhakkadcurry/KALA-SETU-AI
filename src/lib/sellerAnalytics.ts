import { OrderRecord, SellerProfile, ShopListing } from "./types";

export type AnalyticsTimeframe = "7d" | "30d" | "12m";

export interface SalesChartPoint {
  key: string;
  label: string;
  ordersCount: number;
  revenue: number;
  prevRevenue: number;
  deltaVsPrevPct: number | null;
}

export interface SellerKpiSummary {
  totalRevenue: number;
  artisanPayoutTotal: number;
  artisanPayoutPct: number;
  revenueTrendPct: number;
  totalOrdersCount: number;
  ordersTrendPct: number;
  storeViews: number;
  conversionRatePct: number;
  viewsTrendPct: number;
  sellerRating: number;
  onTimeFulfillmentPct: number;
  healthTrendPct: number;
  series: SalesChartPoint[];
  topItemTitle: string;
  pendingOrdersCount: number;
  dispatchedOrdersCount: number;
  completedOrdersCount: number;
}

interface StoreAnalyticsBaseline {
  baseViews7d: number;
  baseConversionPct: number;
  baseRating: number;
  baseFulfillmentPct: number;
  points7d: number[];
  points30d: number[];
  points12m: number[];
  trends: {
    revenue: Record<AnalyticsTimeframe, number>;
    orders: Record<AnalyticsTimeframe, number>;
    views: Record<AnalyticsTimeframe, number>;
    health: Record<AnalyticsTimeframe, number>;
  };
}

const SEEDED_ANALYTICS_BASELINES: Record<string, StoreAnalyticsBaseline> = {
  "store-kutch-loom": {
    baseViews7d: 229,
    baseConversionPct: 4.8,
    baseRating: 4.9,
    baseFulfillmentPct: 98,
    points7d: [2650, 1180, 3830, 2190, 4840, 3690, 5010],
    points30d: [14200, 17900, 21450, 25600],
    points12m: [
      18400, 21200, 23900, 22400, 26100, 28900, 31400, 34200, 37500, 42900,
      46200, 49800,
    ],
    trends: {
      revenue: { "7d": 18.4, "30d": 22.1, "12m": 34.5 },
      orders: { "7d": 14.2, "30d": 16.8, "12m": 28.0 },
      views: { "7d": 12.6, "30d": 19.4, "12m": 41.2 },
      health: { "7d": 2.4, "30d": 3.1, "12m": 4.5 },
    },
  },
  "store-bankura-terracotta": {
    baseViews7d: 790,
    baseConversionPct: 5.2,
    baseRating: 4.9,
    baseFulfillmentPct: 97,
    points7d: [1480, 2220, 1680, 2960, 3410, 2840, 3920],
    points30d: [12800, 15400, 18900, 22600],
    points12m: [
      15200, 16900, 19400, 18800, 21200, 24100, 26800, 29500, 33100, 41200,
      44900, 47300,
    ],
    trends: {
      revenue: { "7d": 21.0, "30d": 17.5, "12m": 31.2 },
      orders: { "7d": 16.7, "30d": 15.0, "12m": 26.4 },
      views: { "7d": 19.2, "30d": 24.8, "12m": 38.0 },
      health: { "7d": 1.8, "30d": 2.5, "12m": 3.8 },
    },
  },
  "store-swamimalai-brass": {
    baseViews7d: 520,
    baseConversionPct: 4.6,
    baseRating: 5.0,
    baseFulfillmentPct: 99,
    points7d: [3450, 0, 5340, 2290, 4180, 3450, 5340],
    points30d: [18900, 21600, 24800, 29200],
    points12m: [
      22100, 24500, 26200, 25900, 29400, 31800, 35600, 38900, 44100, 51800,
      54200, 58600,
    ],
    trends: {
      revenue: { "7d": 15.8, "30d": 19.6, "12m": 36.4 },
      orders: { "7d": 11.4, "30d": 14.8, "12m": 24.2 },
      views: { "7d": 9.8, "30d": 16.2, "12m": 32.5 },
      health: { "7d": 3.0, "30d": 3.4, "12m": 4.9 },
    },
  },
  "store-mithila-arts": {
    baseViews7d: 590,
    baseConversionPct: 4.9,
    baseRating: 4.8,
    baseFulfillmentPct: 97,
    points7d: [2350, 1120, 2890, 3470, 2350, 4010, 5240],
    points30d: [13900, 16800, 20400, 23800],
    points12m: [
      16800, 19100, 21400, 20800, 23900, 26700, 29800, 32400, 36900, 41500,
      43800, 46900,
    ],
    trends: {
      revenue: { "7d": 24.2, "30d": 20.5, "12m": 33.8 },
      orders: { "7d": 18.0, "30d": 16.2, "12m": 27.6 },
      views: { "7d": 15.4, "30d": 21.0, "12m": 39.4 },
      health: { "7d": 2.1, "30d": 2.8, "12m": 4.1 },
    },
  },
};

const DEFAULT_STARTER_BASELINE: StoreAnalyticsBaseline = {
  baseViews7d: 210,
  baseConversionPct: 4.2,
  baseRating: 4.9,
  baseFulfillmentPct: 96,
  points7d: [0, 890, 1260, 890, 1950, 1480, 2180],
  points30d: [3800, 5100, 6900, 8650],
  points12m: [
    4200, 4900, 5600, 6100, 6800, 7400, 8200, 9100, 10200, 11800, 12600, 13400,
  ],
  trends: {
    revenue: { "7d": 12.5, "30d": 18.2, "12m": 26.0 },
    orders: { "7d": 9.5, "30d": 14.0, "12m": 21.5 },
    views: { "7d": 14.8, "30d": 17.6, "12m": 29.0 },
    health: { "7d": 1.5, "30d": 2.2, "12m": 3.4 },
  },
};

const LABELS_7D = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const LABELS_30D = ["Wk 1", "Wk 2", "Wk 3", "Wk 4"];
const LABELS_12M = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function computeSellerAnalytics(
  seller: SellerProfile,
  timeframe: AnalyticsTimeframe,
  sellerOrders: OrderRecord[],
  sellerItems: ShopListing[]
): SellerKpiSummary {
  const baseline =
    SEEDED_ANALYTICS_BASELINES[seller.id] ?? DEFAULT_STARTER_BASELINE;

  const pendingOrders = sellerOrders.filter((o) => (o.trackingStep ?? 0) < 3);
  const dispatchedOrders = sellerOrders.filter((o) => (o.trackingStep ?? 0) === 2);
  const completedOrders = sellerOrders.filter((o) => (o.trackingStep ?? 0) >= 3);

  const liveOrdersRevenue = sellerOrders.reduce(
    (sum, o) => sum + (Number(o.totalAmount) || 0),
    0
  );
  const completedLiveRevenue = completedOrders.reduce(
    (sum, o) => sum + (Number(o.totalAmount) || 0),
    0
  );

  // Average item ticket for estimating per-point historical order counts on 30D/12M
  const avgUnitTicket = Math.max(
    650,
    Math.round(
      sellerItems.reduce(
        (acc, it) => acc + (it.customAskingPrice ?? it.pricing.recommendedFloor),
        0
      ) / Math.max(1, sellerItems.length)
    )
  );

  const rawPoints =
    timeframe === "7d"
      ? baseline.points7d
      : timeframe === "30d"
      ? baseline.points30d
      : baseline.points12m;

  const labels =
    timeframe === "7d"
      ? LABELS_7D
      : timeframe === "30d"
      ? LABELS_30D
      : LABELS_12M;

  // Build 7D strictly from live sellerOrders (single source of truth matching Orders Received 1-to-1)
  let draftPoints: Array<{ key: string; label: string; ordersCount: number; revenue: number }>;
  if (timeframe === "7d") {
    const dayRevs = [0, 0, 0, 0, 0, 0, 0];
    const dayCounts = [0, 0, 0, 0, 0, 0, 0];
    for (const ord of sellerOrders) {
      const parsed = new Date(ord.createdAt);
      const utcDay = Number.isNaN(parsed.getTime()) ? 6 : parsed.getUTCDay();
      const idx = utcDay === 0 ? 6 : utcDay - 1;
      dayRevs[idx] += Number(ord.totalAmount) || 0;
      dayCounts[idx] += 1;
    }
    draftPoints = LABELS_7D.map((lbl, idx) => ({
      key: `7d-${lbl}`,
      label: lbl,
      ordersCount: dayCounts[idx],
      revenue: dayRevs[idx],
    }));
  } else {
    const isSeededStore = Boolean(SEEDED_ANALYTICS_BASELINES[seller.id]);
    const extraLiveOrdersCount = sellerOrders.length;
    draftPoints = rawPoints.map((baseRev, idx) => {
      const isLast = idx === rawPoints.length - 1;
      const priorBase = isSeededStore ? baseRev : Math.round(baseRev * 0.4);
      const revenue = isLast ? priorBase + liveOrdersRevenue : priorBase;
      const estimatedOrders =
        priorBase > 0 ? Math.max(1, Math.round(priorBase / avgUnitTicket)) : 0;
      const ordersCount = isLast
        ? extraLiveOrdersCount + (isSeededStore && extraLiveOrdersCount === 0 ? estimatedOrders : 0)
        : estimatedOrders;
      return {
        key: `${timeframe}-${labels[idx]}`,
        label: labels[idx],
        ordersCount,
        revenue,
      };
    });
  }

  const series: SalesChartPoint[] = draftPoints.map((pt, idx) => {
    const prevRevenue = idx > 0 ? draftPoints[idx - 1].revenue : 0;
    const deltaVsPrevPct =
      idx > 0 && prevRevenue > 0
        ? Math.round(((pt.revenue - prevRevenue) / prevRevenue) * 100)
        : null;
    return {
      ...pt,
      prevRevenue,
      deltaVsPrevPct,
    };
  });

  const seriesRevenueSum = series.reduce((sum, pt) => sum + pt.revenue, 0);
  const seriesOrdersSum =
    timeframe === "7d"
      ? sellerOrders.length
      : series.reduce((sum, pt) => sum + pt.ordersCount, 0);
  const artisanPayoutPct = 92;
  const artisanPayoutTotal = Math.round((seriesRevenueSum * artisanPayoutPct) / 100);

  const seededOrderBaselineCount: Record<string, number> = {
    "store-kutch-loom": 11,
    "store-bankura-terracotta": 2,
    "store-swamimalai-brass": 2,
    "store-mithila-arts": 2,
  };
  const extraOrdersBeyondSeed = Math.max(
    0,
    sellerOrders.length - (seededOrderBaselineCount[seller.id] ?? 0)
  );
  const viewMultiplier =
    timeframe === "7d" ? 1 : timeframe === "30d" ? 4.1 : 46;
  const baseViews =
    timeframe === "7d"
      ? seller.id === "store-kutch-loom"
        ? 229
        : Math.max(48, Math.round(baseline.baseViews7d * 0.25))
      : Math.round(baseline.baseViews7d * viewMultiplier);
  const storeViews = Math.max(
    seriesOrdersSum,
    baseViews + extraOrdersBeyondSeed
  );
  const conversionRatePct =
    storeViews > 0
      ? Number(((seriesOrdersSum / storeViews) * 100).toFixed(1))
      : 0;

  const completedBonus = Math.min(2, completedOrders.length * 0.5);
  const onTimeFulfillmentPct = Math.min(
    100,
    Math.round((baseline.baseFulfillmentPct + completedBonus) * 10) / 10
  );

  // Boost revenue trend slightly as live completed revenue grows
  const completionLift =
    completedLiveRevenue > 0
      ? Number(Math.min(8.5, completedLiveRevenue / 1500).toFixed(1))
      : 0;

  // Top item resolution (prefer item with highest live order revenue, else first listed artwork)
  const itemRevenueMap = new Map<string, number>();
  for (const ord of sellerOrders) {
    itemRevenueMap.set(
      ord.itemTitle,
      (itemRevenueMap.get(ord.itemTitle) ?? 0) + ord.totalAmount
    );
  }
  let topItemTitle =
    sellerItems[0]?.productTitle || seller.workPieceName || seller.storeName;
  let maxItemRev = -1;
  for (const [title, rev] of itemRevenueMap.entries()) {
    if (rev > maxItemRev) {
      maxItemRev = rev;
      topItemTitle = title;
    }
  }

  return {
    totalRevenue: seriesRevenueSum,
    artisanPayoutTotal,
    artisanPayoutPct,
    revenueTrendPct:
      seriesRevenueSum === 0
        ? 0
        : Number((baseline.trends.revenue[timeframe] + completionLift).toFixed(1)),
    totalOrdersCount: seriesOrdersSum,
    ordersTrendPct: seriesOrdersSum === 0 ? 0 : baseline.trends.orders[timeframe],
    storeViews,
    conversionRatePct,
    viewsTrendPct: baseline.trends.views[timeframe],
    sellerRating: baseline.baseRating,
    onTimeFulfillmentPct,
    healthTrendPct:
      completedOrders.length >= pendingOrders.length
        ? baseline.trends.health[timeframe]
        : 1.2,
    series,
    topItemTitle,
    pendingOrdersCount: pendingOrders.length,
    dispatchedOrdersCount: dispatchedOrders.length,
    completedOrdersCount: completedOrders.length,
  };
}
