const state = {
  payload: null,
  comparePayload: null,
  floorMinImageRows: [],
  floorMinImageRecords: [],
  buttonTop50BaseMax: null,
  djPowerTop100MaxByButton: null,
  songNewTabByTitle: null,
  djPowerHistoryCatalog: null,
  djPowerHistoryCatalogUpdatedAt: 0,
  djPowerHistoryReleaseAtByTitle: {},
  djPowerHistoryUpdateTimes: [],
  djPowerHistoryPreparing: null,
  djPowerHistorySeriesCache: new Map(),
  djPowerHistorySeriesStore: null,
  djPowerHistorySeriesStoreHydrating: null,
  djPowerHistoryPeriodCache: null,
  djPowerHistoryPeriodCacheHydrating: null,
  djPowerHistoryPeriodCacheSaveTimer: null,
  djPowerNewTabValidation: null,
  floorPatternCounts: null,
  view: "chart",
  chartMetric: "score",
  chartYMinByMetric: {},
  chartYMinAutoByMetric: {},
  chartYMaxByMetric: {},
  chartYMaxAutoByMetric: {},
  chartXRangeByMode: {},
  chartXMode: "floor",
  chartExcludedByScope: {},
  compareChartMetric: "score",
  compareChartRanges: {},
  compareChartExcludedByScope: {},
  compareHistoryMineEntries: [],
  compareHistoryOtherEntries: [],
  compareHistoryStatus: "",
  pendingSharedComparison: false,
  historyEntries: [],
  historyRows: [],
  historyMetric: "logPower",
  historyFullRange: true,
  historyYRanges: {},
  historyCompareEntries: [],
  historyComparePayload: null,
  achievementRows: [],
  achievementSelected: new Set(),
  achievementRenderToken: 0,
  selfCompareRows: [],
  selfCompareRenderToken: 0,
  comebackRenderToken: 0,
  comebackSaving: false,
  staleRecommendationRenderToken: 0,
  historyCollecting: false,
  historyStopRequested: false,
  pendingAutomaticHistoryNickname: "",
  historyRenderToken: 0,
  historyAccountNickname: "",
  historyPendingAccount: null,
  tagsRows: [],
  tagsSelected: new Set(),
  tagsUpdatedAt: 0,
  tagsLoading: false,
  tagsLoadError: "",
  hangyTagsRows: [],
  hangyTagsTargets: [],
  hangyTagsCache: null,
  hangyTagsCacheHydrated: false,
  hangySongCatalogCache: null,
  hangyTagsLoading: false,
  hangyTagsStatus: "",
  hangyTagsSortKey: "name",
  hangyTagsSortDir: "asc",
  hangyTraitMinimumsByScope: {},
  publishedTagManifest: null,
  publishedTagBaseUrl: "",
  publishedTagManifestLoading: null,
  publishedHangyScopesLoading: new Set(),
  isTestMode: false,
  sortKey: null,
  sortDir: "asc",
};

const floorLabels = Array.from({ length: 17 }, (_, n) => [1, 2, 3].map((m) => `${n + 1}.${m}`)).flat();
const SETTINGS_KEY = "vArchiveViewerSettings";
const NICKNAME_HISTORY_KEY = "vArchiveNicknameHistory";
const HISTORY_ACCOUNT_NICKNAME_KEY = "vArchiveHistoryAccountNickname";
const DEFAULT_NICKNAME = "lemoncube7";
const DEVELOPER_NICKNAME = "lemoncube7";
const API_BASE_URL = "https://v-archive.net";
const PUBLIC_APP_URL = "https://sjprojectacc.github.io/v-archive-viewer/";
const SONG_DB_URL = `${API_BASE_URL}/db/v2/songs.json`;
const DLC_DB_URL = `${API_BASE_URL}/db/dlcs.json`;
const BUTTONS = [4, 5, 6, 8];
const MAX_ACHIEVEMENT_COLUMNS = 12;
const CHART_DOT_EDGE_INSET = 6.5;
const HISTORY_REQUEST_DELAY_START = 800;
const HISTORY_REQUEST_DELAY_MIN = 100;
const HISTORY_REQUEST_DELAY_MAX = 15000;
const NETWORK_REQUEST_TIMEOUT = 20000;
const DB_NAME = "vArchiveViewerCache";
const DB_VERSION = 3;
const PROFILE_STORE = "profiles";
const HISTORY_STORE = "recordHistories";
const SHARED_DATA_STORE = "sharedData";
const HANGY_TAG_CACHE_KEY = "vArchiveHangyPatternTagsV1";
const HANGY_SONG_CATALOG_CACHE_KEY = "vArchiveHangySongCatalogV1";
const HANGY_SONG_CATALOG_CACHE_TTL = 12 * 60 * 60 * 1000;
const PRACTICE_QUEUE_KEY = "vArchivePracticeQueueV1";
const BACKUP_SCHEMA_VERSION = 1;
const CALCULATION_MODEL_VERSION = "2026.08";
const PUBLISHED_TAG_MANIFEST_PATH = "data/tag-manifest.json";
const PUBLISHED_TAG_SCHEMA_VERSION = 1;
const HANGY_TRAIT_LABELS = Object.freeze({
  brain: "능지",
  chord: "동치",
  doubleTap: "따닥",
  jack: "연타",
  longNote: "롱잡",
  roll: "드르륵",
  stream: "폭타",
  trill: "트릴",
  laser: "레이저",
  speed: "변속",
  denim: "데님",
  stair: "계단",
  flash: "순간발광",
  keypart: "키파트 지력",
  trigger: "트리거 복합",
});
const SCORE_BASE = Math.pow(30, 1 / 10);
const SCORE95_BASE = Math.pow(50, 1 / 10);
const LOGPOWER95_FLOOR_RELATION = 0.918;
const ANCHOR_FLOOR_LABEL = "15.2";
const ANCHOR_DIFFICULTY_CONSTANT = 10;
const FLOOR_STEP_RATIO = 1 / 0.9;
const TARGET_TOP50_MAX = 5000;
const TOP50_SCALE_CACHE_KEY = "vArchiveTop50ScaleCache0900DjPowerV2";
const TOP50_SCALE_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const DJPOWER_HISTORY_LEGACY_CATALOG_CACHE_KEY = "vArchiveDjPowerHistoryCatalogV1";
const DJPOWER_HISTORY_DLC_CACHE_KEY = "vArchiveDjPowerHistoryDlcsV1";
const DJPOWER_HISTORY_RELEASE_CACHE_KEY = "vArchiveDjPowerHistoryReleaseV1";
const DJPOWER_HISTORY_SERIES_LEGACY_CACHE_KEY = "vArchiveDjPowerHistorySeriesV1";
const DJPOWER_HISTORY_SERIES_CACHE_KEY = "vArchiveDjPowerHistorySeriesV2";
const DJPOWER_HISTORY_PERIOD_CACHE_KEY = "vArchiveDjPowerHistoryPeriodsV1";
const DJPOWER_HISTORY_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const DJPOWER_RELEASE_LOOKUP_RETRY_TTL = 12 * 60 * 60 * 1000;
const DJPOWER_NEW_RULE_CHANGED_AT = Date.parse("2025-09-11T00:00:00.000Z");
const DJPOWER_BASE_DLC_CODES = new Set(["R", "RV", "P1", "P2"]);
const DJPOWER_LEGACY_DLC_CODES = new Set(["TR", "CE", "T1", "T2", "T3", "ES", "P3", "TQ", "BS"]);
const DJPOWER_INITIAL_RV_TITLES = new Set(["2", "9", "25"]);
const DJPOWER_RV_CP_CODES = new Set(["RV", "CP"]);
const DJPOWER_STATIC_RELEASES = Object.freeze([
  ["2019-12-26", ["Sad Machine", "Ghost Voices"]],
  ["2020-01-02", ["Bleed", "Kingdom", "So Happy"]],
  ["2020-01-09", ["POP/STARS", "Get Jinxed"]],
  ["2020-05-21", ["Break a Spell", "Marionette", "Holy Orders (Be Just Or Be Dead)"]],
  ["2020-06-18", ["Watch Your Step", "Chemical Slave", "RockSTAR"]],
  ["2020-06-24", ["혜성"]],
  ["2020-08-06", ["I want You ~반짝★반짝 Sunshine~"]],
  ["2021-01-28", ["Dance of the Dead", "염라"]],
  ["2021-03-12", ["Grid System"]],
  ["2021-08-19", ["서울여자"]],
  ["2021-08-30", ["Relation Again (ESTi's Remix)"]],
  ["2021-09-14", ["너로피어오라"]],
  ["2022-03-17", ["너랑 있으면", "Aurora Borealis"]],
  ["2022-04-28", ["Airlock", "Daylight", "OrBiTal"]],
  ["2022-06-23", ["Angelic Tears"]],
  ["2022-10-06", ["모차르트 교향곡 40번 1악장"]],
  ["2022-11-24", ["Mr.Lonely"]],
  ["2023-01-18", ["Dancin' Planet"]],
  ["2023-03-09", ["I'M ALIVE"]],
  ["2023-04-27", ["Dark Lightning"]],
  ["2023-08-10", ["From Hell to Breakfast", "Celestial Tears"]],
  ["2023-11-23", ["SURVIVOR", "Can We Talk (Broken Dog Leg Mix)"]],
  ["2024-03-14", ["BlueWhite"]],
  ["2024-05-13", ["Re:BIRTH", "Kamui"]],
  ["2024-08-29", ["Insane Drift"]],
  ["2024-12-05", ["Kill Trap"]],
  ["2025-03-27", ["alliance", "Phoenix Virus"]],
  ["2025-07-17", ["PUPA (xi Remix)", "DUKA -Special Edit-"]],
  ["2025-10-23", ["Gate of Elysium", "AURORA"]],
  ["2026-01-29", ["DATAMOSH++"]],
  ["2026-04-08", ["River Flow"]],
  ["2026-05-07", ["MEGATØNiX PHANTØM"]],
  ["2022-01-25", ["너로피어오라 ~Original Ver.~"]],
  ["2023-06-01", ["염라 ~Original Ver.~"]],
  ["2024-12-19", ["Diomedes ~Extended Mix~"]],
  ["2026-06-26", ["Megingjord"]],
]);
const DJPOWER_STATIC_RELEASE_BY_TITLE = Object.freeze({
  "441": "2021-12-02",
  // Added with the PLI4 update despite retaining the PLI2 DLC code.
  "829": "2026-09-03",
});
const TAGS_API_URL = "https://fjwuuodmtttqohxsycvp.supabase.co/rest/v1/song_tags_2?select=song_title%2Ctags%2Caka&limit=1000";
const TAGS_ABILITY_API_URL = "https://fjwuuodmtttqohxsycvp.supabase.co/rest/v1/ability?select=id%2Cability_set&order=id";
const TAGS_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqd3V1b2RtdHR0cW9oeHN5Y3ZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxNDkwNjYsImV4cCI6MjA3MDcyNTA2Nn0.FItZtjt2v2otOUnmDtqhKG4IrPD4FjaRc_tVy-nxpsI";
const TAGS_CACHE_KEY = "vArchiveSongTagsCacheV4";
const TAGS_CACHE_SCHEMA_VERSION = 4;
const TAGS_CACHE_TTL = 24 * 60 * 60 * 1000;
const FALLBACK_BUTTON_TOP50_BASE_MAX = Object.freeze({
  4: 4128.5712345679,
  5: 3934.60154458162,
  6: 4123.30844581619,
  8: 4272.28322359396,
});
const TOP_IMAGE_COLUMNS = 5;
const TOP_IMAGE_ROWS = 6;
const TOP_IMAGE_COUNT = TOP_IMAGE_COLUMNS * TOP_IMAGE_ROWS;
const ACHIEVEMENT_IMAGE_CARD_WIDTH = 460;
const ACHIEVEMENT_IMAGE_CARD_HEIGHT = 430;
const ACHIEVEMENT_IMAGE_MARGIN = 30;
const ACHIEVEMENT_IMAGE_GAP = 16;
const DJPOWER_TARGET_TOP100_MAX = 10000;
// Piecewise exponential fit of the Tier manual curve. Each score is a segment start.
const TIER_POINT_CURVE_SEGMENTS = Object.freeze([
  Object.freeze({ start: 90, offset: 65.34685107, scale: 12.59517529, rate: 0.095727123 }),
  Object.freeze({ start: 90.77, offset: 66.31051909, scale: 12.33049328, rate: 0.105252953 }),
  Object.freeze({ start: 91.8, offset: 67.72263725, scale: 12.49493992, rate: 0.115842321 }),
  Object.freeze({ start: 92.3, offset: 68.46782597, scale: 12.3215921, rate: 0.12435358 }),
  Object.freeze({ start: 93.1, offset: 69.75759969, scale: 11.67716519, rate: 0.144447421 }),
  Object.freeze({ start: 94.5, offset: 72.37571168, scale: 12.2105534, rate: 0.169472041 }),
  Object.freeze({ start: 95.2, offset: 73.91421356, scale: 12.04071678, rate: 0.193349645 }),
  Object.freeze({ start: 96, offset: 75.92903662, scale: 12.48231765, rate: 0.218181667 }),
  Object.freeze({ start: 96.4, offset: 77.0674811, scale: 12.68519077, rate: 0.23444608 }),
  Object.freeze({ start: 96.6, offset: 77.67683437, scale: 12.04257254, rate: 0.258291201 }),
  Object.freeze({ start: 97.15, offset: 79.51536586, scale: 12.63101481, rate: 0.284277555 }),
  Object.freeze({ start: 97.35, offset: 80.25436984, scale: 12.51520758, rate: 0.303644369 }),
  Object.freeze({ start: 97.6, offset: 81.24152927, scale: 12.38860822, rate: 0.330873073 }),
  Object.freeze({ start: 97.9, offset: 82.53463895, scale: 12.26912795, rate: 0.368919984 }),
  Object.freeze({ start: 98.2, offset: 83.97068773, scale: 5050.8881151, rate: 0.001004002 }),
  Object.freeze({ start: 98.22, offset: 84.07241198, scale: 12.34121347, rate: 0.412988201 }),
  Object.freeze({ start: 98.47, offset: 85.41520829, scale: 12.0160001, rate: 0.469766382 }),
  Object.freeze({ start: 98.8, offset: 87.43064896, scale: 12.32850742, rate: 0.535418752 }),
  Object.freeze({ start: 99, offset: 88.82437129, scale: 12.42444115, rate: 0.591645062 }),
  Object.freeze({ start: 99.15, offset: 89.97771604, scale: 12.16752404, rate: 0.659678 }),
  Object.freeze({ start: 99.35, offset: 91.69417687, scale: 12.36484929, rate: 0.741433441 }),
  Object.freeze({ start: 99.49, offset: 93.04689364, scale: 12.44605454, rate: 0.817659494 }),
  Object.freeze({ start: 99.6, offset: 94.21847502, scale: 12.23315246, rate: 0.909862753 }),
  Object.freeze({ start: 99.74, offset: 95.88078558, scale: 12.32533115, rate: 1.026717024 }),
  Object.freeze({ start: 99.85, offset: 97.35481578, scale: 12.30846425, rate: 1.151658135 }),
  Object.freeze({ start: 99.95, offset: 98.85746299, scale: 12.79589923, rate: 1.244945557 }),
  Object.freeze({ start: 99.98, offset: 99.3444212, scale: 0.08596084, rate: 107.741749483 }),
]);
const TIER_NON_MAX_COMBO_PENALTY = 2;
const POINT_MAX_RATING_BY_FLOOR = Object.freeze({
  "1.1": 140, "1.2": 142, "1.3": 144,
  "2.1": 146, "2.2": 148, "2.3": 150,
  "3.1": 151, "3.2": 152, "3.3": 153,
  "4.1": 154, "4.2": 155, "4.3": 156,
  "5.1": 157, "5.2": 158, "5.3": 159,
  "6.1": 160, "6.2": 161, "6.3": 162,
  "7.1": 163, "7.2": 164, "7.3": 165,
  "8.1": 166, "8.2": 167, "8.3": 168,
  "9.1": 170, "9.2": 172, "9.3": 174,
  "10.1": 176, "10.2": 178, "10.3": 180,
  "11.1": 182, "11.2": 184, "11.3": 186,
  "12.1": 187, "12.2": 188, "12.3": 190,
  "13.1": 191, "13.2": 192, "13.3": 194,
  "14.1": 195, "14.2": 196, "14.3": 198,
  "15.1": 199, "15.2": 200, "15.3": 202,
  "16.1": 204, "16.2": 206, "16.3": 208,
  "17.1": 210, "17.2": 212, "17.3": 214,
});
const DJPOWER_SC_DIFFICULTY_CONSTANTS = Object.freeze({
  15: 44, 14: 42, 13: 40, 12: 38, 11: 36,
  10: 34, 9: 32, 8: 30, 7: 29, 6: 28,
  5: 27, 4: 26, 3: 25, 2: 24, 1: 23,
});
const FALLBACK_DJPOWER_TOP100_MAX_BY_BUTTON = Object.freeze({
  4: Object.freeze({ rawMax: 9226.44, multiplier: DJPOWER_TARGET_TOP100_MAX / 9226.44 }),
  5: Object.freeze({ rawMax: 9222.00, multiplier: DJPOWER_TARGET_TOP100_MAX / 9222.00 }),
  6: Object.freeze({ rawMax: 9253.08, multiplier: DJPOWER_TARGET_TOP100_MAX / 9253.08 }),
  8: Object.freeze({ rawMax: 9284.16, multiplier: DJPOWER_TARGET_TOP100_MAX / 9284.16 }),
});

const columns = {
  djPowerTop100: [
    ["button", "button"],
    ["djPowerGroup", "구분"],
    ["rank", "rank"],
    ["rawDjPower", "DJPower"],
    ["rawMaxDjPower", "최대 DJPower"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["score", "score"],
    ["maxCombo", "maxCombo"],
    ["updatedAt", "updatedAt"],
  ],
  top100: [
    ["button", "button"],
    ["rank", "rank"],
    ["logPower", "logPower"],
    ["floorMaxPoint", "floorMax"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["floorName", "floor"],
    ["score", "score"],
    ["maxCombo", "maxCombo"],
    ["updatedAt", "updatedAt"],
  ],
  top10095: [
    ["button", "button"],
    ["rank", "rank"],
    ["logPower", "logPower_95"],
    ["floorMaxPoint", "floorMax"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["floorName", "floor"],
    ["score", "score"],
    ["maxCombo", "maxCombo"],
    ["updatedAt", "updatedAt"],
  ],
  points: [
    ["button", "button"],
    ["rank", "rank"],
    ["rating", "rating"],
    ["estimatedRating", "estimated rating"],
    ["ratingError", "error"],
    ["maxRating", "maxrating"],
    ["ratingRate", "rate"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["floorName", "floor"],
    ["score", "score"],
    ["maxCombo", "maxCombo"],
    ["updatedAt", "updatedAt"],
  ],
  records: [
    ["button", "button"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["floor", "floor"],
    ["score", "score"],
    ["rating", "rating/maxrating"],
    ["djpower", "djpower/maxdjpower"],
    ["logPower", "logpower/maxlogpower"],
    ["updatedAt", "updatedAt"],
  ],
  history: [
    ["button", "button"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["floorName", "floor"],
    ["score", "score"],
    ["maxCombo", "maxCombo"],
    ["logPower", "logPower"],
    ["updatedAt", "updatedAt"],
  ],
  selfCompare: [
    ["button", "button"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["floorName", "floor"],
    ["previousScore", "previous score"],
    ["currentScore", "current score"],
    ["scoreDiff", "score diff"],
    ["previousLogPower", "previous logPower"],
    ["currentLogPower", "current logPower"],
    ["logPowerDiff", "logPower diff"],
    ["previousUpdatedAt", "previous updatedAt"],
    ["currentUpdatedAt", "current updatedAt"],
  ],
  floorMinScore: [
    ["button", "button"],
    ["floor", "floor"],
    ["score", "score"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["updatedAt", "updatedAt"],
  ],
  tiers: [
    ["button", "button"],
    ["top50sum", "top50sum"],
    ["tierPoint", "tierPoint"],
    ["tierName", "tierName"],
    ["nextRating", "nextRating"],
    ["nextTierName", "nextTierName"],
  ],
  djClasses: [
    ["button", "button"],
    ["djPowerSum", "djPowerSum"],
    ["djPowerConversion", "djPowerConversion"],
    ["maxDjPower", "maxDjPower"],
    ["djClass", "djClass"],
  ],
  errors: [
    ["category", "category"],
    ["button", "button"],
    ["status", "status"],
    ["message", "message"],
    ["url", "url"],
  ],
  compare: [
    ["button", "button"],
    ["name", "name"],
    ["pattern", "pattern"],
    ["level", "level"],
    ["floorName", "floor"],
    ["mineScore", "my score"],
    ["otherScore", "other score"],
    ["scoreDiff", "score diff"],
    ["mineLogPower", "my logPower"],
    ["otherLogPower", "other logPower"],
    ["logPowerDiff", "logPower diff"],
    ["minePoint", "my Point"],
    ["otherPoint", "other Point"],
    ["pointDiff", "Point diff"],
    ["mineUpdatedAt", "my updatedAt"],
    ["otherUpdatedAt", "other updatedAt"],
  ],
};

const statusText = document.querySelector("#statusText");
const summaryEl = document.querySelector("#summary");
const tableSection = document.querySelector("#tableSection");
const tableSummary = document.querySelector("#tableSummary");
const tableEl = document.querySelector("#dataTable");
const rateMetricControl = document.querySelector("#rateMetricControl");
const rateMetricSelect = document.querySelector("#rateMetricSelect");
const chartPanel = document.querySelector("#chartPanel");
const chartTooltip = document.querySelector("#chartTooltip");
const chartExclusionResetButton = document.querySelector("#chartExclusionResetButton");
const compareChartPanel = document.querySelector("#compareChartPanel");
const compareProfileSummary = document.querySelector("#compareProfileSummary");
const compareChartTitle = document.querySelector("#compareChartTitle");
const compareChartDescription = document.querySelector("#compareChartDescription");
const compareChartScaleModeSelect = document.querySelector("#compareChartScaleModeSelect");
const compareChartMetricSelect = document.querySelector("#compareChartMetricSelect");
const compareChartMinInput = document.querySelector("#compareChartMinInput");
const compareChartMaxInput = document.querySelector("#compareChartMaxInput");
const compareChartOtherMinInput = document.querySelector("#compareChartOtherMinInput");
const compareChartOtherMaxInput = document.querySelector("#compareChartOtherMaxInput");
const compareChartAutoInput = document.querySelector("#compareChartAutoInput");
const compareFloorTrendInput = document.querySelector("#compareFloorTrendInput");
const compareChartHeightInput = document.querySelector("#compareChartHeightInput");
const compareChartExclusionResetButton = document.querySelector("#compareChartExclusionResetButton");
const compareChartShareButton = document.querySelector("#compareChartShareButton");
const compareChartImageButton = document.querySelector("#compareChartImageButton");
const compareScatterChart = document.querySelector("#compareScatterChart");
const compareChartTooltip = document.querySelector("#compareChartTooltip");
const historyPanel = document.querySelector("#historyPanel");
const historyStatus = document.querySelector("#historyStatus");
const historyCollectButton = document.querySelector("#historyCollectButton");
const historyFullCollectButton = document.querySelector("#historyFullCollectButton");
const historyResetButton = document.querySelector("#historyResetButton");
const historyStopButton = document.querySelector("#historyStopButton");
const historyProgress = document.querySelector("#historyProgress");
const historyProgressBar = document.querySelector("#historyProgressBar");
const historyProgressEstimate = document.querySelector("#historyProgressEstimate");
const historyLogPowerChart = document.querySelector("#historyLogPowerChart");
const historyTooltip = document.querySelector("#historyTooltip");
const historyLegend = document.querySelector("#historyLegend");
const historyImageButton = document.querySelector("#historyImageButton");
const historyAccountUserNo = document.querySelector("#historyAccountUserNo");
const historyAccountToken = document.querySelector("#historyAccountToken");
const historyAccountLoginButton = document.querySelector("#historyAccountLoginButton");
const historyAccountFileButton = document.querySelector("#historyAccountFileButton");
const historyAccountStatus = document.querySelector("#historyAccountStatus");
const historyMetricSelect = document.querySelector("#historyMetricSelect");
const historyLineStyleSelect = document.querySelector("#historyLineStyleSelect");
const historyCompareNicknameSelect = document.querySelector("#historyCompareNicknameSelect");
const historyMergeIntervalSelect = document.querySelector("#historyMergeIntervalSelect");
const historyChartHeightInput = document.querySelector("#historyChartHeightInput");
const historyYMinInput = document.querySelector("#historyYMinInput");
const historyYMaxInput = document.querySelector("#historyYMaxInput");
const historyYRangeResetButton = document.querySelector("#historyYRangeResetButton");
const historyXAxisModeSelect = document.querySelector("#historyXAxisModeSelect");
const historyStartDate = document.querySelector("#historyStartDate");
const historyEndDate = document.querySelector("#historyEndDate");
const historyRangeResetButton = document.querySelector("#historyRangeResetButton");
const nicknameManagerPanel = document.querySelector("#nicknameManagerPanel");
const nicknameManagerList = document.querySelector("#nicknameManagerList");
const nicknameManagerInput = document.querySelector("#nicknameManagerInput");
const nicknameManagerSaveButton = document.querySelector("#nicknameManagerSaveButton");
const nicknameManagerLoadButton = document.querySelector("#nicknameManagerLoadButton");
const achievementPanel = document.querySelector("#achievementPanel");
const achievementStatus = document.querySelector("#achievementStatus");
const achievementSelectVisibleButton = document.querySelector("#achievementSelectVisibleButton");
const achievementClearButton = document.querySelector("#achievementClearButton");
const achievementImageButton = document.querySelector("#achievementImageButton");
const achievementImageV2Button = document.querySelector("#achievementImageV2Button");
const achievementColumnsInput = document.querySelector("#achievementColumnsInput");
const achievementAutoLogPowerInput = document.querySelector("#achievementAutoLogPowerInput");
const achievementAutoHoursInput = document.querySelector("#achievementAutoHoursInput");
const achievementAutoSelectButton = document.querySelector("#achievementAutoSelectButton");
const achievementSelectionSummary = document.querySelector("#achievementSelectionSummary");
const achievementList = document.querySelector("#achievementList");
const selfComparePanel = document.querySelector("#selfComparePanel");
const comebackPanel = document.querySelector("#comebackPanel");
const selfCompareStatus = document.querySelector("#selfCompareStatus");
const selfCompareStart = document.querySelector("#selfCompareStart");
const selfCompareEnd = document.querySelector("#selfCompareEnd");
const selfCompareNowButton = document.querySelector("#selfCompareNowButton");
const tagsPanel = document.querySelector("#tagsPanel");
const tagsStatus = document.querySelector("#tagsStatus");
const tagsRefreshButton = document.querySelector("#tagsRefreshButton");
const tagsClearButton = document.querySelector("#tagsClearButton");
const tagsGenreSelect = document.querySelector("#tagsGenreSelect");
const tagsBpmMinInput = document.querySelector("#tagsBpmMinInput");
const tagsBpmMaxInput = document.querySelector("#tagsBpmMaxInput");
const tagsRecordModeSelect = document.querySelector("#tagsRecordModeSelect");
const tagsWeightSelect = document.querySelector("#tagsWeightSelect");
const tagsPatternOnlyInput = document.querySelector("#tagsPatternOnlyInput");
const tagsScPatternOnlyInput = document.querySelector("#tagsScPatternOnlyInput");
const tagsMatchModeSelect = document.querySelector("#tagsMatchModeSelect");
const tagsSortSelect = document.querySelector("#tagsSortSelect");
const tagsFacetSearchInput = document.querySelector("#tagsFacetSearchInput");
const tagsSelectedSummary = document.querySelector("#tagsSelectedSummary");
const tagsFacetList = document.querySelector("#tagsFacetList");
const tagsResultSummary = document.querySelector("#tagsResultSummary");
const tagsTable = document.querySelector("#tagsTable");
const hangyTagsPanel = document.querySelector("#hangyTagsPanel");
const hangyTagsStatus = document.querySelector("#hangyTagsStatus");
const hangyTagsCollectButton = document.querySelector("#hangyTagsCollectButton");
const hangyTagsFullCollectButton = document.querySelector("#hangyTagsFullCollectButton");
const hangyTagsButtonSelect = document.querySelector("#hangyTagsButtonSelect");
const hangyTagsPatternSelect = document.querySelector("#hangyTagsPatternSelect");
const hangyTagsSearchInput = document.querySelector("#hangyTagsSearchInput");
const hangyTagsLevelMinInput = document.querySelector("#hangyTagsLevelMinInput");
const hangyTagsLevelMaxInput = document.querySelector("#hangyTagsLevelMaxInput");
const hangyTagsSumMinInput = document.querySelector("#hangyTagsSumMinInput");
const hangyTagsSumMaxInput = document.querySelector("#hangyTagsSumMaxInput");
const hangyTagsSortSelect = document.querySelector("#hangyTagsSortSelect");
const hangyTagsSortDirectionSelect = document.querySelector("#hangyTagsSortDirectionSelect");
const hangyTagsFilterResetButton = document.querySelector("#hangyTagsFilterResetButton");
const hangyTraitFilterList = document.querySelector("#hangyTraitFilterList");
const hangyTagsSummary = document.querySelector("#hangyTagsSummary");
const hangyTagsTable = document.querySelector("#hangyTagsTable");
const hangyRawTagsPanel = document.querySelector("#hangyRawTagsPanel");
const hangyRawTagsStatus = document.querySelector("#hangyRawTagsStatus");
const hangyRawTagsButtonSelect = document.querySelector("#hangyRawTagsButtonSelect");
const hangyRawTagsSearchInput = document.querySelector("#hangyRawTagsSearchInput");
const hangyRawTagsSummary = document.querySelector("#hangyRawTagsSummary");
const hangyRawTagsTable = document.querySelector("#hangyRawTagsTable");
const growthGuidePanel = document.querySelector("#growthGuidePanel");
const growthGuideModeSelect = document.querySelector("#growthGuideModeSelect");
const growthGuideSortSelect = document.querySelector("#growthGuideSortSelect");
const growthGuideSummary = document.querySelector("#growthGuideSummary");
const growthGuideTop50Table = document.querySelector("#growthGuideTop50Table");
const growthGuidePotentialTable = document.querySelector("#growthGuidePotentialTable");
const growthGuideMetricSelect = document.querySelector("#growthGuideMetricSelect");
const growthGuideChart = document.querySelector("#growthGuideChart");
const growthGuideChartHeightInput = document.querySelector("#growthGuideChartHeightInput");
const growthGuideTooltip = document.querySelector("#growthGuideTooltip");
const floorAnalysisPanel = document.querySelector("#floorAnalysisPanel");
const floorAnalysisModeSelect = document.querySelector("#floorAnalysisModeSelect");
const floorAnalysisButtonSelect = document.querySelector("#floorAnalysisButtonSelect");
const floorAnalysisScopeSelect = document.querySelector("#floorAnalysisScopeSelect");
const floorAnalysisSortSelect = document.querySelector("#floorAnalysisSortSelect");
const floorAnalysisSummary = document.querySelector("#floorAnalysisSummary");
const floorAnalysisChart = document.querySelector("#floorAnalysisChart");
const floorAnalysisImageButton = document.querySelector("#floorAnalysisImageButton");
const floorAnalysisMissing = document.querySelector("#floorAnalysisMissing");
const floorAnalysisTable = document.querySelector("#floorAnalysisTable");
const staleRecommendationsPanel = document.querySelector("#staleRecommendationsPanel");
const staleRecommendationModeSelect = document.querySelector("#staleRecommendationModeSelect");
const staleFloorMinSelect = document.querySelector("#staleFloorMinSelect");
const staleFloorMaxSelect = document.querySelector("#staleFloorMaxSelect");
const staleScoreMinInput = document.querySelector("#staleScoreMinInput");
const staleScoreMaxInput = document.querySelector("#staleScoreMaxInput");
const staleRecommendationsSummary = document.querySelector("#staleRecommendationsSummary");
const staleRecommendationsTable = document.querySelector("#staleRecommendationsTable");
const practiceQueueTable = document.querySelector("#practiceQueueTable");
const practiceQueueClearButton = document.querySelector("#practiceQueueClearButton");
const practiceCountInput = document.querySelector("#practiceCountInput");
const practiceGenerateButton = document.querySelector("#practiceGenerateButton");
const practiceStatus = document.querySelector("#practiceStatus");
const logPowerCalculatorPanel = document.querySelector("#logPowerCalculatorPanel");
const calculatorTitle = document.querySelector("#calculatorTitle");
const logPowerCalculatorContext = document.querySelector("#logPowerCalculatorContext");
const calculatorMode = document.querySelector("#calculatorMode");
const calculatorButtonControl = document.querySelector("#calculatorButtonControl");
const logPowerCalculatorButton = document.querySelector("#logPowerCalculatorButton");
const calculatorFloorControl = document.querySelector("#calculatorFloorControl");
const logPowerCalculatorFloor = document.querySelector("#logPowerCalculatorFloor");
const calculatorPatternControl = document.querySelector("#calculatorPatternControl");
const djPowerCalculatorPattern = document.querySelector("#djPowerCalculatorPattern");
const calculatorLevelControl = document.querySelector("#calculatorLevelControl");
const djPowerCalculatorLevel = document.querySelector("#djPowerCalculatorLevel");
const calculatorMaxRatingControl = document.querySelector("#calculatorMaxRatingControl");
const calculatorMaxComboControl = document.querySelector("#calculatorMaxComboControl");
const pointCalculatorMaxRating = document.querySelector("#pointCalculatorMaxRating");
const pointCalculatorMaxCombo = document.querySelector("#pointCalculatorMaxCombo");
const logPowerCalculatorScore = document.querySelector("#logPowerCalculatorScore");
const logPowerCalculatorTarget = document.querySelector("#logPowerCalculatorTarget");
const calculatorInverseTitle = document.querySelector("#calculatorInverseTitle");
const calculatorInverseDescription = document.querySelector("#calculatorInverseDescription");
const calculatorTargetLabel = document.querySelector("#calculatorTargetLabel");
const logPowerCalculatorResults = document.querySelector("#logPowerCalculatorResults");
const logPowerCalculatorBreakdown = document.querySelector("#logPowerCalculatorBreakdown");
const logPowerCalculatorScoreTable = document.querySelector("#logPowerCalculatorScoreTable");
const debugPanel = document.querySelector("#debugPanel");
const debugMetricSelect = document.querySelector("#debugMetricSelect");
const debugChartHeightInput = document.querySelector("#debugChartHeightInput");
const debugLogPowerSection = document.querySelector("#debugLogPowerSection");
const debugDjPowerSection = document.querySelector("#debugDjPowerSection");
const debugPointSection = document.querySelector("#debugPointSection");
const debugRatioInput = document.querySelector("#debugRatioInput");
const debugRatioRange = document.querySelector("#debugRatioRange");
const debugRatioResetButton = document.querySelector("#debugRatioResetButton");
const debugRatioEquation = document.querySelector("#debugRatioEquation");
const debugSummary = document.querySelector("#debugSummary");
const debugScatterChart = document.querySelector("#debugScatterChart");
const debugChartTooltip = document.querySelector("#debugChartTooltip");
const debugFloorMaxLegend = document.querySelector("#debugFloorMaxLegend");
const debugFloorTable = document.querySelector("#debugFloorTable");
const debugDjPowerSummary = document.querySelector("#debugDjPowerSummary");
const debugDjPowerChart = document.querySelector("#debugDjPowerChart");
const debugDjPowerErrorChart = document.querySelector("#debugDjPowerErrorChart");
const debugDjPowerTable = document.querySelector("#debugDjPowerTable");
const debugDjPowerScoreMin = document.querySelector("#debugDjPowerScoreMin");
const debugDjPowerScoreMax = document.querySelector("#debugDjPowerScoreMax");
const debugDjPowerErrorMin = document.querySelector("#debugDjPowerErrorMin");
const debugDjPowerErrorMax = document.querySelector("#debugDjPowerErrorMax");
const debugDjPowerRangeResetButton = document.querySelector("#debugDjPowerRangeResetButton");
const debugPointSummary = document.querySelector("#debugPointSummary");
const debugPointChart = document.querySelector("#debugPointChart");
const debugPointTable = document.querySelector("#debugPointTable");
const readmePanel = document.querySelector("#readmePanel");
const testNotesPanel = document.querySelector("#testNotesPanel");
const overviewPanel = document.querySelector("#overviewPanel");
const overviewTierTable = document.querySelector("#overviewTierTable");
const overviewDjClassTable = document.querySelector("#overviewDjClassTable");
const overviewErrorSection = document.querySelector("#overviewErrorSection");
const dataHealthRefreshButton = document.querySelector("#dataHealthRefreshButton");
const localBackupExportButton = document.querySelector("#localBackupExportButton");
const localBackupImportButton = document.querySelector("#localBackupImportButton");
const localBackupFileInput = document.querySelector("#localBackupFileInput");
const dataHealthSummary = document.querySelector("#dataHealthSummary");
const dataHealthStatus = document.querySelector("#dataHealthStatus");
const growthDigestSummary = document.querySelector("#growthDigestSummary");
const growthDigestTable = document.querySelector("#growthDigestTable");
const catalogChangeSummary = document.querySelector("#catalogChangeSummary");
const catalogChangeTable = document.querySelector("#catalogChangeTable");
const overviewErrorTable = document.querySelector("#overviewErrorTable");
const nativeOnlyEls = document.querySelectorAll(".nativeOnly");
const webOnlyEls = document.querySelectorAll(".webOnly");
const desktopOnlyEls = document.querySelectorAll(".desktopOnly");
const testOnlyEls = document.querySelectorAll(".testOnly");
const appVersionEl = document.querySelector("#appVersion");
const desktopUpdateCheckButton = document.querySelector("#desktopUpdateCheckButton");
const desktopUpdateButton = document.querySelector("#desktopUpdateButton");
const themeToggleButton = document.querySelector("#themeToggleButton");
const installAppButton = document.querySelector("#installAppButton");
const nicknameInput = document.querySelector("#nicknameInput");
const nicknameApplyButton = document.querySelector("#nicknameApplyButton");
const recentNicknamesEl = document.querySelector("#recentNicknames");
const refreshButton = document.querySelector("#refreshButton");
const fullRefreshButton = document.querySelector("#fullRefreshButton");
const viewSelect = document.querySelector("#viewSelect");
const viewTabs = document.querySelector("#viewTabs");
const viewTabButtons = [...document.querySelectorAll(".viewTab")];
const globalFilters = document.querySelector("#globalFilters");
const buttonFilterControl = document.querySelector("#buttonFilterControl");
const patternFilterControl = document.querySelector("#patternFilterControl");
const searchFilterControl = document.querySelector("#searchFilterControl");
const limitControl = document.querySelector("#limitControl");
const nameWidthControl = document.querySelector("#nameWidthControl");
const buttonFilter = document.querySelector("#buttonFilter");
const patternFilter = document.querySelector("#patternFilter");
const searchInput = document.querySelector("#searchInput");
const limitSelect = document.querySelector("#limitSelect");
const nameWidthInput = document.querySelector("#nameWidthInput");
const recordsFloorMinSelect = document.querySelector("#recordsFloorMinSelect");
const recordsFloorMaxSelect = document.querySelector("#recordsFloorMaxSelect");
const recordsOnlyEls = document.querySelectorAll(".recordsOnly");
const compareNicknameInput = document.querySelector("#compareNicknameInput");
const compareNicknameOptions = document.querySelector("#compareNicknameOptions");
const compareLoadButton = document.querySelector("#compareLoadButton");
const compareRefreshButton = document.querySelector("#compareRefreshButton");
const compareHistoryTime = document.querySelector("#compareHistoryTime");
const compareHistoryNowButton = document.querySelector("#compareHistoryNowButton");
const compareModeSelect = document.querySelector("#compareModeSelect");
const compareSortSelect = document.querySelector("#compareSortSelect");
const compareFloorMinSelect = document.querySelector("#compareFloorMinSelect");
const compareFloorMaxSelect = document.querySelector("#compareFloorMaxSelect");
const compareOnlyEls = document.querySelectorAll(".compareOnly");
const chartMetricSelect = document.querySelector("#chartMetricSelect");
const chartTitle = document.querySelector("#chartTitle");
const chartDescription = document.querySelector("#chartDescription");
const xMinLabel = document.querySelector("#xMinLabel");
const xMaxLabel = document.querySelector("#xMaxLabel");
const xMinSelect = document.querySelector("#xMinSelect");
const xMaxSelect = document.querySelector("#xMaxSelect");
const yMinInput = document.querySelector("#yMinInput");
const yMinAutoInput = document.querySelector("#yMinAutoInput");
const yMaxInput = document.querySelector("#yMaxInput");
const yMaxAutoInput = document.querySelector("#yMaxAutoInput");
const chartHeightInput = document.querySelector("#chartHeightInput");
const chartFloorMaxLegend = document.querySelector("#chartFloorMaxLegend");
const chartBelowLegend = document.querySelector("#chartBelowLegend");
const chartTop50Legend = document.querySelector("#chartTop50Legend");
const chartDjBasicLegend = document.querySelector("#chartDjBasicLegend");
const chartDjNewLegend = document.querySelector("#chartDjNewLegend");
const chartFloorMaxLegendText = document.querySelector("#chartFloorMaxLegendText");
const chartMaxLegend = document.querySelector("#chartMaxLegend");
const chartAvgLegend = document.querySelector("#chartAvgLegend");
const chartMinLegend = document.querySelector("#chartMinLegend");
const chartImageButton = document.querySelector("#chartImageButton");
const chartEl = document.querySelector("#floorScoreChart");
let achievementDragActive = false;
let achievementDragValue = true;
let achievementSuppressClick = false;

const UI_SCHEMA_VERSION = "v-log-rate-v23";
const REQUIRED_UI_IDS = [
  "statusText",
  "viewTabs",
  "globalFilters",
  "chartPanel",
  "compareChartPanel",
  "compareProfileSummary",
  "compareHistoryTime",
  "compareHistoryNowButton",
  "compareChartScaleModeSelect",
  "compareFloorTrendInput",
  "compareChartHeightInput",
  "compareChartShareButton",
  "rateMetricControl",
  "rateMetricSelect",
  "historyPanel",
  "nicknameManagerPanel",
  "nicknameManagerList",
  "nicknameManagerInput",
  "nicknameManagerSaveButton",
  "nicknameManagerLoadButton",
  "historyLineStyleSelect",
  "historyChartHeightInput",
  "historyProgressEstimate",
  "historyYMinInput",
  "historyYMaxInput",
  "historyYRangeResetButton",
  "historyXAxisModeSelect",
  "chartHeightInput",
  "achievementPanel",
  "achievementImageV2Button",
  "achievementAutoLogPowerInput",
  "achievementAutoHoursInput",
  "achievementAutoSelectButton",
  "selfComparePanel",
  "tagsPanel",
  "growthGuidePanel",
  "growthGuideModeSelect",
  "growthGuideSortSelect",
  "growthGuideTop50Table",
  "growthGuidePotentialTable",
  "growthGuideMetricSelect",
  "growthGuideChart",
  "growthGuideChartHeightInput",
  "growthGuideTooltip",
  "floorAnalysisPanel",
  "floorAnalysisModeSelect",
  "floorAnalysisButtonSelect",
  "floorAnalysisScopeSelect",
  "floorAnalysisSortSelect",
  "floorAnalysisImageButton",
  "floorAnalysisTable",
  "staleRecommendationsPanel",
  "staleRecommendationModeSelect",
  "staleFloorMinSelect",
  "staleFloorMaxSelect",
  "staleScoreMinInput",
  "staleScoreMaxInput",
  "staleRecommendationsTable",
  "logPowerCalculatorPanel",
  "calculatorMode",
  "calculatorButtonControl",
  "calculatorMaxRatingControl",
  "calculatorMaxComboControl",
  "pointCalculatorMaxRating",
  "pointCalculatorMaxCombo",
  "djPowerCalculatorPattern",
  "djPowerCalculatorLevel",
  "logPowerCalculatorTarget",
  "logPowerCalculatorScoreTable",
  "debugPanel",
  "debugChartHeightInput",
  "readmePanel",
  "testNotesPanel",
  "overviewPanel",
  "tableSection",
];

window.addEventListener("load", async () => {
  if (!ensureUiSchema()) return;
  checkWebVersion();
  renderAppVersion();
  initMobileEnvironment();
  initPwa();
  await initDesktopBridge();
  initFloorSelectors();
  applySharedCompareLinkState();
  wireEvents();
  loadTop50ScaleCache();
  await refresh(false);
  await loadPendingSharedComparison();
});

const SHARED_COMPARE_PARAMS = ["view", "user", "against", "at", "metric", "button", "pattern", "filter", "sort", "floorMin", "floorMax", "scale", "auto", "mineMin", "mineMax", "otherMin", "otherMax", "trend", "exclude"];

function applySharedCompareLinkState() {
  const params = new URLSearchParams(location.search);
  if (params.get("view") !== "compare" || !params.get("user") || !params.get("against")) return;
  nicknameInput.value = params.get("user").trim();
  compareNicknameInput.value = params.get("against").trim();
  compareHistoryTime.value = params.get("at") || "";
  setIfOptionExists(viewSelect, "compare");
  setIfOptionExists(buttonFilter, params.get("button") || "");
  setIfOptionExists(patternFilter, params.get("pattern") || "");
  setIfOptionExists(compareModeSelect, params.get("filter") || "");
  setIfOptionExists(compareSortSelect, params.get("sort") || "absScoreDiff");
  setIfOptionExists(compareFloorMinSelect, params.get("floorMin") || "1.1");
  setIfOptionExists(compareFloorMaxSelect, params.get("floorMax") || "17.3");
  setIfOptionExists(compareChartMetricSelect, params.get("metric") || "score");
  setIfOptionExists(compareChartScaleModeSelect, params.get("scale") || "same");
  compareChartAutoInput.checked = params.get("auto") !== "0";
  compareFloorTrendInput.checked = params.get("trend") !== "0";
  compareChartMinInput.value = params.get("mineMin") || "";
  compareChartMaxInput.value = params.get("mineMax") || "";
  compareChartOtherMinInput.value = params.get("otherMin") || "";
  compareChartOtherMaxInput.value = params.get("otherMax") || "";
  state.view = "compare";
  state.compareChartMetric = compareChartMetricSelect.value;
  state.pendingSharedComparison = true;
  state.pendingSharedCompareExclusions = {
    metric: compareChartMetricSelect.value,
    keys: (params.get("exclude") || "").split(",").filter(Boolean),
  };
  updateCompareChartRangeControls();
}

async function loadPendingSharedComparison() {
  if (!state.pendingSharedComparison || !compareNicknameInput.value.trim()) return;
  state.pendingSharedComparison = false;
  await loadComparison(false);
}

function checkWebVersion() {
  const current = document.querySelector('meta[name="v-archive-version"]')?.content?.trim();
  if (!current || !/^https?:$/.test(location.protocol)) return;
  const versionUrl = new URL("version", location.href);
  fetchWithTimeout(versionUrl, { cache: "no-store" }, 5000)
    .then((response) => response.ok ? response.text() : current)
    .then((latest) => {
      const next = latest.trim();
      if (!next || next === current) return;
      const appUrl = new URL(location.href);
      appUrl.searchParams.set("v", next);
      location.replace(appUrl.toString());
    })
    .catch(() => {});
}

function ensureUiSchema() {
  const missing = REQUIRED_UI_IDS.filter((id) => !document.getElementById(id));
  if (!missing.length) {
    sessionStorage.removeItem("vArchiveUiSchemaRepair");
    return true;
  }

  const isDesktop = Boolean(window.__TAURI__?.core?.invoke);
  const repairedSchema = sessionStorage.getItem("vArchiveUiSchemaRepair");
  if (isDesktop && repairedSchema !== UI_SCHEMA_VERSION) {
    sessionStorage.setItem("vArchiveUiSchemaRepair", UI_SCHEMA_VERSION);
    if (statusText) statusText.textContent = "업데이트된 화면을 다시 불러오는 중입니다...";
    const url = new URL(location.href);
    url.searchParams.set("ui-schema", UI_SCHEMA_VERSION);
    location.replace(url.toString());
    return false;
  }

  if (statusText) statusText.textContent = `화면 파일 버전 오류: ${missing.map((id) => `#${id}`).join(", ")}`;
  return false;
}

function initMobileEnvironment() {
  const compactPointer = window.matchMedia("(pointer: coarse) and (max-width: 1024px)");
  const update = () => {
    const userAgentMobile = navigator.userAgentData?.mobile === true
      || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    document.documentElement.classList.toggle("mobileEnvironment", userAgentMobile || compactPointer.matches);
  };
  update();
  compactPointer.addEventListener?.("change", update);
}

let deferredInstallPrompt = null;

function initPwa() {
  if (!/^https?:$/.test(location.protocol)) return;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installAppButton.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installAppButton.hidden = true;
  });
  installAppButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    installAppButton.disabled = true;
    try {
      await deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
    } finally {
      deferredInstallPrompt = null;
      installAppButton.hidden = true;
      installAppButton.disabled = false;
    }
  });
  if ("serviceWorker" in navigator) {
    const version = document.querySelector('meta[name="v-archive-version"]')?.content || "dev";
    navigator.serviceWorker.register(`./sw.js?v=${encodeURIComponent(version)}`, { updateViaCache: "none" }).catch(() => {});
  }
}

function renderAppVersion() {
  const version = document.querySelector('meta[name="v-archive-version"]')?.content;
  appVersionEl.textContent = version ? `v${version}` : "local";
  appVersionEl.title = version ? `배포 버전 ${version}` : "로컬 버전";
}

async function initDesktopBridge() {
  const isDesktop = Boolean(window.__TAURI__?.core?.invoke);
  nativeOnlyEls.forEach((el) => {
    el.hidden = !isDesktop;
  });
  webOnlyEls.forEach((el) => {
    el.hidden = isDesktop;
  });
  desktopOnlyEls.forEach((el) => {
    el.hidden = !isDesktop;
    el.disabled = !isDesktop;
  });
  if (!isDesktop) {
    updateConditionalTabs();
    return;
  }
  try {
    state.isTestMode = await window.__TAURI__.core.invoke("get_update_channel") === "test";
  } catch {
    state.isTestMode = false;
  }
  updateConditionalTabs();
  checkForDesktopUpdate();

}

async function checkForDesktopUpdate(announce = false) {
  const invoke = window.__TAURI__?.core?.invoke;
  if (!invoke) return;
  desktopUpdateCheckButton.disabled = true;
  if (announce) desktopUpdateCheckButton.textContent = "확인 중...";
  desktopUpdateButton.hidden = true;
  try {
    const update = await invoke("check_for_update");
    const isTestBuild = update.channel === "test";
    state.isTestMode = isTestBuild;
    updateConditionalTabs();
    const testBuildLabel = isTestBuild ? ` TEST #${update.currentBuild || 0}` : "";
    appVersionEl.textContent = `v${update.currentVersion}${testBuildLabel}`;
    appVersionEl.title = isTestBuild ? `데스크톱 테스트 빌드 ${update.currentVersion} #${update.currentBuild || 0}` : `데스크톱 버전 ${update.currentVersion}`;
    if (!update.available) {
      if (announce) statusText.textContent = isTestBuild
        ? `최신 개발자 확인 버전입니다. (v${update.currentVersion} TEST #${update.currentBuild || 0})`
        : `현재 최신 버전입니다. (v${update.currentVersion})`;
      return;
    }
    desktopUpdateButton.textContent = isTestBuild
      ? `TEST #${update.latestBuild} 업데이트`
      : `업데이트 v${update.latestVersion}`;
    desktopUpdateButton.hidden = false;
    if (announce) statusText.textContent = isTestBuild
      ? `개발자 확인 버전 TEST #${update.latestBuild} 업데이트를 사용할 수 있습니다.`
      : `v${update.latestVersion} 업데이트를 사용할 수 있습니다.`;
  } catch (error) {
    desktopUpdateButton.hidden = true;
    if (announce) statusText.textContent = `업데이트 확인 실패: ${String(error)}`;
  } finally {
    desktopUpdateCheckButton.disabled = false;
    desktopUpdateCheckButton.textContent = "업데이트 확인";
  }
}

async function installDesktopUpdate() {
  const invoke = window.__TAURI__?.core?.invoke;
  if (!invoke) return;
  desktopUpdateButton.disabled = true;
  statusText.textContent = "업데이트를 다운로드하고 있습니다...";
  try {
    await invoke("install_update");
    statusText.textContent = "업데이트를 설치하기 위해 앱을 다시 시작합니다.";
  } catch (error) {
    desktopUpdateButton.disabled = false;
    statusText.textContent = `업데이트 실패: ${String(error)}`;
  }
}

function renderAccountFileStatus(account, nickname = getCurrentNickname()) {
  historyAccountStatus.textContent = account?.fileName
    ? `${account.fileName} · ${nickname} 연결됨`
    : "account.txt 미설정";
  historyAccountStatus.title = account?.path || "";
}

function currentArchiveAccountIdentity() {
  const rows = [...(state.payload?.tiers || []), ...(state.payload?.djClasses || [])];
  const row = rows.find((item) => item?.userNo !== undefined && item?.userNo !== null && String(item.userNo).trim());
  if (!row) return null;
  return {
    userNo: String(row.userNo).trim(),
    nickname: String(row.nickname || state.payload?.nickname || getCurrentNickname()).trim(),
  };
}

async function connectVerifiedHistoryAccount(account, { deferIfUnavailable = false } = {}) {
  const identity = currentArchiveAccountIdentity();
  if (!identity) {
    if (deferIfUnavailable) {
      state.historyPendingAccount = account;
      return false;
    }
    throw new Error("현재 조회 계정의 회원 번호를 확인할 수 없습니다. 기록을 새로고침한 뒤 다시 선택해주세요.");
  }
  if (!account?.userNo || String(account.userNo) !== identity.userNo) {
    await window.__TAURI__?.core?.invoke?.("logout_history_account");
    state.historyPendingAccount = null;
    state.historyAccountNickname = "";
    appStorageRemoveItem(HISTORY_ACCOUNT_NICKNAME_KEY);
    throw new Error(`account.txt 회원 ${account?.userNo || "확인 불가"}는 현재 조회 계정 ${identity.nickname} (회원 ${identity.userNo})과 다릅니다.`);
  }
  const nickname = state.payload?.nickname || getCurrentNickname();
  state.historyPendingAccount = null;
  state.historyAccountNickname = cacheKey(nickname);
  appStorageSetItem(HISTORY_ACCOUNT_NICKNAME_KEY, state.historyAccountNickname);
  renderAccountFileStatus(account, nickname);
  return true;
}

async function completePendingHistoryAccount() {
  if (!state.historyPendingAccount) return;
  try {
    await connectVerifiedHistoryAccount(state.historyPendingAccount, { deferIfUnavailable: true });
  } catch (error) {
    historyAccountStatus.textContent = "account.txt 계정 불일치";
    historyAccountStatus.title = String(error);
    statusText.textContent = `account.txt 연결 오류: ${String(error)}`;
  }
}

async function reconnectConfiguredHistoryAccount() {
  const invoke = window.__TAURI__?.core?.invoke;
  const nickname = cacheKey(state.payload?.nickname || getCurrentNickname());
  if (!invoke || !nickname || state.historyAccountNickname === nickname) return;
  try {
    const account = await invoke("login_from_account_file", { nickname });
    state.historyPendingAccount = account;
    historyAccountStatus.textContent = "account.txt 계정 확인 중";
    await completePendingHistoryAccount();
  } catch {
    if (!state.historyPendingAccount) historyAccountStatus.textContent = "account.txt 선택 필요";
  }
}

function initFloorSelectors() {
  const options = floorLabels.map((label) => `<option value="${label}">${label}</option>`).join("");
  xMinSelect.innerHTML = options;
  xMaxSelect.innerHTML = options;
  compareFloorMinSelect.innerHTML = options;
  compareFloorMaxSelect.innerHTML = options;
  recordsFloorMinSelect.innerHTML = options;
  recordsFloorMaxSelect.innerHTML = options;
  staleFloorMinSelect.innerHTML = options;
  staleFloorMaxSelect.innerHTML = options;
  xMinSelect.value = "1.1";
  xMaxSelect.value = "17.3";
  compareFloorMinSelect.value = "1.1";
  compareFloorMaxSelect.value = "17.3";
  recordsFloorMinSelect.value = "1.1";
  recordsFloorMaxSelect.value = "17.3";
  staleFloorMinSelect.value = "1.1";
  staleFloorMaxSelect.value = "17.3";
  logPowerCalculatorFloor.innerHTML = options;
  logPowerCalculatorFloor.value = "16.1";
  viewSelect.value = "chart";
  applySavedSettings();
}

function wireEvents() {
  wireComeback();
  refreshButton.addEventListener("click", () => refresh(false));
  fullRefreshButton.addEventListener("click", () => {
    if (confirm("캐시를 무시하고 전체 기록을 다시 불러올까요?")) refresh(true);
  });
  nicknameApplyButton.addEventListener("click", () => applyNickname());
  nicknameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") applyNickname();
  });
  nicknameInput.addEventListener("input", () => saveCurrentNickname(nicknameInput.value));
  nicknameManagerSaveButton.addEventListener("click", () => saveNicknameFromManager(false));
  nicknameManagerLoadButton.addEventListener("click", () => saveNicknameFromManager(true));
  nicknameManagerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") saveNicknameFromManager(true);
  });
  viewTabButtons.forEach((button) => {
    button.addEventListener("click", () => selectView(button.dataset.view));
  });
  viewTabs.addEventListener("keydown", handleViewTabKeydown);
  rateMetricSelect.addEventListener("change", () => {
    state.sortKey = null;
    saveSettings();
    render();
  });
  [growthGuideModeSelect, growthGuideSortSelect, growthGuideMetricSelect].forEach((control) => {
    control.addEventListener("input", () => renderGrowthGuide());
  });
  wireChartHeightControl(growthGuideChartHeightInput, 430, renderGrowthGuide);
  [floorAnalysisModeSelect, floorAnalysisButtonSelect, floorAnalysisScopeSelect, floorAnalysisSortSelect].forEach((control) => {
    control.addEventListener("input", () => renderFloorAnalysis());
  });
  floorAnalysisImageButton.addEventListener("click", exportFloorAnalysisImage);
  [staleRecommendationModeSelect, staleFloorMinSelect, staleFloorMaxSelect, staleScoreMinInput, staleScoreMaxInput].forEach((control) => {
    control.addEventListener("input", () => {
      saveSettings();
      renderStaleRecommendations();
    });
  });
  staleRecommendationsTable.addEventListener("click", (event) => {
    const failureButton = event.target.closest("button[data-stale-failure-key]");
    if (failureButton) return void markStaleRecommendationFailure(failureButton.dataset.staleFailureKey || "");
    const queueButton = event.target.closest("button[data-practice-add]");
    if (queueButton) addPracticeQueueItem(queueButton.dataset.practiceAdd || "");
  });
  practiceQueueTable.addEventListener("click", handlePracticeQueueAction);
  practiceQueueClearButton.addEventListener("click", clearCompletedPracticeQueue);
  practiceGenerateButton.addEventListener("click", generateTodayPractice);
  dataHealthRefreshButton.addEventListener("click", () => void refreshDataHealth());
  localBackupExportButton.addEventListener("click", () => void exportLocalBackup());
  localBackupImportButton.addEventListener("click", () => localBackupFileInput.click());
  localBackupFileInput.addEventListener("change", () => void importLocalBackup(localBackupFileInput.files?.[0]));
  compareLoadButton.addEventListener("click", () => loadComparison(false));
  compareRefreshButton.addEventListener("click", () => loadComparison(true));
  compareNicknameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") loadComparison(false);
  });
  compareHistoryTime.addEventListener("change", async () => {
    saveSettings();
    await refreshCompareHistoricalState();
    render();
  });
  compareHistoryNowButton.addEventListener("click", () => {
    compareHistoryTime.value = "";
    saveSettings();
    void refreshCompareHistoricalState().then(render);
  });
  [viewSelect, buttonFilter, patternFilter, searchInput, limitSelect, nameWidthInput, recordsFloorMinSelect, recordsFloorMaxSelect, compareNicknameInput, compareModeSelect, compareSortSelect, compareFloorMinSelect, compareFloorMaxSelect].forEach((el) => {
    el.addEventListener("input", () => {
      if (el === viewSelect) state.sortKey = null;
      state.view = viewSelect.value;
      if ([compareSortSelect, compareModeSelect, compareFloorMinSelect, compareFloorMaxSelect].includes(el)) state.sortKey = null;
      saveSettings();
      render();
    });
  });
  chartMetricSelect.addEventListener("change", () => {
    storeCurrentChartRange();
    storeCurrentChartXRange();
    state.chartMetric = chartMetricSelect.value;
    restoreChartRange(state.chartMetric);
    saveSettings();
    renderChart();
  });
  compareChartMetricSelect.addEventListener("change", () => {
    storeCompareChartRange(state.compareChartMetric);
    state.compareChartMetric = compareChartMetricSelect.value;
    restoreCompareChartRange(state.compareChartMetric);
    saveSettings();
    renderCompareChart();
  });
  compareChartScaleModeSelect.addEventListener("change", () => {
    syncCompareChartRangesForSharedScale();
    updateCompareChartRangeControls();
    saveSettings();
    renderCompareChart();
  });
  [compareChartMinInput, compareChartMaxInput, compareChartOtherMinInput, compareChartOtherMaxInput].forEach((input) => {
    input.addEventListener("input", () => {
      compareChartAutoInput.checked = false;
      syncCompareChartRangesForSharedScale();
      updateCompareChartRangeControls();
      storeCompareChartRange();
      saveSettings();
      renderCompareChart();
    });
  });
  compareChartAutoInput.addEventListener("change", () => {
    updateCompareChartRangeControls();
    storeCompareChartRange();
    saveSettings();
    renderCompareChart();
  });
  compareFloorTrendInput.addEventListener("change", () => {
    saveSettings();
    renderCompareChart();
  });
  wireChartHeightControl(compareChartHeightInput, 600, renderCompareChart);
  compareChartExclusionResetButton.addEventListener("click", () => {
    const metric = getCompareChartMetric();
    delete state.compareChartExcludedByScope[compareChartExclusionScope(metric.key)];
    saveSettings();
    renderCompareChart();
  });
  compareChartShareButton.addEventListener("click", copyCompareShareLink);
  compareChartImageButton.addEventListener("click", exportCompareChartImage);
  [xMinSelect, xMaxSelect, yMinInput, yMinAutoInput, yMaxInput, yMaxAutoInput].forEach((el) => {
    el.addEventListener("input", () => {
      yMinInput.disabled = yMinAutoInput.checked;
      yMaxInput.disabled = ["score", "scorePoint"].includes(chartMetricSelect.value) || yMaxAutoInput.checked;
      storeCurrentChartRange();
      storeCurrentChartXRange();
      saveSettings();
      renderChart();
    });
  });
  chartImageButton.addEventListener("click", exportChartImage);
  wireChartHeightControl(chartHeightInput, 430, renderChart);
  chartExclusionResetButton.addEventListener("click", () => {
    delete state.chartExcludedByScope[chartExclusionScope(getChartMetric().key)];
    saveSettings();
    renderChart();
  });
  desktopUpdateCheckButton.addEventListener("click", () => checkForDesktopUpdate(true));
  desktopUpdateButton.addEventListener("click", installDesktopUpdate);
  historyAccountLoginButton.addEventListener("click", loginHistoryAccount);
  historyAccountFileButton.addEventListener("click", selectAccountFile);
  historyAccountToken.addEventListener("keydown", (event) => {
    if (event.key === "Enter") loginHistoryAccount();
  });
  historyCollectButton.addEventListener("click", collectRecordHistories);
  historyFullCollectButton.addEventListener("click", () => {
    if (confirm("현재 기록의 모든 패턴 히스토리를 다시 수집할까요?")) collectRecordHistories({ force: true });
  });
  historyResetButton.addEventListener("click", resetRecordHistories);
  historyImageButton.addEventListener("click", exportHistoryImage);
  historyMetricSelect.addEventListener("change", () => {
    state.historyMetric = historyMetricSelect.value;
    syncHistoryYRangeControls();
    saveSettings();
    renderHistoryView();
  });
  historyLineStyleSelect.addEventListener("change", () => {
    saveSettings();
    renderHistoryChart(state.historyEntries);
  });
  historyCompareNicknameSelect.addEventListener("change", () => {
    saveSettings();
    renderHistoryView();
  });
  historyMergeIntervalSelect.addEventListener("change", () => {
    saveSettings();
    renderHistoryView();
  });
  historyChartHeightInput.addEventListener("input", () => {
    saveSettings();
    renderHistoryChart(state.historyEntries);
  });
  historyChartHeightInput.addEventListener("change", () => {
    historyChartHeightInput.value = String(getHistoryChartHeight());
    saveSettings();
    renderHistoryChart(state.historyEntries);
  });
  [historyYMinInput, historyYMaxInput].forEach((input) => {
    input.addEventListener("input", () => {
      storeHistoryYRange();
      saveSettings();
      renderHistoryChart(state.historyEntries);
    });
  });
  historyYRangeResetButton.addEventListener("click", () => {
    delete state.historyYRanges[historyMetricSelect.value];
    syncHistoryYRangeControls();
    saveSettings();
    renderHistoryChart(state.historyEntries);
  });
  historyXAxisModeSelect.addEventListener("change", () => {
    saveSettings();
    renderHistoryChart(state.historyEntries);
  });
  wireChartHeightControl(debugChartHeightInput, 430, renderDebugView);
  [historyStartDate, historyEndDate].forEach((input) => {
    input.addEventListener("input", () => {
      state.historyFullRange = !historyStartDate.value && !historyEndDate.value;
      saveSettings();
      renderHistoryView();
    });
  });
  historyRangeResetButton.addEventListener("click", () => {
    state.historyFullRange = true;
    historyStartDate.value = "";
    historyEndDate.value = "";
    saveSettings();
    renderHistoryView();
  });
  achievementColumnsInput.addEventListener("input", () => {
    achievementColumnsInput.value = String(Math.min(MAX_ACHIEVEMENT_COLUMNS, Math.max(1, Number(achievementColumnsInput.value) || 1)));
    saveSettings();
  });
  [achievementAutoLogPowerInput, achievementAutoHoursInput].forEach((input) => {
    input.addEventListener("input", saveSettings);
  });
  achievementAutoSelectButton.addEventListener("click", autoSelectAchievements);
  achievementSelectVisibleButton.addEventListener("click", selectVisibleAchievements);
  achievementClearButton.addEventListener("click", () => {
    state.achievementSelected.clear();
    syncAchievementColumnsToSelection();
    renderAchievementList();
  });
  achievementImageButton.addEventListener("click", () => exportAchievementImage(1));
  achievementImageV2Button.addEventListener("click", () => exportAchievementImage(2));
  achievementList.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-achievement-id]");
    if (!checkbox) return;
    const id = decodeURIComponent(checkbox.dataset.achievementId || "");
    if (checkbox.checked) state.achievementSelected.add(id);
    else state.achievementSelected.delete(id);
    syncAchievementColumnsToSelection();
    renderAchievementList();
  });
  achievementList.addEventListener("pointerdown", startAchievementDragSelection);
  achievementList.addEventListener("pointerover", continueAchievementDragSelection);
  achievementList.addEventListener("dragstart", (event) => event.preventDefault());
  achievementList.addEventListener("click", (event) => {
    if (!achievementSuppressClick) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  document.addEventListener("pointerup", finishAchievementDragSelection);
  document.addEventListener("pointercancel", finishAchievementDragSelection);
  [selfCompareStart, selfCompareEnd].forEach((input) => {
    input.addEventListener("input", () => {
      state.sortKey = null;
      saveSettings();
      renderSelfCompareView();
    });
  });
  selfCompareNowButton.addEventListener("click", () => {
    selfCompareEnd.value = "";
    saveSettings();
    renderSelfCompareView();
  });
  [tagsGenreSelect, tagsBpmMinInput, tagsBpmMaxInput, tagsRecordModeSelect, tagsWeightSelect, tagsPatternOnlyInput, tagsScPatternOnlyInput, tagsMatchModeSelect, tagsSortSelect, tagsFacetSearchInput].forEach((control) => {
    control.addEventListener("input", () => {
      saveSettings();
      renderTagsView();
    });
  });
  tagsFacetList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tag-value]");
    if (!button) return;
    const tag = decodeURIComponent(button.dataset.tagValue || "");
    if (!tag) return;
    if (state.tagsSelected.has(tag)) state.tagsSelected.delete(tag);
    else state.tagsSelected.add(tag);
    saveSettings();
    renderTagsView();
  });
  tagsClearButton.addEventListener("click", () => {
    tagsGenreSelect.value = "";
    tagsBpmMinInput.value = "";
    tagsBpmMaxInput.value = "";
    tagsRecordModeSelect.value = "";
    tagsWeightSelect.value = "";
    tagsPatternOnlyInput.checked = true;
    tagsScPatternOnlyInput.checked = false;
    tagsMatchModeSelect.value = "all";
    tagsSortSelect.value = "name";
    tagsFacetSearchInput.value = "";
    state.tagsSelected.clear();
    saveSettings();
    renderTagsView();
  });
  tagsRefreshButton.addEventListener("click", () => loadTagsData(true));
  hangyTagsCollectButton.addEventListener("click", () => collectHangyTags(false));
  hangyTagsFullCollectButton.addEventListener("click", () => collectHangyTags(true));
  [hangyTagsButtonSelect, hangyTagsPatternSelect].forEach((control) => {
    control.addEventListener("change", () => {
      saveSettings();
      refreshHangyTargetsFromCachedCatalog();
      loadHangyTagsFromCache();
      renderHangyTagsView();
      refreshPublishedHangyTags(false);
    });
  });
  hangyRawTagsButtonSelect.addEventListener("change", () => refreshHangyRawTagsView());
  hangyRawTagsSearchInput.addEventListener("input", () => renderHangyRawTagsView());
  [hangyTagsSearchInput, hangyTagsLevelMinInput, hangyTagsLevelMaxInput, hangyTagsSumMinInput, hangyTagsSumMaxInput].forEach((control) => {
    control.addEventListener("input", () => {
      saveSettings();
      renderHangyTagsView();
    });
  });
  hangyTagsSortSelect.addEventListener("change", () => {
    state.hangyTagsSortKey = hangyTagsSortSelect.value;
    saveSettings();
    renderHangyTagsView();
  });
  hangyTagsSortDirectionSelect.addEventListener("change", () => {
    state.hangyTagsSortDir = hangyTagsSortDirectionSelect.value;
    saveSettings();
    renderHangyTagsView();
  });
  hangyTraitFilterList.addEventListener("change", (event) => {
    const select = event.target.closest("select[data-hangy-trait]");
    if (!select) return;
    const minimums = currentHangyTraitMinimums();
    const value = Number(select.value) || 0;
    if (value) minimums[select.dataset.hangyTrait] = value;
    else delete minimums[select.dataset.hangyTrait];
    saveSettings();
    renderHangyTagsView();
  });
  hangyTagsFilterResetButton.addEventListener("click", () => {
    hangyTagsSearchInput.value = "";
    hangyTagsLevelMinInput.value = "";
    hangyTagsLevelMaxInput.value = "";
    hangyTagsSumMinInput.value = "";
    hangyTagsSumMaxInput.value = "";
    delete state.hangyTraitMinimumsByScope[hangyTagsScopeKey(hangyTagsButtonSelect.value, hangyTagsPatternSelect.value)];
    state.hangyTagsSortKey = "name";
    state.hangyTagsSortDir = "asc";
    saveSettings();
    renderHangyTagsView();
  });
  debugMetricSelect.addEventListener("change", () => {
    saveSettings();
    renderDebugView();
  });
  debugRatioInput.addEventListener("input", () => {
    setDebugRatio(debugRatioInput.value);
    saveSettings();
    renderDebugView();
  });
  debugRatioRange.addEventListener("input", () => {
    setDebugRatio(debugRatioRange.value);
    saveSettings();
    renderDebugView();
  });
  debugRatioResetButton.addEventListener("click", () => {
    setDebugRatio(currentFloorRelation());
    saveSettings();
    renderDebugView();
  });
  [debugDjPowerScoreMin, debugDjPowerScoreMax, debugDjPowerErrorMin, debugDjPowerErrorMax].forEach((control) => {
    control.addEventListener("input", () => {
      saveSettings();
      renderDebugView();
    });
  });
  debugDjPowerRangeResetButton.addEventListener("click", () => {
    debugDjPowerScoreMin.value = "";
    debugDjPowerScoreMax.value = "";
    debugDjPowerErrorMin.value = "";
    debugDjPowerErrorMax.value = "";
    saveSettings();
    renderDebugView();
  });
  [calculatorMode, logPowerCalculatorButton, logPowerCalculatorFloor, djPowerCalculatorPattern, djPowerCalculatorLevel, pointCalculatorMaxRating, pointCalculatorMaxCombo, logPowerCalculatorScore, logPowerCalculatorTarget].forEach((control) => {
    control.addEventListener("input", () => {
      saveSettings();
      renderLogPowerCalculator();
    });
  });
  themeToggleButton.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    saveSettings();
  });
  document.addEventListener("wheel", handleWheelControl, { passive: false });
  historyStopButton.addEventListener("click", () => {
    state.historyStopRequested = true;
    historyStatus.textContent = "현재 요청이 끝나면 중지합니다.";
  });
  window.addEventListener("resize", () => {
    renderChart();
    renderCompareChart();
    renderDebugView();
  });
}

function applySavedSettings() {
  const settings = loadSettings();
  nicknameInput.value = settings.nickname || getNicknameHistory()[0] || DEFAULT_NICKNAME;
  renderRecentNicknames();
  const legacyRateViews = new Set(["top100", "points", "djPowerTop100"]);
  const savedView = settings.view || "chart";
  setIfOptionExists(rateMetricSelect, legacyRateViews.has(savedView) ? savedView : settings.rateMetric || "top100");
  setIfOptionExists(viewSelect, legacyRateViews.has(savedView) ? "rate" : savedView);
  setIfOptionExists(buttonFilter, settings.buttonFilter || "");
  setIfOptionExists(patternFilter, settings.patternFilter || "");
  setIfOptionExists(limitSelect, settings.limitSelect || "100");
  setIfOptionExists(chartMetricSelect, settings.chartMetric || "score");
  setIfOptionExists(xMinSelect, settings.xMin || "1.1");
  setIfOptionExists(xMaxSelect, settings.xMax || "17.3");
  state.chartMetric = chartMetricSelect.value;
  state.chartYMinByMetric = { score: settings.yMin || "", ...(settings.chartYMinByMetric || {}) };
  state.chartYMinAutoByMetric = { score: settings.yMinAuto !== false, ...(settings.chartYMinAutoByMetric || {}) };
  state.chartYMaxByMetric = { score: "100", scorePoint: "10", ...(settings.chartYMaxByMetric || {}) };
  state.chartYMaxAutoByMetric = { score: true, scorePoint: true, ...(settings.chartYMaxAutoByMetric || {}) };
  state.chartXRangeByMode = {
    floor: { min: settings.xMin || "1.1", max: settings.xMax || "17.3" },
    ...(settings.chartXRangeByMode || {}),
  };
  state.chartExcludedByScope = settings.chartExcludedByScope || {};
  restoreChartRange(state.chartMetric);
  searchInput.value = settings.search || "";
  nameWidthInput.value = settings.nameWidth || "320";
  compareNicknameInput.value = settings.compareNickname || "";
  compareHistoryTime.value = settings.compareHistoryTime || "";
  setIfOptionExists(compareModeSelect, settings.compareMode || "");
  setIfOptionExists(compareSortSelect, settings.compareSort || "absScoreDiff");
  setIfOptionExists(compareFloorMinSelect, settings.compareFloorMin || "1.1");
  setIfOptionExists(compareFloorMaxSelect, settings.compareFloorMax || "17.3");
  setIfOptionExists(recordsFloorMinSelect, settings.recordsFloorMin || "1.1");
  setIfOptionExists(recordsFloorMaxSelect, settings.recordsFloorMax || "17.3");
  setIfOptionExists(staleFloorMinSelect, settings.staleFloorMin || "1.1");
  setIfOptionExists(staleFloorMaxSelect, settings.staleFloorMax || "17.3");
  setIfOptionExists(staleRecommendationModeSelect, settings.staleRecommendationMode || "stale");
  staleScoreMinInput.value = settings.staleScoreMin ?? "0";
  staleScoreMaxInput.value = settings.staleScoreMax ?? "100";
  setIfOptionExists(compareChartMetricSelect, settings.compareChartMetric || "score");
  setIfOptionExists(compareChartScaleModeSelect, settings.compareChartScaleMode || (settings.compareChartIndividualScale === true ? "individual" : "same"));
  compareFloorTrendInput.checked = settings.compareFloorTrend !== false;
  syncCompareChartRangesForSharedScale();
  state.compareChartMetric = compareChartMetricSelect.value;
  compareChartHeightInput.value = String(clampChartHeight(settings.compareChartHeight, 600));
  chartHeightInput.value = String(clampChartHeight(settings.chartHeight, 430));
  debugChartHeightInput.value = String(clampChartHeight(settings.debugChartHeight, 430));
  state.compareChartRanges = settings.compareChartRanges || {};
  state.compareChartExcludedByScope = settings.compareChartExcludedByScope || {};
  historyStartDate.value = normalizeHistoryDateTimeInput(settings.historyStartDate, false);
  historyEndDate.value = normalizeHistoryDateTimeInput(settings.historyEndDate, true);
  state.historyFullRange = settings.historyFullRange === true
    || (settings.historyFullRange === undefined && !historyStartDate.value && !historyEndDate.value);
  setIfOptionExists(historyMetricSelect, settings.historyMetric || "logPower");
  state.historyMetric = historyMetricSelect.value;
  setIfOptionExists(historyLineStyleSelect, settings.historyLineStyle || "step");
  state.historyYRanges = settings.historyYRanges && typeof settings.historyYRanges === "object" ? settings.historyYRanges : {};
  syncHistoryYRangeControls();
  historyCompareNicknameSelect.dataset.savedValue = settings.historyCompareNickname || "";
  setIfOptionExists(historyMergeIntervalSelect, settings.historyMergeInterval || "0");
  historyChartHeightInput.value = String(Math.min(900, Math.max(240, Number(settings.historyChartHeight) || 360)));
  setIfOptionExists(historyXAxisModeSelect, settings.historyXAxisMode || "thirds");
  achievementColumnsInput.value = String(Math.min(MAX_ACHIEVEMENT_COLUMNS, Math.max(1, Number(settings.achievementColumns) || 1)));
  achievementAutoLogPowerInput.value = String(Math.max(0, Number(settings.achievementAutoLogPower) || 1));
  achievementAutoHoursInput.value = String(Math.max(1, Number(settings.achievementAutoHours) || 72));
  selfCompareStart.value = settings.selfCompareStart || "";
  selfCompareEnd.value = settings.selfCompareEnd || "";
  setIfOptionExists(logPowerCalculatorButton, settings.logPowerCalculatorButton || "");
  setIfOptionExists(calculatorMode, settings.calculatorMode || "logPower");
  pointCalculatorMaxRating.value = String(Math.max(0, Number(settings.pointCalculatorMaxRating) || 100));
  pointCalculatorMaxCombo.checked = settings.pointCalculatorMaxCombo !== false;
  setIfOptionExists(logPowerCalculatorFloor, settings.logPowerCalculatorFloor || "16.1");
  setIfOptionExists(djPowerCalculatorPattern, settings.djPowerCalculatorPattern || "SC");
  djPowerCalculatorLevel.value = String(Math.min(15, Math.max(1, Number(settings.djPowerCalculatorLevel) || 15)));
  logPowerCalculatorScore.value = settings.logPowerCalculatorScore || "99";
  logPowerCalculatorTarget.value = settings.logPowerCalculatorTarget || "50";
  setIfOptionExists(tagsRecordModeSelect, settings.tagsRecordMode || "");
  setIfOptionExists(tagsWeightSelect, settings.tagsWeight || "");
  tagsPatternOnlyInput.checked = settings.tagsPatternOnlyDefaultV1 ? settings.tagsPatternOnly !== false : true;
  tagsScPatternOnlyInput.checked = Boolean(settings.tagsScPatternOnly ?? settings.tagsExcludeMx);
  setIfOptionExists(tagsMatchModeSelect, settings.tagsMatchMode || "all");
  setIfOptionExists(tagsSortSelect, settings.tagsSort || "name");
  tagsBpmMinInput.value = settings.tagsBpmMin || "";
  tagsBpmMaxInput.value = settings.tagsBpmMax || "";
  tagsFacetSearchInput.value = settings.tagsFacetSearch || "";
  tagsGenreSelect.dataset.savedValue = settings.tagsGenre || "";
  state.tagsSelected = new Set(Array.isArray(settings.tagsSelected) ? settings.tagsSelected.filter(Boolean) : []);
  setIfOptionExists(hangyTagsButtonSelect, settings.hangyTagsButton || "4");
  setIfOptionExists(hangyTagsPatternSelect, settings.hangyTagsPattern || "SC");
  hangyTagsSearchInput.value = settings.hangyTagsSearch || "";
  hangyTagsLevelMinInput.value = settings.hangyTagsLevelMin || "";
  hangyTagsLevelMaxInput.value = settings.hangyTagsLevelMax || "";
  hangyTagsSumMinInput.value = settings.hangyTagsSumMin || "";
  hangyTagsSumMaxInput.value = settings.hangyTagsSumMax || "";
  state.hangyTagsSortKey = settings.hangyTagsSortKey || "name";
  state.hangyTagsSortDir = settings.hangyTagsSortDir === "desc" ? "desc" : "asc";
  state.hangyTraitMinimumsByScope = settings.hangyTraitMinimumsByScope
    && typeof settings.hangyTraitMinimumsByScope === "object"
    && !Array.isArray(settings.hangyTraitMinimumsByScope)
    ? settings.hangyTraitMinimumsByScope
    : {};
  setIfOptionExists(debugMetricSelect, settings.debugMetric || "logPower");
  const savedDebugRatio = Number(settings.debugRatio);
  const migratedDebugRatio = Math.abs(savedDebugRatio - 0.905) < 1e-9 ? currentFloorRelation() : settings.debugRatio;
  setDebugRatio(migratedDebugRatio || currentFloorRelation());
  const hasRatioRangeSettings = settings.debugDjPowerRangeKind === "ratio";
  debugDjPowerScoreMin.value = hasRatioRangeSettings ? settings.debugDjPowerScoreMin || "" : "";
  debugDjPowerScoreMax.value = hasRatioRangeSettings ? settings.debugDjPowerScoreMax || "" : "";
  debugDjPowerErrorMin.value = hasRatioRangeSettings ? settings.debugDjPowerErrorMin || "" : "";
  debugDjPowerErrorMax.value = hasRatioRangeSettings ? settings.debugDjPowerErrorMax || "" : "";
  applyTheme(settings.theme || "light");
  restoreCompareChartRange(state.compareChartMetric);
  state.view = viewSelect.value;
  applyNameWidth();
  updateCompareControls();
}

function saveSettings() {
  storeCurrentChartRange();
  storeCurrentChartXRange();
  storeCompareChartRange();
  const settings = {
    view: viewSelect.value,
    rateMetric: rateMetricSelect.value,
    buttonFilter: buttonFilter.value,
    patternFilter: patternFilter.value,
    search: searchInput.value,
    nickname: getCurrentNickname(),
    compareNickname: compareNicknameInput.value.trim(),
    compareHistoryTime: compareHistoryTime.value,
    compareMode: compareModeSelect.value,
    compareSort: compareSortSelect.value,
    compareFloorMin: compareFloorMinSelect.value,
    compareFloorMax: compareFloorMaxSelect.value,
    recordsFloorMin: recordsFloorMinSelect.value,
    recordsFloorMax: recordsFloorMaxSelect.value,
    staleFloorMin: staleFloorMinSelect.value,
    staleFloorMax: staleFloorMaxSelect.value,
    staleRecommendationMode: staleRecommendationModeSelect.value,
    staleScoreMin: staleScoreMinInput.value,
    staleScoreMax: staleScoreMaxInput.value,
    compareChartMetric: compareChartMetricSelect.value,
    compareChartScaleMode: compareChartScaleModeSelect.value,
    compareFloorTrend: compareFloorTrendInput.checked,
    compareChartRanges: state.compareChartRanges,
    compareChartExcludedByScope: state.compareChartExcludedByScope,
    compareChartHeight: compareChartHeightInput.value,
    chartHeight: chartHeightInput.value,
    debugChartHeight: debugChartHeightInput.value,
    limitSelect: limitSelect.value,
    nameWidth: nameWidthInput.value,
    chartMetric: chartMetricSelect.value,
    xMin: xMinSelect.value,
    xMax: xMaxSelect.value,
    yMin: yMinInput.value,
    yMinAuto: yMinAutoInput.checked,
    chartYMinByMetric: state.chartYMinByMetric,
    chartYMinAutoByMetric: state.chartYMinAutoByMetric,
    chartYMaxByMetric: state.chartYMaxByMetric,
    chartYMaxAutoByMetric: state.chartYMaxAutoByMetric,
    chartXRangeByMode: state.chartXRangeByMode,
    chartExcludedByScope: state.chartExcludedByScope,
    historyStartDate: historyStartDate.value,
    historyEndDate: historyEndDate.value,
    historyFullRange: state.historyFullRange,
    historyMetric: historyMetricSelect.value,
    historyLineStyle: historyLineStyleSelect.value,
    historyCompareNickname: historyCompareNicknameSelect.value,
    historyMergeInterval: historyMergeIntervalSelect.value,
    historyChartHeight: historyChartHeightInput.value,
    historyYRanges: state.historyYRanges,
    historyXAxisMode: historyXAxisModeSelect.value,
    achievementColumns: achievementColumnsInput.value,
    achievementAutoLogPower: achievementAutoLogPowerInput.value,
    achievementAutoHours: achievementAutoHoursInput.value,
    selfCompareStart: selfCompareStart.value,
    selfCompareEnd: selfCompareEnd.value,
    logPowerCalculatorButton: logPowerCalculatorButton.value,
    calculatorMode: calculatorMode.value,
    pointCalculatorMaxRating: pointCalculatorMaxRating.value,
    pointCalculatorMaxCombo: pointCalculatorMaxCombo.checked,
    logPowerCalculatorFloor: logPowerCalculatorFloor.value,
    djPowerCalculatorPattern: djPowerCalculatorPattern.value,
    djPowerCalculatorLevel: djPowerCalculatorLevel.value,
    logPowerCalculatorScore: logPowerCalculatorScore.value,
    logPowerCalculatorTarget: logPowerCalculatorTarget.value,
    tagsGenre: tagsGenreSelect.value,
    tagsBpmMin: tagsBpmMinInput.value,
    tagsBpmMax: tagsBpmMaxInput.value,
    tagsRecordMode: tagsRecordModeSelect.value,
    tagsWeight: tagsWeightSelect.value,
    tagsPatternOnly: tagsPatternOnlyInput.checked,
    tagsPatternOnlyDefaultV1: true,
    tagsScPatternOnly: tagsScPatternOnlyInput.checked,
    tagsMatchMode: tagsMatchModeSelect.value,
    tagsSort: tagsSortSelect.value,
    tagsFacetSearch: tagsFacetSearchInput.value,
    tagsSelected: [...state.tagsSelected],
    hangyTagsButton: hangyTagsButtonSelect.value,
    hangyTagsPattern: hangyTagsPatternSelect.value,
    hangyTagsSearch: hangyTagsSearchInput.value,
    hangyTagsLevelMin: hangyTagsLevelMinInput.value,
    hangyTagsLevelMax: hangyTagsLevelMaxInput.value,
    hangyTagsSumMin: hangyTagsSumMinInput.value,
    hangyTagsSumMax: hangyTagsSumMaxInput.value,
    hangyTagsSortKey: state.hangyTagsSortKey,
    hangyTagsSortDir: state.hangyTagsSortDir,
    hangyTraitMinimumsByScope: state.hangyTraitMinimumsByScope,
    debugMetric: debugMetricSelect.value,
    debugRatio: debugRatioInput.value,
    debugDjPowerScoreMin: debugDjPowerScoreMin.value,
    debugDjPowerScoreMax: debugDjPowerScoreMax.value,
    debugDjPowerErrorMin: debugDjPowerErrorMin.value,
    debugDjPowerErrorMax: debugDjPowerErrorMax.value,
    debugDjPowerRangeKind: "ratio",
    theme: document.documentElement.dataset.theme || "light",
  };
  appStorageSetItem(SETTINGS_KEY, JSON.stringify(settings));
  applyNameWidth();
}

function storeCurrentChartXRange() {
  const mode = state.chartXMode || "floor";
  if (!xMinSelect?.value || !xMaxSelect?.value) return;
  state.chartXRangeByMode[mode] = { min: xMinSelect.value, max: xMaxSelect.value };
}

function storeCurrentChartRange() {
  const metric = state.chartMetric || chartMetricSelect?.value || "score";
  state.chartYMinByMetric[metric] = yMinInput?.value || "";
  state.chartYMinAutoByMetric[metric] = yMinAutoInput?.checked !== false;
  state.chartYMaxByMetric[metric] = yMaxInput?.value || "";
  state.chartYMaxAutoByMetric[metric] = yMaxAutoInput?.checked !== false;
}

function restoreChartRange(metric) {
  yMinInput.value = state.chartYMinByMetric[metric] || "";
  yMinAutoInput.checked = state.chartYMinAutoByMetric[metric] !== false;
  yMinInput.disabled = yMinAutoInput.checked;
  const fixedMaxValue = metric === "score" ? "100" : metric === "scorePoint" ? "10" : "";
  const fixedMax = Boolean(fixedMaxValue);
  yMaxInput.value = fixedMax ? fixedMaxValue : state.chartYMaxByMetric[metric] || "";
  yMaxAutoInput.checked = fixedMax || state.chartYMaxAutoByMetric[metric] !== false;
  yMaxAutoInput.disabled = fixedMax;
  yMaxInput.disabled = fixedMax || yMaxAutoInput.checked;
}

function loadSettings() {
  try {
    return JSON.parse(appStorageGetItem(SETTINGS_KEY) || "{}");
  } catch {
    return {};
  }
}

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  themeToggleButton.textContent = next === "dark" ? "라이트 모드" : "다크 모드";
  themeToggleButton.setAttribute("aria-pressed", String(next === "dark"));
}

function handleWheelControl(event) {
  const control = event.target.closest("select, input[type='number'], input[type='range'], input[type='date'], input[type='datetime-local']");
  if (!control || control.disabled || control.readOnly || event.deltaY === 0) return;
  event.preventDefault();
  const direction = event.deltaY > 0 ? 1 : -1;
  if (control instanceof HTMLSelectElement) {
    let nextIndex = control.selectedIndex + direction;
    while (nextIndex >= 0 && nextIndex < control.options.length && control.options[nextIndex].disabled) nextIndex += direction;
    if (nextIndex < 0 || nextIndex >= control.options.length) return;
    control.selectedIndex = nextIndex;
  } else {
    if (!control.value && (control.type === "date" || control.type === "datetime-local")) return;
    if (control.type === "datetime-local") {
      const value = new Date(control.value).getTime();
      if (!Number.isFinite(value)) return;
      const min = control.min ? new Date(control.min).getTime() : -Infinity;
      const max = control.max ? new Date(control.max).getTime() : Infinity;
      const next = Math.max(min, Math.min(max, value + direction * 86400000));
      control.value = formatDateTimeInput(next);
      control.dispatchEvent(new Event("input", { bubbles: true }));
      control.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    const singleStepControl = control === achievementColumnsInput || control === djPowerCalculatorLevel
      || control === historyChartHeightInput || control === chartHeightInput
      || control === compareChartHeightInput || control === debugChartHeightInput;
    const stepCount = control.type === "number" || control.type === "range"
      ? (singleStepControl ? 1 : control === achievementAutoHoursInput ? 6 : event.shiftKey ? 10 : 5)
      : 1;
    try {
      direction > 0 ? control.stepDown(stepCount) : control.stepUp(stepCount);
    } catch {
      return;
    }
  }
  control.dispatchEvent(new Event("input", { bubbles: true }));
  control.dispatchEvent(new Event("change", { bubbles: true }));
}

function loadTop50ScaleCache() {
  try {
    const cached = JSON.parse(appStorageGetItem(TOP50_SCALE_CACHE_KEY) || "null");
    if (!isValidButtonTop50BaseMax(cached?.baseMaxByButton)
      || !isValidDjPowerTop100Max(cached?.djPowerTop100MaxByButton)
      || !isValidFloorPatternCounts(cached?.floorPatternCounts)
      || !cached?.songNewTabByTitle || typeof cached.songNewTabByTitle !== "object") return null;
    state.buttonTop50BaseMax = cached.baseMaxByButton;
    state.djPowerTop100MaxByButton = cached.djPowerTop100MaxByButton;
    state.floorPatternCounts = cached.floorPatternCounts;
    state.songNewTabByTitle = cached.songNewTabByTitle;
    return cached;
  } catch {
    return null;
  }
}

async function refreshTop50ScaleCache(force = false) {
  const cached = loadTop50ScaleCache();
  if (!force && cached && Date.now() - Number(cached.updatedAt || 0) < TOP50_SCALE_CACHE_TTL) return false;
  try {
    const response = await fetchWithTimeout(SONG_DB_URL, { credentials: "omit" });
    if (!response.ok) return false;
    const songs = await response.json();
    return applySongCatalogMetrics(songs);
  } catch {
    return false;
  }
}

function applySongCatalogMetrics(songs) {
  const { baseMaxByButton, djPowerTop100MaxByButton, floorPatternCounts, songNewTabByTitle } = calculateSongCatalogMetrics(songs);
  if (!isValidButtonTop50BaseMax(baseMaxByButton)
    || !isValidDjPowerTop100Max(djPowerTop100MaxByButton)
    || !isValidFloorPatternCounts(floorPatternCounts)
    || !songNewTabByTitle) return false;
  state.buttonTop50BaseMax = baseMaxByButton;
  state.djPowerTop100MaxByButton = djPowerTop100MaxByButton;
  state.floorPatternCounts = floorPatternCounts;
  state.songNewTabByTitle = songNewTabByTitle;
  appStorageSetItem(TOP50_SCALE_CACHE_KEY, JSON.stringify({ updatedAt: Date.now(), baseMaxByButton, djPowerTop100MaxByButton, floorPatternCounts, songNewTabByTitle }));
  return true;
}

function calculateSongCatalogMetrics(songs) {
  if (!Array.isArray(songs)) return { baseMaxByButton: null, djPowerTop100MaxByButton: null, floorPatternCounts: null, songNewTabByTitle: null };
  const baseMaxByButton = {};
  const djPowerTop100MaxByButton = {};
  const floorPatternCounts = {};
  const songNewTabByTitle = {};
  for (const button of BUTTONS) {
    const floorMaxPoints = [];
    const basicDjPowerMaxes = [];
    const newDjPowerMaxes = [];
    floorPatternCounts[String(button)] = {};
    for (const song of songs) {
      songNewTabByTitle[String(song?.title)] = song?.newTab === true;
      const patterns = song?.patterns?.[`${button}B`];
      if (!patterns || typeof patterns !== "object") continue;
      for (const [patternName, pattern] of Object.entries(patterns)) {
        const djPowerMax = maxDjPowerForPattern(patternName, pattern?.level);
        if (Number.isFinite(djPowerMax)) (song?.newTab ? newDjPowerMaxes : basicDjPowerMaxes).push(djPowerMax);
        const difficultyConstant = baseDifficultyConstantForFloor(pattern?.floorName);
        if (!Number.isFinite(difficultyConstant)) continue;
        floorMaxPoints.push(10 * difficultyConstant);
        const patternCounts = floorPatternCounts[String(button)][patternName] || {};
        patternCounts[pattern.floorName] = Number(patternCounts[pattern.floorName] || 0) + 1;
        floorPatternCounts[String(button)][patternName] = patternCounts;
      }
    }
    if (floorMaxPoints.length < 50 || basicDjPowerMaxes.length < 70 || newDjPowerMaxes.length < 30) {
      return { baseMaxByButton: null, djPowerTop100MaxByButton: null, floorPatternCounts: null, songNewTabByTitle: null };
    }
    floorMaxPoints.sort((a, b) => b - a);
    baseMaxByButton[String(button)] = floorMaxPoints.slice(0, 50).reduce((sum, point) => sum + point, 0);
    basicDjPowerMaxes.sort((a, b) => b - a);
    newDjPowerMaxes.sort((a, b) => b - a);
    const basicMax = basicDjPowerMaxes.slice(0, 70).reduce((sum, value) => sum + value, 0);
    const newMax = newDjPowerMaxes.slice(0, 30).reduce((sum, value) => sum + value, 0);
    const rawMax = basicMax + newMax;
    djPowerTop100MaxByButton[String(button)] = {
      basicMax,
      newMax,
      rawMax,
      multiplier: DJPOWER_TARGET_TOP100_MAX / rawMax,
    };
  }
  return { baseMaxByButton, djPowerTop100MaxByButton, floorPatternCounts, songNewTabByTitle };
}

function isValidButtonTop50BaseMax(value) {
  return value && BUTTONS.every((button) => Number.isFinite(Number(value[String(button)])) && Number(value[String(button)]) > 0);
}

function isValidFloorPatternCounts(value) {
  return value && BUTTONS.every((button) => value[String(button)] && typeof value[String(button)] === "object");
}

function isValidDjPowerTop100Max(value) {
  return value && BUTTONS.every((button) => {
    const item = value[String(button)];
    return Number.isFinite(Number(item?.rawMax)) && Number(item.rawMax) > 0
      && Number.isFinite(Number(item?.multiplier)) && Number(item.multiplier) > 0;
  });
}

function maxDjPowerForPattern(pattern, level) {
  const numericLevel = Number(level);
  if (!Number.isFinite(numericLevel) || numericLevel < 1 || numericLevel > 15) return NaN;
  const difficultyConstant = String(pattern || "").toUpperCase() === "SC"
    ? DJPOWER_SC_DIFFICULTY_CONSTANTS[numericLevel]
    : numericLevel * 2;
  return Number.isFinite(difficultyConstant) ? difficultyConstant * 2.22 + 2.31 : NaN;
}

function localTagBaseUrl() {
  return new URL("./", window.location.href).toString();
}

function publishedTagBaseUrls() {
  if (!window.__TAURI__) return [localTagBaseUrl()];
  if (state.isTestMode) return [localTagBaseUrl()];
  return [...new Set([PUBLIC_APP_URL, localTagBaseUrl()])];
}

function publishedTagUrl(path) {
  return new URL(String(path || ""), state.publishedTagBaseUrl || publishedTagBaseUrls()[0]).toString();
}

async function loadPublishedTagManifest(force = false) {
  if (!force && state.publishedTagManifest) return state.publishedTagManifest;
  if (!force && state.publishedTagManifestLoading) return state.publishedTagManifestLoading;
  state.publishedTagManifestLoading = (async () => {
    let lastError = null;
    for (const baseUrl of publishedTagBaseUrls()) {
      try {
        const response = await fetchWithTimeout(new URL(PUBLISHED_TAG_MANIFEST_PATH, baseUrl).toString(), {
          credentials: "omit",
          cache: "no-store",
        });
        if (!response.ok) throw new Error(`공용 태그 manifest HTTP ${response.status}`);
        const manifest = await response.json();
        if (manifest?.schemaVersion !== PUBLISHED_TAG_SCHEMA_VERSION) throw new Error("공용 태그 manifest 형식이 올바르지 않습니다.");
        state.publishedTagBaseUrl = baseUrl;
        state.publishedTagManifest = manifest;
        return manifest;
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error("공용 태그 manifest를 불러오지 못했습니다.");
  })();
  try {
    return await state.publishedTagManifestLoading;
  } finally {
    state.publishedTagManifestLoading = null;
  }
}

async function loadPublishedRopebotTags(cached, force = false) {
  const manifest = await loadPublishedTagManifest(force);
  const source = manifest?.ropebot;
  if (!source?.version || !source?.url) return false;
  if (!force && cached?.publishedVersion === source.version) return true;
  const response = await fetchWithTimeout(publishedTagUrl(source.url), { credentials: "omit" });
  if (!response.ok) throw new Error(`공용 로페봇 태그 HTTP ${response.status}`);
  const snapshot = await response.json();
  const rows = normalizeTagsRows(snapshot?.tagRows, snapshot?.songs, snapshot?.abilityRows);
  if (rows.length < 100) throw new Error(`공용 로페봇 태그 데이터가 너무 적습니다. (${rows.length}곡)`);
  state.tagsRows = rows;
  state.tagsUpdatedAt = Date.now();
  populateTagsGenreOptions();
  appStorageSetItem(TAGS_CACHE_KEY, JSON.stringify({
    schemaVersion: TAGS_CACHE_SCHEMA_VERSION,
    publishedVersion: source.version,
    updatedAt: state.tagsUpdatedAt,
    rows,
  }));
  return true;
}

function loadTagsCache() {
  try {
    const cached = JSON.parse(appStorageGetItem(TAGS_CACHE_KEY) || "null");
    if (cached?.schemaVersion !== TAGS_CACHE_SCHEMA_VERSION || !Array.isArray(cached?.rows) || cached.rows.length < 100) return null;
    if (cached.rows.some((row) => !row?.scLevels || typeof row.scLevels !== "object")) return null;
    state.tagsRows = cached.rows;
    state.tagsUpdatedAt = Number(cached.updatedAt) || 0;
    populateTagsGenreOptions();
    return cached;
  } catch {
    return null;
  }
}

async function loadTagsData(force = false) {
  if (state.tagsLoading) return;
  const cached = loadTagsCache();
  try {
    if (await loadPublishedRopebotTags(cached, force)) {
      tagsStatus.textContent = `공용 로페봇 태그 ${state.tagsRows.length}곡을 불러왔습니다.`;
      if (viewSelect.value === "tags") renderTagsView();
      return;
    }
  } catch (error) {
    state.tagsLoadError = error.message || String(error);
  }
  if (!force && cached && Date.now() - state.tagsUpdatedAt < TAGS_CACHE_TTL) {
    if (viewSelect.value === "tags") renderTagsView();
    return;
  }

  state.tagsLoading = true;
  state.tagsLoadError = "";
  tagsRefreshButton.disabled = true;
  tagsStatus.textContent = cached ? "저장된 태그를 표시하며 새 데이터를 확인하고 있습니다." : "태그와 곡 목록을 불러오고 있습니다.";
  try {
    const [tagsResponse, songsResponse, abilityResponse] = await Promise.all([
      fetchWithTimeout(TAGS_API_URL, {
        credentials: "omit",
        headers: { apikey: TAGS_ANON_KEY, Authorization: `Bearer ${TAGS_ANON_KEY}`, Accept: "application/json" },
      }),
      fetchWithTimeout(SONG_DB_URL, { credentials: "omit" }),
      fetchWithTimeout(TAGS_ABILITY_API_URL, {
        credentials: "omit",
        headers: { apikey: TAGS_ANON_KEY, Authorization: `Bearer ${TAGS_ANON_KEY}`, Accept: "application/json" },
      }),
    ]);
    if (!tagsResponse.ok) throw new Error(`태그 API HTTP ${tagsResponse.status}`);
    if (!songsResponse.ok) throw new Error(`곡 목록 HTTP ${songsResponse.status}`);
    if (!abilityResponse.ok) throw new Error(`버튼별 태그 API HTTP ${abilityResponse.status}`);
    const [tagRows, songs, abilityRows] = await Promise.all([tagsResponse.json(), songsResponse.json(), abilityResponse.json()]);
    const rows = normalizeTagsRows(tagRows, songs, abilityRows);
    if (rows.length < 100) throw new Error(`태그 데이터가 너무 적습니다. (${rows.length}곡)`);
    state.tagsRows = rows;
    state.tagsUpdatedAt = Date.now();
    populateTagsGenreOptions();
    try {
      appStorageSetItem(TAGS_CACHE_KEY, JSON.stringify({ schemaVersion: TAGS_CACHE_SCHEMA_VERSION, updatedAt: state.tagsUpdatedAt, rows }));
    } catch {
      // The current data still remains usable when storage quota is unavailable.
    }
  } catch (error) {
    state.tagsLoadError = error.message || String(error);
    tagsStatus.textContent = cached
      ? `태그 갱신 실패 · 저장된 ${state.tagsRows.length}곡 사용 · ${error.message || error}`
      : `태그를 불러오지 못했습니다. ${error.message || error}`;
  } finally {
    state.tagsLoading = false;
    tagsRefreshButton.disabled = false;
    if (viewSelect.value === "tags") renderTagsView();
  }
}

function normalizeTagsRows(tagRows, songs, abilityRows = []) {
  if (!Array.isArray(tagRows) || !Array.isArray(songs)) return [];
  const abilityByButton = normalizeTagAbilities(abilityRows);
  const tagsByTitle = new Map(tagRows.map((row) => [String(row.song_title), row]));
  return songs.map((song) => {
    const tagRow = tagsByTitle.get(String(song.title)) || {};
    const parsed = parseTagsText(tagRow.tags, abilityByButton);
    const availablePatterns = {};
    const scLevels = {};
    const scFloors = {};
    const scFloorNames = {};
    for (const button of BUTTONS) {
      const buttonPatterns = song?.patterns?.[`${button}B`] || {};
      availablePatterns[String(button)] = Object.keys(buttonPatterns);
      scLevels[String(button)] = buttonPatterns?.SC?.level ?? null;
      scFloors[String(button)] = buttonPatterns?.SC?.floor ?? null;
      scFloorNames[String(button)] = buttonPatterns?.SC?.floorName ?? null;
    }
    return {
      title: Number(song.title),
      name: String(song.name || `#${song.title}`),
      composer: String(song.composer || ""),
      dlcCode: String(song.dlcCode || ""),
      aka: String(tagRow.aka || ""),
      aliases: String(tagRow.aka || "").split(",").map((value) => value.trim()).filter(Boolean),
      tagsRaw: String(tagRow.tags || ""),
      bpmText: parsed.bpmText,
      bpmMin: parsed.bpmMin,
      bpmMax: parsed.bpmMax,
      genre: parsed.genre,
      tokens: parsed.tokens,
      availablePatterns,
      scLevels,
      scFloors,
      scFloorNames,
    };
  });
}

function normalizeTagAbilities(rows) {
  const result = Object.fromEntries(BUTTONS.map((button) => [String(button), new Map()]));
  for (const row of Array.isArray(rows) ? rows : []) {
    const button = String(row?.id || "").replace(/B$/i, "");
    const aliases = result[button];
    if (!aliases || !Array.isArray(row?.ability_set)) continue;
    for (const group of row.ability_set) {
      const label = String(group?.name || "").trim();
      if (!label) continue;
      const color = /^#[0-9a-f]{6}$/i.test(String(group?.color || "")) ? String(group.color) : "";
      for (const alias of new Set([label, ...(Array.isArray(group?.tags) ? group.tags : [])])) {
        const key = normalizeTagAlias(alias);
        if (key) aliases.set(key, { label, color });
      }
    }
  }
  return result;
}

function normalizeTagAlias(value) {
  return String(value || "").trim().toLocaleLowerCase("ko");
}

function parseTagsText(value, abilityByButton = {}) {
  let bpmText = "";
  let genre = "";
  const tokens = [];
  const seen = new Set();
  for (const rawValue of String(value || "").split(",")) {
    const raw = rawValue.trim();
    if (!raw) continue;
    const bpmMatch = raw.match(/^BPM\s*:\s*(.+)$/i);
    if (bpmMatch) {
      bpmText = bpmMatch[1].trim();
      continue;
    }
    const genreMatch = raw.match(/^GENRE\s*:\s*(.+)$/i);
    if (genreMatch) {
      genre = genreMatch[1].trim();
      continue;
    }
    const scopedMatch = raw.match(/^(ALL|(?:[4568]B)(?:\s*&\s*[4568]B)*)\s*:\s*(.+)$/i);
    let tagText = (scopedMatch ? scopedMatch[2] : raw).trim();
    let weight = "";
    tagText = tagText.replace(/\|\{(\d+)\}/g, (_match, value) => {
      if (!weight) weight = value;
      return "";
    }).trim();
    let pattern = "";
    let patternMatch = tagText.match(/_(NM|HD|MX|SC)$/i);
    while (patternMatch) {
      pattern ||= patternMatch[1].toUpperCase();
      tagText = tagText.slice(0, -patternMatch[0].length).trim();
      patternMatch = tagText.match(/_(NM|HD|MX|SC)$/i);
    }
    if (!tagText) continue;

    const requestedButtons = scopedMatch
      ? scopedMatch[1].toUpperCase() === "ALL"
        ? BUTTONS.map(String)
        : scopedMatch[1].toUpperCase().match(/[4568](?=B)/g) || []
      : BUTTONS.map(String);
    const alias = normalizeTagAlias(tagText);
    const buttonMatches = requestedButtons
      .map((button) => ({ button, ability: abilityByButton?.[button]?.get(alias) }))
      .filter((item) => item.ability);

    if (!buttonMatches.length) {
      addNormalizedTagToken(tokens, seen, {
        scope: "GENERAL",
        button: "",
        label: tagText,
        originalLabel: tagText,
        weight: "",
        pattern,
        color: "",
      });
      continue;
    }
    for (const { button, ability } of buttonMatches) {
      addNormalizedTagToken(tokens, seen, {
        scope: `${button}B`,
        button,
        label: ability.label,
        originalLabel: tagText,
        weight,
        pattern,
        color: ability.color,
      });
    }
  }
  const bpmNumbers = (bpmText.match(/\d+(?:\.\d+)?/g) || []).map(Number).filter(Number.isFinite);
  return {
    bpmText,
    bpmMin: bpmNumbers.length ? Math.min(...bpmNumbers) : null,
    bpmMax: bpmNumbers.length ? Math.max(...bpmNumbers) : null,
    genre,
    tokens,
  };
}

function addNormalizedTagToken(tokens, seen, token) {
  const key = `${token.scope}|${token.label}|${token.weight}|${token.pattern}`;
  if (!token.label || seen.has(key)) return;
  seen.add(key);
  tokens.push(token);
}

function populateTagsGenreOptions() {
  const current = tagsGenreSelect.value || tagsGenreSelect.dataset.savedValue || "";
  const genres = [...new Set(state.tagsRows.map((row) => row.genre).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "ko", { sensitivity: "base" }));
  tagsGenreSelect.innerHTML = `<option value="">전체</option>${genres.map((genre) => `<option value="${escapeHtml(genre)}">${escapeHtml(genre)}</option>`).join("")}`;
  if ([...tagsGenreSelect.options].some((option) => option.value === current)) tagsGenreSelect.value = current;
  delete tagsGenreSelect.dataset.savedValue;
}

function getTagsRecordStats() {
  const records = (state.payload?.records || []).filter((record) => {
    if (buttonFilter.value && String(record.button) !== buttonFilter.value) return false;
    if (patternFilter.value && String(record.pattern || "") !== patternFilter.value) return false;
    return true;
  });
  const stats = new Map();
  for (const record of records) {
    const key = String(record.title);
    if (!stats.has(key)) stats.set(key, { count: 0, bestScore: NaN, buttons: new Set(), patterns: new Set() });
    const item = stats.get(key);
    item.count += 1;
    const score = Number(record.score);
    if (Number.isFinite(score) && (!Number.isFinite(item.bestScore) || score > item.bestScore)) item.bestScore = score;
    item.buttons.add(String(record.button));
    item.patterns.add(String(record.pattern || ""));
  }
  return stats;
}

function tagsForCurrentScope(row) {
  const button = buttonFilter.value;
  const patternOnly = isTagsPatternOnlyActive();
  return (row.tokens || []).filter((token) => {
    if (!button && !patternOnly && token.scope !== "GENERAL") return false;
    if (button && token.scope !== "GENERAL" && token.button !== button) return false;
    if (patternOnly && token.scope === "GENERAL") return false;
    if (patternFilter.value && token.pattern && token.pattern !== patternFilter.value) return false;
    if (tagsScPatternOnlyInput.checked && ["NM", "HD", "MX"].includes(token.pattern)) return false;
    return true;
  });
}

function isTagsPatternOnlyActive() {
  return tagsPatternOnlyInput.checked;
}

function tagTokenMatchesWeight(token, weight) {
  if (!weight) return true;
  if (token.scope === "GENERAL") return false;
  return weight === "none" ? !token.weight : token.weight === weight;
}

function tagRowHasAvailablePattern(row) {
  const button = buttonFilter.value;
  const pattern = patternFilter.value;
  if (button && !(row.availablePatterns?.[button] || []).length) return false;
  if (!pattern) return true;
  if (button) return (row.availablePatterns?.[button] || []).includes(pattern);
  return BUTTONS.some((item) => (row.availablePatterns?.[String(item)] || []).includes(pattern));
}

function hangyTagsScopeKey(button, pattern) {
  return `${button}|${pattern}`;
}

function loadHangyTagsCache() {
  if (state.hangyTagsCache) return state.hangyTagsCache;
  try {
    const cached = JSON.parse(appStorageGetItem(HANGY_TAG_CACHE_KEY) || "null");
    if (!cached?.scopes || typeof cached.scopes !== "object") {
      state.hangyTagsCache = { scopes: {} };
      return state.hangyTagsCache;
    }
    const scopes = {};
    let migrated = false;
    for (const [legacyKey, scope] of Object.entries(cached.scopes)) {
      const parts = legacyKey.split("|");
      const scopeKey = hangyTagsScopeKey(parts.at(-2), parts.at(-1));
      migrated ||= legacyKey !== scopeKey;
      const target = scopes[scopeKey] || { entries: {} };
      for (const [recordKeyValue, entry] of Object.entries(scope?.entries || {})) {
        target.entries[recordKeyValue] = {
          ...entry,
          signature: hangyRecordSignature(entry?.row || {}),
        };
      }
      scopes[scopeKey] = target;
    }
    const normalized = { ...cached, scopes };
    if (migrated) {
      try {
        saveHangyTagsCache(normalized);
      } catch {
        // The merged cache remains usable for this session when storage is unavailable.
      }
    }
    state.hangyTagsCache = normalized;
    return state.hangyTagsCache;
  } catch {
    state.hangyTagsCache = { scopes: {} };
    return state.hangyTagsCache;
  }
}

function saveHangyTagsCache(cache) {
  state.hangyTagsCache = cache;
  state.hangyTagsCacheHydrated = true;
  appStorageRemoveItem(HANGY_TAG_CACHE_KEY);
  void saveSharedData(HANGY_TAG_CACHE_KEY, cache).catch(() => {});
}

async function hydrateHangyTagsCache() {
  if (state.hangyTagsCacheHydrated) return loadHangyTagsCache();
  const stored = await loadSharedData(HANGY_TAG_CACHE_KEY).catch(() => null);
  if (stored?.scopes && typeof stored.scopes === "object") {
    state.hangyTagsCache = stored;
    state.hangyTagsCacheHydrated = true;
    return stored;
  }
  state.hangyTagsCache = null;
  const legacy = loadHangyTagsCache();
  if (Object.keys(legacy.scopes || {}).length) await saveSharedData(HANGY_TAG_CACHE_KEY, legacy);
  appStorageRemoveItem(HANGY_TAG_CACHE_KEY);
  state.hangyTagsCacheHydrated = true;
  return legacy;
}

async function loadPublishedHangyScope(force = false, button = hangyTagsButtonSelect.value, pattern = hangyTagsPatternSelect.value) {
  const scopeKey = hangyTagsScopeKey(button, pattern);
  if (state.publishedHangyScopesLoading.has(scopeKey)) return false;
  state.publishedHangyScopesLoading.add(scopeKey);
  try {
    await hydrateHangyTagsCache();
    const manifest = await loadPublishedTagManifest(force);
    const source = manifest?.hangybot?.scopes?.[scopeKey];
    if (!source?.version || !source?.url) return false;
    const cache = loadHangyTagsCache();
    if (!force && cache.scopes[scopeKey]?.publishedVersion === source.version) return true;
    const response = await fetchWithTimeout(publishedTagUrl(source.url), { credentials: "omit" });
    if (!response.ok) throw new Error(`공용 행이봇 태그 HTTP ${response.status}`);
    const snapshot = await response.json();
    if (!Array.isArray(snapshot?.rows)) throw new Error("공용 행이봇 태그 형식이 올바르지 않습니다.");
    const entries = Object.fromEntries(snapshot.rows.map((row) => [recordKey(row), {
      signature: hangyRecordSignature(row),
      row,
    }]));
    cache.scopes[scopeKey] = { publishedVersion: source.version, entries };
    saveHangyTagsCache(cache);
    return true;
  } finally {
    state.publishedHangyScopesLoading.delete(scopeKey);
  }
}

async function refreshPublishedHangyTags(force = false) {
  try {
    state.hangyTagsTargets = buildHangyTargets(await ensureHangySongCatalog(false));
    const loaded = await loadPublishedHangyScope(force);
    if (!loaded) return false;
    loadHangyTagsFromCache();
    state.hangyTagsStatus = `${hangyTagsButtonSelect.value}B ${hangyTagsPatternSelect.value} 공용 태그를 불러왔습니다.`;
    renderHangyTagsView();
    return true;
  } catch (error) {
    state.hangyTagsStatus = `공용 행이봇 태그 확인 실패 · 저장된 캐시를 사용합니다. · ${error.message || error}`;
    renderHangyTagsView();
    return false;
  }
}

function hangyRecordSignature(record) {
  return [
    record.title ?? "",
    record.button ?? "",
    record.pattern ?? "",
    record.level ?? "",
    record.floor ?? "",
    record.floorName ?? "",
  ].join("|");
}

function loadHangySongCatalog() {
  if (state.hangySongCatalogCache) return state.hangySongCatalogCache;
  try {
    const cached = JSON.parse(appStorageGetItem(HANGY_SONG_CATALOG_CACHE_KEY) || "null");
    state.hangySongCatalogCache = Array.isArray(cached?.songs) ? cached : null;
    return state.hangySongCatalogCache;
  } catch {
    return null;
  }
}

async function hydrateHangySongCatalog() {
  if (state.hangySongCatalogCache) return state.hangySongCatalogCache;
  const stored = await loadSharedData(HANGY_SONG_CATALOG_CACHE_KEY).catch(() => null);
  if (Array.isArray(stored?.songs)) {
    state.hangySongCatalogCache = stored;
    appStorageRemoveItem(HANGY_SONG_CATALOG_CACHE_KEY);
    return stored;
  }
  const legacy = loadHangySongCatalog();
  if (legacy) await saveSharedData(HANGY_SONG_CATALOG_CACHE_KEY, legacy);
  appStorageRemoveItem(HANGY_SONG_CATALOG_CACHE_KEY);
  return legacy;
}

function djPowerSongCatalogRevision(songs) {
  const compact = (Array.isArray(songs) ? songs : []).map((song) => [
    song?.title, song?.name, song?.dlcCode, song?.newTab === true,
    ...BUTTONS.map((button) => Object.entries(song?.patterns?.[`${button}B`] || {}).map(([pattern, value]) => `${pattern}:${value?.level ?? ""}`).join(",")),
  ]);
  return hashDjPowerHistoryCacheKey(JSON.stringify(compact));
}

function djPowerDlcRevision(dlcs) {
  return hashDjPowerHistoryCacheKey(JSON.stringify((Array.isArray(dlcs) ? dlcs : []).map((dlc) => [dlc?.dlcCode, dlc?.ymdt])));
}

function invalidateDjPowerDerivedCaches() {
  state.djPowerHistoryCatalog = null;
  state.djPowerHistoryCatalogUpdatedAt = 0;
  state.djPowerHistoryReleaseAtByTitle = {};
  state.djPowerHistoryUpdateTimes = [];
  state.djPowerHistoryPeriodCache = null;
  state.djPowerHistorySeriesCache.clear();
  state.djPowerNewTabValidation = null;
}

async function ensureHangySongCatalog(force = false) {
  const cached = await hydrateHangySongCatalog();
  if (!force && cached && Date.now() - Number(cached.updatedAt || 0) < HANGY_SONG_CATALOG_CACHE_TTL) return cached.songs;
  const response = await fetchWithTimeout(SONG_DB_URL, { credentials: "omit" });
  if (!response.ok) throw new Error(`곡 목록 HTTP ${response.status}`);
  const songs = await response.json();
  if (!Array.isArray(songs)) throw new Error("곡 목록 응답이 올바르지 않습니다.");
  if (cached?.songs && djPowerSongCatalogRevision(cached.songs) !== djPowerSongCatalogRevision(songs)) {
    invalidateDjPowerDerivedCaches();
    appStorageRemoveItem(DJPOWER_HISTORY_DLC_CACHE_KEY);
  }
  const next = { updatedAt: Date.now(), songs };
  state.hangySongCatalogCache = next;
  await saveSharedData(HANGY_SONG_CATALOG_CACHE_KEY, next);
  appStorageRemoveItem(HANGY_SONG_CATALOG_CACHE_KEY);
  return songs;
}

function buildHangyTargets(songs) {
  return buildHangyTargetsForScope(songs, Number(hangyTagsButtonSelect.value), hangyTagsPatternSelect.value);
}

function buildHangyTargetsForScope(songs, button, pattern = "SC") {
  const recordsByKey = new Map((state.payload?.records || []).map((record) => [recordKey(record), record]));
  return songs.flatMap((song) => {
    const patternData = song?.patterns?.[`${button}B`]?.[pattern];
    if (!patternData) return [];
    const base = {
      title: Number(song.title), button, pattern,
      name: String(song.name || `#${song.title}`),
      level: patternData.level ?? null, floor: patternData.floor ?? null, floorName: patternData.floorName ?? null,
      score: null, updatedAt: "",
    };
    return [{ ...base, ...(recordsByKey.get(recordKey(base)) || {}) }];
  });
}

function hangyTargets() {
  return state.hangyTagsTargets || [];
}

function refreshHangyTargetsFromCachedCatalog() {
  const cached = loadHangySongCatalog();
  state.hangyTagsTargets = cached ? buildHangyTargets(cached.songs) : [];
}

function loadHangyTagsFromCache() {
  const scope = loadHangyTagsCache().scopes[hangyTagsScopeKey(hangyTagsButtonSelect.value, hangyTagsPatternSelect.value)];
  const targets = hangyTargets();
  const entries = scope?.entries || {};
  state.hangyTagsRows = targets
    .map((record) => entries[recordKey(record)]?.row ? { ...entries[recordKey(record)].row, ...record } : null)
    .filter(Boolean);
  state.hangyTagsStatus = state.hangyTagsRows.length
    ? `${state.hangyTagsRows.length}/${targets.length}개 패턴을 캐시에서 불러왔습니다.`
    : `${targets.length}개 패턴의 태그 수집이 필요합니다.`;
}

function normalizeHangyTagRow(record, response) {
  const traits = Object.fromEntries((response?.data?.traits || [])
    .map((trait) => [String(trait.tagCode || ""), Number(trait.value) || 0])
    .filter(([code]) => code));
  return {
    ...record,
    name: response?.data?.song?.name || record.name || "-",
    hangySong: response?.data?.song || {},
    hangyTags: Array.isArray(response?.data?.tags) ? response.data.tags : [],
    traits,
    traitTotal: Object.values(traits).reduce((sum, value) => sum + (Number(value) || 0), 0),
  };
}

function toggleHangyTagsSort(key) {
  if (state.hangyTagsSortKey === key) state.hangyTagsSortDir = state.hangyTagsSortDir === "asc" ? "desc" : "asc";
  else {
    state.hangyTagsSortKey = key;
    state.hangyTagsSortDir = key === "name" ? "asc" : "desc";
  }
  saveSettings();
  renderHangyTagsView();
}

function currentHangyScopeKey() {
  return hangyTagsScopeKey(hangyTagsButtonSelect.value, hangyTagsPatternSelect.value);
}

function currentHangyTraitMinimums() {
  const scopeKey = currentHangyScopeKey();
  const minimums = state.hangyTraitMinimumsByScope[scopeKey];
  if (!minimums || typeof minimums !== "object" || Array.isArray(minimums)) {
    state.hangyTraitMinimumsByScope[scopeKey] = {};
  }
  return state.hangyTraitMinimumsByScope[scopeKey];
}

function syncHangySortControls(traitCodes) {
  const options = [
    ["name", "곡명"],
    ["title", "곡 번호"],
    ["level", "레벨"],
    ["score", "내 점수"],
    ["traitTotal", "태그 합계"],
    ...traitCodes.map((code) => [code, HANGY_TRAIT_LABELS[code] || code]),
  ];
  if (!options.some(([key]) => key === state.hangyTagsSortKey)) {
    state.hangyTagsSortKey = "name";
    state.hangyTagsSortDir = "asc";
  }
  hangyTagsSortSelect.innerHTML = options
    .map(([key, label]) => `<option value="${escapeHtml(key)}">${escapeHtml(label)}</option>`)
    .join("");
  hangyTagsSortSelect.value = state.hangyTagsSortKey;
  hangyTagsSortDirectionSelect.value = state.hangyTagsSortDir;
}

function renderHangyTraitFilters(traitCodes) {
  const minimums = currentHangyTraitMinimums();
  hangyTraitFilterList.innerHTML = traitCodes.map((code) => `
    <label>${escapeHtml(HANGY_TRAIT_LABELS[code] || code)}
      <select data-hangy-trait="${escapeHtml(code)}">
        <option value="">전체</option>
        <option value="1">1 이상</option>
        <option value="2">2 이상</option>
        <option value="3">3</option>
      </select>
    </label>`).join("");
  hangyTraitFilterList.querySelectorAll("select[data-hangy-trait]").forEach((select) => {
    const minimum = Number(minimums[select.dataset.hangyTrait]);
    select.value = minimum >= 1 && minimum <= 3 ? String(minimum) : "";
  });
}

async function collectHangyTags(force) {
  const invoke = window.__TAURI__?.core?.invoke;
  if (!invoke) {
    state.hangyTagsStatus = "행이봇 태그 수집은 데스크톱 앱에서만 가능합니다.";
    renderHangyTagsView();
    return;
  }
  const button = hangyTagsButtonSelect.value;
  const pattern = hangyTagsPatternSelect.value;
  if (await refreshPublishedHangyTags(force)) return;
  let targets;
  try {
    targets = buildHangyTargets(await ensureHangySongCatalog(force));
    state.hangyTagsTargets = targets;
  } catch (error) {
    state.hangyTagsStatus = `곡 목록을 불러오지 못했습니다. ${error.message || error}`;
    renderHangyTagsView();
    return;
  }
  const cache = loadHangyTagsCache();
  const scopeKey = hangyTagsScopeKey(button, pattern);
  const scope = cache.scopes[scopeKey] || { entries: {} };
  const queue = force ? targets : targets.filter((record) => scope.entries[recordKey(record)]?.signature !== hangyRecordSignature(record));
  if (!queue.length) {
    loadHangyTagsFromCache();
    renderHangyTagsView();
    return;
  }
  state.hangyTagsLoading = true;
  hangyTagsCollectButton.disabled = true;
  hangyTagsFullCollectButton.disabled = true;
  let delayMs = 350;
  let completed = 0;
  let failed = 0;
  try {
    for (const record of queue) {
      try {
        const response = await invoke("fetch_pattern_tag", { title: Number(record.title), button: Number(button), pattern });
        if (response?.success !== true) throw new Error("API 응답 오류");
        scope.entries[recordKey(record)] = { signature: hangyRecordSignature(record), row: normalizeHangyTagRow(record, response) };
        completed += 1;
        delayMs = Math.max(100, Math.round(delayMs * 0.9));
      } catch {
        failed += 1;
        delayMs = Math.min(8000, Math.round(delayMs * 2));
      }
      state.hangyTagsStatus = `${button}B ${pattern} · ${completed + failed}/${queue.length} 수집 · 성공 ${completed} · 실패 ${failed}`;
      renderHangyTagsView();
      if (completed + failed < queue.length) await delay(delayMs);
    }
    const targetKeys = new Set(targets.map(recordKey));
    Object.keys(scope.entries).forEach((key) => { if (!targetKeys.has(key)) delete scope.entries[key]; });
    cache.scopes[scopeKey] = scope;
    saveHangyTagsCache(cache);
    loadHangyTagsFromCache();
    state.hangyTagsStatus = `${button}B ${pattern} · ${state.hangyTagsRows.length}/${targets.length}개 수집 완료${failed ? ` · 실패 ${failed}` : ""}`;
  } finally {
    state.hangyTagsLoading = false;
    hangyTagsCollectButton.disabled = false;
    hangyTagsFullCollectButton.disabled = false;
    renderHangyTagsView();
  }
}

function renderHangyTagsView() {
  if (viewSelect.value !== "hangyTags") return;
  const targets = hangyTargets();
  const sourceRows = state.hangyTagsRows;
  const traitCodes = [...new Set(sourceRows.flatMap((row) => Object.keys(row.traits || {})))].sort((a, b) => a.localeCompare(b, "en"));
  const traitTotal = (row) => Object.values(row.traits || {}).reduce((sum, value) => sum + (Number(value) || 0), 0);
  syncHangySortControls(traitCodes);
  renderHangyTraitFilters(traitCodes);
  const sortKey = state.hangyTagsSortKey;
  const sortDir = state.hangyTagsSortDir === "asc" ? 1 : -1;
  const valueForSort = (row, key) => key === "traitTotal" ? traitTotal(row) : traitCodes.includes(key) ? row.traits?.[key] : row[key];
  const query = hangyTagsSearchInput.value.trim().toLocaleLowerCase("ko");
  const levelMin = hangyTagsLevelMinInput.value === "" ? null : Number(hangyTagsLevelMinInput.value);
  const levelMax = hangyTagsLevelMaxInput.value === "" ? null : Number(hangyTagsLevelMaxInput.value);
  const sumMin = hangyTagsSumMinInput.value === "" ? null : Number(hangyTagsSumMinInput.value);
  const sumMax = hangyTagsSumMaxInput.value === "" ? null : Number(hangyTagsSumMaxInput.value);
  const activeTraitMinimums = Object.entries(currentHangyTraitMinimums())
    .filter(([code, minimum]) => traitCodes.includes(code) && Number(minimum) > 0);
  const rows = sourceRows.filter((row) => {
    if (query && !`${row.title} ${row.name}`.toLocaleLowerCase("ko").includes(query)) return false;
    const level = Number(row.level);
    const total = traitTotal(row);
    if (Number.isFinite(levelMin) && (!Number.isFinite(level) || level < levelMin)) return false;
    if (Number.isFinite(levelMax) && (!Number.isFinite(level) || level > levelMax)) return false;
    if (Number.isFinite(sumMin) && total < sumMin) return false;
    if (Number.isFinite(sumMax) && total > sumMax) return false;
    return activeTraitMinimums.every(([code, minimum]) => (Number(row.traits?.[code]) || 0) >= Number(minimum));
  }).sort((a, b) => {
    const aValue = valueForSort(a, sortKey);
    const bValue = valueForSort(b, sortKey);
    const aMissing = aValue === null || aValue === undefined || aValue === "" || (typeof aValue === "number" && !Number.isFinite(aValue));
    const bMissing = bValue === null || bValue === undefined || bValue === "" || (typeof bValue === "number" && !Number.isFinite(bValue));
    if (aMissing !== bMissing) return aMissing ? 1 : -1;
    return sortDir * compareForSort(aValue, bValue) || compare(a.title, b.title);
  });
  hangyTagsStatus.textContent = state.hangyTagsStatus || `${targets.length}개 패턴의 태그 수집이 필요합니다.`;
  const activeFilterCount = [query, levelMin, levelMax, sumMin, sumMax].filter((value) => value !== null && value !== "").length + activeTraitMinimums.length;
  hangyTagsSummary.textContent = `${hangyTagsButtonSelect.value}B · ${hangyTagsPatternSelect.value} · 표시 ${rows.length}개 / 태그 ${sourceRows.length}개 / 전체 패턴 ${targets.length}개${activeFilterCount ? ` · 필터 ${activeFilterCount}개` : ""}`;
  if (!rows.length) {
    hangyTagsTable.innerHTML = `<tbody><tr><td class="empty">${sourceRows.length ? "현재 조건에 맞는 패턴이 없습니다." : "태그 수집을 누르면 기록 유무와 관계없이 선택한 모든 패턴의 태그를 가져옵니다."}</td></tr></tbody>`;
    return;
  }
  const columns = [["title", "title"], ["name", "name"], ["level", "level"], ["score", "score"], ["traitTotal", "sum"], ...traitCodes.map((code) => [code, HANGY_TRAIT_LABELS[code] || code])];
  const sortMark = (key) => state.hangyTagsSortKey === key ? (state.hangyTagsSortDir === "asc" ? " ▲" : " ▼") : "";
  hangyTagsTable.innerHTML = `<thead><tr>${columns.map(([key, label]) => `<th data-hangy-key="${escapeHtml(key)}">${escapeHtml(label)}${sortMark(key)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr><td class="num">${escapeHtml(row.title)}</td><td class="nameCell">${escapeHtml(row.name)}</td><td class="num">${escapeHtml(row.level ?? "-")}</td><td class="num">${Number.isFinite(Number(row.score)) ? Number(row.score).toFixed(2) : "-"}</td><td class="num">${traitTotal(row)}</td>${traitCodes.map((code) => `<td class="num">${Number(row.traits?.[code]) || 0}</td>`).join("")}</tr>`).join("")}</tbody>`;
  hangyTagsTable.querySelectorAll("th[data-hangy-key]").forEach((header) => {
    header.addEventListener("click", () => toggleHangyTagsSort(header.dataset.hangyKey));
  });
}

function renderTagsView() {
  if (viewSelect.value !== "tags") return;
  if (!state.tagsRows.length) {
    const cached = loadTagsCache();
    if (!cached) {
      const failed = Boolean(state.tagsLoadError);
      tagsTable.innerHTML = `<tbody><tr><td class="empty">${failed ? "태그 데이터를 불러오지 못했습니다. 태그 새로고침으로 다시 시도해 주세요." : "태그 데이터를 불러오고 있습니다."}</td></tr></tbody>`;
      tagsFacetList.innerHTML = "";
      tagsResultSummary.textContent = "";
      if (!state.tagsLoading && !failed) loadTagsData(false);
      return;
    }
  }
  if (Date.now() - state.tagsUpdatedAt >= TAGS_CACHE_TTL && !state.tagsLoading) loadTagsData(true);

  const recordStats = getTagsRecordStats();
  const query = searchInput.value.trim().toLocaleLowerCase("ko");
  const bpmMin = tagsBpmMinInput.value === "" ? null : Number(tagsBpmMinInput.value);
  const bpmMax = tagsBpmMaxInput.value === "" ? null : Number(tagsBpmMaxInput.value);
  const weight = tagsWeightSelect.value;
  const baseRows = state.tagsRows.filter((row) => {
    if (!tagRowHasAvailablePattern(row)) return false;
    if (isTagsPatternOnlyActive() && !tagsForCurrentScope(row).length) return false;
    if (query && !`${row.title} ${row.name} ${row.composer} ${row.aka} ${row.tagsRaw}`.toLocaleLowerCase("ko").includes(query)) return false;
    if (tagsGenreSelect.value && row.genre !== tagsGenreSelect.value) return false;
    if (Number.isFinite(bpmMin) && (!Number.isFinite(row.bpmMax) || row.bpmMax < bpmMin)) return false;
    if (Number.isFinite(bpmMax) && (!Number.isFinite(row.bpmMin) || row.bpmMin > bpmMax)) return false;
    const stats = recordStats.get(String(row.title));
    if (tagsRecordModeSelect.value === "recorded" && !stats) return false;
    if (tagsRecordModeSelect.value === "unrecorded" && stats) return false;
    if (weight) {
      const scopedPatternTokens = (row.tokens || []).filter((token) => token.scope !== "GENERAL"
        && buttonFilter.value && token.button === buttonFilter.value
        && (!patternFilter.value || !token.pattern || token.pattern === patternFilter.value)
        && (!tagsScPatternOnlyInput.checked || !["NM", "HD", "MX"].includes(token.pattern)));
      const hasWeight = weight === "none"
        ? scopedPatternTokens.some((token) => !token.weight)
        : scopedPatternTokens.some((token) => token.weight === weight);
      if (!hasWeight) return false;
    }
    return true;
  });

  const facetCounts = new Map();
  for (const row of baseRows) {
    const labels = new Set(tagsForCurrentScope(row).map((token) => token.label));
    for (const label of labels) facetCounts.set(label, Number(facetCounts.get(label) || 0) + 1);
  }
  const unavailableSelected = [...state.tagsSelected].filter((selected) => !facetCounts.has(selected));
  if (unavailableSelected.length) {
    unavailableSelected.forEach((selected) => state.tagsSelected.delete(selected));
    saveSettings();
  }

  const selected = [...state.tagsSelected];
  const matchAll = tagsMatchModeSelect.value !== "any";
  const rows = baseRows.filter((row) => {
    if (!selected.length) return true;
    const tokens = tagsForCurrentScope(row);
    const hasMatchingTag = (tag) => tokens.some((token) => token.label === tag && tagTokenMatchesWeight(token, weight));
    return matchAll ? selected.every(hasMatchingTag) : selected.some(hasMatchingTag);
  }).map((row) => ({ ...row, recordStats: recordStats.get(String(row.title)) || null, visibleTokens: tagsForCurrentScope(row) }));

  sortTagRows(rows);
  renderTagsFacets(facetCounts);
  renderTagsTable(rows);
  const recordedCount = rows.filter((row) => row.recordStats).length;
  tagsResultSummary.innerHTML = `<strong>${rows.length.toLocaleString()}곡</strong><span>전체 ${state.tagsRows.length.toLocaleString()}곡 · 내 기록 ${recordedCount.toLocaleString()}곡 · 표시 조건은 상단 버튼/패턴/검색을 포함합니다.</span>`;
  const scopeLabel = isTagsPatternOnlyActive()
    ? buttonFilter.value ? `${buttonFilter.value}B 패턴` : "전체 버튼 패턴"
    : buttonFilter.value ? `공통 + ${buttonFilter.value}B` : "공통";
  tagsSelectedSummary.textContent = selected.length ? `${scopeLabel} · ${selected.length}개 선택 · ${selected.join(" + ")}` : `${scopeLabel} · 선택 없음`;
  if (!state.tagsLoading) tagsStatus.textContent = `${state.tagsRows.length.toLocaleString()}곡 · ${formatDate(new Date(state.tagsUpdatedAt).toISOString())} 갱신`;
}

function sortTagRows(rows) {
  const mode = tagsSortSelect.value;
  const selectedButton = buttonFilter.value;
  const byName = (a, b) => a.name.localeCompare(b.name, "ko", { sensitivity: "base" }) || a.title - b.title;
  const byDifficulty = (a, b, descending) => {
    const aFloor = Number(a.scFloors?.[selectedButton]);
    const bFloor = Number(b.scFloors?.[selectedButton]);
    const aValid = Number.isFinite(aFloor) && aFloor > 0;
    const bValid = Number.isFinite(bFloor) && bFloor > 0;
    if (!aValid && !bValid) return byName(a, b);
    if (!aValid) return 1;
    if (!bValid) return -1;
    return (descending ? bFloor - aFloor : aFloor - bFloor) || byName(a, b);
  };
  if (mode === "difficultyDesc" && selectedButton) rows.sort((a, b) => byDifficulty(a, b, true));
  else if (mode === "difficultyAsc" && selectedButton) rows.sort((a, b) => byDifficulty(a, b, false));
  else if (mode === "bpmAsc") rows.sort((a, b) => compareForSort(a.bpmMin, b.bpmMin) || byName(a, b));
  else if (mode === "bpmDesc") rows.sort((a, b) => compareForSort(b.bpmMax, a.bpmMax) || byName(a, b));
  else if (mode === "tagCount") rows.sort((a, b) => b.visibleTokens.length - a.visibleTokens.length || byName(a, b));
  else if (mode === "score") rows.sort((a, b) => compareForSort(b.recordStats?.bestScore, a.recordStats?.bestScore) || byName(a, b));
  else rows.sort(byName);
}

function renderTagsFacets(facetCounts) {
  const query = tagsFacetSearchInput.value.trim().toLocaleLowerCase("ko");
  const entries = [...facetCounts.entries()]
    .filter(([label]) => !query || label.toLocaleLowerCase("ko").includes(query))
    .sort((a, b) => Number(state.tagsSelected.has(b[0])) - Number(state.tagsSelected.has(a[0])) || b[1] - a[1] || a[0].localeCompare(b[0], "ko"));
  const visible = entries.slice(0, 200);
  tagsFacetList.innerHTML = visible.length
    ? visible.map(([label, count]) => `<button class="tagFacetChip${state.tagsSelected.has(label) ? " active" : ""}" type="button" data-tag-value="${encodeURIComponent(label)}"><span>${escapeHtml(label)}</span><b>${count}</b></button>`).join("")
    : `<span class="tagsEmpty">조건에 맞는 태그가 없습니다.</span>`;
}

function renderTagsTable(rows) {
  const limit = Number(limitSelect.value);
  const visibleRows = limit > 0 ? rows.slice(0, limit) : rows;
  const selectedButton = buttonFilter.value;
  const scHeader = selectedButton ? `<th class="tagScLevelHead">${selectedButton}B SC</th><th class="tagScFloorHead">서열표</th>` : "";
  const header = `<thead><tr><th class="tagSongHead">곡</th>${scHeader}<th class="tagBpmHead">BPM</th><th class="tagGenreHead">장르</th><th class="tagAliasHead">별칭</th><th class="tagRecordHead">내 기록</th></tr></thead>`;
  const columnCount = selectedButton ? 7 : 5;
  if (!visibleRows.length) {
    tagsTable.innerHTML = `${header}<tbody><tr><td class="empty" colspan="${columnCount}">조건에 맞는 곡이 없습니다.</td></tr></tbody>`;
    return;
  }
  const body = visibleRows.map((row) => {
    const stats = row.recordStats;
    const recordLabel = stats
      ? `<strong>${stats.count}개</strong><span>최고 ${Number.isFinite(stats.bestScore) ? stats.bestScore.toFixed(2) : "-"}</span><small>${[...stats.buttons].sort().map((button) => `${button}B`).join(" · ")}</small>`
      : `<span class="muted">기록 없음</span>`;
    const tokenHtml = row.visibleTokens.length
      ? row.visibleTokens.map((token) => `<span class="songTag${state.tagsSelected.has(token.label) ? " selected" : ""}"${token.color ? ` style="--tag-color:${escapeHtml(token.color)}"` : ""}>${token.scope === "GENERAL" ? "" : `<small>${escapeHtml(token.scope)}</small>`}${escapeHtml(token.label)}${token.pattern ? `<small>${escapeHtml(token.pattern)}</small>` : ""}${token.weight ? `<b>${escapeHtml(token.weight)}</b>` : ""}</span>`).join("")
      : `<span class="muted">표시할 태그 없음</span>`;
    const scLevelCell = selectedButton
      ? `<td class="tagScLevelCell">${escapeHtml(row.scLevels?.[selectedButton] ?? "-")}</td><td class="tagScFloorCell">${escapeHtml(row.scFloorNames?.[selectedButton] ?? "-")}</td>`
      : "";
    return `<tr>
      <td class="tagSongCell"><div class="tagSongTitleRow"><strong>${escapeHtml(row.name)}</strong><div class="songTags">${tokenHtml}</div></div><span>#${row.title} · ${escapeHtml(row.composer)}${row.dlcCode ? ` · ${escapeHtml(row.dlcCode)}` : ""}</span></td>
      ${scLevelCell}
      <td class="num">${escapeHtml(row.bpmText || "-")}</td>
      <td>${escapeHtml(row.genre || "-")}</td>
      <td class="tagAliasCell">${escapeHtml(row.aka || "-")}</td>
      <td class="tagRecordCell">${recordLabel}</td>
    </tr>`;
  }).join("");
  tagsTable.innerHTML = `${header}<tbody>${body}</tbody>`;
}

function getCurrentNickname() {
  return (nicknameInput.value || "").trim();
}

function saveCurrentNickname(nickname) {
  const settings = loadSettings();
  settings.nickname = (nickname || "").trim();
  appStorageSetItem(SETTINGS_KEY, JSON.stringify(settings));
}

function getNicknameHistory() {
  const groups = getNicknameGroups();
  return [...groups.visible, ...groups.hidden];
}

function getHangyRowsForScope(button, pattern = "SC") {
  const catalog = loadHangySongCatalog();
  if (!catalog?.songs) return [];
  const targets = buildHangyTargetsForScope(catalog.songs, Number(button), pattern);
  const entries = loadHangyTagsCache().scopes[hangyTagsScopeKey(button, pattern)]?.entries || {};
  return targets
    .map((record) => entries[recordKey(record)]?.row ? { ...entries[recordKey(record)].row, ...record } : null)
    .filter(Boolean);
}

async function refreshHangyRawTagsView() {
  if (viewSelect.value !== "hangyRawTags") return;
  const button = hangyRawTagsButtonSelect.value;
  try {
    const catalog = await ensureHangySongCatalog(false);
    const loaded = await loadPublishedHangyScope(false, button, "SC");
    if (!loaded) throw new Error("공용 태그 데이터가 아직 없습니다.");
    const rows = getHangyRowsForScope(button, "SC");
    state.hangyRawTagsStatus = `${button}B SC · ${rows.length}/${buildHangyTargetsForScope(catalog, Number(button), "SC").length}개를 불러왔습니다.`;
  } catch (error) {
    state.hangyRawTagsStatus = `공용 행이봇 태그 확인 실패 · ${error.message || error}`;
  }
  renderHangyRawTagsView();
}

function renderHangyRawTagsView() {
  if (viewSelect.value !== "hangyRawTags") return;
  const button = hangyRawTagsButtonSelect.value;
  const query = hangyRawTagsSearchInput.value.trim().toLocaleLowerCase("ko");
  const rows = getHangyRowsForScope(button, "SC")
    .filter((row) => Array.isArray(row.hangyTags) && row.hangyTags.length > 0)
    .filter((row) => !query || `${row.title} ${row.name} ${(row.hangyTags || []).map((tag) => `${tag.tagGroup} ${tag.tagCode} ${tag.memo || ""}`).join(" ")}`.toLocaleLowerCase("ko").includes(query))
    .sort((a, b) => compare(a.name, b.name) || compare(a.title, b.title));
  hangyRawTagsStatus.textContent = state.hangyRawTagsStatus || `${button}B SC 데이터를 확인하고 있습니다.`;
  hangyRawTagsSummary.textContent = `${button}B · SC · 표시 ${rows.length}개`;
  if (!rows.length) {
    hangyRawTagsTable.innerHTML = `<tbody><tr><td class="empty">표시할 원본 태그가 없습니다.</td></tr></tbody>`;
    return;
  }
  const formatTags = (tags) => (tags || []).length
    ? tags.map((tag) => escapeHtml(`${tag.tagGroup || "-"}:${tag.tagCode || "-"}${tag.value !== undefined && tag.value !== null ? ` (${tag.value})` : ""}${tag.memo ? ` · ${tag.memo}` : ""}`)).join("<br>")
    : "-";
  hangyRawTagsTable.innerHTML = `<thead><tr><th>title</th><th>name</th><th>level</th><th>floor</th><th>tags</th></tr></thead><tbody>${rows.map((row) => `<tr><td class="num">${escapeHtml(row.title)}</td><td class="nameCell">${escapeHtml(row.name)}</td><td class="num">${escapeHtml(row.level ?? "-")}</td><td class="num">${escapeHtml(row.floorName || row.floor || "-")}</td><td>${formatTags(row.hangyTags)}</td></tr>`).join("")}</tbody>`;
}

function normalizeNicknameList(nicknames) {
  const seen = new Set();
  return (Array.isArray(nicknames) ? nicknames : []).map((nickname) => String(nickname || "").trim())
    .filter((nickname) => nickname && cacheKey(nickname) !== cacheKey(DEVELOPER_NICKNAME))
    .filter((nickname) => {
      const key = cacheKey(nickname);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function getNicknameGroups() {
  try {
    const stored = JSON.parse(appStorageGetItem(NICKNAME_HISTORY_KEY) || "[]");
    if (Array.isArray(stored)) return { visible: normalizeNicknameList(stored), hidden: [] };
    const visible = normalizeNicknameList(stored?.visible);
    const visibleKeys = new Set(visible.map(cacheKey));
    const hidden = normalizeNicknameList(stored?.hidden).filter((nickname) => !visibleKeys.has(cacheKey(nickname)));
    return { visible, hidden };
  } catch {
    return { visible: [], hidden: [] };
  }
}

function saveNicknameGroups(groups) {
  appStorageSetItem(NICKNAME_HISTORY_KEY, JSON.stringify({
    visible: normalizeNicknameList(groups.visible),
    hidden: normalizeNicknameList(groups.hidden).filter((nickname) => !new Set(normalizeNicknameList(groups.visible).map(cacheKey)).has(cacheKey(nickname))),
  }));
}

function rememberNickname(nickname) {
  const clean = (nickname || "").trim();
  if (!clean) return;
  if (cacheKey(clean) !== cacheKey(DEVELOPER_NICKNAME)) {
    const groups = getNicknameGroups();
    const known = [...groups.visible, ...groups.hidden].some((item) => cacheKey(item) === cacheKey(clean));
    if (!known) {
      groups.visible.push(clean);
      saveNicknameGroups(groups);
    }
  }
  saveCurrentNickname(clean);
  renderRecentNicknames();
}

function renderRecentNicknames() {
  const nicknames = [DEVELOPER_NICKNAME, ...getNicknameGroups().visible];
  recentNicknamesEl.innerHTML = nicknames
    .map((nickname) => `<button class="nicknameChip" type="button" data-nickname="${escapeHtml(nickname)}">${escapeHtml(nickname)}</button>`)
    .join("");
  recentNicknamesEl.querySelectorAll(".nicknameChip").forEach((button) => {
    button.addEventListener("click", () => {
      nicknameInput.value = button.dataset.nickname || "";
      applyNickname();
    });
  });
}

async function applyNickname() {
  const nickname = getCurrentNickname();
  if (!nickname) {
    statusText.textContent = "닉네임을 입력해 주세요.";
    nicknameInput.focus();
    return;
  }
  rememberNickname(nickname);
  await refresh(false);
}

async function disconnectHistoryAccountForNickname(nickname) {
  const nextNickname = cacheKey(nickname);
  const invoke = window.__TAURI__?.core?.invoke;
  const linkedNickname = appStorageGetItem(HISTORY_ACCOUNT_NICKNAME_KEY) || "";
  if (!state.historyAccountNickname && !linkedNickname) {
    if (invoke) historyAccountStatus.textContent = `${nickname} 계정 재연결 필요`;
    return;
  }
  if (state.historyAccountNickname === nextNickname && linkedNickname === nextNickname) return;
  if (invoke) await invoke("logout_history_account");
  state.historyAccountNickname = "";
  state.historyPendingAccount = null;
  appStorageRemoveItem(HISTORY_ACCOUNT_NICKNAME_KEY);
  historyAccountToken.value = "";
  historyAccountStatus.textContent = `${nickname} 계정 재연결 필요`;
  historyAccountStatus.title = "닉네임이 변경되어 기존 로그인 세션을 해제했습니다.";
}

function setIfOptionExists(select, value) {
  const exists = Array.from(select.options).some((option) => option.value === value);
  if (exists) select.value = value;
}

async function serverRefreshLegacy(full) {
  const nickname = getCurrentNickname();
  if (!nickname) {
    statusText.textContent = "닉네임을 입력해 주세요.";
    nicknameInput.focus();
    return;
  }
  rememberNickname(nickname);
  setBusy(true, full ? "전체 새로고침 중" : "새로고침 중");
  try {
    const params = new URLSearchParams({ nickname });
    if (full) params.set("full", "1");
    const response = await fetchWithTimeout(`/api/refresh?${params.toString()}`, { method: "POST" });
    const payload = await response.json();
    if (!response.ok || payload.ok === false) throw new Error(payload.message || "새로고침 실패");
    state.payload = payload;
    render();
  } catch (error) {
    statusText.textContent = `오류: ${error.message}`;
    try {
      const params = new URLSearchParams({ nickname });
      state.payload = await fetchWithTimeout(`/api/data?${params.toString()}`).then((res) => res.json());
      render();
    } catch {
      tableEl.innerHTML = `<tbody><tr><td class="empty">표시할 캐시 데이터가 없습니다.</td></tr></tbody>`;
    }
  } finally {
    setBusy(false);
  }
}

async function refresh(full) {
  if (state.historyCollecting) state.historyStopRequested = true;
  const nickname = getCurrentNickname();
  if (!nickname) {
    statusText.textContent = "닉네임을 입력해 주세요.";
    nicknameInput.focus();
    return;
  }
  try {
    await disconnectHistoryAccountForNickname(nickname);
  } catch (error) {
    statusText.textContent = `히스토리 계정 연결 해제 실패: ${String(error)}`;
    return;
  }
  rememberNickname(nickname);
  setBusy(true, full ? "전체 새로고침 중" : "새로고침 중");
  try {
    state.payload = await fetchArchive(nickname, full);
    await refreshTop50ScaleCache(full);
    await refreshCompareHistoricalState();
    render();
    await completePendingHistoryAccount();
    await reconnectConfiguredHistoryAccount();
    void collectUpdatedHistoriesAutomatically();
  } catch (error) {
    statusText.textContent = `오류: ${error.message}`;
    try {
      state.payload = await loadCachedPayload(nickname);
      await refreshCompareHistoricalState();
      render();
      await completePendingHistoryAccount();
      await reconnectConfiguredHistoryAccount();
    } catch {
      tableEl.innerHTML = `<tbody><tr><td class="empty">표시할 캐시 데이터가 없습니다.</td></tr></tbody>`;
    }
  } finally {
    setBusy(false);
    await refreshCompareNicknameOptions();
  }
}

async function loadComparison(forceRefresh = false) {
  const compareNickname = compareNicknameInput.value.trim();
  if (!compareNickname) {
    statusText.textContent = "비교 닉네임을 입력해 주세요.";
    compareNicknameInput.focus();
    return;
  }
  saveSettings();
  setBusy(true, `비교 기록 불러오는 중: ${compareNickname}`);
  try {
    state.comparePayload = forceRefresh
      ? await fetchArchive(compareNickname, false, true)
      : await loadCachedPayload(compareNickname).then((cached) => {
        const missingStats = BUTTONS.some((button) => !cached.tiers.some((row) => Number(row.button) === button)
          || !cached.djClasses.some((row) => Number(row.button) === button));
        return missingStats ? fetchArchive(compareNickname, false, true) : cached;
      }, () => fetchArchive(compareNickname, false));
    await refreshCompareHistoricalState();
    applyPendingSharedCompareExclusions();
    viewSelect.value = "compare";
    state.view = "compare";
    saveSettings();
    render();
    const errors = state.comparePayload.errors || [];
    if (errors.length) statusText.textContent = `${compareNickname} 비교 · 불러오기 오류 ${errors.length}건 (${[...new Set(errors.map((error) => error.category))].join(", ")})`;
  } catch (error) {
    statusText.textContent = `비교 오류: ${error.message}`;
    try {
      state.comparePayload = await loadCachedPayload(compareNickname);
      await refreshCompareHistoricalState();
      applyPendingSharedCompareExclusions();
      viewSelect.value = "compare";
      state.view = "compare";
      render();
    } catch {
      tableEl.innerHTML = `<tbody><tr><td class="empty">비교 대상 캐시 데이터가 없습니다.</td></tr></tbody>`;
    }
  } finally {
    setBusy(false);
    await refreshCompareNicknameOptions();
  }
}

async function fetchArchive(nickname, forceFullRefresh = false, refreshStats = false) {
  const cache = await loadProfileCache(nickname);
  const cachedRecords = Array.isArray(cache.records) ? cache.records : [];
  const cachedTiers = Array.isArray(cache.tiers) ? cache.tiers : [];
  const cachedDjClasses = Array.isArray(cache.djClasses) ? cache.djClasses : [];
  const cachedState = cache.state || {};
  const since = forceFullRefresh ? null : cachedRecords.length ? cachedState.lastRecordSyncAt : null;
  const syncStartedAt = utcNowIso();

  const previousCatalog = loadHangySongCatalog();
  const catalogRequest = ensureHangySongCatalog(true)
    .then((songs) => ({
      songs,
      changedPatterns: countChangedCatalogPatterns(previousCatalog?.songs, songs),
      errors: [],
    }))
    .catch((error) => ({
      songs: previousCatalog?.songs || null,
      changedPatterns: 0,
      errors: [{
        category: "songCatalog",
        status: "NETWORK",
        url: SONG_DB_URL,
        message: String(error?.message || error),
      }],
    }));
  const [catalogResult, recordResult] = await Promise.all([catalogRequest, fetchRecords(nickname, since)]);
  const catalogSongs = catalogResult.songs;
  const catalogChangedPatterns = catalogResult.changedPatterns;
  const catalogChanges = describeChangedCatalogPatterns(previousCatalog?.songs, catalogSongs);
  const catalogErrors = catalogResult.errors;
  if (!catalogErrors.length) applySongCatalogMetrics(catalogSongs);
  const { records: recordUpdates, errors: recordErrors } = recordResult;
  const mergedRecords = forceFullRefresh && !recordErrors.length ? recordUpdates : mergeRecords(cachedRecords, recordUpdates);
  const { records, changedRecords: catalogAdjustedRecords } = applySongCatalogToRecords(mergedRecords, catalogSongs);
  const statsNeeded = refreshStats || forceFullRefresh || !cachedTiers.length || !cachedDjClasses.length || recordUpdates.length > 0 || !since;
  let tiers = cachedTiers;
  let djClasses = cachedDjClasses;
  let statsErrors = [];

  if (statsNeeded) {
    const stats = await fetchStats(nickname);
    tiers = mergeButtonStats(cachedTiers, stats.tiers);
    djClasses = mergeButtonStats(cachedDjClasses, stats.djClasses);
    statsErrors = stats.errors;
  }

  const errors = [...recordErrors, ...statsErrors, ...catalogErrors];
  const nextState = {
    ...cachedState,
    nickname,
    lastRunAt: utcNowIso(),
    lastSince: since,
    lastUpdatedRecords: recordUpdates.length,
    lastCatalogChangedPatterns: catalogChangedPatterns,
    lastCatalogAdjustedRecords: catalogAdjustedRecords,
    lastCatalogChanges: catalogChanges.length ? catalogChanges : (cachedState.lastCatalogChanges || []),
    lastForceFullRefresh: forceFullRefresh,
  };

  if (!recordErrors.length) {
    nextState.lastRecordSyncAt = syncStartedAt;
    cache.records = records;
  } else if (catalogAdjustedRecords > 0) {
    cache.records = records;
  }
  if (statsNeeded) {
    cache.tiers = tiers;
    cache.djClasses = djClasses;
  }
  cache.nickname = nickname;
  cache.state = nextState;
  await saveProfileCache(nickname, cache);

  return buildPayload(nickname, records, tiers, djClasses, errors, {
    since: since || "full",
    updatedRecords: recordUpdates.length,
    usedRecordCache: cachedRecords.length > 0,
    usedStatsCache: !statsNeeded,
    forceFullRefresh,
    lastRecordSyncAt: nextState.lastRecordSyncAt || "",
    catalogChangedPatterns,
    catalogAdjustedRecords,
    catalogChanges: nextState.lastCatalogChanges || [],
  });
}

async function loadCachedPayload(nickname) {
  const cache = await loadProfileCache(nickname);
  const records = Array.isArray(cache.records) ? cache.records : [];
  const tiers = Array.isArray(cache.tiers) ? cache.tiers : [];
  const djClasses = Array.isArray(cache.djClasses) ? cache.djClasses : [];
  const cachedState = cache.state || {};
  if (!records.length && !tiers.length && !djClasses.length) throw new Error("No cache");
  return buildPayload(nickname, records, tiers, djClasses, [], {
    since: cachedState.lastSince || "cache",
    updatedRecords: cachedState.lastUpdatedRecords ?? "",
    usedRecordCache: true,
    usedStatsCache: true,
    forceFullRefresh: cachedState.lastForceFullRefresh || false,
    lastRecordSyncAt: cachedState.lastRecordSyncAt || "",
    catalogChangedPatterns: cachedState.lastCatalogChangedPatterns || 0,
    catalogAdjustedRecords: cachedState.lastCatalogAdjustedRecords || 0,
    catalogChanges: cachedState.lastCatalogChanges || [],
  });
}

async function fetchRecords(nickname, since) {
  const records = [];
  const errors = [];
  for (const button of BUTTONS) {
    const query = since ? { since } : null;
    const { data, error } = await requestJson(`/api/v2/archive/${encodeURIComponent(nickname)}/button/${button}`, query);
    if (error) {
      errors.push({ ...error, category: "records", button });
    } else if (data?.success) {
      for (const item of data.records || []) records.push({ ...item, button });
    } else {
      errors.push({ category: "records", button, url: `/archive/${nickname}/button/${button}`, status: "API", message: JSON.stringify(data) });
    }
    await delay(150);
  }
  return { records, errors };
}

async function fetchStats(nickname) {
  const tiers = [];
  const djClasses = [];
  const errors = [];
  for (const button of BUTTONS) {
    const tier = await requestJson(`/api/v2/archive/${encodeURIComponent(nickname)}/tier/${button}`);
    if (tier.error) errors.push({ ...tier.error, category: "tier", button });
    else if (tier.data?.success) tiers.push({ ...tier.data, button });
    else errors.push({ category: "tier", button, url: `/archive/${nickname}/tier/${button}`, status: "API", message: JSON.stringify(tier.data) });

    const djClass = await requestJson(`/api/v2/archive/${encodeURIComponent(nickname)}/djClass/${button}`);
    if (djClass.error) errors.push({ ...djClass.error, category: "djClass", button });
    else if (djClass.data?.success) djClasses.push({ ...djClass.data, button });
    else errors.push({ category: "djClass", button, url: `/archive/${nickname}/djClass/${button}`, status: "API", message: JSON.stringify(djClass.data) });
    await delay(150);
  }
  return { tiers, djClasses, errors };
}

function mergeButtonStats(cached, fetched) {
  return [...new Map([...cached, ...fetched].map((row) => [Number(row.button), row])).values()];
}

async function requestJson(path, query = null) {
  const url = new URL(path, API_BASE_URL);
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") url.searchParams.set(key, value);
    });
  }
  try {
    const response = await fetchWithTimeout(url.toString());
    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      return { data: null, error: { category: "parse", button: "-", url: url.toString(), status: "JSON", message: text.slice(0, 300) } };
    }
    if (!response.ok) {
      return { data: null, error: { category: "http", button: "-", url: url.toString(), status: response.status, message: data?.message || data?.error || response.statusText } };
    }
    return { data, error: null };
  } catch (error) {
    return { data: null, error: { category: "network", button: "-", url: url.toString(), status: "NETWORK", message: error.message } };
  }
}

function buildPayload(nickname, records, tiers, djClasses, errors, syncInfo) {
  return {
    ok: errors.length === 0,
    nickname,
    generatedAt: utcNowIso(),
    sync: syncInfo,
    summary: buildSummary(records, tiers, djClasses, errors),
    records,
    floorMinScore: buildFloorMinScore(records),
    tiers: normalizeTiers(tiers),
    djClasses,
    errors,
  };
}

function buildSummary(records, tiers, djClasses, errors) {
  const byButton = {};
  for (const button of BUTTONS) {
    const buttonRecords = records.filter((record) => Number(record.button) === button);
    const scores = buttonRecords.map((record) => Number(record.score)).filter(Number.isFinite);
    byButton[String(button)] = {
      records: buttonRecords.length,
      minScore: scores.length ? Math.min(...scores) : null,
      avgScore: scores.length ? round(scores.reduce((sum, score) => sum + score, 0) / scores.length, 4) : null,
      maxCombo: buttonRecords.filter((record) => record.maxCombo === true).length,
    };
  }
  return {
    records: records.length,
    tiers: tiers.length,
    djClasses: djClasses.length,
    errors: errors.length,
    byButton,
  };
}

function buildFloorMinScore(records) {
  const minByFloor = new Map();
  for (const record of records) {
    if (record.button === undefined || record.floor === undefined || !Number.isFinite(Number(record.score))) continue;
    const key = `${record.button}|${record.floor}`;
    const score = Number(record.score);
    if (!minByFloor.has(key) || score < minByFloor.get(key)) minByFloor.set(key, score);
  }
  return records
    .filter((record) => {
      const key = `${record.button}|${record.floor}`;
      return minByFloor.has(key) && Number(record.score) === minByFloor.get(key);
    })
    .map((record) => ({
      button: record.button,
      title: record.title,
      floor: record.floor,
      score: record.score,
      floorName: record.floorName,
      name: record.name,
      pattern: record.pattern,
      level: record.level,
      maxCombo: record.maxCombo,
      updatedAt: record.updatedAt,
    }))
    .sort((a, b) => compare(a.button, b.button) || compare(a.floor, b.floor) || compare(a.score, b.score) || compare(a.name, b.name));
}

function normalizeTiers(tiers) {
  return tiers.map((row) => {
    const tier = row.tier || {};
    const nextTier = row.next || {};
    return {
      button: row.button,
      userNo: row.userNo,
      nickname: row.nickname,
      top50sum: row.top50sum,
      tierPoint: row.tierPoint,
      tierName: tier.name,
      tierCode: tier.code,
      nextRating: nextTier.rating,
      nextTierName: nextTier.name,
      nextTierCode: nextTier.code,
    };
  });
}

function recordKey(record) {
  return `${record.button ?? ""}|${record.title ?? ""}|${record.pattern ?? ""}`;
}

function mergeRecords(cachedRecords, updates) {
  const merged = new Map(cachedRecords.map((record) => [recordKey(record), { ...record }]));
  for (const record of updates) merged.set(recordKey(record), { ...record });
  return [...merged.values()].sort((a, b) => compare(a.button, b.button) || compare(a.title, b.title) || compare(a.pattern, b.pattern));
}

function songCatalogPatternMap(songs) {
  const patterns = new Map();
  for (const song of Array.isArray(songs) ? songs : []) {
    for (const button of BUTTONS) {
      for (const pattern of ["NM", "HD", "MX", "SC"]) {
        const data = song?.patterns?.[`${button}B`]?.[pattern];
        if (!data) continue;
        patterns.set(`${button}|${song.title}|${pattern}`, {
          level: data.level ?? null,
          floor: data.floor ?? null,
          floorName: data.floorName ?? null,
        });
      }
    }
  }
  return patterns;
}

function countChangedCatalogPatterns(previousSongs, currentSongs) {
  if (!Array.isArray(previousSongs) || !previousSongs.length) return 0;
  const previous = songCatalogPatternMap(previousSongs);
  const current = songCatalogPatternMap(currentSongs);
  const keys = new Set([...previous.keys(), ...current.keys()]);
  let changed = 0;
  for (const key of keys) {
    if (JSON.stringify(previous.get(key) || null) !== JSON.stringify(current.get(key) || null)) changed += 1;
  }
  return changed;
}

function describeChangedCatalogPatterns(previousSongs, currentSongs) {
  if (!Array.isArray(previousSongs) || !previousSongs.length) return [];
  const previous = songCatalogPatternMap(previousSongs);
  const current = songCatalogPatternMap(currentSongs);
  return [...new Set([...previous.keys(), ...current.keys()])].flatMap((key) => {
    const before = previous.get(key);
    const after = current.get(key);
    if (JSON.stringify(before || null) === JSON.stringify(after || null)) return [];
    const [button, title, pattern] = key.split("|");
    return [{ key, button, title, pattern, before: before || null, after: after || null, changedAt: utcNowIso() }];
  }).slice(0, 500);
}

function applySongCatalogToRecords(records, songs) {
  if (!Array.isArray(songs) || !songs.length) return { records, changedRecords: 0 };
  const catalogPatterns = songCatalogPatternMap(songs);
  let changedRecords = 0;
  const reconciled = records.map((record) => {
    const catalog = catalogPatterns.get(recordKey(record));
    if (!catalog) return record;
    const changed = ["level", "floor", "floorName"]
      .some((key) => (record[key] ?? null) !== catalog[key]);
    if (!changed) return record;
    changedRecords += 1;
    return { ...record, ...catalog };
  });
  return { records: reconciled, changedRecords };
}

async function loadProfileCache(nickname) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(PROFILE_STORE, "readonly").objectStore(PROFILE_STORE).get(cacheKey(nickname));
    request.onsuccess = () => resolve(request.result || { nickname, records: [], tiers: [], djClasses: [], state: {} });
    request.onerror = () => reject(request.error);
  });
}

async function saveProfileCache(nickname, cache) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(PROFILE_STORE, "readwrite").objectStore(PROFILE_STORE).put({ ...cache, id: cacheKey(nickname), nickname });
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function listCachedProfileNicknames() {
  const db = await openCacheDb();
  const profiles = await new Promise((resolve, reject) => {
    const request = db.transaction(PROFILE_STORE, "readonly").objectStore(PROFILE_STORE).getAll();
    request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
    request.onerror = () => reject(request.error);
  });
  const recentOrder = new Map(getNicknameHistory().map((nickname, index) => [cacheKey(nickname), index]));
  return profiles
    .filter((profile) => (profile.records?.length || profile.tiers?.length || profile.djClasses?.length))
    .map((profile) => String(profile.nickname || profile.id || "").trim())
    .filter(Boolean)
    .sort((a, b) => {
      const aOrder = recentOrder.get(cacheKey(a)) ?? Number.MAX_SAFE_INTEGER;
      const bOrder = recentOrder.get(cacheKey(b)) ?? Number.MAX_SAFE_INTEGER;
      return aOrder - bOrder || a.localeCompare(b, "ko");
    });
}

async function refreshCompareNicknameOptions() {
  try {
    const currentKey = cacheKey(state.payload?.nickname || getCurrentNickname());
    const hiddenKeys = new Set(getNicknameGroups().hidden.map(cacheKey));
    const nicknames = await listCachedProfileNicknames();
    compareNicknameOptions.innerHTML = nicknames
      .filter((nickname) => cacheKey(nickname) !== currentKey && !hiddenKeys.has(cacheKey(nickname)))
      .map((nickname) => `<option value="${escapeHtml(nickname)}"></option>`)
      .join("");
  } catch {
    compareNicknameOptions.innerHTML = "";
  }
}

async function loadRecordHistories(nickname) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const store = db.transaction(HISTORY_STORE, "readonly").objectStore(HISTORY_STORE);
    const request = store.index("nickname").getAll(cacheKey(nickname));
    request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
    request.onerror = () => reject(request.error);
  });
}

async function listLocalHistoryProfiles() {
  const db = await openCacheDb();
  const [profiles, histories] = await Promise.all([
    new Promise((resolve, reject) => {
      const request = db.transaction(PROFILE_STORE, "readonly").objectStore(PROFILE_STORE).getAll();
      request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
      request.onerror = () => reject(request.error);
    }),
    new Promise((resolve, reject) => {
      const request = db.transaction(HISTORY_STORE, "readonly").objectStore(HISTORY_STORE).getAll();
      request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
      request.onerror = () => reject(request.error);
    }),
  ]);
  const historyNames = new Set(histories.filter((entry) => entry.history?.length).map((entry) => cacheKey(entry.nickname)));
  return profiles
    .filter((profile) => historyNames.has(cacheKey(profile.nickname || profile.id)))
    .map((profile) => ({ nickname: profile.nickname || profile.id, records: profile.records || [] }))
    .sort((a, b) => String(a.nickname).localeCompare(String(b.nickname), "ko"));
}

async function saveRecordHistory(entry) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(HISTORY_STORE, "readwrite").objectStore(HISTORY_STORE).put(entry);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function deleteRecordHistories(nickname) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(HISTORY_STORE, "readwrite");
    const index = transaction.objectStore(HISTORY_STORE).index("nickname");
    const request = index.openCursor(IDBKeyRange.only(cacheKey(nickname)));
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) return;
      cursor.delete();
      cursor.continue();
    };
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

async function loadSharedData(id) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(SHARED_DATA_STORE, "readonly").objectStore(SHARED_DATA_STORE).get(id);
    request.onsuccess = () => resolve(request.result?.value ?? null);
    request.onerror = () => reject(request.error);
  });
}

async function saveSharedData(id, value) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(SHARED_DATA_STORE, "readwrite").objectStore(SHARED_DATA_STORE).put({ id, value });
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function openCacheDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(state.isTestMode ? `${DB_NAME}Test` : DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PROFILE_STORE)) db.createObjectStore(PROFILE_STORE, { keyPath: "id" });
      if (!db.objectStoreNames.contains(HISTORY_STORE)) {
        const store = db.createObjectStore(HISTORY_STORE, { keyPath: "id" });
        store.createIndex("nickname", "nickname", { unique: false });
      }
      if (!db.objectStoreNames.contains(SHARED_DATA_STORE)) db.createObjectStore(SHARED_DATA_STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function cacheKey(nickname) {
  return (nickname || "").trim().toLowerCase();
}

function appStorageKey(key) {
  return state.isTestMode ? `${key}:test` : key;
}

function appStorageGetItem(key) {
  return localStorage.getItem(appStorageKey(key));
}

function appStorageSetItem(key, value) {
  localStorage.setItem(appStorageKey(key), value);
}

function appStorageRemoveItem(key) {
  localStorage.removeItem(appStorageKey(key));
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithTimeout(input, init = {}, timeoutMs = NETWORK_REQUEST_TIMEOUT) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } catch (error) {
    if (error?.name === "AbortError") throw new Error(`요청 시간 초과 (${Math.round(timeoutMs / 1000)}초)`);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

function utcNowIso() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

function round(value, digits) {
  const scale = 10 ** digits;
  return Math.round(value * scale) / scale;
}

function setBusy(isBusy, text = "") {
  refreshButton.disabled = isBusy;
  fullRefreshButton.disabled = isBusy;
  nicknameApplyButton.disabled = isBusy;
  nicknameInput.disabled = isBusy;
  compareLoadButton.disabled = isBusy;
  compareRefreshButton.disabled = isBusy;
  compareNicknameInput.disabled = isBusy;
  if (isBusy) statusText.textContent = text;
}

function render() {
  if (!state.payload && !["nicknameManager", "comeback"].includes(viewSelect.value)) return;
  renderActiveView();
  if (!state.payload) return;
  const sync = state.payload.sync || {};
  const mode = sync.forceFullRefresh ? "전체" : sync.since === "full" ? "전체" : "증분";
  const catalogStatus = Number(sync.catalogChangedPatterns) > 0 || Number(sync.catalogAdjustedRecords) > 0
    ? ` · 난이도 변경 ${sync.catalogChangedPatterns ?? 0}패턴 · 내 기록 반영 ${sync.catalogAdjustedRecords ?? 0}건`
    : "";
  statusText.textContent = `${state.payload.nickname} · ${mode} 갱신 · 업데이트 ${sync.updatedRecords ?? 0}건${catalogStatus} · ${formatDate(state.payload.generatedAt)}`;
}

function renderActiveView() {
  updateConditionalTabs();
  const isChart = viewSelect.value === "chart";
  const isCompare = viewSelect.value === "compare";
  const isHistory = viewSelect.value === "history";
  const isAchievements = viewSelect.value === "achievements";
  const isSelfCompare = viewSelect.value === "selfCompare";
  const isComeback = viewSelect.value === "comeback";
  const isTags = viewSelect.value === "tags";
  const isHangyTags = viewSelect.value === "hangyTags";
  const isHangyRawTags = viewSelect.value === "hangyRawTags";
  const isGrowthGuide = viewSelect.value === "growthGuide";
  const isFloorAnalysis = viewSelect.value === "floorMinScore";
  const isStaleRecommendations = viewSelect.value === "staleRecommendations";
  const isLogPowerCalculator = viewSelect.value === "logPowerCalculator";
  const isDebug = viewSelect.value === "debug";
  const isReadme = viewSelect.value === "readme";
  const isNicknameManager = viewSelect.value === "nicknameManager";
  const isTestNotes = viewSelect.value === "testNotes";
  const isOverview = viewSelect.value === "summaryInfo";
  [
    [chartPanel, !isChart],
    [compareChartPanel, !isCompare],
    [historyPanel, !isHistory],
    [achievementPanel, !isAchievements],
    [selfComparePanel, !isSelfCompare],
    [comebackPanel, !isComeback],
    [tagsPanel, !isTags],
    [hangyTagsPanel, !isHangyTags],
    [hangyRawTagsPanel, !isHangyRawTags],
    [growthGuidePanel, !isGrowthGuide],
    [floorAnalysisPanel, !isFloorAnalysis],
    [staleRecommendationsPanel, !isStaleRecommendations],
    [logPowerCalculatorPanel, !isLogPowerCalculator],
    [debugPanel, !isDebug],
    [readmePanel, !isReadme],
    [nicknameManagerPanel, !isNicknameManager],
    [testNotesPanel, !isTestNotes],
    [overviewPanel, !isOverview],
    [tableSection, isChart || isOverview || isDebug || isReadme || isNicknameManager || isTestNotes || isTags || isHangyTags || isHangyRawTags || isAchievements || isGrowthGuide || isFloorAnalysis || isStaleRecommendations || isLogPowerCalculator || isComeback],
  ].forEach(([element, hidden]) => {
    if (element) element.hidden = hidden;
  });
  updateViewNavigation();
  updateContextualControls();
  updateCompareControls();
  hideTooltip();
  hideCompareChartTooltip();
  hideHistoryTooltip();
  if (isChart) renderChart();
  else if (isHistory) renderHistoryView();
  else if (isAchievements) {
    achievementStatus.textContent = "최근 성과를 불러오는 중입니다...";
    achievementList.innerHTML = `<div class="achievementEmpty">히스토리 캐시를 확인하고 있습니다.</div>`;
    renderAchievementView();
  }
  else if (isSelfCompare) renderSelfCompareView();
  else if (isComeback) void renderComeback();
  else if (isTags) renderTagsView();
  else if (isHangyTags) {
    refreshHangyTargetsFromCachedCatalog();
    loadHangyTagsFromCache();
    renderHangyTagsView();
    refreshPublishedHangyTags(false);
  }
  else if (isHangyRawTags) refreshHangyRawTagsView();
  else if (isGrowthGuide) renderGrowthGuide();
  else if (isFloorAnalysis) renderFloorAnalysis();
  else if (isStaleRecommendations) renderStaleRecommendations();
  else if (isLogPowerCalculator) renderLogPowerCalculator();
  else if (isNicknameManager) renderNicknameManager();
  else if (isDebug) renderDebugView();
  else if (isOverview) renderOverview();
  else if (isReadme) return;
  else if (isTestNotes) return;
  else {
    if (isCompare) renderCompareChart();
    renderTable();
  }
}

function renderCompareChart() {
  if (!state.payload || viewSelect.value !== "compare") return;
  renderCompareProfileSummary();
  const metric = getCompareChartMetric();
  const excludedKeys = getCompareChartExcludedKeys(metric.key);
  compareChartExclusionResetButton.hidden = excludedKeys.size === 0;
  compareChartExclusionResetButton.textContent = `제외 초기화 (${excludedKeys.size})`;
  const rows = filterRows(buildCompareRows())
    .map((row) => ({ ...row, xValue: row[metric.mineKey], yValue: row[metric.otherKey] }))
    .filter((row) => !excludedKeys.has(recordKey(row)))
    .filter((row) => Number.isFinite(row.xValue) && Number.isFinite(row.yValue));
  const mineName = state.payload.nickname || "내 계정";
  const otherName = state.comparePayload?.nickname || "비교 계정";
  const vectorMode = true;
  compareScatterChart.classList.toggle("compareChartSquare", !vectorMode);
  compareScatterChart.classList.toggle("compareChartVector", vectorMode);
  compareChartPanel.classList.toggle("compareVectorMode", vectorMode);
  compareChartTitle.textContent = `${metric.label} 차이-합 벡터`;
  compareChartDescription.textContent = `오른쪽 ${mineName} 우위 · 왼쪽 ${otherName} 우위 · 위쪽 합산 수준 · 공통 기록 ${rows.length}개`;

  const clientWidth = compareScatterChart.clientWidth || 760;
  const width = Math.max(760, clientWidth);
  const height = clampChartHeight(compareChartHeightInput.value, 600);
  setChartHeight(compareScatterChart, height);
  const pad = { left: 74, right: 74, top: 36, bottom: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  if (!rows.length) {
    compareScatterChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="계정 비교 산포도"><rect class="chartBg" width="${width}" height="${height}"></rect><text class="emptyText" x="${width / 2}" y="${height / 2}">표시할 공통 기록이 없습니다.</text></svg>`;
    return;
  }

  const xAutoRange = getCompareChartRange(rows.map((row) => row.xValue), metric.key);
  const yAutoRange = getCompareChartRange(rows.map((row) => row.yValue), metric.key);
  const sharedAutoRange = getCompareChartRange(rows.flatMap((row) => [row.xValue, row.yValue]), metric.key);
  let xRange = getManualCompareChartRange(compareChartMinInput, compareChartMaxInput, xAutoRange);
  let yRange = getManualCompareChartRange(compareChartOtherMinInput, compareChartOtherMaxInput, yAutoRange);
  const scaleMode = compareChartScaleModeSelect.value;
  const usesSharedRange = scaleMode === "same";
  if (compareChartAutoInput.checked && usesSharedRange) {
    xRange = sharedAutoRange;
    yRange = sharedAutoRange;
    compareChartMinInput.value = formatCompareRangeInput(xRange.min);
    compareChartMaxInput.value = formatCompareRangeInput(xRange.max);
    compareChartOtherMinInput.value = formatCompareRangeInput(yRange.min);
    compareChartOtherMaxInput.value = formatCompareRangeInput(yRange.max);
  } else if (compareChartAutoInput.checked) {
    xRange = xAutoRange;
    yRange = yAutoRange;
    compareChartMinInput.value = formatCompareRangeInput(xRange.min);
    compareChartMaxInput.value = formatCompareRangeInput(xRange.max);
    compareChartOtherMinInput.value = formatCompareRangeInput(yRange.min);
    compareChartOtherMaxInput.value = formatCompareRangeInput(yRange.max);
  } else if (usesSharedRange) {
    yRange = xRange;
    compareChartOtherMinInput.value = compareChartMinInput.value;
    compareChartOtherMaxInput.value = compareChartMaxInput.value;
  }
  renderCompareVectorChart({ rows, metric, mineName, otherName, xRange, yRange, width, height, pad, plotW, plotH });
  syncCompareShareUrl();
}

function renderCompareVectorChart({ rows, metric, mineName, otherName, xRange, yRange, width, height, pad, plotW, plotH }) {
  const mineSpan = xRange.max - xRange.min;
  const otherSpan = yRange.max - yRange.min;
  const scaleMode = compareChartScaleModeSelect.value;
  const mineWeight = scaleMode === "parallelogram" ? mineSpan : 1;
  const otherWeight = scaleMode === "parallelogram" ? otherSpan : 1;
  const weightTotal = mineWeight + otherWeight;
  const mineVector = { x: (plotW * mineWeight) / weightTotal, y: (-plotH * mineWeight) / weightTotal };
  const otherVector = { x: (-plotW * otherWeight) / weightTotal, y: (-plotH * otherWeight) / weightTotal };
  const origin = { x: pad.left - otherVector.x, y: pad.top + plotH };
  const normalizedMine = (value) => (value - xRange.min) / (xRange.max - xRange.min);
  const normalizedOther = (value) => (value - yRange.min) / (yRange.max - yRange.min);
  const pointFor = (mine, other) => ({
    x: origin.x + mineVector.x * mine + otherVector.x * other,
    y: origin.y + mineVector.y * mine + otherVector.y * other,
  });
  const bottom = pointFor(0, 0);
  const right = pointFor(1, 0);
  const top = pointFor(1, 1);
  const left = pointFor(0, 1);
  const ticks = Array.from({ length: 6 }, (_, index) => ({
    ratio: index / 5,
    mineValue: xRange.min + ((xRange.max - xRange.min) * index) / 5,
    otherValue: yRange.min + ((yRange.max - yRange.min) * index) / 5,
  }));
  const grid = ticks.map(({ ratio, mineValue, otherValue }, index) => {
    const mineStart = pointFor(ratio, 0);
    const mineEnd = pointFor(ratio, 1);
    const otherStart = pointFor(0, ratio);
    const otherEnd = pointFor(1, ratio);
    const mineLabel = formatCompareChartAxis(mineValue, metric.key);
    const otherLabel = formatCompareChartAxis(otherValue, metric.key);
    return `<line class="gridLine" x1="${mineStart.x}" y1="${mineStart.y}" x2="${mineEnd.x}" y2="${mineEnd.y}"></line>
      <line class="gridLine" x1="${otherStart.x}" y1="${otherStart.y}" x2="${otherEnd.x}" y2="${otherEnd.y}"></line>
      <text class="compareVectorLabel" x="${mineStart.x + 8}" y="${mineStart.y + 18}" text-anchor="start">${mineLabel}</text>
      ${index === 0 ? "" : `<text class="compareVectorLabel" x="${otherStart.x - 8}" y="${otherStart.y + 18}" text-anchor="end">${otherLabel}</text>`}`;
  }).join("");
  const visibleRows = rows.filter((row) => row.xValue >= xRange.min && row.xValue <= xRange.max && row.yValue >= yRange.min && row.yValue <= yRange.max);
  const floorTrend = compareFloorTrendInput.checked
    ? buildCompareFloorTrend(visibleRows, (center) => pointFor(normalizedMine(center.xValue), normalizedOther(center.yValue)), { metric, mineName, otherName })
    : "";
  const points = visibleRows.map((row) => {
    const point = pointFor(normalizedMine(row.xValue), normalizedOther(row.yValue));
    const diff = row.xValue - row.yValue;
    const className = Math.abs(diff) < 1e-9 ? "compareTiePoint" : diff > 0 ? "compareMinePoint" : "compareOtherPoint";
    const info = encodeURIComponent(JSON.stringify({
      name: row.name,
      pattern: row.pattern,
      level: row.level,
      floor: row.floorName,
      metric: metric.label,
      metricKey: metric.key,
      mineName,
      otherName,
      mineValue: row.xValue,
      otherValue: row.yValue,
      diff,
      key: recordKey(row),
    }));
    return `<circle class="chartDot compareChartPoint ${className}" cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="4.2" data-info="${info}" tabindex="0"></circle>`;
  }).join("");
  const equalRange = { min: Math.max(xRange.min, yRange.min), max: Math.min(xRange.max, yRange.max) };
  const equalLine = equalRange.max > equalRange.min
    ? `<line class="compareEqual" x1="${pointFor(normalizedMine(equalRange.min), normalizedOther(equalRange.min)).x}" y1="${pointFor(normalizedMine(equalRange.min), normalizedOther(equalRange.min)).y}" x2="${pointFor(normalizedMine(equalRange.max), normalizedOther(equalRange.max)).x}" y2="${pointFor(normalizedMine(equalRange.max), normalizedOther(equalRange.max)).y}"></line>`
    : "";
  compareScatterChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(metric.label)} 차이-합 벡터 비교">
    <defs><clipPath id="compareVectorClip"><polygon points="${bottom.x},${bottom.y} ${right.x},${right.y} ${top.x},${top.y} ${left.x},${left.y}"></polygon></clipPath></defs>
    <rect class="chartBg" width="${width}" height="${height}"></rect>
    <polygon class="compareVectorBoundary" points="${bottom.x},${bottom.y} ${right.x},${right.y} ${top.x},${top.y} ${left.x},${left.y}"></polygon>
    ${grid}
    <line class="compareVectorMineAxis" x1="${bottom.x}" y1="${bottom.y}" x2="${right.x}" y2="${right.y}"></line>
    <line class="compareVectorOtherAxis" x1="${bottom.x}" y1="${bottom.y}" x2="${left.x}" y2="${left.y}"></line>
    ${equalLine}
    <g clip-path="url(#compareVectorClip)">${points}${floorTrend}</g>
    <text class="axisTitle" x="${right.x - 4}" y="${right.y - 14}" text-anchor="end">${escapeHtml(mineName)}</text>
    <text class="axisTitle" x="${left.x + 4}" y="${left.y - 14}" text-anchor="start">${escapeHtml(otherName)}</text>
    <text class="axisTitle" x="${top.x}" y="${top.y - 14}" text-anchor="middle">합산 수준</text>
  </svg>`;
  bindCompareChartTooltips();
}

function buildCompareFloorTrend(rows, pointFor, { metric, mineName, otherName }) {
  const grouped = new Map();
  for (const row of rows) {
    const floor = row.floorName;
    if (floorIndex(floor) < 0) continue;
    if (!grouped.has(floor)) grouped.set(floor, { floor, xTotal: 0, yTotal: 0, count: 0 });
    const group = grouped.get(floor);
    group.xTotal += row.xValue;
    group.yTotal += row.yValue;
    group.count += 1;
  }
  const centers = [...grouped.values()]
    .sort((a, b) => floorIndex(a.floor) - floorIndex(b.floor))
    .map((group) => ({
      floor: group.floor,
      xValue: group.xTotal / group.count,
      yValue: group.yTotal / group.count,
    }))
    .map((center) => ({ ...center, ...pointFor(center) }));
  if (!centers.length) return "";
  const line = centers.length > 1
    ? `<polyline class="compareFloorTrend" fill="none" points="${centers.map((center) => `${center.x.toFixed(2)},${center.y.toFixed(2)}`).join(" ")}"></polyline>`
    : "";
  const markers = centers.map((center) => {
    const info = encodeURIComponent(JSON.stringify({
      kind: "floorMidpoint",
      floor: center.floor,
      count: grouped.get(center.floor).count,
      metricKey: metric.key,
      metric: metric.label,
      mineName,
      otherName,
      mineValue: center.xValue,
      otherValue: center.yValue,
      diff: center.xValue - center.yValue,
    }));
    return `<circle class="compareFloorMidpoint" cx="${center.x.toFixed(2)}" cy="${center.y.toFixed(2)}" r="3.4" data-info="${info}" tabindex="0"></circle>`;
  }).join("");
  return line + markers;
}

function getCompareChartMetric() {
  if (compareChartMetricSelect.value === "logPower") return { key: "logPower", label: "logPower", mineKey: "mineLogPower", otherKey: "otherLogPower" };
  if (compareChartMetricSelect.value === "point") return { key: "point", label: "Point", mineKey: "minePoint", otherKey: "otherPoint" };
  return { key: "score", label: "Score", mineKey: "mineScore", otherKey: "otherScore" };
}

function getCompareChartRange(values, metricKey) {
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const baseSpan = rawMax - rawMin;
  const fallbackSpan = metricKey === "score" ? 0.1 : Math.max(Math.abs(rawMax) * 0.005, 0.02);
  const padding = Math.max(baseSpan * 0.01, fallbackSpan * 0.5);
  let min = rawMin - padding;
  let max = rawMax + padding;
  if (metricKey === "score") {
    min = Math.max(0, min);
  } else {
    min = Math.max(0, min);
  }
  if (!(max > min)) max = min + fallbackSpan * 2;
  return { min, max };
}

function getManualCompareChartRange(minInput, maxInput, fallback) {
  const min = Number(minInput.value);
  const max = Number(maxInput.value);
  return Number.isFinite(min) && Number.isFinite(max) && max > min ? { min, max } : fallback;
}

function storeCompareChartRange(metricKey = state.compareChartMetric || compareChartMetricSelect.value) {
  if (!metricKey) return;
  state.compareChartRanges[metricKey] = {
    xMin: compareChartMinInput.value,
    xMax: compareChartMaxInput.value,
    yMin: compareChartOtherMinInput.value,
    yMax: compareChartOtherMaxInput.value,
    auto: compareChartAutoInput.checked,
  };
}

function restoreCompareChartRange(metricKey) {
  const saved = state.compareChartRanges[metricKey] || {};
  compareChartMinInput.value = saved.xMin ?? saved.min ?? "";
  compareChartMaxInput.value = saved.xMax ?? saved.max ?? "";
  compareChartOtherMinInput.value = saved.yMin ?? saved.min ?? "";
  compareChartOtherMaxInput.value = saved.yMax ?? saved.max ?? "";
  compareChartAutoInput.checked = saved.auto !== false;
  updateCompareChartRangeControls();
}

function updateCompareChartRangeControls() {
  compareChartMinInput.disabled = compareChartAutoInput.checked;
  compareChartMaxInput.disabled = compareChartAutoInput.checked;
  const lockOtherAxis = compareChartAutoInput.checked || compareChartScaleModeSelect.value === "same";
  compareChartOtherMinInput.disabled = lockOtherAxis;
  compareChartOtherMaxInput.disabled = lockOtherAxis;
}

function compareChartExclusionScope(metricKey) {
  return `${cacheKey(state.payload?.nickname || getCurrentNickname())}|${cacheKey(state.comparePayload?.nickname || "")}|${metricKey}`;
}

function getCompareChartExcludedKeys(metricKey) {
  return new Set(state.compareChartExcludedByScope[compareChartExclusionScope(metricKey)] || []);
}

function excludeCompareChartPoint(metricKey, key) {
  const scope = compareChartExclusionScope(metricKey);
  const keys = getCompareChartExcludedKeys(metricKey);
  keys.add(key);
  state.compareChartExcludedByScope[scope] = [...keys];
  hideCompareChartTooltip();
  saveSettings();
  renderCompareChart();
}

function applyPendingSharedCompareExclusions() {
  const pending = state.pendingSharedCompareExclusions;
  if (!pending?.keys?.length) return;
  const scope = compareChartExclusionScope(pending.metric);
  state.compareChartExcludedByScope[scope] = [...new Set(pending.keys)];
  state.pendingSharedCompareExclusions = null;
}

function buildCompareShareUrl() {
  if (viewSelect.value !== "compare" || !state.payload?.nickname || !state.comparePayload?.nickname) return "";
  const url = new URL(PUBLIC_APP_URL);
  SHARED_COMPARE_PARAMS.forEach((key) => url.searchParams.delete(key));
  const set = (key, value, fallback = "") => {
    if (value !== undefined && value !== null && String(value) !== String(fallback)) url.searchParams.set(key, String(value));
  };
  url.searchParams.set("view", "compare");
  url.searchParams.set("user", state.payload.nickname);
  url.searchParams.set("against", state.comparePayload.nickname);
  set("at", compareHistoryTime.value);
  set("metric", compareChartMetricSelect.value, "score");
  set("button", buttonFilter.value);
  set("pattern", patternFilter.value);
  set("filter", compareModeSelect.value);
  set("sort", compareSortSelect.value, "absScoreDiff");
  set("floorMin", compareFloorMinSelect.value, "1.1");
  set("floorMax", compareFloorMaxSelect.value, "17.3");
  set("scale", compareChartScaleModeSelect.value, "same");
  set("auto", compareChartAutoInput.checked ? "1" : "0", "1");
  set("mineMin", compareChartMinInput.value);
  set("mineMax", compareChartMaxInput.value);
  set("otherMin", compareChartOtherMinInput.value);
  set("otherMax", compareChartOtherMaxInput.value);
  set("trend", compareFloorTrendInput.checked ? "1" : "0", "1");
  const excluded = [...getCompareChartExcludedKeys(getCompareChartMetric().key)];
  if (excluded.length && excluded.length <= 120) url.searchParams.set("exclude", excluded.join(","));
  return url.toString();
}

function syncCompareShareUrl() {
  const shareUrl = buildCompareShareUrl();
  if (!shareUrl) return;
  try {
    if (/^https?:$/.test(location.protocol)) history.replaceState(null, "", shareUrl);
  } catch {
    // Tauri's custom protocol can reject history changes in older webviews.
  }
}

async function copyCompareShareLink() {
  syncCompareShareUrl();
  const shareUrl = buildCompareShareUrl();
  if (!shareUrl) return;
  try {
    await navigator.clipboard.writeText(shareUrl);
    statusText.textContent = "비교 링크를 클립보드에 복사했습니다.";
  } catch {
    statusText.textContent = "비교 링크를 복사하지 못했습니다.";
  }
}

function syncCompareChartRangesForSharedScale() {
  if (compareChartScaleModeSelect.value !== "same") return;
  compareChartOtherMinInput.value = compareChartMinInput.value;
  compareChartOtherMaxInput.value = compareChartMaxInput.value;
}

function formatCompareRangeInput(value) {
  return Number(value.toFixed(4)).toString();
}

function formatCompareChartAxis(value, metricKey) {
  return metricKey === "score" ? value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "") : formatAxisValue(value);
}

function bindCompareChartTooltips() {
  compareScatterChart.querySelectorAll(".compareChartPoint, .compareFloorMidpoint").forEach((point) => {
    point.addEventListener("pointermove", (event) => showCompareChartTooltip(event, point.dataset.info));
    point.addEventListener("pointerenter", (event) => showCompareChartTooltip(event, point.dataset.info));
    point.addEventListener("focus", (event) => showCompareChartTooltip(event, point.dataset.info));
    point.addEventListener("pointerleave", hideCompareChartTooltip);
    point.addEventListener("blur", hideCompareChartTooltip);
    point.addEventListener("contextmenu", (event) => {
      if (!point.classList.contains("compareChartPoint")) return;
      event.preventDefault();
      const info = JSON.parse(decodeURIComponent(point.dataset.info || "{}"));
      if (info.key && info.metricKey) excludeCompareChartPoint(info.metricKey, info.key);
    });
  });
}

function showCompareChartTooltip(event, encodedInfo) {
  if (!encodedInfo) return;
  const info = JSON.parse(decodeURIComponent(encodedInfo));
  if (info.kind === "floorMidpoint") {
    compareChartTooltip.innerHTML = `<strong>floor ${escapeHtml(info.floor)} 중점</strong>
      <span>공통 기록 ${escapeHtml(info.count)}개 · ${escapeHtml(info.metric)} 평균</span>
      <span>${escapeHtml(info.mineName)} ${escapeHtml(formatCompareMetricValue(info.mineValue, info.metricKey))}</span>
      <span>${escapeHtml(info.otherName)} ${escapeHtml(formatCompareMetricValue(info.otherValue, info.metricKey))}</span>
      <span>차이 ${escapeHtml(formatSignedCompareMetric(info.diff, info.metricKey))}</span>`;
  } else {
    compareChartTooltip.innerHTML = `<strong>${escapeHtml(info.name)}</strong>
    <span>${escapeHtml(info.pattern)} · Lv.${escapeHtml(info.level)} · floor ${escapeHtml(info.floor)}</span>
    <span>${escapeHtml(info.mineName)} ${escapeHtml(formatCompareMetricValue(info.mineValue, info.metricKey))}</span>
    <span>${escapeHtml(info.otherName)} ${escapeHtml(formatCompareMetricValue(info.otherValue, info.metricKey))}</span>
    <span>차이 ${escapeHtml(formatSignedCompareMetric(info.diff, info.metricKey))}</span>`;
  }
  compareChartTooltip.hidden = false;
  const x = (event.clientX || window.innerWidth / 2) + 14;
  const y = (event.clientY || window.innerHeight / 2) + 14;
  compareChartTooltip.style.left = `${Math.max(12, Math.min(x, window.innerWidth - compareChartTooltip.offsetWidth - 12))}px`;
  compareChartTooltip.style.top = `${Math.max(12, Math.min(y, window.innerHeight - compareChartTooltip.offsetHeight - 12))}px`;
}

function formatCompareMetricValue(value, metricKey) {
  const digits = metricKey === "score" ? 4 : 2;
  return Number(value).toFixed(digits).replace(/0+$/, "").replace(/\.$/, "");
}

function formatSignedCompareMetric(value, metricKey) {
  const formatted = formatCompareMetricValue(value, metricKey);
  return Number(value) > 0 ? `+${formatted}` : formatted;
}

function hideCompareChartTooltip() {
  compareChartTooltip.hidden = true;
}

async function exportCompareChartImage() {
  const svg = compareScatterChart.querySelector("svg");
  if (!svg || !state.payload || !state.comparePayload) return;
  compareChartImageButton.disabled = true;
  setBusy(true, "비교 이미지 생성 중");
  try {
    hideCompareChartTooltip();
    const canvas = await drawCompareChartImage(svg);
    const mineName = state.payload.nickname || "mine";
    const otherName = state.comparePayload.nickname || "other";
    const safeNames = `${mineName}-${otherName}`.replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-");
    const metric = compareChartMetricSelect.value;
    const mode = "vector";
    const copied = await saveCanvasImage(canvas, `v-archive-${safeNames}-${metric}-${mode}.png`);
    statusText.textContent = `비교 이미지를 다운로드했습니다.${copied ? " 클립보드에도 복사했습니다." : ""}`;
  } catch (error) {
    statusText.textContent = `비교 이미지 생성 오류: ${error.message || error}`;
  } finally {
    setBusy(false);
    compareChartImageButton.disabled = false;
  }
}

async function drawCompareChartImage(svg) {
  const sourceImage = await loadChartSvgImage(svg);
  const margin = 40;
  const width = 1440;
  const chartWidth = width - margin * 2;
  const viewBox = svg.viewBox.baseVal;
  const sourceWidth = viewBox?.width || 760;
  const sourceHeight = viewBox?.height || 760;
  const chartHeight = Math.round(chartWidth * sourceHeight / sourceWidth);
  const headerHeight = 112;
  const footerHeight = 86;
  const height = margin + headerHeight + chartHeight + footerHeight + margin;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const mineName = state.payload.nickname || "내 계정";
  const otherName = state.comparePayload.nickname || "비교 계정";
  const metric = getCompareChartMetric();
  const modeLabel = "차이-합 벡터";

  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#171a1f";
  ctx.font = "700 30px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(`${mineName} vs ${otherName} · ${metric.label}`, margin, margin + 34);
  ctx.fillStyle = "#687282";
  ctx.font = "16px Segoe UI, Malgun Gothic, Arial";
  const scaleModeLabel = { same: "동일", parallelogram: "평행사변형", individual: "개별 scale" }[compareChartScaleModeSelect.value] || "동일";
  const rangeLabel = `내 ${compareChartMinInput.value}-${compareChartMaxInput.value} · 상대 ${compareChartOtherMinInput.value}-${compareChartOtherMaxInput.value} · ${scaleModeLabel}`;
  ctx.fillText(`${modeLabel} · ${rangeLabel}`, margin, margin + 66);
  const version = document.querySelector('meta[name="v-archive-version"]')?.content || "local";
  ctx.textAlign = "right";
  ctx.fillText(`v${version} · ${formatDate(new Date().toISOString())}`, width - margin, margin + 66);
  ctx.textAlign = "left";

  ctx.drawImage(sourceImage, margin, margin + headerHeight, chartWidth, chartHeight);
  const legendY = margin + headerHeight + chartHeight + 42;
  drawCompareImageLegend(ctx, margin, legendY);
  return canvas;
}

function drawCompareImageLegend(ctx, x, y) {
  const entries = [
    ["#173f67", "내 우위"],
    ["#c03535", "상대 우위"],
    ["#687282", "동일 수치"],
  ];
  ctx.font = "15px Segoe UI, Malgun Gothic, Arial";
  let cursor = x;
  for (const [color, label] of entries) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cursor + 6, y - 5, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#687282";
    ctx.fillText(label, cursor + 20, y);
    cursor += ctx.measureText(label).width + 58;
  }
}

async function loginHistoryAccount() {
  const invoke = window.__TAURI__?.core?.invoke;
  if (!invoke) return;
  const userNo = historyAccountUserNo.value.trim();
  const token = historyAccountToken.value.trim();
  if (!/^\d+$/.test(userNo) || !token) {
    historyAccountStatus.textContent = "회원 번호와 토큰을 입력하세요";
    return;
  }

  historyAccountLoginButton.disabled = true;
  try {
    const identity = currentArchiveAccountIdentity();
    if (!identity || String(userNo) !== identity.userNo) {
      throw new Error(`회원 ${userNo}는 현재 조회 계정 ${identity?.nickname || getCurrentNickname()}과 다릅니다.`);
    }
    await invoke("login_with_token", { userNo, token });
    historyAccountToken.value = "";
    const nickname = state.payload?.nickname || getCurrentNickname();
    state.historyAccountNickname = cacheKey(nickname);
    appStorageSetItem(HISTORY_ACCOUNT_NICKNAME_KEY, state.historyAccountNickname);
    historyAccountStatus.textContent = `회원 ${userNo} · ${nickname} 연결됨`;
    historyAccountStatus.title = "직접 입력한 계정으로 로그인했습니다.";
    statusText.textContent = "히스토리 계정 로그인이 완료되었습니다.";
  } catch (error) {
    historyAccountStatus.textContent = "계정 로그인 실패";
    statusText.textContent = `히스토리 계정 로그인 실패: ${String(error)}`;
  } finally {
    historyAccountLoginButton.disabled = false;
  }
}

async function selectAccountFile() {
  const invoke = window.__TAURI__?.core?.invoke;
  if (!invoke) return;

  historyAccountFileButton.disabled = true;
  try {
    const nickname = cacheKey(state.payload?.nickname || getCurrentNickname());
    const selected = await invoke("select_account_file", { nickname });
    if (!selected) return;
    const account = await invoke("login_from_account_file", { nickname });
    await connectVerifiedHistoryAccount(account);
    statusText.textContent = "account.txt를 연결하고 로그인했습니다.";
  } catch (error) {
    historyAccountStatus.textContent = "account.txt 연결 실패";
    historyAccountStatus.title = String(error);
    statusText.textContent = `account.txt 연결 실패: ${String(error)}`;
  } finally {
    historyAccountFileButton.disabled = false;
  }
}

function historyCacheId(nickname, record) {
  return `${cacheKey(nickname)}|${recordKey(record)}`;
}

function getManualRefreshFailures(entry) {
  return (Array.isArray(entry?.manualRefreshFailures) ? entry.manualRefreshFailures : [])
    .map((value) => new Date(value).getTime())
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
}

function buildRecordHistoryEntry(nickname, record, history = [], previous = {}) {
  return {
    id: historyCacheId(nickname, record),
    nickname: cacheKey(nickname),
    button: Number(record.button),
    title: record.title,
    name: record.name || "",
    pattern: record.pattern || "",
    level: record.level,
    floor: record.floor,
    floorName: getFloorLabel(record),
    sourceUpdatedAt: record.updatedAt || "",
    fetchedAt: utcNowIso(),
    history,
    manualRefreshFailures: getManualRefreshFailures(previous).map((time) => new Date(time).toISOString()),
  };
}

function historyLatestScoreDiffers(cached, record) {
  const currentScore = Number(record?.score);
  if (!cached || !Number.isFinite(currentScore)) return true;
  const latest = (cached.history || []).reduce((newest, event) => {
    const time = new Date(event?.ymdt).getTime();
    return Number.isFinite(time) && (!newest || time >= newest.time)
      ? { time, score: Number(event.score), maxCombo: event.maxCombo === true }
      : newest;
  }, null);
  if (!Number.isFinite(latest?.score)) return true;
  return Math.abs(currentScore - latest.score) > 0.000001
    || (latest.maxCombo === true) !== (record?.maxCombo === true);
}

function getHistoryTargets() {
  const records = state.payload?.records || [];
  const unique = new Map();
  for (const record of records) {
    if (!recordKey(record) || !getFloorLabel(record)) continue;
    if (!BUTTONS.includes(Number(record.button))) continue;
    if (!["NM", "HD", "MX", "SC"].includes(String(record.pattern))) continue;
    if (!Number.isFinite(Number(record.title))) continue;
    unique.set(recordKey(record), record);
  }
  return [...unique.values()];
}

function normalizeHistoryEvents(response, record) {
  const events = Array.isArray(response?.history) ? response.history : [];
  return events
    .map((event) => ({
      score: Number(event.score),
      maxCombo: event.maxCombo === true || Number(event.maxCombo) === 1,
      ymdt: event.ymdt || "",
    }))
    .filter((event) => Number.isFinite(event.score) && !Number.isNaN(new Date(event.ymdt).getTime()))
    .sort((a, b) => new Date(a.ymdt) - new Date(b.ymdt));
}

async function fetchHistoryWithRetry(invoke, record) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await invoke("fetch_record_history", {
        title: Number(record.title),
        button: Number(record.button),
        pattern: String(record.pattern),
      });
      if (response?.success !== true || !Array.isArray(response.history)) {
        throw new Error(`API 응답 오류: ${JSON.stringify(response).slice(0, 240)}`);
      }
      return { response, retryCount: attempt };
    } catch (error) {
      lastError = error;
      if (/(?:HTTP\s*)?429|too many requests/i.test(String(error))) throw error;
      if (attempt < 2) await delay(1200 * (attempt + 1));
    }
  }
  throw lastError;
}

function adjustHistoryRequestDelay(currentDelay, responseMs, { succeeded, rateLimited }) {
  let nextDelay = Math.round((currentDelay + Math.max(0, responseMs)) * 0.9);
  if (rateLimited) {
    nextDelay = Math.max(10000, nextDelay * 4);
  } else if (!succeeded) {
    nextDelay *= 2;
  }
  return Math.min(HISTORY_REQUEST_DELAY_MAX, Math.max(HISTORY_REQUEST_DELAY_MIN, nextDelay));
}

function jitteredHistoryDelay(delayMs) {
  return Math.round(delayMs * (0.9 + Math.random() * 0.2));
}

function setHistoryProgress(done, total, estimateMs = null) {
  const ratio = total > 0 ? Math.min(1, done / total) : 0;
  historyProgress.hidden = total === 0;
  historyProgressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
  historyProgressEstimate.hidden = total === 0;
  historyProgressEstimate.textContent = total === 0 ? "" : `진행 ${done}/${total} (${(ratio * 100).toFixed(1)}%) · ${Number.isFinite(estimateMs) ? `예상 ${formatHistoryEstimate(estimateMs)} 남음` : "예상 시간 계산 중"}`;
}

function formatHistoryEstimate(milliseconds) {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  if (seconds < 60) return `${seconds}초`;
  const minutes = Math.floor(seconds / 60);
  const remainSeconds = seconds % 60;
  return minutes >= 60 ? `${Math.floor(minutes / 60)}시간 ${minutes % 60}분` : `${minutes}분 ${remainSeconds}초`;
}

async function collectRecordHistories(options = {}) {
  const invoke = window.__TAURI__?.core?.invoke;
  if (!invoke || state.historyCollecting || !state.payload) return;

  const nickname = state.payload.nickname || getCurrentNickname();
  const accountNickname = cacheKey(nickname);
  if (state.historyAccountNickname !== accountNickname) {
    historyStatus.textContent = `${nickname} 계정을 먼저 연결해주세요.`;
    return;
  }
  const targets = getHistoryTargets();
  state.historyCollecting = true;
  state.historyStopRequested = false;
  historyCollectButton.disabled = true;
  historyFullCollectButton.disabled = true;
  historyResetButton.disabled = true;
  historyStopButton.disabled = false;
  let completed = 0;
  let failed = 0;
  let requestDelay = options.automatic ? 100 : HISTORY_REQUEST_DELAY_START;
  let totalResponseMs = 0;

  try {
    const existing = await loadRecordHistories(nickname);
    const existingById = new Map(existing.map((entry) => [entry.id, entry]));
    const queue = options.force ? targets : targets.filter((record) => {
      const cached = existingById.get(historyCacheId(nickname, record));
      const sourceChanged = record.updatedAt && cached?.sourceUpdatedAt !== record.updatedAt;
      const historyDiffersFromCurrent = historyLatestScoreDiffers(cached, record);
      return !cached || sourceChanged || historyDiffersFromCurrent;
    });
    const cachedCount = options.force ? 0 : targets.length - queue.length;

    if (!queue.length) {
      historyStatus.textContent = `${targets.length}개 패턴의 히스토리가 최신 상태입니다.`;
      setHistoryProgress(0, 0);
      await renderHistoryView();
      return;
    }

    setHistoryProgress(0, queue.length, queue.length * (requestDelay + 250));
    for (const record of queue) {
      if (state.historyStopRequested || cacheKey(state.payload?.nickname || "") !== accountNickname || state.historyAccountNickname !== accountNickname) {
        state.historyStopRequested = true;
        break;
      }
      const averageCycleMs = completed ? totalResponseMs / completed + requestDelay : requestDelay + 250;
      const estimateMs = Math.max(0, queue.length - completed) * averageCycleMs;
      historyStatus.textContent = `수집 ${completed + 1}/${queue.length} · 캐시 ${cachedCount} · 실패 ${failed} · 간격 ${requestDelay}ms · 예상 ${formatHistoryEstimate(estimateMs)} · ${record.button}B ${record.name || record.title} ${record.pattern}`;
      let succeeded = false;
      let rateLimited = false;
      const requestStartedAt = performance.now();
      try {
        const result = await fetchHistoryWithRetry(invoke, record);
        if (state.historyStopRequested || cacheKey(state.payload?.nickname || "") !== accountNickname || state.historyAccountNickname !== accountNickname) {
          state.historyStopRequested = true;
          break;
        }
        const response = result.response;
        const history = normalizeHistoryEvents(response, record);
        const entry = buildRecordHistoryEntry(nickname, record, history, existingById.get(historyCacheId(nickname, record)));
        await saveRecordHistory(entry);
        succeeded = true;
      } catch (error) {
        failed += 1;
        rateLimited = /(?:HTTP\s*)?429|too many requests/i.test(String(error));
        console.error("History collection failed", recordKey(record), error);
      }
      const responseMs = Math.max(0, performance.now() - requestStartedAt);
      totalResponseMs += responseMs;
      requestDelay = adjustHistoryRequestDelay(requestDelay, responseMs, { succeeded, rateLimited });
      completed += 1;
      const updatedAverageCycleMs = totalResponseMs / completed + requestDelay;
      setHistoryProgress(completed, queue.length, Math.max(0, queue.length - completed) * updatedAverageCycleMs);
      if (completed % 10 === 0 && viewSelect.value === "history") await renderHistoryView();
      if (!state.historyStopRequested && completed < queue.length) await delay(jitteredHistoryDelay(requestDelay));
    }

    const stopped = state.historyStopRequested;
    historyStatus.textContent = `${stopped ? "수집 중지" : "수집 완료"} · 처리 ${completed}/${queue.length} · 기존 캐시 ${cachedCount} · 실패 ${failed}`;
    await renderHistoryView({ preserveStatus: true });
  } catch (error) {
    historyStatus.textContent = `히스토리 수집 오류: ${error}`;
  } finally {
    state.historyCollecting = false;
    state.historyStopRequested = false;
    historyCollectButton.disabled = false;
    historyFullCollectButton.disabled = false;
    historyResetButton.disabled = false;
    historyStopButton.disabled = true;
    const pendingNickname = state.pendingAutomaticHistoryNickname;
    state.pendingAutomaticHistoryNickname = "";
    if (pendingNickname
      && pendingNickname === cacheKey(state.payload?.nickname || "")
      && pendingNickname === state.historyAccountNickname) {
      void collectRecordHistories({ automatic: true });
    }
  }
}

async function resetRecordHistories() {
  if (!state.payload || state.historyCollecting) return;
  const nickname = state.payload.nickname || getCurrentNickname();
  if (!confirm(`${nickname}의 수집된 히스토리를 모두 초기화할까요?`)) return;
  historyResetButton.disabled = true;
  try {
    await deleteRecordHistories(nickname);
    state.historyEntries = [];
    state.historyRows = [];
    state.achievementRows = [];
    state.achievementSelected.clear();
    state.historyFullRange = true;
    historyStartDate.value = "";
    historyEndDate.value = "";
    saveSettings();
    historyStatus.textContent = `${nickname}의 히스토리를 초기화했습니다.`;
    renderHistoryChart([]);
    renderTable();
  } catch (error) {
    historyStatus.textContent = `히스토리 초기화 오류: ${error.message || error}`;
  } finally {
    historyResetButton.disabled = false;
  }
}

async function refreshHistoryCompareState(currentNickname) {
  const profiles = await listLocalHistoryProfiles();
  const currentKey = cacheKey(currentNickname);
  const candidates = profiles.filter((profile) => cacheKey(profile.nickname) !== currentKey);
  const requested = historyCompareNicknameSelect.value || historyCompareNicknameSelect.dataset.savedValue || "";
  historyCompareNicknameSelect.innerHTML = `<option value="">비교 안 함</option>${candidates
    .map((profile) => `<option value="${escapeHtml(profile.nickname)}">${escapeHtml(profile.nickname)}</option>`)
    .join("")}`;
  setIfOptionExists(historyCompareNicknameSelect, requested);
  historyCompareNicknameSelect.dataset.savedValue = "";

  const selected = historyCompareNicknameSelect.value;
  const profile = candidates.find((candidate) => cacheKey(candidate.nickname) === cacheKey(selected));
  if (!profile) {
    state.historyCompareEntries = [];
    state.historyComparePayload = null;
    return;
  }
  state.historyCompareEntries = await loadRecordHistories(profile.nickname);
  state.historyComparePayload = profile;
}

async function renderHistoryView(options = {}) {
  if (!state.payload) return;
  const renderToken = ++state.historyRenderToken;
  const nickname = state.payload.nickname || getCurrentNickname();
  try {
    const entries = await loadRecordHistories(nickname);
    await refreshHistoryCompareState(nickname);
    if (renderToken !== state.historyRenderToken || viewSelect.value !== "history") return;
    const targetKeys = new Set(getHistoryTargets().map(recordKey));
    state.historyEntries = entries.filter((entry) => targetKeys.has(recordKey(entry)));
    updateHistoryRangeBounds([...state.historyEntries, ...state.historyCompareEntries]);
    state.historyRows = buildHistoryRows(state.historyEntries, getHistoryTimeRange());
    if (state.historyMetric === "djPower") {
      await ensureDjPowerHistoryMetadata();
      if (renderToken !== state.historyRenderToken || viewSelect.value !== "history") return;
    }
    if (!options.preserveStatus && !state.historyCollecting) {
      const eventCount = state.historyRows.length;
      const compareLabel = state.historyComparePayload ? ` · ${state.historyComparePayload.nickname}과 비교` : "";
      historyStatus.textContent = `${state.historyEntries.length}/${targetKeys.size}개 패턴 · ${eventCount}개 기록${compareLabel}`;
      setHistoryProgress(0, 0);
    }
    renderHistoryChart(state.historyEntries);
    renderTable();
  } catch (error) {
    historyStatus.textContent = `히스토리 캐시 오류: ${error.message || error}`;
  }
}

async function renderAchievementView() {
  if (!state.payload || viewSelect.value !== "achievements") return;
  const renderToken = ++state.achievementRenderToken;
  const nickname = state.payload.nickname || getCurrentNickname();
  try {
    const entries = await loadRecordHistories(nickname);
    if (renderToken !== state.achievementRenderToken || viewSelect.value !== "achievements") return;
    const targetKeys = new Set(getHistoryTargets().map(recordKey));
    const available = entries.filter((entry) => targetKeys.has(recordKey(entry)));
    state.achievementRows = buildAchievementRows(available);
    const validIds = new Set(state.achievementRows.map((row) => row.id));
    for (const id of state.achievementSelected) {
      if (!validIds.has(id)) state.achievementSelected.delete(id);
    }
    renderAchievementList();
  } catch (error) {
    state.achievementRows = [];
    renderAchievementList();
    achievementStatus.textContent = `성과 히스토리 캐시 오류: ${error.message || error}`;
  }
}

function buildAchievementRows(entries) {
  const currentByKey = new Map((state.payload?.records || []).map((record) => [recordKey(record), record]));
  return entries.flatMap((entry) => {
    const source = currentByKey.get(recordKey(entry)) || entry;
    const floorName = getFloorLabel(source) || getFloorLabel(entry);
    const difficultyConstant = difficultyConstantForFloor(floorName, entry.button);
    if (!Number.isFinite(difficultyConstant)) return [];
    const history = [...(entry.history || [])].sort((a, b) => new Date(a.ymdt) - new Date(b.ymdt));
    const rows = [];
    for (let index = 0; index < history.length; index += 1) {
      const previous = index > 0 ? history[index - 1] : null;
      const current = history[index];
      const currentScore = Number(current.score);
      const previousScore = previous ? Number(previous.score) : null;
      const scoreDiff = previous ? currentScore - previousScore : currentScore;
      const gainedMaxCombo = previous ? previous.maxCombo !== true && current.maxCombo === true : current.maxCombo === true;
      if (previous && !(scoreDiff > 0) && !gainedMaxCombo) continue;
      const previousScorePoint = previous ? scoreToPoint(previousScore) : 0;
      const currentScorePoint = scoreToPoint(currentScore);
      const previousLogPower = previous ? previousScorePoint * difficultyConstant : 0;
      const currentLogPower = currentScorePoint * difficultyConstant;
      if (![previousLogPower, currentLogPower].every(Number.isFinite)) continue;
      const maxRating = Number(source.maxRating ?? entry.maxRating);
      const maxDjPower = Number(source.maxDjpower ?? entry.maxDjpower);
      const previousPoint = previous ? estimateTierRating(previousScore, maxRating, previous.maxCombo === true) : 0;
      const estimatedCurrentPoint = estimateTierRating(currentScore, maxRating, current.maxCombo === true);
      const previousDjPower = previous ? djPowerScoreRatio(previousScore) * maxDjPower : 0;
      const estimatedCurrentDjPower = djPowerScoreRatio(currentScore) * maxDjPower;
      const sourceScore = Number(source.score);
      const matchesCurrentRecord = index === history.length - 1
        && Number.isFinite(sourceScore)
        && Math.abs(sourceScore - currentScore) < 0.0001
        && (source.maxCombo === true) === (current.maxCombo === true);
      const sourcePoint = Number(source.rating);
      const sourceDjPower = Number(source.djpower);
      const hasSourcePoint = source.rating !== null && source.rating !== undefined && source.rating !== "" && Number.isFinite(sourcePoint);
      const hasSourceDjPower = source.djpower !== null && source.djpower !== undefined && source.djpower !== "" && Number.isFinite(sourceDjPower);
      const currentPointEstimated = !matchesCurrentRecord || !hasSourcePoint;
      const currentDjPowerEstimated = !matchesCurrentRecord || !hasSourceDjPower;
      const currentPoint = currentPointEstimated ? estimatedCurrentPoint : sourcePoint;
      const currentDjPower = currentDjPowerEstimated ? estimatedCurrentDjPower : sourceDjPower;
      rows.push({
        id: `${entry.id}|${current.ymdt}|${index}`,
        button: Number(entry.button),
        title: entry.title,
        name: source.name || entry.name || "",
        pattern: source.pattern || entry.pattern || "",
        level: source.level ?? entry.level ?? "",
        floorName,
        previousScore,
        currentScore,
        scoreDiff,
        previousScorePoint,
        currentScorePoint,
        scorePointDiff: currentScorePoint - previousScorePoint,
        previousLogPower,
        currentLogPower,
        logPowerDiff: currentLogPower - previousLogPower,
        previousPoint,
        currentPoint,
        previousDjPower,
        currentDjPower,
        previousRanks: achievementMetricRanks(entry.button, previousLogPower, previousPoint, previousDjPower, recordKey(entry)),
        currentRanks: achievementMetricRanks(entry.button, currentLogPower, currentPoint, currentDjPower, recordKey(entry)),
        previousPointEstimated: Boolean(previous),
        currentPointEstimated,
        previousDjPowerEstimated: Boolean(previous),
        currentDjPowerEstimated,
        previousMaxCombo: previous?.maxCombo === true,
        currentMaxCombo: current.maxCombo === true,
        previousUpdatedAt: previous?.ymdt || null,
        currentUpdatedAt: current.ymdt,
      });
    }
    return rows;
  }).sort((a, b) => new Date(b.currentUpdatedAt) - new Date(a.currentUpdatedAt) || b.scoreDiff - a.scoreDiff || compare(a.name, b.name));
}

function getFilteredAchievementRows() {
  const button = buttonFilter.value;
  const pattern = patternFilter.value;
  const query = searchInput.value.trim().toLowerCase();
  return state.achievementRows.filter((row) => {
    if (button && String(row.button) !== button) return false;
    if (pattern && row.pattern !== pattern) return false;
    if (!matchesSearch(row, query)) return false;
    return true;
  });
}

function getVisibleAchievementRows() {
  const rows = getFilteredAchievementRows();
  const limit = Number(limitSelect.value);
  return limit > 0 ? rows.slice(0, limit) : rows;
}

function renderAchievementList() {
  const visibleRows = getVisibleAchievementRows();
  updateAchievementSelectionControls(visibleRows);
  achievementStatus.textContent = state.achievementRows.length
    ? `최근 등록순 ${state.achievementRows.length}개 성과 · 최초 기록은 NEW로 표시`
    : "선택할 성과 기록이 없습니다. History 탭에서 히스토리를 먼저 수집해 주세요.";
  if (!visibleRows.length) {
    achievementList.innerHTML = `<div class="achievementEmpty">조건에 맞는 최근 성과가 없습니다.</div>`;
    return;
  }
  achievementList.innerHTML = visibleRows.map((row) => {
    const selected = state.achievementSelected.has(row.id);
    return `<label class="achievementItem${selected ? " selected" : ""}">
      <input type="checkbox" data-achievement-id="${encodeURIComponent(row.id)}"${selected ? " checked" : ""}>
      <img class="achievementJacket" src="${escapeHtml(getJacketUrl(row))}" alt="" loading="lazy">
      <span class="achievementSong"><strong>${escapeHtml(row.name)}</strong><span>${row.button}B · ${escapeHtml(row.pattern)} · Lv.${escapeHtml(row.level)} · floor ${escapeHtml(row.floorName)}</span><small class="achievementAge" title="${escapeHtml(formatDate(row.currentUpdatedAt))}">${escapeHtml(formatRelativeElapsed(row.currentUpdatedAt))}</small><small class="achievementDiff">score ${formatSigned(row.scoreDiff, 2)} · logPower ${formatSigned(row.logPowerDiff, 2)}</small></span>
      ${renderAchievementSide(row.previousScore, row.previousLogPower, row.previousPoint, row.previousDjPower, row.previousPointEstimated, row.previousDjPowerEstimated, row.previousMaxCombo, row.previousUpdatedAt, "before")}
      <span class="achievementArrow">→</span>
      ${renderAchievementSide(row.currentScore, row.currentLogPower, row.currentPoint, row.currentDjPower, row.currentPointEstimated, row.currentDjPowerEstimated, row.currentMaxCombo, row.currentUpdatedAt, "after")}
    </label>`;
  }).join("");
}

function updateAchievementSelectionControls(visibleRows = getVisibleAchievementRows()) {
  const selectedCount = visibleRows.filter((row) => state.achievementSelected.has(row.id)).length;
  achievementSelectionSummary.textContent = `${selectedCount}개 선택 · 현재 표시 ${visibleRows.length}개`;
  achievementImageButton.disabled = selectedCount === 0;
  achievementImageV2Button.disabled = selectedCount === 0;
  achievementSelectVisibleButton.disabled = visibleRows.length === 0;
  achievementClearButton.disabled = selectedCount === 0;
}

function getSelectedAchievementCount() {
  const selectedButton = buttonFilter.value;
  return state.achievementRows.filter((row) => state.achievementSelected.has(row.id)
    && (!selectedButton || String(row.button) === selectedButton)).length;
}

function getAutoAchievementColumns(count) {
  if (count <= 1) return Math.max(1, count);
  const profileCount = buttonFilter.value ? 1 : BUTTONS.length;
  const profileGap = 10;
  const layouts = [];
  for (let columns = 1; columns <= Math.min(MAX_ACHIEVEMENT_COLUMNS, count); columns += 1) {
    const width = ACHIEVEMENT_IMAGE_MARGIN * 2 + columns * ACHIEVEMENT_IMAGE_CARD_WIDTH
      + Math.max(0, columns - 1) * ACHIEVEMENT_IMAGE_GAP;
    const profileColumns = Math.min(profileCount, Math.max(1, Math.floor((width - ACHIEVEMENT_IMAGE_MARGIN * 2 + profileGap) / 260)));
    const profileRows = Math.ceil(profileCount / profileColumns);
    const headerHeight = 188 + profileRows * 100 + Math.max(0, profileRows - 1) * profileGap;
    const rowCount = Math.ceil(count / columns);
    const height = ACHIEVEMENT_IMAGE_MARGIN * 2 + headerHeight + rowCount * ACHIEVEMENT_IMAGE_CARD_HEIGHT
      + Math.max(0, rowCount - 1) * ACHIEVEMENT_IMAGE_GAP;
    layouts.push({ columns, aspectRatio: width / height });
  }
  const portraitLayouts = layouts.filter((layout) => layout.aspectRatio <= 1);
  const candidates = portraitLayouts.length ? portraitLayouts : layouts;
  candidates.sort((a, b) => Math.abs(Math.log(a.aspectRatio)) - Math.abs(Math.log(b.aspectRatio)) || a.columns - b.columns);
  return candidates[0]?.columns || 1;
}

function syncAchievementColumnsToSelection(persist = true) {
  achievementColumnsInput.value = String(getAutoAchievementColumns(getSelectedAchievementCount()));
  if (persist) saveSettings();
}

function renderAchievementSide(score, logPower, point, djPower, pointEstimated, djPowerEstimated, maxCombo, updatedAt, className) {
  const label = className === "after" ? "이후" : "이전";
  if (className === "before" && !updatedAt) {
    return `<span class="achievementSide before achievementNew"><strong>NEW</strong></span>`;
  }
  const pointLabel = pointEstimated ? "추정 POINT" : "POINT";
  const djPowerLabel = djPowerEstimated ? "추정 DJPower" : "DJPower";
  return `<span class="achievementSide ${className}"><small>${label} · ${escapeHtml(formatDate(updatedAt))}</small><strong>${formatValue(score, "score")}</strong><span>LogPower ${formatProfileNumber(logPower)}</span><span>${pointLabel} ${formatProfileNumber(point)} · ${djPowerLabel} ${formatProfileNumber(djPower)}</span>${maxCombo ? "<small>MAX COMBO</small>" : ""}</span>`;
}

function selectVisibleAchievements() {
  for (const row of getVisibleAchievementRows()) state.achievementSelected.add(row.id);
  syncAchievementColumnsToSelection();
  renderAchievementList();
}

function autoSelectAchievements() {
  const minimumLogPower = Math.max(0, Number(achievementAutoLogPowerInput.value) || 0);
  const recentHours = Math.max(1, Number(achievementAutoHoursInput.value) || 1);
  achievementAutoLogPowerInput.value = String(minimumLogPower);
  achievementAutoHoursInput.value = String(recentHours);
  const cutoff = Date.now() - recentHours * 60 * 60 * 1000;
  const matches = getFilteredAchievementRows().filter((row) => {
    const updatedAt = new Date(row.currentUpdatedAt).getTime();
    return Number.isFinite(updatedAt) && updatedAt >= cutoff && Number(row.logPowerDiff) >= minimumLogPower;
  });
  state.achievementSelected.clear();
  for (const row of matches) state.achievementSelected.add(row.id);
  syncAchievementColumnsToSelection();
  saveSettings();
  renderAchievementList();
  achievementStatus.textContent = `최근 ${formatProfileNumber(recentHours)}시간 · logPower +${formatProfileNumber(minimumLogPower)} 이상 · ${matches.length}개 자동 선택`;
}

function startAchievementDragSelection(event) {
  if (event.button !== 0) return;
  const item = event.target.closest(".achievementItem");
  if (!item) return;
  event.preventDefault();
  const checkbox = item.querySelector("[data-achievement-id]");
  if (!checkbox) return;
  const id = decodeURIComponent(checkbox.dataset.achievementId || "");
  achievementDragActive = true;
  achievementDragValue = !state.achievementSelected.has(id);
  achievementSuppressClick = true;
  achievementList.classList.add("dragSelecting");
  applyAchievementDragSelection(item);
}

function continueAchievementDragSelection(event) {
  if (!achievementDragActive) return;
  const item = event.target.closest(".achievementItem");
  if (item) applyAchievementDragSelection(item);
}

function applyAchievementDragSelection(item) {
  const checkbox = item.querySelector("[data-achievement-id]");
  if (!checkbox) return;
  const id = decodeURIComponent(checkbox.dataset.achievementId || "");
  if (achievementDragValue) state.achievementSelected.add(id);
  else state.achievementSelected.delete(id);
  syncAchievementColumnsToSelection(false);
  checkbox.checked = achievementDragValue;
  item.classList.toggle("selected", achievementDragValue);
  updateAchievementSelectionControls();
}

function finishAchievementDragSelection() {
  if (!achievementDragActive) return;
  achievementDragActive = false;
  achievementList.classList.remove("dragSelecting");
  saveSettings();
  setTimeout(() => {
    achievementSuppressClick = false;
  }, 0);
}

async function renderSelfCompareView() {
  if (!state.payload || viewSelect.value !== "selfCompare") return;
  const renderToken = ++state.selfCompareRenderToken;
  const nickname = state.payload.nickname || getCurrentNickname();
  try {
    const entries = await loadRecordHistories(nickname);
    if (renderToken !== state.selfCompareRenderToken || viewSelect.value !== "selfCompare") return;
    const targetKeys = new Set(getHistoryTargets().map(recordKey));
    const available = entries.filter((entry) => targetKeys.has(recordKey(entry)));
    if (!available.some((entry) => entry.history?.length)) {
      state.selfCompareRows = [];
      selfCompareStatus.textContent = "먼저 History 탭에서 기록 히스토리를 수집해 주세요.";
      renderTable();
      return;
    }
    updateSelfCompareBounds(available);
    const range = getSelfCompareRange();
    state.selfCompareRows = buildSelfCompareRows(available, range);
    const endLabel = Number.isFinite(range.end) ? formatDate(new Date(range.end).toISOString()) : "현재";
    selfCompareStatus.textContent = `${formatDate(new Date(range.start).toISOString())} → ${endLabel} · 변경 기록 ${state.selfCompareRows.length}개`;
    renderTable();
  } catch (error) {
    state.selfCompareRows = [];
    selfCompareStatus.textContent = `시점 비교 캐시 오류: ${error.message || error}`;
    renderTable();
  }
}

function updateSelfCompareBounds(entries) {
  const times = entries
    .flatMap((entry) => (entry.history || []).map((event) => new Date(event.ymdt).getTime()))
    .filter(Number.isFinite);
  if (!times.length) return;
  const min = Math.min(...times);
  const max = Math.max(...times);
  const minValue = formatDateTimeInput(min, "floor");
  const maxValue = formatDateTimeInput(max, "ceil");
  selfCompareStart.min = minValue;
  selfCompareStart.max = maxValue;
  selfCompareEnd.min = minValue;
  selfCompareEnd.max = formatDateTimeInput(Date.now(), "ceil");
  if (!selfCompareStart.value) {
    selfCompareStart.value = formatDateTimeInput(min, "ceil");
    saveSettings();
  }
}

function formatDateTimeInput(time, mode = "floor") {
  const minute = 60 * 1000;
  const rounded = mode === "ceil" ? Math.ceil(time / minute) * minute : Math.floor(time / minute) * minute;
  const date = new Date(rounded);
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function getSelfCompareRange() {
  let start = selfCompareStart.value ? new Date(selfCompareStart.value).getTime() : -Infinity;
  let end = selfCompareEnd.value ? new Date(selfCompareEnd.value).getTime() : Infinity;
  if (start > end) [start, end] = [end, start];
  return { start, end };
}

function wireComeback() {
  const control = (name) => document.getElementById(`comeback${name}`);
  const updateRange = () => {
    const values = control("Mode").value === "floor" ? floorLabels : Array.from({ length: 15 }, (_, index) => index + 1);
    const options = values.map((value) => `<option value="${value}">${value}</option>`).join("");
    control("Min").innerHTML = options;
    control("Max").innerHTML = options;
    control("Max").value = values.at(-1);
  };
  updateRange();
  control("Mode").addEventListener("change", () => {
    updateRange();
    void renderComeback();
  });
  for (const name of ["Button", "Min", "Max", "Filter"]) {
    control(name).addEventListener("change", () => void renderComeback());
  }
  control("Capture").addEventListener("click", () => void saveComebackBaseline());
  control("Restore").addEventListener("click", () => void saveComebackBaseline(control("Date").value));
  control("Table").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-comeback-key]");
    if (button) void toggleComebackPerfect(button.dataset.comebackKey);
  });
}

function comebackStorageKey(payload) {
  return `comeback:${cacheKey(payload.nickname || getCurrentNickname())}`;
}

async function saveComebackBaseline(date) {
  const payload = state.payload;
  if (!payload || state.comebackSaving) return;
  const status = document.getElementById("comebackStatus");
  const time = date === undefined ? Date.now() : new Date(date).getTime();
  if (!Number.isFinite(time) || time > Date.now()) {
    status.textContent = "현재보다 이전의 기준 시점을 선택하세요.";
    return;
  }
  const key = comebackStorageKey(payload);
  const nickname = payload.nickname || getCurrentNickname();
  state.comebackSaving = true;
  try {
    const existing = await loadSharedData(key);
    const records = date === undefined ? payload.records || [] : buildHistoricalSnapshotRecords(payload, await loadRecordHistories(nickname), time);
    const rows = records.filter((row) => row.score != null && row.score !== "" && Number.isFinite(Number(row.score)))
      .map(({ title, button, name, pattern, level, score, floor, floorName }) => ({ title, button, name, pattern, level, score: Number(score), floor, floorName }));
    if (state.payload !== payload) return;
    if (!rows.length) {
      status.textContent = date === undefined ? "저장할 기록이 없습니다." : "이 시점까지 수집된 히스토리 기록이 없습니다.";
      return;
    }
    const note = date === undefined ? "현재 기록" : "수집된 히스토리에서 복원한 기록";
    if (!confirm(`${note} ${rows.length}개를 복귀 기준으로 저장할까요?${existing ? " 기존 기준과 수동 완료 표시가 교체됩니다." : ""}`)) return;
    await saveSharedData(key, { time, rows, manualDone: [], historical: date !== undefined });
    await renderComeback();
  } catch (error) {
    if (state.payload === payload) status.textContent = `기준 저장 오류: ${error.message || error}`;
  } finally {
    state.comebackSaving = false;
  }
}

async function toggleComebackPerfect(recordId) {
  const payload = state.payload;
  if (!payload || state.comebackSaving) return;
  const key = comebackStorageKey(payload);
  state.comebackSaving = true;
  try {
    const baseline = await loadSharedData(key);
    if (!baseline?.rows.some((row) => row.score === 100 && recordKey(row) === recordId)) return;
    const done = new Set(baseline.manualDone || []);
    if (done.has(recordId)) done.delete(recordId);
    else done.add(recordId);
    await saveSharedData(key, { ...baseline, manualDone: [...done] });
    await renderComeback();
  } catch (error) {
    if (state.payload === payload) document.getElementById("comebackStatus").textContent = `완료 저장 오류: ${error.message || error}`;
  } finally {
    state.comebackSaving = false;
  }
}

function comebackRecordStatus(baselineScore, currentScore, manualDone) {
  if (baselineScore === 100) return manualDone;
  return currentScore != null && currentScore !== "" && Number(currentScore) > baselineScore;
}

async function renderComeback() {
  if (viewSelect.value !== "comeback") return;
  const payload = state.payload;
  const token = ++state.comebackRenderToken;
  const control = (name) => document.getElementById(`comeback${name}`);
  const active = () => token === state.comebackRenderToken && state.payload === payload && viewSelect.value === "comeback";
  control("Table").replaceChildren();
  control("Capture").disabled = !payload;
  control("Restore").disabled = !payload;
  if (!payload) {
    control("Status").textContent = "먼저 닉네임의 기록을 불러오세요.";
    return;
  }
  control("Status").textContent = "복귀 기준을 불러오는 중입니다.";
  try {
    const baseline = await loadSharedData(comebackStorageKey(payload));
    if (!active()) return;
    if (!baseline?.rows.length) {
      control("Status").textContent = "현재 기록 또는 과거 시점을 복귀 기준으로 저장하세요.";
      return;
    }
    const currentByKey = new Map((payload.records || []).map((row) => [recordKey(row), row]));
    const manualDone = new Set(baseline.manualDone || []);
    const useFloor = control("Mode").value === "floor";
    const difficulty = (row) => useFloor ? floorIndex(getFloorLabel(row)) : Number(row.level);
    const toDifficulty = useFloor ? floorIndex : Number;
    const ends = [toDifficulty(control("Min").value), toDifficulty(control("Max").value)];
    const min = Math.min(...ends);
    const max = Math.max(...ends);
    const isFullRange = min === (useFloor ? 0 : 1) && max === (useFloor ? floorLabels.length - 1 : 15);
    const rows = baseline.rows.map((row) => {
      const key = recordKey(row);
      const current = currentByKey.get(key);
      const meta = current || row;
      return { row, key, meta, current, done: comebackRecordStatus(row.score, current?.score, manualDone.has(key)) };
    });
    const doneCount = (items) => items.filter((item) => item.done).length;
    const scoped = rows.filter(({ meta }) => {
      if (control("Button").value && String(meta.button) !== control("Button").value) return false;
      const value = difficulty(meta);
      if (!Number.isFinite(value) || (useFloor ? value < 0 : value < 1)) {
        return isFullRange;
      }
      return value >= min && value <= max;
    });
    const totalDone = doneCount(rows);
    const source = baseline.historical ? "히스토리 복원분" : "현재 기록 저장분";
    control("Status").textContent = `기준 ${formatDate(new Date(baseline.time).toISOString())} · ${source} · 전체 ${totalDone}/${rows.length} · 선택 범위 ${doneCount(scoped)}/${scoped.length}${totalDone === rows.length ? " · 복귀 완료!" : ""}`;
    const filter = control("Filter").value;
    const visible = scoped.filter(({ done }) => !filter || done === (filter === "done"))
      .sort((a, b) => Number(a.done) - Number(b.done) || difficulty(b.meta) - difficulty(a.meta) || compare(a.meta.name, b.meta.name));
    control("Table").innerHTML = visible.length
      ? `<thead><tr><th>버튼</th><th>곡명</th><th>패턴</th><th>Level</th><th>Floor</th><th>기준 Score</th><th>현재 Score</th><th>상태</th></tr></thead><tbody>${visible.map(({ row, key, meta, current, done }) => {
        const status = done ? "완료" : row.score === 100 ? "수동 확인" : "도전 중";
        const action = row.score === 100 ? ` <button type="button" class="compactButton" data-comeback-key="${escapeHtml(key)}">${done ? "취소" : "완료 처리"}</button>` : "";
        return `<tr><td>${escapeHtml(meta.button)}B</td><td class="nameCell">${escapeHtml(meta.name)}</td><td>${escapeHtml(meta.pattern)}</td><td>${escapeHtml(meta.level)}</td><td>${escapeHtml(getFloorLabel(meta) || "-")}</td><td class="num">${formatValue(row.score, "score")}</td><td class="num">${current ? formatValue(current.score, "score") : "-"}</td><td>${status}${action}</td></tr>`;
      }).join("")}</tbody>`
      : '<tbody><tr><td class="empty">조건에 맞는 기록이 없습니다.</td></tr></tbody>';
  } catch (error) {
    if (active()) control("Status").textContent = `복귀 기록 조회 오류: ${error.message || error}`;
  }
}

function latestHistoryEventAt(entry, time) {
  return (entry.history || [])
    .filter((event) => new Date(event.ymdt).getTime() <= time)
    .at(-1) || null;
}

function getCompareHistoryTime() {
  if (!compareHistoryTime.value) return null;
  const value = new Date(compareHistoryTime.value).getTime();
  return Number.isFinite(value) ? value : null;
}

function buildHistoricalSnapshotRecords(payload, entries, time) {
  const currentByKey = new Map((payload?.records || []).map((record) => [recordKey(record), record]));
  return entries.flatMap((entry) => {
    const event = latestHistoryEventAt(entry, time);
    if (!event || !Number.isFinite(Number(event.score))) return [];
    const current = currentByKey.get(recordKey(entry));
    const source = current || entry;
    return [{
      ...source,
      button: Number(entry.button ?? source.button),
      title: entry.title ?? source.title,
      name: source.name || entry.name || "",
      pattern: entry.pattern || source.pattern || "",
      level: source.level ?? entry.level ?? "",
      floor: source.floor ?? entry.floor,
      floorName: getFloorLabel(source) || entry.floorName || "",
      score: Number(event.score),
      maxCombo: event.maxCombo === true,
      updatedAt: event.ymdt,
      historicalSnapshot: true,
    }];
  });
}

function compareHistoryBounds(entries) {
  const times = entries
    .flatMap((entry) => (entry.history || []).map((event) => new Date(event.ymdt).getTime()))
    .filter(Number.isFinite);
  return times.length ? { min: Math.min(...times), max: Math.max(...times) } : null;
}

async function refreshCompareHistoricalState() {
  const time = getCompareHistoryTime();
  state.compareHistoryMineEntries = [];
  state.compareHistoryOtherEntries = [];
  state.compareHistoryStatus = "";
  if (!time || !state.payload || !state.comparePayload) return;

  const [mineEntries, otherEntries] = await Promise.all([
    loadRecordHistories(state.payload.nickname || getCurrentNickname()),
    loadRecordHistories(state.comparePayload.nickname || compareNicknameInput.value.trim()),
  ]);
  const mineBounds = compareHistoryBounds(mineEntries);
  const otherBounds = compareHistoryBounds(otherEntries);
  if (!mineBounds || !otherBounds) {
    state.compareHistoryStatus = "과거 비교는 두 계정의 로컬 History가 모두 있어야 합니다.";
    return;
  }

  const min = Math.max(mineBounds.min, otherBounds.min);
  const max = Math.min(mineBounds.max, otherBounds.max);
  if (min <= max) {
    compareHistoryTime.min = formatDateTimeInput(min, "ceil");
    compareHistoryTime.max = formatDateTimeInput(max, "floor");
  }
  const mineSnapshot = buildHistoricalSnapshotRecords(state.payload, mineEntries, time);
  const otherSnapshot = buildHistoricalSnapshotRecords(state.comparePayload, otherEntries, time);
  if (!mineSnapshot.length || !otherSnapshot.length) {
    state.compareHistoryStatus = "선택 시점 이전의 기록이 두 계정에 모두 필요합니다.";
    return;
  }
  state.compareHistoryMineEntries = mineSnapshot;
  state.compareHistoryOtherEntries = otherSnapshot;
  state.compareHistoryStatus = `${formatDate(new Date(time).toISOString())} 기준 History 스냅샷`;
}

function buildSelfCompareRows(entries, range) {
  const currentByKey = new Map((state.payload?.records || []).map((record) => [recordKey(record), record]));
  return entries.flatMap((entry) => {
    const previous = latestHistoryEventAt(entry, range.start);
    const currentRecord = currentByKey.get(recordKey(entry));
    const current = Number.isFinite(range.end)
      ? latestHistoryEventAt(entry, range.end)
      : currentRecord ? {
        score: Number(currentRecord.score),
        maxCombo: currentRecord.maxCombo === true,
        ymdt: currentRecord.updatedAt,
      } : latestHistoryEventAt(entry, Infinity);
    if (!previous || !current || !Number.isFinite(Number(current.score))) return [];
    const scoreChanged = Math.abs(Number(current.score) - Number(previous.score)) > 1e-9;
    const maxComboChanged = (current.maxCombo === true) !== (previous.maxCombo === true);
    if (!scoreChanged && !maxComboChanged) return [];
    const source = currentRecord || entry;
    const floorName = getFloorLabel(source) || getFloorLabel(entry);
    const difficultyConstant = difficultyConstantForFloor(floorName, entry.button);
    const previousLogPower = scoreToPoint(Number(previous.score)) * difficultyConstant;
    const currentLogPower = scoreToPoint(Number(current.score)) * difficultyConstant;
    if (!Number.isFinite(previousLogPower) || !Number.isFinite(currentLogPower)) return [];
    return [{
      button: Number(entry.button),
      title: entry.title,
      name: source.name || entry.name || "",
      pattern: source.pattern || entry.pattern || "",
      level: source.level ?? entry.level ?? "",
      floorName,
      previousScore: Number(previous.score),
      currentScore: Number(current.score),
      scoreDiff: Number(current.score) - Number(previous.score),
      previousLogPower,
      currentLogPower,
      logPowerDiff: currentLogPower - previousLogPower,
      previousMaxCombo: previous.maxCombo === true,
      currentMaxCombo: current.maxCombo === true,
      previousUpdatedAt: previous.ymdt,
      currentUpdatedAt: current.ymdt,
    }];
  });
}

function getHistoryTimeRange() {
  let start = historyStartDate.value ? new Date(historyStartDate.value).getTime() : -Infinity;
  let end = historyEndDate.value ? new Date(historyEndDate.value).getTime() + 59999 : Infinity;
  if (start > end) [start, end] = [end, start];
  return { start, end };
}

function normalizeHistoryDateTimeInput(value, isEnd = false) {
  if (!value) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return `${value}T${isEnd ? "23:59" : "00:00"}`;
  const time = new Date(value).getTime();
  return Number.isFinite(time) ? formatDateTimeInput(time, isEnd ? "ceil" : "floor") : "";
}

function formatDateInput(time) {
  const date = new Date(time);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updateHistoryRangeBounds(entries) {
  const times = entries.flatMap((entry) => (entry.history || []).map((event) => new Date(event.ymdt).getTime())).filter(Number.isFinite);
  if (!times.length) {
    historyStartDate.removeAttribute("min");
    historyStartDate.removeAttribute("max");
    historyEndDate.removeAttribute("min");
    historyEndDate.removeAttribute("max");
    return;
  }
  const min = formatDateTimeInput(Math.min(...times), "floor");
  const max = formatDateTimeInput(Math.max(Date.now(), ...times), "ceil");
  historyStartDate.min = min;
  historyStartDate.max = max;
  historyEndDate.min = min;
  historyEndDate.max = max;
  if (state.historyFullRange && (historyStartDate.value !== min || historyEndDate.value !== max)) {
    historyStartDate.value = min;
    historyEndDate.value = max;
    saveSettings();
  }
}

function buildHistoryRows(entries, range = getHistoryTimeRange()) {
  return entries.flatMap((entry) => {
    const difficultyConstant = difficultyConstantForFloor(entry.floorName, entry.button);
    return (entry.history || []).filter((event) => {
      const time = new Date(event.ymdt).getTime();
      return time >= range.start && time <= range.end;
    }).map((event) => ({
      button: entry.button,
      title: entry.title,
      name: entry.name,
      pattern: entry.pattern,
      level: entry.level,
      floor: entry.floor,
      floorName: entry.floorName,
      score: event.score,
      maxCombo: event.maxCombo === true,
      logPower: scoreToPoint(Number(event.score)) * difficultyConstant,
      updatedAt: event.ymdt,
    }));
  });
}

function buildLogPowerHistorySeries(entries, payload = state.payload) {
  const selectedButton = buttonFilter.value;
  const selectedPattern = patternFilter.value;
  const buttons = selectedButton ? [Number(selectedButton)] : BUTTONS;
  const series = new Map(buttons.map((button) => [button, []]));
  const valuesByButton = new Map(buttons.map((button) => [button, new Map()]));
  const events = [];

  for (const entry of entries) {
    const button = Number(entry.button);
    if (!series.has(button) || (selectedPattern && entry.pattern !== selectedPattern)) continue;
    const difficultyConstant = difficultyConstantForFloor(entry.floorName, button);
    if (!Number.isFinite(difficultyConstant)) continue;
    for (const event of entry.history || []) {
      const time = new Date(event.ymdt).getTime();
      const value = scoreToPoint(Number(event.score)) * difficultyConstant;
      if (Number.isFinite(time) && Number.isFinite(value)) {
        events.push({ button, key: entry.id, time, value });
      }
    }
  }
  events.sort((a, b) => a.time - b.time);

  for (const event of events) {
    const values = valuesByButton.get(event.button);
    values.set(event.key, event.value);
    const sum = [...values.values()]
      .sort((a, b) => b - a)
      .slice(0, 50)
      .reduce((total, value) => total + value, 0);
    const points = series.get(event.button);
    const previous = points[points.length - 1];
    if (!previous || Math.abs(previous.value - sum) > 0.0001) points.push({ time: event.time, value: sum });
  }
  const snapshotTime = Date.now();
  for (const button of buttons) {
    const values = (payload?.records || []).filter((record) => Number(record.button) === button
      && (!selectedPattern || record.pattern === selectedPattern))
      .map((record) => {
        const difficultyConstant = difficultyConstantForFloor(getFloorLabel(record), button);
        return scoreToPoint(Number(record.score)) * difficultyConstant;
      })
      .filter(Number.isFinite)
      .sort((a, b) => b - a)
      .slice(0, 50);
    if (!values.length) continue;
    series.get(button).push({
      time: snapshotTime,
      value: values.reduce((sum, value) => sum + value, 0),
      current: true,
    });
  }
  return constrainHistorySeries(series, getHistoryTimeRange());
}

function buildPointHistorySeries(entries, payload = state.payload) {
  const selectedButton = buttonFilter.value;
  const selectedPattern = patternFilter.value;
  const buttons = selectedButton ? [Number(selectedButton)] : BUTTONS;
  const series = new Map(buttons.map((button) => [button, []]));
  const valuesByButton = new Map(buttons.map((button) => [button, new Map()]));
  const currentByKey = new Map((payload?.records || []).map((record) => [recordKey(record), record]));
  const events = [];

  for (const entry of entries) {
    const button = Number(entry.button);
    const current = currentByKey.get(recordKey(entry));
    const maxRating = Number(current?.maxRating);
    if (!series.has(button) || (selectedPattern && entry.pattern !== selectedPattern) || !Number.isFinite(maxRating)) continue;
    for (const event of entry.history || []) {
      const time = new Date(event.ymdt).getTime();
      const value = estimateTierRating(event.score, maxRating, event.maxCombo === true);
      if (Number.isFinite(time) && Number.isFinite(value)) events.push({ button, key: recordKey(entry), time, value, type: "history" });
    }
  }

  const snapshotTime = Date.now();
  for (const record of currentByKey.values()) {
    const button = Number(record.button);
    if (!series.has(button) || (selectedPattern && record.pattern !== selectedPattern)) continue;
    const value = estimateTierRating(record.score, record.maxRating, record.maxCombo === true);
    if (Number.isFinite(value)) events.push({ button, key: recordKey(record), time: snapshotTime, value, type: "snapshot" });
  }
  events.sort((a, b) => a.time - b.time || (a.type === "history" ? -1 : 1));

  for (const event of events) {
    const values = valuesByButton.get(event.button);
    values.set(event.key, event.value);
    const sum = [...values.values()].sort((a, b) => b - a).slice(0, 50).reduce((total, value) => total + value, 0);
    const points = series.get(event.button);
    const previous = points[points.length - 1];
    if (!previous || Math.abs(previous.value - sum) > 0.0001) points.push({ time: event.time, value: sum });
  }
  for (const button of buttons) {
    const hasCurrent = [...currentByKey.values()].some((record) => Number(record.button) === button
      && (!selectedPattern || record.pattern === selectedPattern));
    if (!hasCurrent) continue;
    const values = [...valuesByButton.get(button).values()].sort((a, b) => b - a).slice(0, 50);
    if (!values.length) continue;
    const points = series.get(button);
    while (points.at(-1)?.time === snapshotTime) points.pop();
    points.push({
      time: snapshotTime,
      value: values.reduce((sum, value) => sum + value, 0),
      current: true,
    });
  }
  return constrainHistorySeries(series, getHistoryTimeRange());
}

function normalizeDjPowerSongName(name) {
  return String(name || "").normalize("NFC").trim().toLowerCase();
}

function djPowerDlcGroup(song) {
  const code = String(song?.dlcCode || "");
  if (code === "RV") return DJPOWER_INITIAL_RV_TITLES.has(String(song?.title)) ? "excluded" : "free";
  if (code === "CP") return "free";
  if (DJPOWER_BASE_DLC_CODES.has(code) || DJPOWER_LEGACY_DLC_CODES.has(code)) return "excluded";
  if (/^PLI\d*$/i.test(code)) return "pli";
  if (/^(?:VE|VL)\d*$/i.test(code)) return "regular";
  return "collaboration";
}

function parseDjPowerDate(value) {
  const time = Date.parse(`${value}T00:00:00.000Z`);
  return Number.isFinite(time) ? time : NaN;
}

function addSixMonths(time) {
  const date = new Date(time);
  date.setUTCMonth(date.getUTCMonth() + 6);
  return date.getTime();
}

function loadDjPowerHistoryReleaseCache() {
  try {
    const cached = JSON.parse(appStorageGetItem(DJPOWER_HISTORY_RELEASE_CACHE_KEY) || "null");
    if (!cached || typeof cached !== "object") return { releaseAtByTitle: {}, lookupByTitle: {} };
    return {
      releaseAtByTitle: cached.releaseAtByTitle && typeof cached.releaseAtByTitle === "object" ? cached.releaseAtByTitle : {},
      lookupByTitle: cached.lookupByTitle && typeof cached.lookupByTitle === "object" ? cached.lookupByTitle : {},
    };
  } catch {
    return { releaseAtByTitle: {}, lookupByTitle: {} };
  }
}

function shouldRetryDjPowerReleaseLookup(cache, title, now = Date.now()) {
  if (Number.isFinite(Number(cache.releaseAtByTitle?.[title]))) return false;
  const lookup = cache.lookupByTitle?.[title];
  const attemptedAt = Number(lookup?.attemptedAt || 0);
  return !attemptedAt || now - attemptedAt >= DJPOWER_RELEASE_LOOKUP_RETRY_TTL;
}

function buildDjPowerHistoryMetadata(songs, dlcs, dynamicReleaseAtByTitle = {}) {
  const catalog = {};
  const releaseAtByTitle = {};
  const releaseByName = new Map();
  const updateTimes = new Set();
  const dlcReleaseAtByCode = new Map();

  for (const dlc of Array.isArray(dlcs) ? dlcs : []) {
    const releaseAt = Date.parse(dlc?.ymdt || "");
    if (!Number.isFinite(releaseAt)) continue;
    dlcReleaseAtByCode.set(String(dlc.dlcCode || ""), releaseAt);
    updateTimes.add(releaseAt);
  }
  for (const [date, names] of DJPOWER_STATIC_RELEASES) {
    const releaseAt = parseDjPowerDate(date);
    if (!Number.isFinite(releaseAt)) continue;
    updateTimes.add(releaseAt);
    for (const name of names) releaseByName.set(normalizeDjPowerSongName(name), releaseAt);
  }
  for (const song of Array.isArray(songs) ? songs : []) {
    const title = String(song?.title);
    if (!title || title === "undefined") continue;
    const compact = {
      title: Number(song.title),
      name: song.name || "",
      dlcCode: String(song.dlcCode || ""),
      patterns: song.patterns && typeof song.patterns === "object" ? song.patterns : {},
    };
    catalog[title] = compact;
    const fixedAt = parseDjPowerDate(DJPOWER_STATIC_RELEASE_BY_TITLE[title]);
    const namedAt = releaseByName.get(normalizeDjPowerSongName(compact.name));
    const dynamicAt = Number(dynamicReleaseAtByTitle[title]);
    const dlcAt = dlcReleaseAtByCode.get(compact.dlcCode);
    const releaseAt = Number.isFinite(fixedAt) ? fixedAt
      : Number.isFinite(namedAt) ? namedAt
        : Number.isFinite(dynamicAt) ? dynamicAt
          : dlcAt;
    if (Number.isFinite(releaseAt)) releaseAtByTitle[title] = releaseAt;
    if (Number.isFinite(fixedAt) || Number.isFinite(namedAt) || (DJPOWER_RV_CP_CODES.has(compact.dlcCode) && Number.isFinite(dynamicAt))) {
      updateTimes.add(releaseAt);
    }
  }
  return {
    catalog,
    releaseAtByTitle,
    updateTimes: [...updateTimes].filter(Number.isFinite).sort((a, b) => a - b),
  };
}

async function ensureDjPowerHistoryMetadata() {
  if (state.djPowerHistoryPreparing) return state.djPowerHistoryPreparing;
  state.djPowerHistoryPreparing = (async () => {
    appStorageRemoveItem(DJPOWER_HISTORY_LEGACY_CATALOG_CACHE_KEY);
    await hydrateDjPowerHistorySeriesCache();
    let dlcSource;
    let cachedDlcSource = null;
    try {
      const cached = JSON.parse(appStorageGetItem(DJPOWER_HISTORY_DLC_CACHE_KEY) || "null");
      if (cached?.dlcs) cachedDlcSource = cached;
      if (cached?.dlcs && Date.now() - Number(cached.updatedAt || 0) < DJPOWER_HISTORY_CACHE_TTL) dlcSource = cached;
    } catch {}
    if (!dlcSource) {
      const dlcsResponse = await fetchWithTimeout(DLC_DB_URL, { credentials: "omit" });
      if (!dlcsResponse.ok) throw new Error("DLC 목록을 불러오지 못했습니다.");
      dlcSource = { updatedAt: Date.now(), dlcs: await dlcsResponse.json() };
      if (cachedDlcSource?.dlcs && djPowerDlcRevision(cachedDlcSource.dlcs) !== djPowerDlcRevision(dlcSource.dlcs)) {
        invalidateDjPowerDerivedCaches();
      }
      appStorageSetItem(DJPOWER_HISTORY_DLC_CACHE_KEY, JSON.stringify(dlcSource));
    }
    const songs = await ensureHangySongCatalog(false);

    const dynamicCache = loadDjPowerHistoryReleaseCache();
    let metadata = buildDjPowerHistoryMetadata(songs, dlcSource.dlcs, dynamicCache.releaseAtByTitle);
    const staticNames = new Set(DJPOWER_STATIC_RELEASES.flatMap(([, names]) => names.map(normalizeDjPowerSongName)));
    const unresolved = Object.values(metadata.catalog).filter((song) => {
      if (!DJPOWER_RV_CP_CODES.has(song.dlcCode)) return false;
      if (DJPOWER_INITIAL_RV_TITLES.has(String(song.title))) return false;
      if (DJPOWER_STATIC_RELEASE_BY_TITLE[String(song.title)] || staticNames.has(normalizeDjPowerSongName(song.name))) return false;
      return shouldRetryDjPowerReleaseLookup(dynamicCache, String(song.title));
    });
    const invoke = window.__TAURI__?.core?.invoke;
    if (unresolved.length && invoke) {
      for (let index = 0; index < unresolved.length; index += 1) {
        const song = unresolved[index];
        const title = String(song.title);
        historyStatus.textContent = `DJPower 출시 시점 확인 ${index + 1}/${unresolved.length} · ${song.name}`;
        try {
          const response = await invoke("fetch_pattern_grade_history", { title: Number(song.title) });
          const dates = (response?.items || []).map((item) => Date.parse(item?.ymdt || item?.ymd || "")).filter(Number.isFinite);
          if (dates.length) {
            dynamicCache.releaseAtByTitle[title] = Math.min(...dates);
            dynamicCache.lookupByTitle[title] = { status: "success", attemptedAt: Date.now() };
          } else {
            dynamicCache.lookupByTitle[title] = { status: "empty", attemptedAt: Date.now() };
          }
        } catch (error) {
          dynamicCache.lookupByTitle[title] = { status: "failed", attemptedAt: Date.now(), message: String(error?.message || error).slice(0, 240) };
        }
        if (index + 1 < unresolved.length) await delay(150);
      }
      appStorageSetItem(DJPOWER_HISTORY_RELEASE_CACHE_KEY, JSON.stringify(dynamicCache));
      metadata = buildDjPowerHistoryMetadata(songs, dlcSource.dlcs, dynamicCache.releaseAtByTitle);
    }
    state.djPowerHistoryCatalog = metadata.catalog;
    state.djPowerHistoryCatalogUpdatedAt = Math.max(
      Number(state.hangySongCatalogCache?.updatedAt) || 0,
      Number(dlcSource.updatedAt) || 0,
    );
    state.djPowerHistoryReleaseAtByTitle = metadata.releaseAtByTitle;
    state.djPowerHistoryUpdateTimes = metadata.updateTimes;
    await hydrateDjPowerHistoryPeriodCache();
    state.djPowerNewTabValidation = validateCurrentDjPowerNewTab(songs);
    return metadata;
  })();
  try {
    return await state.djPowerHistoryPreparing;
  } finally {
    state.djPowerHistoryPreparing = null;
  }
}

function latestDjPowerUpdateAt(time) {
  const updates = state.djPowerHistoryUpdateTimes;
  let latest = NaN;
  for (const updateAt of updates) {
    if (updateAt > time) break;
    latest = updateAt;
  }
  return latest;
}

function isDjPowerNewAt(entry, time) {
  const song = state.djPowerHistoryCatalog?.[String(entry.title)];
  if (!song) return isNewTabRecord(entry);
  const period = getDjPowerHistoryPeriod(time);
  return period ? period.newTitleSet.has(String(song.title)) : isNewTabRecord(entry);
}

function getHistoricalDjPowerTop100Scale(button, time) {
  const updateAt = latestDjPowerUpdateAt(time);
  if (!Number.isFinite(updateAt) || !state.djPowerHistoryCatalog) return getDjPowerTop100Scale(button);
  const period = getDjPowerHistoryPeriod(time);
  if (!period) return getDjPowerTop100Scale(button);
  const cachedScale = period.scales[String(button)];
  if (cachedScale) return cachedScale;
  const basicMaxes = [];
  const newMaxes = [];
  for (const song of Object.values(state.djPowerHistoryCatalog)) {
    const releaseAt = Number(state.djPowerHistoryReleaseAtByTitle[String(song.title)]);
    if (!Number.isFinite(releaseAt) || releaseAt > updateAt) continue;
    const patterns = song.patterns?.[`${button}B`];
    if (!patterns || typeof patterns !== "object") continue;
    const isNew = period.newTitleSet.has(String(song.title));
    for (const [pattern, details] of Object.entries(patterns)) {
      const max = maxDjPowerForPattern(pattern, details?.level);
      if (Number.isFinite(max)) (isNew ? newMaxes : basicMaxes).push(max);
    }
  }
  if (basicMaxes.length < 70 || newMaxes.length < 30) {
    const fallback = getDjPowerTop100Scale(button);
    period.scales[String(button)] = fallback;
    scheduleDjPowerHistoryPeriodCacheSave();
    return fallback;
  }
  basicMaxes.sort((a, b) => b - a);
  newMaxes.sort((a, b) => b - a);
  const rawMax = basicMaxes.slice(0, 70).reduce((sum, value) => sum + value, 0)
    + newMaxes.slice(0, 30).reduce((sum, value) => sum + value, 0);
  if (!Number.isFinite(rawMax) || rawMax <= 0) return getDjPowerTop100Scale(button);
  const scale = { rawMax, multiplier: DJPOWER_TARGET_TOP100_MAX / rawMax };
  period.scales[String(button)] = scale;
  scheduleDjPowerHistoryPeriodCacheSave();
  return scale;
}

function getDjPowerHistoryPeriodCacheSignature() {
  const releases = Object.entries(state.djPowerHistoryReleaseAtByTitle)
    .sort(([a], [b]) => compare(a, b))
    .map(([title, time]) => `${title}:${time}`)
    .join(",");
  return hashDjPowerHistoryCacheKey([
    "v1",
    state.djPowerHistoryCatalogUpdatedAt,
    state.djPowerHistoryUpdateTimes.join(","),
    releases,
  ].join("|"));
}

async function hydrateDjPowerHistoryPeriodCache() {
  const signature = getDjPowerHistoryPeriodCacheSignature();
  if (state.djPowerHistoryPeriodCache?.signature === signature) return state.djPowerHistoryPeriodCache;
  if (state.djPowerHistoryPeriodCacheHydrating) return state.djPowerHistoryPeriodCacheHydrating;
  state.djPowerHistoryPeriodCacheHydrating = (async () => {
    const stored = await loadSharedData(DJPOWER_HISTORY_PERIOD_CACHE_KEY).catch(() => null);
    state.djPowerHistoryPeriodCache = stored?.signature === signature && stored?.periods && typeof stored.periods === "object"
      ? stored
      : { signature, periods: {} };
    return state.djPowerHistoryPeriodCache;
  })();
  try {
    return await state.djPowerHistoryPeriodCacheHydrating;
  } finally {
    state.djPowerHistoryPeriodCacheHydrating = null;
  }
}

function scheduleDjPowerHistoryPeriodCacheSave() {
  if (state.djPowerHistoryPeriodCacheSaveTimer) return;
  state.djPowerHistoryPeriodCacheSaveTimer = setTimeout(() => {
    state.djPowerHistoryPeriodCacheSaveTimer = null;
    if (state.djPowerHistoryPeriodCache) {
      void saveSharedData(DJPOWER_HISTORY_PERIOD_CACHE_KEY, state.djPowerHistoryPeriodCache).catch(() => {});
    }
  }, 250);
}

function getDjPowerHistoryPeriod(time) {
  const updateAt = latestDjPowerUpdateAt(time);
  const cache = state.djPowerHistoryPeriodCache;
  if (!Number.isFinite(updateAt) || !cache || !state.djPowerHistoryCatalog) return null;
  const key = String(updateAt);
  const cached = cache.periods[key];
  if (cached) {
    return { ...cached, newTitleSet: new Set(cached.newTitles || []) };
  }

  const catalog = Object.values(state.djPowerHistoryCatalog);
  const latestByGroup = new Map();
  for (const song of catalog) {
    const group = djPowerDlcGroup(song);
    const releaseAt = Number(state.djPowerHistoryReleaseAtByTitle[String(song.title)]);
    if (!Number.isFinite(releaseAt) || releaseAt > updateAt) continue;
    const prior = latestByGroup.get(group);
    if (!Number.isFinite(prior) || releaseAt > prior) latestByGroup.set(group, releaseAt);
  }
  const legacyFreeStart = Math.min(...["regular", "collaboration", "pli"]
    .map((group) => latestByGroup.get(group))
    .filter(Number.isFinite));
  const newTitles = [];
  for (const song of catalog) {
    const title = String(song.title);
    const group = djPowerDlcGroup(song);
    const releaseAt = Number(state.djPowerHistoryReleaseAtByTitle[title]);
    if (!Number.isFinite(releaseAt) || releaseAt > updateAt) continue;
    if (DJPOWER_INITIAL_RV_TITLES.has(title) || group === "excluded") continue;
    let isNew = false;
    if (updateAt >= DJPOWER_NEW_RULE_CHANGED_AT) {
      isNew = updateAt >= releaseAt && updateAt < addSixMonths(releaseAt);
    } else if (group === "free") {
      isNew = Number.isFinite(legacyFreeStart) && releaseAt >= legacyFreeStart;
    } else {
      isNew = releaseAt === latestByGroup.get(group);
    }
    if (isNew) newTitles.push(title);
  }
  const period = { newTitles, scales: {} };
  cache.periods[key] = period;
  scheduleDjPowerHistoryPeriodCacheSave();
  return { ...period, newTitleSet: new Set(newTitles) };
}

function validateCurrentDjPowerNewTab(songs, time = Date.now()) {
  const updateAt = latestDjPowerUpdateAt(time);
  const period = getDjPowerHistoryPeriod(time);
  if (!Number.isFinite(updateAt) || !period) return null;
  const apiTitles = new Set((Array.isArray(songs) ? songs : [])
    .filter((song) => song?.newTab === true)
    .map((song) => String(song.title)));
  const reconstructedTitles = period.newTitleSet;
  const missingTitles = [...apiTitles].filter((title) => !reconstructedTitles.has(title));
  const extraTitles = [...reconstructedTitles].filter((title) => !apiTitles.has(title));
  const nameByTitle = new Map((Array.isArray(songs) ? songs : []).map((song) => [String(song.title), String(song.name || `#${song.title}`)]));
  return {
    checkedAt: Date.now(),
    updateAt,
    apiCount: apiTitles.size,
    reconstructedCount: reconstructedTitles.size,
    missing: missingTitles.map((title) => ({ title, name: nameByTitle.get(title) || `#${title}` })),
    extra: extraTitles.map((title) => ({ title, name: nameByTitle.get(title) || `#${title}` })),
    matches: missingTitles.length === 0 && extraTitles.length === 0,
  };
}

function hashDjPowerHistoryCacheKey(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function getDjPowerHistorySeriesCacheKey(entries, payload = state.payload) {
  const history = entries.map((entry) => `${entry.id}|${entry.sourceUpdatedAt || ""}|${(entry.history || []).map((event) => `${event.ymdt}:${event.score}`).join(",")}`).sort().join(";");
  const releases = Object.entries(state.djPowerHistoryReleaseAtByTitle).sort(([a], [b]) => compare(a, b)).map(([title, time]) => `${title}:${time}`).join(",");
  return hashDjPowerHistoryCacheKey([
    "v11",
    buttonFilter.value,
    patternFilter.value,
    state.djPowerHistoryCatalogUpdatedAt,
    latestDjPowerUpdateAt(Date.now()),
    state.djPowerHistoryUpdateTimes.join(","),
    releases,
    history,
    (payload?.records || []).map((record) => `${recordKey(record)}:${record.score}:${record.djpower ?? ""}:${record.updatedAt || ""}`).sort().join(";"),
  ].join("|"));
}

function loadLegacyDjPowerHistorySeriesCache() {
  try {
    const cached = JSON.parse(appStorageGetItem(DJPOWER_HISTORY_SERIES_LEGACY_CACHE_KEY) || "null");
    return cached?.entries && typeof cached.entries === "object" ? cached.entries : {};
  } catch {
    return {};
  }
}

function achievementMetricRanks(button, logPower, point, djPower, excludedKey) {
  const records = (state.payload?.records || []).filter((record) => Number(record.button) === Number(button) && recordKey(record) !== excludedKey);
  const values = {
    lp: records.map((record) => scoreToPoint(Number(record.score)) * difficultyConstantForFloor(getFloorLabel(record), button)),
    pt: records.map((record) => Number(record.rating)),
    dp: records.map((record) => Number(record.djpower)),
  };
  const rank = (items, value) => Number.isFinite(Number(value))
    ? 1 + items.filter((item) => Number.isFinite(item) && item > value + 1e-9).length
    : null;
  return { lp: rank(values.lp, logPower), pt: rank(values.pt, point), dp: rank(values.dp, djPower) };
}

async function collectUpdatedHistoriesAutomatically() {
  const nickname = cacheKey(state.payload?.nickname || getCurrentNickname());
  if (!nickname || !state.payload) return;
  const targets = getHistoryTargets();
  const existing = await loadRecordHistories(nickname);
  const existingById = new Map(existing.map((entry) => [entry.id, entry]));
  const outdatedCount = targets.filter((record) => {
    const cached = existingById.get(historyCacheId(nickname, record));
    return !cached
      || cached.sourceUpdatedAt !== (record.updatedAt || "")
      || historyLatestScoreDiffers(cached, record);
  }).length;
  if (!outdatedCount || outdatedCount > 50) return;
  if (state.historyAccountNickname !== nickname) {
    await reconnectConfiguredHistoryAccount();
    await completePendingHistoryAccount();
  }
  if (state.historyAccountNickname !== nickname) {
    historyStatus.textContent = `자동 히스토리 수집 대기 · 갱신 ${outdatedCount}건 · ${state.payload.nickname} account.txt 연결 필요`;
    return;
  }
  if (state.historyCollecting) {
    state.pendingAutomaticHistoryNickname = nickname;
    return;
  }
  await collectRecordHistories({ automatic: true });
}

function saveNicknameFromManager(loadAfterSave) {
  const nickname = nicknameManagerInput.value.trim();
  if (!nickname) {
    nicknameManagerInput.focus();
    return;
  }
  rememberNickname(nickname);
  nicknameManagerInput.value = "";
  if (loadAfterSave) {
    nicknameInput.value = nickname;
    applyNickname();
  } else {
    renderNicknameManager();
  }
}

function removeNicknameFromHistory(nickname) {
  const target = cacheKey(nickname);
  const groups = getNicknameGroups();
  groups.visible = groups.visible.filter((item) => cacheKey(item) !== target);
  groups.hidden = groups.hidden.filter((item) => cacheKey(item) !== target);
  saveNicknameGroups(groups);
  renderRecentNicknames();
}

async function deleteProfileCache(nickname) {
  const db = await openCacheDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(PROFILE_STORE, "readwrite").objectStore(PROFILE_STORE).delete(cacheKey(nickname));
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function clearNicknameCache(nickname) {
  await Promise.all([deleteProfileCache(nickname), deleteRecordHistories(nickname)]);
  state.djPowerHistorySeriesCache.clear();
  state.djPowerHistorySeriesStore = { entries: {} };
  await saveSharedData(DJPOWER_HISTORY_SERIES_CACHE_KEY, state.djPowerHistorySeriesStore);
  if (state.historyAccountNickname === cacheKey(nickname)) {
    state.historyAccountNickname = "";
    appStorageRemoveItem(HISTORY_ACCOUNT_NICKNAME_KEY);
  }
  if (cacheKey(state.payload?.nickname) === cacheKey(nickname)) {
    state.payload = null;
    state.historyEntries = [];
    state.historyRows = [];
    state.achievementRows = [];
    state.achievementSelected.clear();
  }
  await refreshCompareNicknameOptions();
}

async function renderNicknameManager() {
  const groups = getNicknameGroups();
  let cachedProfiles = new Set();
  let historyProfiles = new Set();
  try {
    const [profiles, histories] = await Promise.all([listCachedProfileNicknames(), listLocalHistoryProfiles()]);
    cachedProfiles = new Set(profiles.map(cacheKey));
    historyProfiles = new Set(histories.map((profile) => cacheKey(profile.nickname)));
  } catch {}
  if (viewSelect.value !== "nicknameManager") return;
  const renderNicknameItem = (nickname, group, developer = false) => {
    const key = cacheKey(nickname);
    const encodedNickname = encodeURIComponent(nickname);
    const cacheLabel = cachedProfiles.has(key) || historyProfiles.has(key)
      ? `${cachedProfiles.has(key) ? "기록 캐시" : ""}${cachedProfiles.has(key) && historyProfiles.has(key) ? " · " : ""}${historyProfiles.has(key) ? "히스토리 캐시" : ""}`
      : "저장된 기록 없음";
    return `<article class="nicknameManagerItem"${developer ? "" : " draggable=\"true\""} data-nickname-group="${group}" data-nickname="${encodedNickname}">
      <div><strong>${escapeHtml(nickname)}</strong><span>${escapeHtml(cacheLabel)}</span></div>
      <div class="nicknameManagerActions">
        <button type="button" data-nickname-action="load" data-nickname="${encodedNickname}">조회</button>
        ${developer ? "" : `<button type="button" class="secondaryButton" data-nickname-action="${group === "visible" ? "hide" : "show"}" data-nickname="${encodedNickname}">${group === "visible" ? "비표시" : "표시"}</button>
        <button type="button" class="secondaryButton" data-nickname-action="remove" data-nickname="${encodedNickname}">닉네임 삭제</button>
        <button type="button" class="dangerButton" data-nickname-action="clear-cache" data-nickname="${encodedNickname}">캐시 삭제</button>
        <button type="button" class="dangerButton" data-nickname-action="delete-all" data-nickname="${encodedNickname}">모두 삭제</button>`}
      </div>
    </article>`;
  };
  const renderGroup = (title, group, nicknames, description) => `<section class="nicknameManagerGroup" data-nickname-group="${group}">
    <header><h3>${title}</h3><span>${description}</span></header>
    <div class="nicknameManagerGroupItems">${nicknames.length ? nicknames.map((nickname) => renderNicknameItem(nickname, group, group === "developer")).join("") : `<div class="nicknameManagerEmpty">저장된 닉네임이 없습니다.</div>`}</div>
  </section>`;
  nicknameManagerList.innerHTML = [
    renderGroup("개발자", "developer", [DEVELOPER_NICKNAME], "고정"),
    renderGroup("표시", "visible", groups.visible, "조회창 아래 버튼 표시"),
    renderGroup("비표시", "hidden", groups.hidden, "저장만 하고 버튼 숨김"),
  ].join("");
  nicknameManagerList.querySelectorAll("[data-nickname-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const nickname = decodeURIComponent(button.dataset.nickname || "");
      if (!nickname) return;
      if (button.dataset.nicknameAction === "load") {
        nicknameInput.value = nickname;
        await applyNickname();
        return;
      }
      if (button.dataset.nicknameAction === "show" || button.dataset.nicknameAction === "hide") {
        const nextGroups = getNicknameGroups();
        const from = button.dataset.nicknameAction === "show" ? "hidden" : "visible";
        const to = from === "visible" ? "hidden" : "visible";
        const row = nextGroups[from].find((item) => cacheKey(item) === cacheKey(nickname));
        nextGroups[from] = nextGroups[from].filter((item) => cacheKey(item) !== cacheKey(nickname));
        if (row) nextGroups[to].push(row);
        saveNicknameGroups(nextGroups);
        renderRecentNicknames();
        renderNicknameManager();
        void refreshCompareNicknameOptions();
        return;
      }
      if (button.dataset.nicknameAction === "remove") {
        if (!confirm(`${nickname}을(를) 최근 닉네임 목록에서 지울까요? 기록 캐시는 유지됩니다.`)) return;
        removeNicknameFromHistory(nickname);
        renderNicknameManager();
        void refreshCompareNicknameOptions();
        return;
      }
      const deleteAll = button.dataset.nicknameAction === "delete-all";
      if (!confirm(deleteAll
        ? `${nickname}을(를) 목록과 로컬 캐시에서 모두 지울까요? 다음 조회 시 다시 받아야 합니다.`
        : `${nickname}의 기록·히스토리 캐시를 지울까요? 닉네임은 목록에 유지됩니다.`)) return;
      try {
        await clearNicknameCache(nickname);
        if (deleteAll) removeNicknameFromHistory(nickname);
        statusText.textContent = deleteAll ? `${nickname}을(를) 목록과 로컬 캐시에서 삭제했습니다.` : `${nickname}의 로컬 기록 캐시를 삭제했습니다.`;
        renderNicknameManager();
      } catch (error) {
        statusText.textContent = `캐시 삭제 오류: ${error.message || error}`;
      }
    });
  });
  nicknameManagerList.querySelectorAll(".nicknameManagerItem[draggable]").forEach((item) => {
    item.addEventListener("dragstart", (event) => {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", `${item.dataset.nicknameGroup}|${item.dataset.nickname}`);
      item.classList.add("dragging");
    });
    item.addEventListener("dragend", () => item.classList.remove("dragging"));
  });
  nicknameManagerList.querySelectorAll(".nicknameManagerGroup[data-nickname-group='visible'], .nicknameManagerGroup[data-nickname-group='hidden']").forEach((groupElement) => {
    groupElement.addEventListener("dragover", (event) => {
      event.preventDefault();
      groupElement.classList.add("dragOver");
    });
    groupElement.addEventListener("dragleave", () => groupElement.classList.remove("dragOver"));
    groupElement.addEventListener("drop", (event) => {
      event.preventDefault();
      groupElement.classList.remove("dragOver");
      const [fromGroup, encodedNickname] = event.dataTransfer.getData("text/plain").split("|");
      const nickname = decodeURIComponent(encodedNickname || "");
      const toGroup = groupElement.dataset.nicknameGroup;
      if (!nickname || !["visible", "hidden"].includes(fromGroup) || !["visible", "hidden"].includes(toGroup)) return;
      const nextGroups = getNicknameGroups();
      const sourceIndex = nextGroups[fromGroup].findIndex((item) => cacheKey(item) === cacheKey(nickname));
      if (sourceIndex < 0) return;
      const [moved] = nextGroups[fromGroup].splice(sourceIndex, 1);
      const targetItem = event.target.closest(".nicknameManagerItem[data-nickname-group]");
      let targetIndex = targetItem && targetItem.dataset.nicknameGroup === toGroup
        ? nextGroups[toGroup].findIndex((item) => cacheKey(item) === cacheKey(decodeURIComponent(targetItem.dataset.nickname || "")))
        : -1;
      if (targetIndex < 0) targetIndex = nextGroups[toGroup].length;
      nextGroups[toGroup].splice(targetIndex, 0, moved);
      saveNicknameGroups(nextGroups);
      renderRecentNicknames();
      renderNicknameManager();
    });
  });
}

async function hydrateDjPowerHistorySeriesCache() {
  if (state.djPowerHistorySeriesStore) return state.djPowerHistorySeriesStore;
  if (state.djPowerHistorySeriesStoreHydrating) return state.djPowerHistorySeriesStoreHydrating;
  state.djPowerHistorySeriesStoreHydrating = (async () => {
    const stored = await loadSharedData(DJPOWER_HISTORY_SERIES_CACHE_KEY).catch(() => null);
    if (stored?.entries && typeof stored.entries === "object") {
      state.djPowerHistorySeriesStore = stored;
      return stored;
    }
    const legacyEntries = loadLegacyDjPowerHistorySeriesCache();
    const next = { entries: legacyEntries };
    state.djPowerHistorySeriesStore = next;
    if (Object.keys(legacyEntries).length) await saveSharedData(DJPOWER_HISTORY_SERIES_CACHE_KEY, next);
    appStorageRemoveItem(DJPOWER_HISTORY_SERIES_LEGACY_CACHE_KEY);
    return next;
  })();
  try {
    return await state.djPowerHistorySeriesStoreHydrating;
  } finally {
    state.djPowerHistorySeriesStoreHydrating = null;
  }
}

function saveDjPowerHistorySeriesCache(cacheEntries) {
  const kept = Object.entries(cacheEntries)
    .sort(([, a], [, b]) => Number(b.savedAt || 0) - Number(a.savedAt || 0))
    .slice(0, 16);
  const next = { entries: Object.fromEntries(kept) };
  state.djPowerHistorySeriesStore = next;
  void saveSharedData(DJPOWER_HISTORY_SERIES_CACHE_KEY, next).catch(() => {});
}

function serializeHistorySeries(series) {
  return Object.fromEntries([...series.entries()].map(([button, points]) => [button, points]));
}

function deserializeHistorySeries(serialized, buttons) {
  return new Map(buttons.map((button) => [button, Array.isArray(serialized?.[button]) ? serialized[button] : []]));
}

function getDjPowerHistorySnapshotTime() {
  // The snapshot represents the currently loaded records, so it must follow every saved history event.
  return Date.now();
}

function getCurrentDjPowerByRecordKey(payload = state.payload) {
  const values = new Map();
  for (const record of payload?.records || []) {
    const value = Number(record.djpower);
    const score = Number(record.score);
    if (record.djpower != null && record.djpower !== "" && Number.isFinite(value) && Number.isFinite(score)) {
      values.set(recordKey(record), { score, value });
    }
  }
  return values;
}

function historicalDjPowerValue(entry, score, rawMax, currentDjPowerByRecordKey) {
  const current = currentDjPowerByRecordKey.get(recordKey(entry));
  // A matching current score has an API-provided raw value, which is more exact than the public score formula.
  if (current && Math.abs(current.score - score) < 0.000001) return current.value;
  return djPowerScoreRatio(score) * rawMax;
}

function buildDjPowerHistorySeries(entries, payload = state.payload) {
  const selectedButton = buttonFilter.value;
  const selectedPattern = patternFilter.value;
  const buttons = selectedButton ? [Number(selectedButton)] : BUTTONS;
  const cacheKey = getDjPowerHistorySeriesCacheKey(entries, payload);
  const memoryCached = state.djPowerHistorySeriesCache.get(cacheKey);
  if (memoryCached) return constrainHistorySeries(deserializeHistorySeries(memoryCached, buttons), getHistoryTimeRange());
  const storedCache = state.djPowerHistorySeriesStore?.entries || {};
  const stored = storedCache[cacheKey];
  if (stored?.series) {
    state.djPowerHistorySeriesCache.set(cacheKey, stored.series);
    return constrainHistorySeries(deserializeHistorySeries(stored.series, buttons), getHistoryTimeRange());
  }
  const series = new Map(buttons.map((button) => [button, []]));
  const valuesByButton = new Map(buttons.map((button) => [button, new Map()]));
  const events = [];
  const currentDjPowerByRecordKey = getCurrentDjPowerByRecordKey(payload);

  for (const updateAt of state.djPowerHistoryUpdateTimes) {
    if (Number.isFinite(updateAt)) events.push({ type: "update", time: updateAt });
  }

  for (const entry of entries) {
    const button = Number(entry.button);
    if (!series.has(button) || (selectedPattern && entry.pattern !== selectedPattern)) continue;
    const rawMax = maxDjPowerForPattern(entry.pattern, entry.level);
    if (!Number.isFinite(rawMax)) continue;
    for (const event of entry.history || []) {
      const time = new Date(event.ymdt).getTime();
      const score = Number(event.score);
      const value = historicalDjPowerValue(entry, score, rawMax, currentDjPowerByRecordKey);
      if (Number.isFinite(time) && Number.isFinite(value)) {
        events.push({ type: "score", button, key: entry.id, time, value, entry });
      }
    }
  }
  const historyIdByRecordKey = new Map(entries.map((entry) => [recordKey(entry), entry.id]));
  const snapshotTime = getDjPowerHistorySnapshotTime();
  const snapshotRecords = (payload?.records || []).flatMap((record) => {
    const button = Number(record.button);
    if (!series.has(button) || (selectedPattern && record.pattern !== selectedPattern)) return [];
    const fallbackMax = rawDjPowerMaximum(record);
    const hasRawDjPower = record.djpower !== null && record.djpower !== undefined && record.djpower !== "" && Number.isFinite(Number(record.djpower));
    const rawValue = hasRawDjPower
      ? Number(record.djpower)
      : djPowerScoreRatio(Number(record.score)) * fallbackMax;
    if (!Number.isFinite(rawValue)) return [];
    return [{ button, key: historyIdByRecordKey.get(recordKey(record)) || `current|${recordKey(record)}`, value: rawValue, entry: record }];
  });
  if (snapshotRecords.length) events.push({ type: "snapshot", time: snapshotTime, records: snapshotRecords });
  const eventPriority = { update: 0, score: 1, snapshot: 2 };
  events.sort((a, b) => a.time - b.time || eventPriority[a.type] - eventPriority[b.type]);

  for (const event of events) {
    if (event.type === "score") valuesByButton.get(event.button).set(event.key, event);
    if (event.type === "snapshot") {
      for (const record of event.records) valuesByButton.get(record.button).set(record.key, record);
    }
    const affectedButtons = event.type === "update"
      ? buttons
      : event.type === "snapshot"
        ? [...new Set(event.records.map((record) => record.button))]
        : [event.button];
    for (const button of affectedButtons) {
      if (event.type === "snapshot") {
        const currentRecords = event.records.filter((record) => record.button === button);
        const basic = currentRecords.filter((record) => !isNewTabRecord(record.entry)).map((record) => record.value);
        const newTab = currentRecords.filter((record) => isNewTabRecord(record.entry)).map((record) => record.value);
        const rawSum = [...basic].sort((a, b) => b - a).slice(0, 70)
          .concat([...newTab].sort((a, b) => b - a).slice(0, 30))
          .reduce((total, value) => total + value, 0);
        const multiplier = Number(getDjPowerTop100Scale(button)?.multiplier);
        const sum = rawSum * (Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1);
        const points = series.get(button);
        points.push({ time: event.time, value: sum, current: true });
        continue;
      }
      const values = valuesByButton.get(button);
      if (!values.size) continue;
      const basic = [];
      const newTab = [];
      for (const value of values.values()) {
        (isDjPowerNewAt(value.entry, event.time) ? newTab : basic).push(value.value);
      }
      const rawSum = [...basic].sort((a, b) => b - a).slice(0, 70)
        .concat([...newTab].sort((a, b) => b - a).slice(0, 30))
        .reduce((total, value) => total + value, 0);
      const multiplier = Number(getHistoricalDjPowerTop100Scale(button, event.time)?.multiplier);
      const sum = rawSum * (Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1);
      const points = series.get(button);
      const previous = points[points.length - 1];
      if (!previous || Math.abs(previous.value - sum) > 0.0001) points.push({ time: event.time, value: sum });
    }
  }
  const serialized = serializeHistorySeries(series);
  state.djPowerHistorySeriesCache.set(cacheKey, serialized);
  storedCache[cacheKey] = { savedAt: Date.now(), series: serialized };
  saveDjPowerHistorySeriesCache(storedCache);
  return constrainHistorySeries(series, getHistoryTimeRange());
}

function getHistoryMetric() {
  if (state.historyMetric === "djPower") {
    return { label: "DJPower TOP100", fileName: "djpower-top100", buildSeries: buildDjPowerHistorySeries };
  }
  if (state.historyMetric === "point") {
    return { label: "Rating TOP50", fileName: "point-top50", buildSeries: buildPointHistorySeries };
  }
  if (state.historyMetric === "logPowerLog") {
    return { label: "Top50 LogPower (log scale)", fileName: "logpower-log-scale", buildSeries: buildLogPowerHistorySeries, logScale: true };
  }
  return { label: "Top50 LogPower", fileName: "logpower", buildSeries: buildLogPowerHistorySeries };
}

function mergeAdjacentHistoryPoints(points) {
  const interval = Number(historyMergeIntervalSelect.value) || 0;
  if (interval <= 0 || points.length < 2) return points;
  const merged = [];
  for (const point of points) {
    const previous = merged[merged.length - 1];
    if (previous && !previous.current && !point.current && point.time - previous.time <= interval) {
      merged[merged.length - 1] = point;
    } else {
      merged.push(point);
    }
  }
  return merged;
}

function constrainHistorySeries(series, range) {
  const constrained = new Map();
  for (const [button, points] of series) {
    const visible = range.start === -Infinity && range.end === Infinity
      ? [...points]
      : points.filter((point) => point.time >= range.start && point.time <= range.end);
    if (range.start !== -Infinity) {
      const baseline = points.filter((point) => point.time <= range.start).at(-1);
      if (baseline && !visible.some((point) => point.time === range.start)) visible.unshift({ time: range.start, value: baseline.value });
    }
    const merged = mergeAdjacentHistoryPoints(visible);
    if (range.end !== Infinity) {
      const endpoint = points.filter((point) => point.time <= range.end).at(-1);
      if (endpoint && !merged.some((point) => point.time === range.end)) {
        merged.push({ time: range.end, value: endpoint.value, boundary: true });
      }
    }
    constrained.set(button, merged);
  }
  return constrained;
}

function getHistoryRenderPoints(points, minTime, maxTime) {
  const visible = points.filter((point) => point.time >= minTime && point.time <= maxTime);
  if (!visible.length) return visible;
  const last = visible.at(-1);
  if (last.time >= maxTime) return visible;
  return [...visible, { time: maxTime, value: last.value, boundary: true }];
}

function clampChartHeight(value, fallback) {
  const numeric = Number(value);
  return Math.min(900, Math.max(240, Number.isFinite(numeric) && numeric > 0 ? numeric : fallback));
}

function wireChartHeightControl(control, fallback, renderChartFunction) {
  control.addEventListener("input", () => {
    saveSettings();
    renderChartFunction();
  });
  control.addEventListener("change", () => {
    control.value = String(clampChartHeight(control.value, fallback));
    saveSettings();
    renderChartFunction();
  });
}

function getHistoryChartHeight() {
  return clampChartHeight(historyChartHeightInput.value, 360);
}

function storeHistoryYRange() {
  const metric = historyMetricSelect.value;
  const min = historyYMinInput.value.trim();
  const max = historyYMaxInput.value.trim();
  if (!min && !max) {
    delete state.historyYRanges[metric];
    validateHistoryYRangeControls();
    return;
  }
  state.historyYRanges[metric] = { min, max };
  validateHistoryYRangeControls();
}

function syncHistoryYRangeControls() {
  const range = state.historyYRanges[historyMetricSelect.value] || {};
  historyYMinInput.value = range.min ?? "";
  historyYMaxInput.value = range.max ?? "";
  validateHistoryYRangeControls();
}

function validateHistoryYRangeControls() {
  const min = historyYMinInput.value === "" ? NaN : Number(historyYMinInput.value);
  const max = historyYMaxInput.value === "" ? NaN : Number(historyYMaxInput.value);
  const message = Number.isFinite(min) && Number.isFinite(max) && min >= max
    ? "Y 최솟값은 최댓값보다 작아야 합니다."
    : "";
  historyYMinInput.setCustomValidity(message);
  historyYMaxInput.setCustomValidity(message);
  historyYMinInput.title = message;
  historyYMaxInput.title = message;
}

function getHistoryXAxisTicks(minTime, maxTime) {
  const days = historyXAxisModeSelect.value === "monthly" ? [1] : [1, 11, 21];
  const startDate = new Date(minTime);
  const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
  const ticks = [];
  for (let monthCount = 0; cursor.getTime() <= maxTime && monthCount < 1200; monthCount += 1) {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    for (const day of days) {
      const time = new Date(year, month, day).getTime();
      if (time >= minTime && time <= maxTime) ticks.push(time);
    }
    cursor.setMonth(cursor.getMonth() + 1, 1);
  }
  return ticks;
}

function formatHistoryXAxisDate(time) {
  const date = new Date(time);
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function renderHistoryChart(entries) {
  hideHistoryTooltip();
  const metric = getHistoryMetric();
  const primaryNickname = state.payload?.nickname || getCurrentNickname();
  const datasets = [{
    nickname: primaryNickname,
    series: metric.buildSeries(entries, state.payload),
    compare: false,
  }];
  if (state.historyComparePayload && state.historyCompareEntries.length) {
    datasets.push({
      nickname: state.historyComparePayload.nickname,
      series: metric.buildSeries(state.historyCompareEntries, state.historyComparePayload),
      compare: true,
    });
  }
  const allPoints = datasets.flatMap((dataset) => [...dataset.series.values()].flat());
  const colors = { 4: "#1268b3", 5: "#23845f", 6: "#7b61c9", 8: "#c03535" };
  const compareColors = { 4: "#f07a24", 5: "#d9368b", 6: "#d6a000", 8: "#9b4dca" };
  const width = 1200;
  const height = getHistoryChartHeight();
  setChartHeight(historyLogPowerChart, height);
  const pad = { left: 72, right: 24, top: 24, bottom: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  if (!allPoints.length) {
    historyImageButton.disabled = true;
    historyLogPowerChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${metric.label} history"><rect class="chartBg" width="${width}" height="${height}"></rect><text class="emptyText" x="${width / 2}" y="${height / 2}">수집된 히스토리가 없습니다.</text></svg>`;
    historyLegend.innerHTML = "";
    return;
  }
  historyImageButton.disabled = false;

  const dataMinTime = Math.min(...allPoints.map((point) => point.time));
  const dataMaxTime = Math.max(...allPoints.map((point) => point.time));
  const selectedRange = getHistoryTimeRange();
  const minTime = Number.isFinite(selectedRange.start) ? selectedRange.start : dataMinTime;
  const selectedMaxTime = Number.isFinite(selectedRange.end) ? selectedRange.end : dataMaxTime;
  const maxTime = selectedMaxTime === minTime ? minTime + 86400000 : selectedMaxTime;
  const visiblePoints = allPoints.filter((point) => point.time >= minTime && point.time <= maxTime);
  const yValues = (visiblePoints.length ? visiblePoints : allPoints).map((point) => point.value);
  const logValues = yValues.filter((value) => Number.isFinite(value) && value > 0);
  const baseRange = getHistoryYAxisRange(
    metric.logScale && logValues.length ? logValues : yValues,
    state.historyYRanges[historyMetricSelect.value],
  );
  const smallestPositive = logValues.length ? Math.min(...logValues) : 1;
  const yMin = metric.logScale ? Math.max(smallestPositive * 0.95, Number(baseRange.min) || 0) : baseRange.min;
  const yMax = metric.logScale ? Math.max(yMin * (1 + Number.EPSILON), baseRange.max) : baseRange.max;
  const logYMin = metric.logScale ? Math.log10(yMin) : 0;
  const logYMax = metric.logScale ? Math.log10(yMax) : 1;
  const xFor = (time) => pad.left + ((time - minTime) / (maxTime - minTime)) * plotW;
  const yFor = (value) => {
    if (!metric.logScale) return pad.top + plotH - ((value - yMin) / (yMax - yMin)) * plotH;
    const safeValue = Math.max(yMin, Number(value) || yMin);
    return pad.top + plotH - ((Math.log10(safeValue) - logYMin) / (logYMax - logYMin)) * plotH;
  };

  const yGridDivisions = 9;
  const yGrid = Array.from({ length: yGridDivisions - 1 }, (_, index) => {
    const ratio = (index + 1) / yGridDivisions;
    const value = metric.logScale
      ? 10 ** (logYMin + (logYMax - logYMin) * ratio)
      : yMin + ((yMax - yMin) * ratio);
    const y = yFor(value);
    const tickStep = metric.logScale ? value : (yMax - yMin) / yGridDivisions;
    return `<line class="gridLine" x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}"></line><text class="axisLabel" x="${pad.left - 10}" y="${y + 4}" text-anchor="end">${formatHistoryYAxisTick(value, tickStep)}</text>`;
  }).join("");
  const calendarTicks = getHistoryXAxisTicks(minTime, maxTime)
    .filter((time) => time > minTime && time < maxTime)
    .filter((time) => formatHistoryXAxisDate(time) !== formatHistoryXAxisDate(maxTime));
  const xTicks = [{ time: minTime, endpoint: true }, ...calendarTicks.map((time) => ({ time, endpoint: false })), { time: maxTime, endpoint: true }];
  const pixelsPerTick = xTicks.length > 1 ? plotW / (xTicks.length - 1) : plotW;
  const labelEvery = Math.max(1, Math.ceil(92 / pixelsPerTick));
  const xGrid = xTicks.map(({ time, endpoint }, index) => {
    const x = xFor(time);
    const label = endpoint || index % labelEvery === 0 ? formatHistoryXAxisDate(time) : "";
    return `<line class="gridLine" x1="${x}" y1="${pad.top}" x2="${x}" y2="${pad.top + plotH}"></line>${label ? `<text class="axisLabel" x="${x}" y="${height - 20}" text-anchor="middle">${label}</text>` : ""}`;
  }).join("");
  const lines = datasets.map((dataset) => [...dataset.series.entries()].map(([button, points]) => {
    const renderPoints = getHistoryRenderPoints(points, minTime, maxTime);
    if (!renderPoints.length) return "";
    const color = (dataset.compare ? compareColors : colors)[button];
    const coordinates = historyLineStyleSelect.value === "line"
      ? renderPoints.map((point) => `${xFor(point.time).toFixed(2)},${yFor(point.value).toFixed(2)}`).join(" ")
      : renderPoints.flatMap((point, index) => {
      const current = `${xFor(point.time).toFixed(2)},${yFor(point.value).toFixed(2)}`;
      if (index === 0) return [current];
      const previous = renderPoints[index - 1];
      return [
        `${xFor(point.time).toFixed(2)},${yFor(previous.value).toFixed(2)}`,
        current,
      ];
      }).join(" ");
    return `<polyline class="historyLine${dataset.compare ? " historyCompareLine" : ""}" points="${coordinates}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"></polyline>`;
  }).join("")).join("");
  const lineHits = datasets.map((dataset) => [...dataset.series.entries()].map(([button, points]) => {
    const renderPoints = getHistoryRenderPoints(points, minTime, maxTime);
    return renderPoints.slice(1).map((point, index) => {
      const previous = renderPoints[index];
      const lineStyle = historyLineStyleSelect.value;
      const intervalEnd = { time: point.time, value: lineStyle === "line" ? point.value : previous.value };
      const info = encodeURIComponent(JSON.stringify({ nickname: dataset.nickname, button, from: previous, to: intervalEnd, metric: metric.label }));
      return `<line class="historyLineHit" x1="${xFor(previous.time).toFixed(2)}" y1="${yFor(previous.value).toFixed(2)}" x2="${xFor(point.time).toFixed(2)}" y2="${yFor(intervalEnd.value).toFixed(2)}" data-info="${info}" tabindex="0"></line>`;
    }).join("");
  }).join("")).join("");
  const pointDots = datasets.map((dataset) => [...dataset.series.entries()].map(([button, points]) => points.filter((point) => !point.boundary).map((point) => {
    const color = (dataset.compare ? compareColors : colors)[button];
    const info = encodeURIComponent(JSON.stringify({ nickname: dataset.nickname, button, time: point.time, value: point.value, metric: metric.label, current: point.current === true }));
    const compareStyle = dataset.compare ? ` style="fill:var(--panel);stroke:${color}"` : "";
    return `<circle class="historyPoint${dataset.compare ? " historyComparePoint" : ""}${point.current ? " historyCurrentPoint" : ""}" cx="${xFor(point.time).toFixed(2)}" cy="${yFor(point.value).toFixed(2)}" r="${point.current ? "6" : "4"}" fill="${color}"${compareStyle} tabindex="0" data-button="${button}" data-info="${info}"></circle>`;
  }).join("")).join("")).join("");

  historyLogPowerChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${metric.label} history"><defs><clipPath id="historyPlotClip"><rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"></rect></clipPath></defs><rect class="chartBg" width="${width}" height="${height}"></rect>${yGrid}${xGrid}<g clip-path="url(#historyPlotClip)">${lines}${lineHits}${pointDots}</g><text class="axisTitle" x="16" y="18">${metric.label}</text></svg>`;
  historyLegend.innerHTML = datasets.map((dataset) => [...dataset.series.entries()]
    .filter(([, points]) => points.length)
    .map(([button, points]) => {
      const color = (dataset.compare ? compareColors : colors)[button];
      return `<span><i class="${dataset.compare ? "compare" : ""}" style="--history-color:${color};background:${color}"></i>${escapeHtml(dataset.nickname)} ${button}B ${points[points.length - 1].value.toFixed(2)}</span>`;
    })
    .join("")).join("");
  bindHistoryTooltips();
}

function getHistoryYAxisRange(values, manualRange = {}) {
  const finiteValues = values.filter(Number.isFinite);
  if (!finiteValues.length) return { min: 0, max: 100 };
  const dataMin = Math.min(...finiteValues);
  const dataMax = Math.max(...finiteValues);
  const dataSpan = dataMax - dataMin;
  const reference = Math.max(Math.abs(dataMin), Math.abs(dataMax), 1);
  const lowerPadding = Math.max(dataSpan * 0.04, reference * 0.0025);
  const upperPadding = Math.max(dataSpan * 0.05, reference * 0.003);
  let min = Math.max(0, dataMin - lowerPadding);
  let max = Math.max(min + Number.EPSILON, dataMax + upperPadding);
  const manualMin = manualRange.min === "" || manualRange.min == null ? NaN : Number(manualRange.min);
  const manualMax = manualRange.max === "" || manualRange.max == null ? NaN : Number(manualRange.max);
  if (Number.isFinite(manualMin) && Number.isFinite(manualMax) && manualMin < manualMax) {
    min = manualMin;
    max = manualMax;
  } else if (Number.isFinite(manualMin) && !Number.isFinite(manualMax) && manualMin < max) {
    min = manualMin;
  } else if (Number.isFinite(manualMax) && !Number.isFinite(manualMin) && manualMax > min) {
    max = manualMax;
  }
  return { min, max };
}

function formatHistoryYAxisTick(value, step) {
  const maximumFractionDigits = step >= 10 ? 0 : step >= 1 ? 1 : 2;
  return value.toLocaleString("ko-KR", { maximumFractionDigits });
}

function bindHistoryTooltips() {
  historyLogPowerChart.querySelectorAll(".historyPoint").forEach((point) => {
    point.addEventListener("pointermove", (event) => showHistoryTooltip(event, point.dataset.info));
    point.addEventListener("pointerenter", (event) => showHistoryTooltip(event, point.dataset.info));
    point.addEventListener("focus", (event) => showHistoryTooltip(event, point.dataset.info));
    point.addEventListener("click", (event) => showHistoryTooltip(event, point.dataset.info));
    point.addEventListener("pointerleave", hideHistoryTooltip);
    point.addEventListener("blur", hideHistoryTooltip);
  });
  historyLogPowerChart.querySelectorAll(".historyLineHit").forEach((line) => {
    line.addEventListener("pointermove", (event) => showHistoryLineTooltip(event, line));
    line.addEventListener("pointerenter", (event) => showHistoryLineTooltip(event, line));
    line.addEventListener("focus", (event) => showHistoryLineTooltip(event, line));
    line.addEventListener("pointerleave", hideHistoryTooltip);
    line.addEventListener("blur", hideHistoryTooltip);
  });
}

function showHistoryLineTooltip(event, line) {
  const info = JSON.parse(decodeURIComponent(line.dataset.info || ""));
  let ratio = 0.5;
  const svg = line.ownerSVGElement;
  const matrix = svg?.getScreenCTM();
  if (matrix && event.type !== "focus") {
    const pointer = svg.createSVGPoint();
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    const local = pointer.matrixTransform(matrix.inverse());
    const x1 = Number(line.getAttribute("x1"));
    const y1 = Number(line.getAttribute("y1"));
    const x2 = Number(line.getAttribute("x2"));
    const y2 = Number(line.getAttribute("y2"));
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared > 0) ratio = Math.max(0, Math.min(1, ((local.x - x1) * dx + (local.y - y1) * dy) / lengthSquared));
  }
  const time = info.from.time + (info.to.time - info.from.time) * ratio;
  const value = info.from.value + (info.to.value - info.from.value) * ratio;
  showHistoryTooltip(event, encodeURIComponent(JSON.stringify({ nickname: info.nickname, button: info.button, time, value, metric: info.metric })));
}

function showHistoryTooltip(event, encodedInfo) {
  if (!encodedInfo) return;
  const info = JSON.parse(decodeURIComponent(encodedInfo));
  historyTooltip.innerHTML = `
    <strong>${escapeHtml(info.nickname || state.payload?.nickname || "")} · ${escapeHtml(info.button)}B ${escapeHtml(info.metric || getHistoryMetric().label)}${info.current ? " · 현재" : ""}</strong>
    <span>${escapeHtml(Number(info.value).toFixed(2))}</span>
    <span>${escapeHtml(formatDate(new Date(info.time).toISOString()))}</span>`;
  historyTooltip.hidden = false;
  const x = (event.clientX || window.innerWidth / 2) + 14;
  const y = (event.clientY || window.innerHeight / 2) + 14;
  historyTooltip.style.left = `${Math.max(12, Math.min(x, window.innerWidth - historyTooltip.offsetWidth - 12))}px`;
  historyTooltip.style.top = `${Math.max(12, Math.min(y, window.innerHeight - historyTooltip.offsetHeight - 12))}px`;
}

function hideHistoryTooltip() {
  historyTooltip.hidden = true;
}

async function exportHistoryImage() {
  const svg = historyLogPowerChart.querySelector("svg");
  if (!svg || !state.payload || historyImageButton.disabled) return;
  historyImageButton.disabled = true;
  setBusy(true, "히스토리 이미지 생성 중");
  try {
    hideHistoryTooltip();
    const canvas = await drawHistoryImage(svg);
    const nickname = state.payload.nickname || getCurrentNickname() || "user";
    const safeNickname = nickname.replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-");
    const copied = await saveCanvasImage(canvas, `v-archive-${safeNickname}-${getHistoryMetric().fileName}-history.png`);
    statusText.textContent = `히스토리 이미지를 다운로드했습니다.${copied ? " 클립보드에도 복사했습니다." : ""}`;
  } catch (error) {
    statusText.textContent = `히스토리 이미지 생성 오류: ${error.message || error}`;
  } finally {
    setBusy(false);
    historyImageButton.disabled = false;
  }
}

async function drawHistoryImage(svg) {
  const sourceImage = await loadChartSvgImage(svg);
  const margin = 40;
  const width = 1440;
  const chartWidth = width - margin * 2;
  const viewBox = svg.viewBox.baseVal;
  const sourceWidth = viewBox?.width || 1200;
  const sourceHeight = viewBox?.height || 360;
  const chartHeight = Math.round(chartWidth * sourceHeight / sourceWidth);
  const headerHeight = 112;
  const footerHeight = 78;
  const height = margin + headerHeight + chartHeight + footerHeight + margin;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const nickname = state.payload.nickname || getCurrentNickname();
  const buttonLabel = buttonFilter.value ? `${buttonFilter.value}B` : "전체 버튼";
  const patternLabel = patternFilter.value || "전체 패턴";
  const metric = getHistoryMetric();
  const datasets = [{
    nickname,
    series: metric.buildSeries(state.historyEntries, state.payload),
    compare: false,
  }];
  if (state.historyComparePayload && state.historyCompareEntries.length) {
    datasets.push({
      nickname: state.historyComparePayload.nickname,
      series: metric.buildSeries(state.historyCompareEntries, state.historyComparePayload),
      compare: true,
    });
  }
  const times = datasets.flatMap((dataset) => [...dataset.series.values()].flat().map((point) => point.time)).filter(Number.isFinite);
  const rangeLabel = times.length
    ? `${formatDate(new Date(Math.min(...times)).toISOString())} - ${formatDate(new Date(Math.max(...times)).toISOString())}`
    : "기간 없음";

  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#171a1f";
  ctx.font = "700 30px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(`${nickname} · ${metric.label} History`, margin, margin + 34);
  ctx.fillStyle = "#687282";
  ctx.font = "16px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(`${buttonLabel} · ${patternLabel} · ${rangeLabel}`, margin, margin + 66);
  ctx.textAlign = "right";
  ctx.fillText(`v${document.querySelector('meta[name="v-archive-version"]')?.content || "local"} · ${formatDate(new Date().toISOString())}`, width - margin, margin + 66);
  ctx.textAlign = "left";
  ctx.drawImage(sourceImage, margin, margin + headerHeight, chartWidth, chartHeight);

  const colors = { 4: "#1268b3", 5: "#23845f", 6: "#7b61c9", 8: "#c03535" };
  const compareColors = { 4: "#f07a24", 5: "#d9368b", 6: "#d6a000", 8: "#9b4dca" };
  let legendX = margin;
  const legendY = margin + headerHeight + chartHeight + 42;
  ctx.font = "16px Segoe UI, Malgun Gothic, Arial";
  for (const dataset of datasets) {
    for (const [button, points] of dataset.series) {
      if (!points.length) continue;
      const label = `${dataset.nickname} ${button}B ${points[points.length - 1].value.toFixed(2)}`;
      ctx.strokeStyle = (dataset.compare ? compareColors : colors)[button];
      ctx.lineWidth = 4;
      ctx.setLineDash(dataset.compare ? [8, 6] : []);
      ctx.beginPath();
      ctx.moveTo(legendX, legendY - 6);
      ctx.lineTo(legendX + 24, legendY - 6);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#687282";
      ctx.fillText(label, legendX + 32, legendY);
      legendX += 62 + ctx.measureText(label).width;
    }
  }
  return canvas;
}

function updateCompareControls() {
  compareOnlyEls.forEach((el) => {
    el.hidden = viewSelect.value !== "compare";
  });
  recordsOnlyEls.forEach((el) => {
    el.hidden = viewSelect.value !== "records";
  });
}

function selectView(view) {
  if (!view || viewSelect.value === view) return;
  viewSelect.value = view;
  state.view = view;
  state.sortKey = null;
  saveSettings();
  render();
}

function updateViewNavigation() {
  let activeButton = null;
  viewTabButtons.forEach((button) => {
    const active = button.dataset.view === viewSelect.value;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    if (active) activeButton = button;
  });
  if (!activeButton || activeButton.hidden) return;
  const tabBounds = viewTabs.getBoundingClientRect();
  const activeBounds = activeButton.getBoundingClientRect();
  if (activeBounds.left < tabBounds.left || activeBounds.right > tabBounds.right) {
    activeButton.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}

function updateConditionalTabs() {
  testOnlyEls.forEach((element) => {
    element.hidden = !state.isTestMode;
    element.disabled = !state.isTestMode;
  });

  const unavailable = ["debug", "testNotes", "tags", "growthGuide", "floorMinScore", "hangyRawTags"].includes(viewSelect.value) && !state.isTestMode;
  if (unavailable) {
    viewSelect.value = "chart";
    state.view = "chart";
    saveSettings();
  }
}

function handleViewTabKeydown(event) {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  const available = viewTabButtons.filter((button) => !button.hidden);
  const current = Math.max(0, available.indexOf(document.activeElement));
  let next = current;
  if (event.key === "ArrowLeft") next = (current - 1 + available.length) % available.length;
  if (event.key === "ArrowRight") next = (current + 1) % available.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = available.length - 1;
  event.preventDefault();
  available[next]?.focus();
  available[next]?.click();
}

function updateContextualControls() {
  const view = viewSelect.value;
  const filterViews = new Set(["chart", "compare", "rate", "records", "tags", "history", "achievements", "selfCompare", "floorMinScore", "debug"]);
  const limitViews = new Set(["compare", "rate", "records", "history", "selfCompare", "floorMinScore"]);
  const nameWidthViews = new Set(["compare", "rate", "records", "history", "selfCompare", "floorMinScore"]);
  const showCommonFilters = filterViews.has(view);
  const showButtonOnlyFilter = view === "staleRecommendations";
  rateMetricControl.hidden = view !== "rate";
  buttonFilterControl.hidden = !showCommonFilters && !showButtonOnlyFilter;
  patternFilterControl.hidden = !showCommonFilters;
  searchFilterControl.hidden = !showCommonFilters;
  limitControl.hidden = !limitViews.has(view);
  nameWidthControl.hidden = !nameWidthViews.has(view);
  globalFilters.hidden = !showCommonFilters && !showButtonOnlyFilter && view !== "compare" && view !== "records";
}

function renderSummary() {
  const summary = state.payload.summary || {};
  const sync = state.payload.sync || {};
  const metrics = [
    ["Records", summary.records ?? 0],
    ["Updated", sync.updatedRecords ?? 0],
    ["Since", sync.since || "full"],
    ["Errors", summary.errors ?? 0],
    ["4B", summary.byButton?.["4"]?.records ?? 0],
    ["5B", summary.byButton?.["5"]?.records ?? 0],
    ["6B", summary.byButton?.["6"]?.records ?? 0],
    ["8B", summary.byButton?.["8"]?.records ?? 0],
    ...BUTTONS.map((button) => [`${button}B LogPower Top50`, calculateTop50LogPowerSum(state.payload.records || [], button).toFixed(2)]),
  ];
  summaryEl.innerHTML = metrics
    .map(([label, value]) => `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(formatValue(value))}</strong></div>`)
    .join("");
}

function renderOverview() {
  renderSummary();
  renderOverviewTable(overviewTierTable, "tiers", state.payload.tiers || []);
  renderOverviewTable(overviewDjClassTable, "djClasses", state.payload.djClasses || []);
  const errors = state.payload.errors || [];
  overviewErrorSection.hidden = errors.length === 0;
  if (errors.length) renderOverviewTable(overviewErrorTable, "errors", errors);
  renderCatalogChangeReport();
  void renderDataHealth();
  void renderGrowthDigest();
}

function renderOverviewTable(table, view, sourceRows) {
  const rows = [...sourceRows].sort((a, b) => compare(a.button, b.button));
  const colDefs = columns[view] || [];
  if (!rows.length) {
    table.innerHTML = `<tbody><tr><td class="empty">표시할 데이터가 없습니다.</td></tr></tbody>`;
    return;
  }
  const header = `<thead><tr>${colDefs.map(([, label]) => `<th>${escapeHtml(label)}</th>`).join("")}</tr></thead>`;
  const body = `<tbody>${rows.map((row) => `<tr>${colDefs.map(([key]) => renderCell(row, key)).join("")}</tr>`).join("")}</tbody>`;
  table.innerHTML = header + body;
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${(bytes / (1024 ** index)).toFixed(index ? 1 : 0)} ${units[index]}`;
}

async function readAllCacheStores() {
  const db = await openCacheDb();
  const names = [PROFILE_STORE, HISTORY_STORE, SHARED_DATA_STORE];
  const result = {};
  await Promise.all(names.map((name) => new Promise((resolve, reject) => {
    const request = db.transaction(name, "readonly").objectStore(name).getAll();
    request.onsuccess = () => { result[name] = Array.isArray(request.result) ? request.result : []; resolve(); };
    request.onerror = () => reject(request.error);
  })));
  return result;
}

async function renderDataHealth() {
  if (!dataHealthSummary) return;
  dataHealthStatus.textContent = "로컬 데이터를 계산하고 있습니다.";
  try {
    const stores = await readAllCacheStores();
    const localEntries = Object.keys(localStorage).filter((key) => key.startsWith("vArchive"));
    const localBytes = localEntries.reduce((sum, key) => sum + key.length + (localStorage.getItem(key)?.length || 0), 0) * 2;
    const storeBytes = Object.fromEntries(Object.entries(stores).map(([name, rows]) => [name, new Blob([JSON.stringify(rows)]).size]));
    const historyEvents = stores[HISTORY_STORE].reduce((sum, row) => sum + (row.history?.length || 0), 0);
    const catalog = loadHangySongCatalog();
    const newTab = state.djPowerNewTabValidation;
    const metrics = [
      ["프로필", `${stores[PROFILE_STORE].length}개 · ${formatBytes(storeBytes[PROFILE_STORE])}`],
      ["히스토리", `${historyEvents}건 · ${formatBytes(storeBytes[HISTORY_STORE])}`],
      ["공유 데이터", `${stores[SHARED_DATA_STORE].length}개 · ${formatBytes(storeBytes[SHARED_DATA_STORE])}`],
      ["설정", `${localEntries.length}키 · ${formatBytes(localBytes)}`],
      ["곡 목록", `${catalog?.songs?.length || 0}곡`],
      ["NEW 복원", newTab ? (newTab.matches ? `${newTab.apiCount}곡 · 일치` : `API ${newTab.apiCount} / 복원 ${newTab.reconstructedCount}`) : "미검사"],
      ["DB 스키마", `v${DB_VERSION}`],
      ["계산식", CALCULATION_MODEL_VERSION],
    ];
    dataHealthSummary.innerHTML = metrics.map(([label, value]) => `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
    const mismatch = newTab && !newTab.matches
      ? ` · 누락 ${newTab.missing.map((item) => `${item.title} ${item.name}`).join(", ") || "없음"} · 초과 ${newTab.extra.map((item) => `${item.title} ${item.name}`).join(", ") || "없음"}`
      : "";
    dataHealthStatus.textContent = `마지막 확인 ${new Date().toLocaleString("ko-KR")} · 계정 토큰은 백업 대상이 아닙니다.${mismatch}`;
  } catch (error) {
    dataHealthStatus.textContent = `데이터 상태 확인 실패: ${error.message || error}`;
  }
}

async function refreshDataHealth() {
  dataHealthRefreshButton.disabled = true;
  dataHealthStatus.textContent = "현재 NEW 구성과 복원 데이터를 확인하고 있습니다.";
  try {
    await ensureDjPowerHistoryMetadata();
  } catch (error) {
    dataHealthStatus.textContent = `NEW 복원 확인 실패: ${error.message || error}`;
    return;
  } finally {
    dataHealthRefreshButton.disabled = false;
  }
  await renderDataHealth();
}

async function exportLocalBackup() {
  try {
    const stores = await readAllCacheStores();
    const local = {};
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith("vArchive") || /token|account/i.test(key)) continue;
      local[key] = localStorage.getItem(key);
    }
    const backup = { schema: BACKUP_SCHEMA_VERSION, app: "V-LOG", exportedAt: utcNowIso(), mode: state.isTestMode ? "test" : "public", stores, local };
    const blob = new Blob([JSON.stringify(backup)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `v-log-backup-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    dataHealthStatus.textContent = "분석 데이터와 설정 백업을 저장했습니다.";
  } catch (error) {
    dataHealthStatus.textContent = `백업 실패: ${error.message || error}`;
  }
}

async function importLocalBackup(file) {
  if (!file) return;
  try {
    const backup = JSON.parse(await file.text());
    if (backup?.app !== "V-LOG" || backup.schema !== BACKUP_SCHEMA_VERSION) throw new Error("지원하지 않는 백업 형식입니다.");
    if (!confirm("현재 로컬 분석 데이터와 설정을 백업 내용으로 교체할까요?")) return;
    const db = await openCacheDb();
    for (const name of [PROFILE_STORE, HISTORY_STORE, SHARED_DATA_STORE]) {
      await new Promise((resolve, reject) => {
        const transaction = db.transaction(name, "readwrite");
        const store = transaction.objectStore(name);
        store.clear();
        for (const row of backup.stores?.[name] || []) store.put(row);
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
    }
    for (const [key, value] of Object.entries(backup.local || {})) {
      if (key.startsWith("vArchive") && !/token|account/i.test(key)) localStorage.setItem(key, String(value));
    }
    dataHealthStatus.textContent = "백업을 복원했습니다. 화면을 다시 불러옵니다.";
    setTimeout(() => location.reload(), 500);
  } catch (error) {
    dataHealthStatus.textContent = `복원 실패: ${error.message || error}`;
  } finally {
    localBackupFileInput.value = "";
  }
}

async function renderGrowthDigest() {
  if (!growthDigestSummary || !state.payload) return;
  try {
    const entries = await loadRecordHistories(state.payload.nickname || getCurrentNickname());
    const cutoff = Date.now() - 30 * 86400000;
    const currentByKey = new Map((state.payload.records || []).map((row) => [recordKey(row), row]));
    const rows = entries.flatMap((entry) => {
      const previous = [...(entry.history || [])].filter((event) => new Date(event.ymdt).getTime() <= cutoff).at(-1);
      const current = currentByKey.get(recordKey(entry));
      if (!previous || !current || Number(current.score) <= Number(previous.score)) return [];
      const constant = difficultyConstantForFloor(getFloorLabel(current), current.button);
      const lpGain = (scoreToPoint(Number(current.score)) - scoreToPoint(Number(previous.score))) * constant;
      return [{ ...current, previousScore: previous.score, lpGain }];
    }).sort((a, b) => b.lpGain - a.lpGain);
    growthDigestSummary.innerHTML = [["최근 30일 상승", `${rows.length}패턴`], ["LogPower 증가", rows.reduce((sum, row) => sum + row.lpGain, 0).toFixed(2)], ["가장 큰 상승", rows[0] ? `${rows[0].name} +${rows[0].lpGain.toFixed(2)}` : "-"]]
      .map(([label, value]) => `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
    growthDigestTable.innerHTML = rows.length ? `<thead><tr><th>button</th><th>name</th><th>pattern</th><th>floor</th><th>30일 전</th><th>현재</th><th>LP+</th></tr></thead><tbody>${rows.slice(0, 20).map((row) => `<tr><td>${row.button}B</td><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.pattern)}</td><td>${escapeHtml(getFloorLabel(row))}</td><td>${Number(row.previousScore).toFixed(2)}</td><td>${Number(row.score).toFixed(2)}</td><td>+${row.lpGain.toFixed(2)}</td></tr>`).join("")}</tbody>` : `<tbody><tr><td class="empty">30일 전과 비교할 히스토리가 없습니다.</td></tr></tbody>`;
  } catch (error) {
    growthDigestTable.innerHTML = `<tbody><tr><td class="empty">성장 요약 오류: ${escapeHtml(error.message || error)}</td></tr></tbody>`;
  }
}

function renderCatalogChangeReport() {
  const changes = state.payload?.sync?.catalogChanges || [];
  catalogChangeSummary.innerHTML = `<div class="metric"><span>최근 변경</span><strong>${changes.length}패턴</strong></div>`;
  catalogChangeTable.innerHTML = changes.length ? `<thead><tr><th>button</th><th>title</th><th>pattern</th><th>이전</th><th>현재</th><th>시점</th></tr></thead><tbody>${changes.map((row) => `<tr><td>${escapeHtml(row.button)}B</td><td>${escapeHtml(row.title)}</td><td>${escapeHtml(row.pattern)}</td><td>${escapeHtml(row.before ? `${row.before.level ?? "-"} / ${row.before.floorName ?? "-"}` : "없음")}</td><td>${escapeHtml(row.after ? `${row.after.level ?? "-"} / ${row.after.floorName ?? "-"}` : "삭제")}</td><td>${escapeHtml(formatDate(row.changedAt))}</td></tr>`).join("")}</tbody>` : `<tbody><tr><td class="empty">최근 곡 목록 변경이 없습니다.</td></tr></tbody>`;
}

function renderChart() {
  if (!state.payload || viewSelect.value !== "chart") return;

  const width = Math.max(760, chartEl.clientWidth || 1000);
  const height = clampChartHeight(chartHeightInput.value, 430);
  setChartHeight(chartEl, height);
  const pad = { left: 58, right: 24, top: 22, bottom: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const button = buttonFilter.value;
  const metric = getChartMetric();
  const buttonRecords = filterRows(state.payload.records || []);
  const excludedKeys = getChartExcludedKeys(metric.key);
  chartExclusionResetButton.hidden = excludedKeys.size === 0;
  chartExclusionResetButton.textContent = `제외 초기화 (${excludedKeys.size})`;
  const xRange = configureChartXAxis(metric, buttonRecords);
  if (!xRange) {
    chartEl.innerHTML = `<div class="empty">축 범위를 확인해주세요.</div>`;
    return;
  }

  const groupName = metric.xMode === "maxDjpower" ? "maxDJPower 그룹" : "floor";
  chartTitle.textContent = metric.title;
  chartDescription.textContent = `점은 개별 기록, 선은 ${groupName}별 최고/평균/최저${metric.floorMaxValue ? "/최대치" : ""} ${metric.label}입니다.`;
  chartFloorMaxLegend.hidden = !metric.floorMaxValue;
  chartBelowLegend.hidden = metric.xMode === "maxDjpower";
  const highlightsTop50 = metric.key === "logPower" || metric.key === "point";
  const highlightsDjPower = metric.key === "djpower";
  chartTop50Legend.hidden = !highlightsTop50;
  chartDjBasicLegend.hidden = !highlightsDjPower;
  chartDjNewLegend.hidden = !highlightsDjPower;
  chartMaxLegend.textContent = `${groupName} 최고`;
  chartAvgLegend.textContent = `${groupName} 평균`;
  chartMinLegend.textContent = `${groupName} 최저`;
  chartFloorMaxLegendText.textContent = metric.key === "logPower" && !button
    ? "버튼별 floor 최대치"
    : metric.xMode === "maxDjpower" ? "maxDJPower" : "floor 최대치";
  const scopedRecords = buttonRecords
    .filter((row) => !excludedKeys.has(recordKey(row)))
    .map((row) => {
      const floorLabel = getFloorLabel(row);
      const xLabel = metric.xMode === "maxDjpower" ? djpowerGroupKey(row.maxDjpower) : floorLabel;
      return {
        ...row,
        floorLabel,
        xLabel,
        metricValue: metric.value(row, floorLabel, button || String(row.button)),
        floorMaxValue: metric.floorMaxValue ? metric.floorMaxValue(row, floorLabel, button || String(row.button)) : NaN,
      };
    })
    .filter((row) => xRange.labels.includes(row.xLabel) && Number.isFinite(row.metricValue));
  const top50Keys = highlightsTop50
    ? buildTop50RecordKeys(buttonRecords, (row) => {
      const floorLabel = getFloorLabel(row);
      return metric.value(row, floorLabel, String(row.button));
    })
    : new Set();
  const djPowerHighlightRows = highlightsDjPower ? buildDjPowerTop100Rows(state.payload.records || []) : [];
  const djBasicKeys = new Set(djPowerHighlightRows.filter((row) => row.djPowerGroup === "베이직").map(recordKey));
  const djNewKeys = new Set(djPowerHighlightRows.filter((row) => row.djPowerGroup === "뉴탭").map(recordKey));
  const floorMaxSeries = buildFloorMaxSeries(xRange.labels, scopedRecords, metric, button);
  const yRange = getMetricRange(scopedRecords, metric);
  if (yRange && yMinAutoInput.checked) yMinInput.value = formatAxisValue(yRange.min);
  yMaxInput.value = yRange ? formatAxisValue(yRange.max) : "";
  storeCurrentChartRange();

  if (!yRange) {
    chartEl.innerHTML = `<div class="empty">표시할 기록이 없습니다.</div>`;
    return;
  }

  const records = scopedRecords.filter((row) => row.metricValue >= yRange.min && row.metricValue <= yRange.max);

  const xFor = (label, jitter = 0) => {
    const index = xRange.labels.indexOf(label);
    if (xRange.labels.length === 1) return pad.left + plotW / 2 + jitter * Math.min(48, plotW * 0.1);
    const denominator = Math.max(1, xRange.labels.length - 1);
    return pad.left + ((index + jitter) / denominator) * plotW;
  };
  const yFor = (value) => pad.top + (1 - (value - yRange.min) / (yRange.max - yRange.min)) * plotH;

  const grouped = groupMetricsByFloor(records);
  const minByFloor = buildMinByFloor(scopedRecords);
  const averagePoints = buildSeriesPoints(xRange.labels, grouped, xFor, yFor, "avg");
  const maxPoints = buildSeriesPoints(xRange.labels, grouped, xFor, yFor, "max");
  const minPoints = buildSeriesPoints(xRange.labels, grouped, xFor, yFor, "min");
  const floorMaxLines = [...floorMaxSeries.entries()].map(([seriesButton, values]) => {
    const points = buildFloorMaxSeriesPoints(xRange.labels, values, xFor, yFor);
    if (!points) return "";
    const buttonClass = seriesButton ? ` floorMaxButton${seriesButton}` : "";
    const label = seriesButton ? `${seriesButton}B floor 최대치` : metric.xMode === "maxDjpower" ? "maxDJPower" : "floor 최대치";
    return `<polyline class="floorMaxLine${buttonClass}" points="${points}"><title>${escapeHtml(label)}</title></polyline>`;
  }).join("");
  const grid = buildGrid(xRange, yRange, pad, plotW, plotH, xFor, yFor);
  const packedOffsets = buildPackedChartOffsets(records, {
    labelOf: (row) => row.xLabel,
    yOf: (row) => yFor(row.metricValue),
    plotWidth: plotW,
    labelCount: xRange.labels.length,
  });
  const highlightedRows = records.filter((row) => top50Keys.has(recordKey(row)) || djBasicKeys.has(recordKey(row)) || djNewKeys.has(recordKey(row)));
  const highlightMinimum = highlightedRows.length
    ? Math.min(...highlightedRows.map((row) => row.metricValue).filter(Number.isFinite))
    : NaN;
  const highlightMinimumLine = Number.isFinite(highlightMinimum)
    ? `<line class="highlightMinimumLine" x1="${pad.left}" y1="${yFor(highlightMinimum).toFixed(2)}" x2="${(pad.left + plotW).toFixed(2)}" y2="${yFor(highlightMinimum).toFixed(2)}"><title>selected minimum ${escapeHtml(formatChartMetric(highlightMinimum, metric.key))}</title></line>`
    : "";
  const dots = records.map((row) => {
    const packed = packedOffsets.get(recordKey(row)) || { x: 0, y: 0, scale: 1 };
    const cx = clampChartDotX(xFor(row.xLabel, packed.x), pad.left, plotW).toFixed(2);
    const cy = Math.min(pad.top + plotH - CHART_DOT_EDGE_INSET, Math.max(pad.top + CHART_DOT_EDGE_INSET, yFor(row.metricValue) + packed.y)).toFixed(2);
    const isBelowNextFloorMin = metric.xMode !== "maxDjpower" && belowNextFloorMin(row, minByFloor);
    const isTop50 = top50Keys.has(recordKey(row));
    const isDjBasic = djBasicKeys.has(recordKey(row));
    const isDjNew = djNewKeys.has(recordKey(row));
    const className = [
      "chartDot",
      isTop50 ? "top50Dot" : "",
      isDjBasic ? "djBasicDot" : "",
      isDjNew ? "djNewDot" : "",
      row.maxCombo === true ? "comboDot" : "",
      isBelowNextFloorMin ? "belowNextDot" : "",
    ].filter(Boolean).join(" ");
    const info = encodeURIComponent(JSON.stringify({
      name: row.name || "",
      pattern: row.pattern || "",
      level: row.level ?? "",
      floor: row.floorLabel,
      metricKey: metric.key,
      metricLabel: metric.label,
      metricValue: row.metricValue,
      score: Number(row.score),
      logPower: scoreToPoint(Number(row.score)) * difficultyConstantForFloor(row.floorLabel, row.button),
      rating: row.rating ?? "",
      djpower: row.djpower ?? "",
      maxDjpower: row.maxDjpower ?? "",
      maxCombo: row.maxCombo === true,
      top50: isTop50,
      djPowerGroup: isDjBasic ? "베이직 TOP70" : isDjNew ? "뉴탭 TOP30" : "",
      belowNextFloorMin: isBelowNextFloorMin,
      updatedAt: row.updatedAt || "",
      key: recordKey(row),
    }));
    const radius = (row.maxCombo === true ? 4.8 : 3.9) * (packed.scale || 1);
    return `<circle class="${className}" cx="${cx}" cy="${cy}" r="${radius.toFixed(2)}" data-info="${info}" tabindex="0"></circle>`;
  }).join("");

  chartEl.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(metric.title)} scatter chart">
      <defs><clipPath id="chartPlotClip"><rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"></rect></clipPath></defs>
      <rect class="chartBg" x="0" y="0" width="${width}" height="${height}"></rect>
      ${grid}
      <g clip-path="url(#chartPlotClip)">
        ${floorMaxLines}
        ${maxPoints ? `<polyline class="maxLine" points="${maxPoints}"></polyline>` : ""}
        ${averagePoints ? `<polyline class="avgLine" points="${averagePoints}"></polyline>` : ""}
        ${minPoints ? `<polyline class="minLine" points="${minPoints}"></polyline>` : ""}
        ${highlightMinimumLine}
        ${dots}
      </g>
      <text class="axisTitle" x="16" y="18">${escapeHtml(metric.label)}</text>
      <text class="axisTitle" x="${width - 170}" y="${height - 16}">${escapeHtml(xRange.axisTitle)}</text>
      ${records.length ? "" : `<text class="emptyText" x="${width / 2}" y="${height / 2}">표시할 기록이 없습니다.</text>`}
    </svg>`;
  bindChartTooltips();
}

function bindChartTooltips() {
  chartEl.querySelectorAll(".chartDot").forEach((dot) => {
    dot.addEventListener("mousemove", (event) => showTooltip(event, dot.dataset.info));
    dot.addEventListener("mouseenter", (event) => showTooltip(event, dot.dataset.info));
    dot.addEventListener("focus", (event) => showTooltip(event, dot.dataset.info));
    dot.addEventListener("mouseleave", hideTooltip);
    dot.addEventListener("blur", hideTooltip);
    dot.addEventListener("click", () => {
      const info = JSON.parse(decodeURIComponent(dot.dataset.info || "{}"));
      if (info.key && info.metricKey) excludeChartPoint(info.metricKey, info.key);
    });
  });
}

function chartExclusionScope(metricKey) {
  const nickname = state.payload?.nickname || getCurrentNickname();
  return [
    cacheKey(nickname),
    metricKey,
    buttonFilter.value || "all",
    patternFilter.value || "all",
  ].join("|");
}

function getChartExcludedKeys(metricKey) {
  return new Set(state.chartExcludedByScope[chartExclusionScope(metricKey)] || []);
}

function excludeChartPoint(metricKey, key) {
  const scope = chartExclusionScope(metricKey);
  const keys = getChartExcludedKeys(metricKey);
  keys.add(key);
  state.chartExcludedByScope[scope] = [...keys];
  hideTooltip();
  saveSettings();
  renderChart();
}

function showTooltip(event, encodedInfo) {
  if (!encodedInfo) return;
  const info = JSON.parse(decodeURIComponent(encodedInfo));
  const scoreDetails = info.metricKey === "score"
    ? `<span>logPower ${escapeHtml(formatChartMetric(info.logPower, "logPower"))}</span>`
    : `<span>score ${escapeHtml(formatChartMetric(info.score, "score"))} · logPower ${escapeHtml(formatChartMetric(info.logPower, "logPower"))}</span>`;
  chartTooltip.innerHTML = `
    <strong>${escapeHtml(info.name)}</strong>
    <span>${escapeHtml(info.pattern)} · Lv.${escapeHtml(info.level)} · floor ${escapeHtml(info.floor)}</span>
    <span>${escapeHtml(info.metricLabel)} ${escapeHtml(formatChartMetric(info.metricValue, info.metricKey))}${info.top50 ? " · TOP50" : ""}${info.djPowerGroup ? ` · ${escapeHtml(info.djPowerGroup)}` : ""}${info.maxCombo ? " · MAX COMBO" : ""}${info.belowNextFloorMin ? " · 상위 floor 최저 미만" : ""}</span>
    ${scoreDetails}
    <span>point ${escapeHtml(formatValue(info.rating, "rating"))} · djpower ${escapeHtml(formatValue(info.djpower, "djpower"))} · maxDJPower ${escapeHtml(formatValue(info.maxDjpower, "djpower"))}</span>
    <span>${escapeHtml(formatDate(info.updatedAt))}</span>`;
  chartTooltip.hidden = false;
  const x = event.clientX + 14;
  const y = event.clientY + 14;
  chartTooltip.style.left = `${Math.min(x, window.innerWidth - chartTooltip.offsetWidth - 12)}px`;
  chartTooltip.style.top = `${Math.min(y, window.innerHeight - chartTooltip.offsetHeight - 12)}px`;
}

function hideTooltip() {
  chartTooltip.hidden = true;
}

async function exportChartImage() {
  const svg = chartEl.querySelector("svg");
  if (!svg || !state.payload) return;
  chartImageButton.disabled = true;
  setBusy(true, "산포도 이미지 생성 중");
  try {
    const canvas = await drawChartImage(svg);
    const nickname = state.payload.nickname || getCurrentNickname() || "user";
    const metric = chartMetricSelect.value;
    const safeNickname = nickname.replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-");
    const buttonName = buttonFilter.value ? `${buttonFilter.value}B` : "all-buttons";
    const copied = await saveCanvasImage(canvas, `v-archive-${safeNickname}-${buttonName}-${metric}.png`);
    statusText.textContent = `산포도 이미지를 다운로드했습니다.${copied ? " 클립보드에도 복사했습니다." : ""}`;
  } catch (error) {
    statusText.textContent = `산포도 이미지 생성 오류: ${error.message}`;
  } finally {
    setBusy(false);
    chartImageButton.disabled = false;
  }
}

async function drawChartImage(svg) {
  const sourceImage = await loadChartSvgImage(svg);
  const margin = 40;
  const width = 1440;
  const chartWidth = width - margin * 2;
  const viewBox = svg.viewBox.baseVal;
  const sourceWidth = viewBox?.width || 1000;
  const sourceHeight = viewBox?.height || 430;
  const chartHeight = Math.round(chartWidth * sourceHeight / sourceWidth);
  const headerHeight = 116;
  const footerHeight = 92;
  const height = margin + headerHeight + chartHeight + footerHeight + margin;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const metric = getChartMetric();
  const nickname = state.payload.nickname || getCurrentNickname();

  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#171a1f";
  ctx.font = "700 30px Segoe UI, Malgun Gothic, Arial";
  const buttonName = buttonFilter.value ? `${buttonFilter.value}B` : "전체 버튼";
  ctx.fillText(`${nickname} · ${metric.title} · ${buttonName}`, margin, margin + 34);
  ctx.fillStyle = "#687282";
  ctx.font = "16px Segoe UI, Malgun Gothic, Arial";
  const yMinMode = yMinAutoInput.checked ? "자동" : "수동";
  const yMaxMode = metric.fixedMax ? "고정" : yMaxAutoInput.checked ? "자동" : "수동";
  const xName = metric.xMode === "maxDjpower" ? "DJ group" : "floor";
  const xStart = xMinSelect.selectedOptions[0]?.textContent || xMinSelect.value;
  const xEnd = xMaxSelect.selectedOptions[0]?.textContent || xMaxSelect.value;
  ctx.fillText(`${xName} ${xStart} - ${xEnd}  |  Y ${yMinInput.value} - ${yMaxInput.value}  |  최소 ${yMinMode} · 최대 ${yMaxMode}`, margin, margin + 66);
  const version = document.querySelector('meta[name="v-archive-version"]')?.content || "local";
  ctx.textAlign = "right";
  ctx.fillText(`v${version} · ${formatDate(new Date().toISOString())}`, width - margin, margin + 66);
  ctx.textAlign = "left";

  ctx.drawImage(sourceImage, margin, margin + headerHeight, chartWidth, chartHeight);
  drawChartImageLegend(ctx, margin, margin + headerHeight + chartHeight + 38, metric);
  return canvas;
}

function loadChartSvgImage(svg) {
  const clone = svg.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
  style.textContent = `
    .chartBg{fill:#fff;stroke:#d9dee7}.gridLine{stroke:#e3e7ee;stroke-width:1}.axisLine{stroke:#9aa4b2;stroke-width:1.2}
    .tickLabel,.axisLabel{fill:#687282;font:12px Segoe UI,Malgun Gothic,Arial}.axisTitle{fill:#394150;font:13px Segoe UI,Malgun Gothic,Arial}
    .avgLine,.maxLine,.minLine,.floorMaxLine{fill:none;stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}
    .avgLine{stroke:#c03535}.maxLine{stroke:#23845f}.minLine{stroke:#7b61c9}.floorMaxLine{stroke:#1268b3;stroke-dasharray:7 5}
    .floorMaxButton4{stroke:#1268b3}.floorMaxButton5{stroke:#23845f}.floorMaxButton6{stroke:#7b61c9}.floorMaxButton8{stroke:#c07b24}
    .chartDot{fill:rgba(18,104,179,.58);stroke:rgba(18,104,179,.88);stroke-width:1}.top50Dot,.djBasicDot{fill:#f0a83a;stroke:#8a5300}.djNewDot{fill:#8d63c7;stroke:#583884}
    .comboDot{fill:#4eeeaf;stroke:#159b72}.belowNextDot{fill:#e03b3b;stroke:#9f1f1f}
    .top50Dot.comboDot{fill:#4eeeaf;stroke:#d08a18;stroke-width:2.2}.top50Dot.belowNextDot{fill:#e03b3b;stroke:#f0a83a;stroke-width:2.2}.historyPoint{stroke:#303844;stroke-width:2}.historyCurrentPoint{stroke-width:3.5}
    .compareMinePoint{fill:rgba(23,63,103,.72);stroke:#0b2942}.compareOtherPoint{fill:rgba(192,53,53,.58);stroke:#8f2929}
    .compareTiePoint{fill:rgba(104,114,130,.58);stroke:#4d5664}.compareEqual{stroke:#687282;stroke-width:1.6;stroke-dasharray:7 5}
    .compareFloorTrend{fill:none;stroke:#b36c00;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
    .compareFloorMidpoint{fill:#fff;stroke:#b36c00;stroke-width:2}
    .compareVectorBoundary{fill:rgba(18,104,179,.025);stroke:#9aa4b2;stroke-width:1.4}.compareVectorMineAxis{stroke:#23845f;stroke-width:2.4}
    .compareVectorOtherAxis{stroke:#c03535;stroke-width:2.4}.compareVectorLabel{fill:#687282;font:12px Segoe UI,Malgun Gothic,Arial}
    .emptyText{fill:#687282;font:14px Segoe UI,Malgun Gothic,Arial;text-anchor:middle}`;
  clone.insertBefore(style, clone.firstChild);
  const blob = new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("그래프를 이미지로 변환할 수 없습니다."));
    };
    image.src = url;
  });
}

function drawChartImageLegend(ctx, x, y, metric) {
  const groupName = metric.xMode === "maxDjpower" ? "그룹" : "floor";
  const entries = [
    ["dot", "#1268b3", "기록"],
  ];
  if (metric.key === "logPower" || metric.key === "point") entries.push(["dot", "#f0a83a", "버튼별 TOP50"]);
  if (metric.key === "djpower") entries.push(["dot", "#f0a83a", "베이직 TOP70"], ["dot", "#8d63c7", "뉴탭 TOP30"]);
  entries.push(["dot", "#4eeeaf", "MAX COMBO"]);
  if (metric.xMode !== "maxDjpower") entries.push(["dot", "#e03b3b", "상위 floor 최저 미만"]);
  entries.push(
    ["line", "#23845f", `${groupName} 최고`], ["line", "#c03535", `${groupName} 평균`], ["line", "#7b61c9", `${groupName} 최저`],
  );
  if (metric.floorMaxValue) {
    if (metric.key === "logPower" && !buttonFilter.value) {
      entries.push(
        ["dash", "#1268b3", "4B floor 최대치"],
        ["dash", "#23845f", "5B floor 최대치"],
        ["dash", "#7b61c9", "6B floor 최대치"],
        ["dash", "#c07b24", "8B floor 최대치"],
      );
    } else {
      entries.push(["dash", "#1268b3", metric.xMode === "maxDjpower" ? "maxDJPower" : "floor 최대치"]);
    }
  }
  ctx.font = "15px Segoe UI, Malgun Gothic, Arial";
  ctx.fillStyle = "#687282";
  for (const [kind, color, label] of entries) {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    if (kind === "dot") {
      ctx.beginPath();
      ctx.arc(x + 6, y - 5, 5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.setLineDash(kind === "dash" ? [7, 5] : []);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, y - 5);
      ctx.lineTo(x + 24, y - 5);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = "#687282";
    ctx.fillText(label, x + 32, y);
    x += 52 + ctx.measureText(label).width;
  }
}

function configureChartXAxis(metric, records) {
  const mode = metric.xMode || "floor";
  const groups = mode === "maxDjpower"
    ? buildDjpowerGroups(records)
    : floorLabels.map((label) => ({ key: label, label }));
  if (!groups.length) return null;

  const saved = state.chartXRangeByMode[mode] || {};
  const currentMode = xMinSelect.dataset.mode;
  const currentMin = currentMode === mode ? xMinSelect.value : saved.min;
  const currentMax = currentMode === mode ? xMaxSelect.value : saved.max;
  const options = groups.map((group) => `<option value="${escapeHtml(group.key)}">${escapeHtml(group.label)}</option>`).join("");
  xMinSelect.innerHTML = options;
  xMaxSelect.innerHTML = options;
  xMinSelect.dataset.mode = mode;
  xMaxSelect.dataset.mode = mode;
  const groupKeys = groups.map((group) => group.key);
  xMinSelect.value = groupKeys.includes(currentMin) ? currentMin : groups[0].key;
  xMaxSelect.value = groupKeys.includes(currentMax) ? currentMax : groups.at(-1).key;
  state.chartXMode = mode;
  xMinLabel.textContent = mode === "maxDjpower" ? "DJ 그룹 시작" : "Floor 시작";
  xMaxLabel.textContent = mode === "maxDjpower" ? "DJ 그룹 끝" : "Floor 끝";

  const keys = groupKeys;
  let start = keys.indexOf(xMinSelect.value);
  let end = keys.indexOf(xMaxSelect.value);
  if (mode === "maxDjpower" && start > end) {
    [xMinSelect.value, xMaxSelect.value] = [xMaxSelect.value, xMinSelect.value];
    [start, end] = [end, start];
  }
  if (start < 0 || end < 0 || start > end) return null;
  state.chartXRangeByMode[mode] = { min: xMinSelect.value, max: xMaxSelect.value };
  return {
    mode,
    labels: keys.slice(start, end + 1),
    displayLabels: new Map(groups.map((group) => [group.key, group.axisLabel || group.label])),
    axisTitle: mode === "maxDjpower" ? "maxDJPower group" : "floorName (n.m)",
  };
}

function buildDjpowerGroups(records) {
  const groups = new Map();
  for (const row of records) {
    const maxDjpower = Number(row.maxDjpower);
    if (!Number.isFinite(maxDjpower)) continue;
    const key = djpowerGroupKey(maxDjpower);
    if (!groups.has(key)) groups.set(key, { key, maxDjpower, categories: new Map(), rank: Infinity });
    const group = groups.get(key);
    const category = djpowerCategory(row);
    if (category) {
      group.categories.set(category.label, category.rank);
      group.rank = Math.min(group.rank, category.rank);
    }
  }
  return [...groups.values()]
    .sort((a, b) => b.rank - a.rank || a.maxDjpower - b.maxDjpower)
    .map((group) => {
      const labels = [...group.categories.entries()]
        .sort((a, b) => a[1] - b[1] || Number(b[0].startsWith("SC")) - Number(a[0].startsWith("SC")))
        .map(([label]) => label);
      const categoryLabel = djpowerRankLabel(group.rank) || labels.join(" = ") || formatAxisValue(group.maxDjpower);
      return {
        key: group.key,
        label: `${categoryLabel} (${formatAxisValue(group.maxDjpower)})`,
        axisLabel: categoryLabel,
      };
    });
}

function djpowerCategory(row) {
  const level = Number.parseInt(row.level, 10);
  if (!Number.isFinite(level) || level < 1 || level > 15) return null;
  const isSc = String(row.pattern || "").toUpperCase() === "SC";
  if (isSc) return { label: `SC${level}`, rank: 15 - level };
  const rank = level >= 12 ? 37 - level * 2 : 26 - level;
  return { label: `non-SC${level}`, rank };
}

function djpowerRankLabel(rank) {
  if (!Number.isFinite(rank) || rank < 0 || rank > 25) return "";
  if (rank === 7) return "SC8 = non-SC15";
  if (rank === 9) return "SC6 = non-SC14";
  if (rank === 11) return "SC4 = non-SC13";
  if (rank === 13) return "SC2 = non-SC12";
  if (rank <= 14) return `SC${15 - rank}`;
  return `non-SC${26 - rank}`;
}

function djpowerGroupKey(value) {
  const number = Number(value);
  return Number.isFinite(number) ? String(Number(number.toFixed(6))) : "";
}

function getChartMetric() {
  const key = chartMetricSelect.value;
  if (key === "scorePoint") {
    return {
      key,
      label: "scorePoint",
      title: "Floor × scorePoint",
      value: (row) => scoreToPoint(Number(row.score)),
      floorMaxValue: () => 10,
      floorMaxForFloor: () => 10,
      fixedMax: 10,
    };
  }
  if (key === "logPower") {
    return {
      key,
      label: "logPower",
      title: "Floor × LogPower",
      value: (row, floorLabel, button) => scoreToPoint(Number(row.score)) * difficultyConstantForFloor(floorLabel, button),
      floorMaxValue: (row, floorLabel, button) => 10 * difficultyConstantForFloor(floorLabel, button),
      floorMaxForFloor: (floorLabel, button) => 10 * difficultyConstantForFloor(floorLabel, button),
    };
  }
  if (key === "point") {
    return {
      key,
      label: "Point",
      title: "Floor × Point",
      value: (row) => row.rating === null || row.rating === undefined || row.rating === "" ? NaN : Number(row.rating),
      floorMaxValue: (row) => row.maxRating === null || row.maxRating === undefined || row.maxRating === "" ? NaN : Number(row.maxRating),
    };
  }
  if (key === "djpower") {
    return {
      key,
      label: "DJPower",
      title: "MaxDJPower × DJPower",
      xMode: "maxDjpower",
      value: (row) => row.djpower === null || row.djpower === undefined || row.djpower === "" ? NaN : Number(row.djpower),
      floorMaxValue: (row) => row.maxDjpower === null || row.maxDjpower === undefined || row.maxDjpower === "" ? NaN : Number(row.maxDjpower),
    };
  }
  return { key: "score", label: "Score", title: "Floor × Score", value: (row) => Number(row.score), fixedMax: 100 };
}

function getMetricRange(records, metric) {
  const values = records.map((row) => row.metricValue).filter(Number.isFinite);
  if (!values.length) return null;
  const dataMin = Math.min(...values);
  const dataMax = Math.max(...values);
  const dataSpan = Math.max(dataMax - dataMin, Math.abs(dataMax) * 0.01, 0.1);
  const rangePadding = Math.max(dataSpan * 0.02, 0.01);
  const autoMin = metric.fixedMax && dataMin >= metric.fixedMax
    ? metric.fixedMax - 0.5
    : Math.max(0, dataMin - rangePadding);
  const manualMin = Number(yMinInput.value);
  const min = yMinAutoInput.checked || !Number.isFinite(manualMin) ? autoMin : manualMin;
  if (metric.fixedMax) {
    if (min >= metric.fixedMax) return { min: metric.fixedMax - 0.5, max: metric.fixedMax };
    return { min, max: metric.fixedMax };
  }
  const step = niceStep(dataSpan / 5);
  const autoMax = dataMax + rangePadding;
  const manualMax = Number(yMaxInput.value);
  const useAutoMax = yMaxAutoInput.checked || !Number.isFinite(manualMax);
  const requestedMax = useAutoMax ? autoMax : manualMax;
  if (requestedMax > min) return { min, max: requestedMax };
  return useAutoMax ? { min: min - step, max: requestedMax } : { min, max: min + step };
}

function buildFloorMaxByFloor(labels, records, metric, button) {
  const values = new Map();
  if (!metric.floorMaxValue) return values;
  if (metric.floorMaxForFloor && button) {
    for (const label of labels) {
      const value = metric.floorMaxForFloor(label, button);
      if (Number.isFinite(value)) values.set(label, value);
    }
    return values;
  }
  for (const row of records) {
    if (!Number.isFinite(row.floorMaxValue)) continue;
    const current = values.get(row.xLabel);
    if (current === undefined || row.floorMaxValue > current) values.set(row.xLabel, row.floorMaxValue);
  }
  return values;
}

function buildFloorMaxSeries(labels, records, metric, button) {
  const series = new Map();
  if (!metric.floorMaxValue) return series;
  if (metric.key === "logPower" && metric.floorMaxForFloor) {
    const buttons = button ? [Number(button)] : BUTTONS;
    for (const seriesButton of buttons) {
      const values = new Map();
      for (const label of labels) {
        const value = metric.floorMaxForFloor(label, seriesButton);
        if (Number.isFinite(value)) values.set(label, value);
      }
      series.set(String(seriesButton), values);
    }
    return series;
  }
  series.set("", buildFloorMaxByFloor(labels, records, metric, button));
  return series;
}

function buildFloorMaxSeriesPoints(labels, floorMaxByFloor, xFor, yFor) {
  return labels
    .filter((label) => floorMaxByFloor.has(label))
    .map((label) => `${xFor(label).toFixed(2)},${yFor(floorMaxByFloor.get(label)).toFixed(2)}`)
    .join(" ");
}

function formatChartMetric(value, key) {
  if (!Number.isFinite(Number(value))) return "";
  if (key === "score") return Number(value).toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  return Number(value).toFixed(2);
}

function buildTop50RecordKeys(records, valueFor) {
  const byButton = new Map();
  for (const record of records) {
    const value = Number(valueFor(record));
    if (!Number.isFinite(value)) continue;
    const button = String(record.button ?? "");
    if (!byButton.has(button)) byButton.set(button, []);
    byButton.get(button).push({ key: recordKey(record), value });
  }
  const keys = new Set();
  for (const rows of byButton.values()) {
    rows.sort((a, b) => b.value - a.value || a.key.localeCompare(b.key));
    for (const row of rows.slice(0, 50)) keys.add(row.key);
  }
  return keys;
}

function formatAxisValue(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
}

function buildGrid(xRange, yRange, pad, plotW, plotH, xFor, yFor) {
  const labels = xRange.labels;
  const yStep = niceStep((yRange.max - yRange.min) / 5);
  const yStart = Math.ceil(yRange.min / yStep) * yStep;
  const yLines = [];
  for (let y = yStart; y <= yRange.max + 0.0001; y += yStep) {
    const py = yFor(y).toFixed(2);
    yLines.push(`<line class="gridLine" x1="${pad.left}" x2="${pad.left + plotW}" y1="${py}" y2="${py}"></line>`);
    yLines.push(`<text class="tickLabel" x="18" y="${Number(py) + 4}">${formatTick(y)}</text>`);
  }

  const tickLabels = xRange.mode === "maxDjpower"
    ? labels.filter((label, index) => index % Math.max(1, Math.ceil(labels.length / 16)) === 0 || index === labels.length - 1)
    : labels.filter((label) => label.endsWith(".2"));
  const xLines = tickLabels
    .map((label) => {
      const px = xFor(label).toFixed(2);
      const text = xRange.mode === "maxDjpower" ? xRange.displayLabels.get(label) : label.split(".")[0];
      return `<line class="gridLine" x1="${px}" x2="${px}" y1="${pad.top}" y2="${pad.top + plotH}"></line>
        <text class="tickLabel" x="${Number(px) - 8}" y="${pad.top + plotH + 26}" transform="rotate(-40 ${Number(px) - 8} ${pad.top + plotH + 26})">${escapeHtml(text)}</text>`;
    })
    .join("");

  return `
    ${yLines.join("")}
    ${xLines}
    <line class="axisLine" x1="${pad.left}" x2="${pad.left}" y1="${pad.top}" y2="${pad.top + plotH}"></line>
    <line class="axisLine" x1="${pad.left}" x2="${pad.left + plotW}" y1="${pad.top + plotH}" y2="${pad.top + plotH}"></line>`;
}

function niceStep(value) {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const scaled = value / power;
  if (scaled <= 1) return power;
  if (scaled <= 2) return 2 * power;
  if (scaled <= 5) return 5 * power;
  return 10 * power;
}

function formatTick(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function groupMetricsByFloor(records) {
  const grouped = new Map();
  for (const row of records) {
    if (!grouped.has(row.xLabel)) grouped.set(row.xLabel, []);
    grouped.get(row.xLabel).push(row.metricValue);
  }
  return grouped;
}

function buildMinByFloor(records) {
  const minByFloor = new Map();
  for (const row of records) {
    if (!row.floorLabel || !Number.isFinite(row.metricValue)) continue;
    const current = minByFloor.get(row.floorLabel);
    if (current === undefined || row.metricValue < current) minByFloor.set(row.floorLabel, row.metricValue);
  }
  return minByFloor;
}

function belowNextFloorMin(row, minByFloor) {
  const index = floorLabels.indexOf(row.floorLabel);
  if (index < 0 || index >= floorLabels.length - 1) return false;
  const nextMin = minByFloor.get(floorLabels[index + 1]);
  return Number.isFinite(nextMin) && row.metricValue < nextMin;
}

function buildSeriesPoints(labels, grouped, xFor, yFor, kind) {
  return labels
    .filter((label) => grouped.has(label))
    .map((label) => {
      const values = grouped.get(label);
      let score;
      if (kind === "max") score = Math.max(...values);
      else if (kind === "min") score = Math.min(...values);
      else score = values.reduce((sum, value) => sum + value, 0) / values.length;
      return `${xFor(label).toFixed(2)},${yFor(score).toFixed(2)}`;
    })
    .join(" ");
}

function getFloorLabel(row) {
  const name = String(row.floorName || "").trim();
  if (/^\d{1,2}\.[1-3]$/.test(name)) return name;
  const floor = String(row.floor || "").replace(/\D/g, "");
  if (floor.length >= 2) return `${Number(floor.slice(0, -1))}.${floor.slice(-1)}`;
  return "";
}

function stableJitter(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return (hash % 1000) / 1000 - 0.5;
}

function buildPackedChartOffsets(rows, { labelOf, yOf, plotWidth, labelCount }) {
  const denominator = Math.max(1, labelCount - 1);
  const offsets = new Map();
  const groups = new Map();
  for (const row of rows) {
    const label = labelOf(row);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(row);
  }
  for (const group of groups.values()) {
    const ordered = group.slice().sort((a, b) => yOf(a) - yOf(b) || compare(recordKey(a), recordKey(b)));
    const hitHeight = 6;
    const spacing = 6;
    const halfTick = Math.max(1, plotWidth / denominator / 2 - 1);
    const splitByHead = (items, verticalHit) => {
      const chunks = [];
      let chunk = [];
      let headY = NaN;
      for (const row of items) {
        const y = yOf(row);
        if (chunk.length && y - headY >= verticalHit) {
          chunks.push(chunk);
          chunk = [];
        }
        if (!chunk.length) headY = y;
        chunk.push(row);
      }
      if (chunk.length) chunks.push(chunk);
      return chunks;
    };
    const splitDenseGroup = (items) => {
      if (items.length < 2) return [{ items, verticalScale: 1 }];
      const requestedHalfWidth = (items.length - 1) * spacing / 2;
      const requiredScale = requestedHalfWidth > halfTick ? halfTick / requestedHalfWidth : 1;
      const verticalScale = Math.sqrt(requiredScale);
      // First reduce only vertical hit spacing. That may split the original group;
      // its remaining width is fitted independently afterwards.
      return splitByHead(items, hitHeight * verticalScale).map((chunk) => ({ items: chunk, verticalScale }));
    };
    const drawGroup = ({ items: collisionGroup, verticalScale }) => {
      // Every group grows from its leftmost head toward the right. After that,
      // center the completed block on the floor/level tick as one unit.
      const requestedHalfWidth = (collisionGroup.length - 1) * spacing / 2;
      // A collision block owns only its tick's half-interval in either direction.
      // When it would spill into a neighbour, shrink its spacing and dot size together.
      const scale = requestedHalfWidth > halfTick ? halfTick / requestedHalfWidth : 1;
      const fittedSpacing = spacing * scale;
      const centerOffset = (collisionGroup.length - 1) * fittedSpacing / 2;
      collisionGroup.forEach((row, index) => offsets.set(recordKey(row), {
        x: (index * fittedSpacing - centerOffset) * denominator / Math.max(1, plotWidth),
        y: 0,
        scale: Math.min(verticalScale, scale),
      }));
    };
    splitByHead(ordered, hitHeight).flatMap(splitDenseGroup).forEach(drawGroup);
  }
  return offsets;
}

function clampChartDotX(x, plotLeft, plotWidth) {
  return Math.min(plotLeft + plotWidth - CHART_DOT_EDGE_INSET, Math.max(plotLeft + CHART_DOT_EDGE_INSET, x));
}

function setChartHeight(element, height) {
  if (element) element.style.setProperty("--chart-height", `${Math.round(height)}px`);
}

function renderTable() {
  const view = getEffectiveTableView();
  const baseRows = getRowsForView(view);
  const rows = filterRows(baseRows);
  sortRows(rows);
  renderTableSummary(view, ["compare", "floorMinScore", "selfCompare"].includes(view) ? rows : baseRows);
  const limit = Number(limitSelect.value);
  const visibleRows = limit > 0 ? rows.slice(0, limit) : rows;
  const colDefs = columns[view] || [];

  if (!visibleRows.length) {
    tableEl.innerHTML = `<tbody><tr><td class="empty">표시할 데이터가 없습니다.</td></tr></tbody>`;
    return;
  }

  const header = `<thead><tr>${colDefs
    .map(([key, label]) => `<th data-key="${key}">${escapeHtml(label)}${state.sortKey === key ? (state.sortDir === "asc" ? " ▲" : " ▼") : ""}</th>`)
    .join("")}</tr></thead>`;
  const body = `<tbody>${visibleRows
    .map((row) => `<tr>${colDefs.map(([key]) => renderCell(row, key)).join("")}</tr>`)
    .join("")}</tbody>`;
  tableEl.innerHTML = header + body;
  tableEl.querySelectorAll("th").forEach((th) => {
    th.addEventListener("click", () => toggleSort(th.dataset.key));
  });
}

function renderTableSummary(view, rows) {
  if (view === "selfCompare") {
    renderSelfCompareSummary(rows);
    return;
  }
  if (view === "compare") {
    renderCompareSummary(rows);
    return;
  }
  if (view === "floorMinScore") {
    renderFloorMinScoreSummary(rows);
    return;
  }
  if (view === "djPowerTop100") {
    renderDjPowerTop100Summary(rows);
    return;
  }
  if (view === "points") {
    renderPointsSummary(rows);
    return;
  }
  if (!["top100", "top10095"].includes(view)) {
    tableSummary.hidden = true;
    tableSummary.innerHTML = "";
    return;
  }
  const buttons = buttonFilter.value ? [buttonFilter.value] : ["4", "5", "6", "8"];
  const cards = buttons.map((button) => renderTop100Metric(button, rows, view));
  tableSummary.innerHTML = cards.join("");
  tableSummary.querySelectorAll("[data-top-image-button]").forEach((button) => {
    button.addEventListener("click", () => generateTopImage(button.dataset.topImageButton));
  });
  tableSummary.hidden = false;
}

function renderSelfCompareSummary(rows) {
  const improved = rows.filter((row) => row.scoreDiff > 0).length;
  const averageScoreDiff = rows.length ? rows.reduce((sum, row) => sum + row.scoreDiff, 0) / rows.length : 0;
  const buttons = buttonFilter.value ? [Number(buttonFilter.value)] : BUTTONS;
  const cards = [
    ["변경 기록", rows.length],
    ["score 상승", improved],
    ["평균 score 변화", formatSigned(averageScoreDiff, 3)],
    ...buttons.map((button) => {
      const buttonRows = rows.filter((row) => Number(row.button) === button);
      const previous = buttonRows.map((row) => row.previousLogPower).sort((a, b) => b - a).slice(0, 50).reduce((sum, value) => sum + value, 0);
      const current = buttonRows.map((row) => row.currentLogPower).sort((a, b) => b - a).slice(0, 50).reduce((sum, value) => sum + value, 0);
      return [`${button}B 공통 Top50`, `${previous.toFixed(2)} → ${current.toFixed(2)} (${formatSigned(current - previous, 2)})`];
    }),
  ];
  tableSummary.innerHTML = cards
    .map(([label, value]) => `<div class="tableMetric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join("");
  tableSummary.hidden = false;
}

function renderFloorMinScoreSummary(rows) {
  state.floorMinImageRows = rows;
  state.floorMinImageRecords = filterRecordsForFloorImage(state.payload?.records || []);
  const settings = loadSettings();
  const availableFloors = getAvailableFloorLabels(state.floorMinImageRecords);
  const fallbackStart = availableFloors[availableFloors.length - 1] || floorLabels[floorLabels.length - 1];
  const fallbackEnd = availableFloors[0] || floorLabels[0];
  const start = availableFloors.includes(settings.floorMinImageStartFloor) ? settings.floorMinImageStartFloor : fallbackStart;
  const end = availableFloors.includes(settings.floorMinImageEndFloor) ? settings.floorMinImageEndFloor : fallbackEnd;
  tableSummary.innerHTML = `
    <div class="tableMetric tableMetricAction wideMetric">
      <span>Floor별 최고/최저 이미지</span>
      <strong>${availableFloors.length} floors</strong>
      <div class="rangeControls">
        <label>시작 ${renderFloorSelect("floorMinImageStart", availableFloors, start)}</label>
        <label>끝 ${renderFloorSelect("floorMinImageEnd", availableFloors, end)}</label>
        <button id="floorMinImageButton" class="smallActionButton" type="button">이미지 다운로드</button>
      </div>
    </div>`;
  const startInput = tableSummary.querySelector("#floorMinImageStart");
  const endInput = tableSummary.querySelector("#floorMinImageEnd");
  const saveRange = () => {
    const next = loadSettings();
    next.floorMinImageStartFloor = startInput.value;
    next.floorMinImageEndFloor = endInput.value;
    appStorageSetItem(SETTINGS_KEY, JSON.stringify(next));
  };
  startInput.addEventListener("change", saveRange);
  endInput.addEventListener("change", saveRange);
  tableSummary.querySelector("#floorMinImageButton").addEventListener("click", () => {
    saveRange();
    generateFloorMinScoreImage(startInput.value, endInput.value);
  });
  tableSummary.hidden = false;
}

function renderFloorSelect(id, floors, selected) {
  const options = (floors.length ? floors : floorLabels)
    .map((floor) => `<option value="${escapeHtml(floor)}"${floor === selected ? " selected" : ""}>${escapeHtml(floor)}</option>`)
    .join("");
  return `<select id="${id}" class="compactSelect">${options}</select>`;
}

function getAvailableFloorLabels(rows) {
  return [...new Set(rows.map(getFloorLabel).filter(Boolean))]
    .sort((a, b) => floorIndex(a) - floorIndex(b));
}

function filterRecordsForFloorImage(records) {
  const button = buttonFilter.value;
  const pattern = patternFilter.value;
  const query = searchInput.value.trim().toLowerCase();
  return records.filter((row) => {
    if (button && String(row.button) !== button) return false;
    if (pattern && String(row.pattern || "") !== pattern) return false;
    if (!getFloorLabel(row)) return false;
    return matchesSearch(row, query);
  });
}

function matchesSearch(row, query) {
  const normalizedQuery = String(query || "").trim().toLocaleLowerCase("ko");
  if (!normalizedQuery) return true;
  const haystack = [
    row.title,
    row.name,
    row.button && `${row.button}b`,
    row.pattern,
    row.level,
    row.floorName,
    row.floor,
    row.dlcCode,
    row.dlcName,
  ].filter((value) => value !== null && value !== undefined).join(" ").toLocaleLowerCase("ko");
  return normalizedQuery.split(/\s+/).every((token) => haystack.includes(token));
}

function getCatalogPatternCount(floorLabel) {
  if (!state.floorPatternCounts) return null;
  const selectedButtons = buttonFilter.value ? [String(buttonFilter.value)] : BUTTONS.map(String);
  const selectedPattern = patternFilter.value;
  let total = 0;
  for (const button of selectedButtons) {
    const patterns = state.floorPatternCounts[button] || {};
    for (const [patternName, floors] of Object.entries(patterns)) {
      if (selectedPattern && patternName !== selectedPattern) continue;
      total += Number(floors?.[floorLabel] || 0);
    }
  }
  return total;
}

function getCatalogButtonsForFloor(floorLabel) {
  if (!state.floorPatternCounts) return [];
  const selectedButtons = buttonFilter.value ? [String(buttonFilter.value)] : BUTTONS.map(String);
  const selectedPattern = patternFilter.value;
  return selectedButtons.filter((button) => {
    const patterns = state.floorPatternCounts[button] || {};
    return Object.entries(patterns).some(([patternName, floors]) => {
      if (selectedPattern && patternName !== selectedPattern) return false;
      return Number(floors?.[floorLabel] || 0) > 0;
    });
  });
}

function renderTop100Metric(button, rows, view = "top100") {
  const sum = rows
    .filter((row) => String(row.button) === button && row.rank <= 50)
    .reduce((total, row) => total + Number(row.logPower || 0), 0);
  const isExperimental = view === "top10095";
  return `<div class="tableMetric tableMetricAction">
    <span>${button}B Top50 ${isExperimental ? "logPower_95" : "logPower"}</span>
    <strong>${sum.toFixed(2)}</strong>
    ${isExperimental ? "" : `<button class="smallActionButton" type="button" data-top-image-button="${escapeHtml(button)}">Top30 이미지</button>`}
  </div>`;
}

function renderPointsSummary(rows) {
  const buttons = buttonFilter.value ? [buttonFilter.value] : BUTTONS.map(String);
  const allPointRows = buildPointRows(state.payload?.records || []);
  tableSummary.innerHTML = buttons.map((button) => {
    const top50Rows = allPointRows
      .filter((row) => String(row.button) === String(button) && row.rank <= 50);
    const top50Sum = top50Rows.reduce((sum, row) => sum + Number(row.rating || 0), 0);
    const estimatedTop50Sum = top50Rows.reduce((sum, row) => sum + Number(row.estimatedRating || 0), 0);
    const tier = (state.payload?.tiers || []).find((row) => String(row.button) === String(button));
    const tierName = tier?.tierName || "-";
    return `<div class="tableMetric tableMetricAction">
      <span>${escapeHtml(button)}B Rating TOP50</span>
      <strong>${top50Sum.toFixed(2)}</strong>
      <small>Est. ${estimatedTop50Sum.toFixed(2)} (${formatSigned(estimatedTop50Sum - top50Sum)}) · Tier ${escapeHtml(tierName)}</small>
      <button class="smallActionButton" type="button" data-point-image-button="${escapeHtml(button)}">Top30 이미지</button>
    </div>`;
  }).join("");
  tableSummary.querySelectorAll("[data-point-image-button]").forEach((button) => {
    button.addEventListener("click", () => generatePointImage(button.dataset.pointImageButton));
  });
  tableSummary.hidden = false;
}

function renderCompareSummary(rows) {
  const both = rows.filter((row) => row.mineScore !== null && row.otherScore !== null);
  const logPowerBoth = both.filter((row) => Number.isFinite(row.logPowerDiff));
  const pointBoth = both.filter((row) => Number.isFinite(row.pointDiff));
  const scoreMine = both.filter((row) => row.scoreDiff > 0).length;
  const scoreOther = both.filter((row) => row.scoreDiff < 0).length;
  const logPowerMine = logPowerBoth.filter((row) => row.logPowerDiff > 0).length;
  const logPowerOther = logPowerBoth.filter((row) => row.logPowerDiff < 0).length;
  const pointMine = pointBoth.filter((row) => row.pointDiff > 0).length;
  const pointOther = pointBoth.filter((row) => row.pointDiff < 0).length;
  const cards = [
    ["비교 시점", state.compareHistoryStatus || "현재 기록"],
    ["비교 대상", state.comparePayload?.nickname || "-"],
    ["공통 기록", both.length],
    ["score 내가 우위", scoreMine],
    ["score 상대 우위", scoreOther],
    ["logPower 내가 우위", logPowerMine],
    ["logPower 상대 우위", logPowerOther],
    ["Point 내가 우위", pointMine],
    ["Point 상대 우위", pointOther],
  ];
  tableSummary.innerHTML = cards
    .map(([label, value]) => `<div class="tableMetric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join("");
  tableSummary.hidden = false;
}

function renderCompareProfileSummary() {
  if (!state.payload || !state.comparePayload) {
    compareProfileSummary.hidden = true;
    compareProfileSummary.innerHTML = "";
    return;
  }
  const selectedButton = buttonFilter.value;
  const buttons = selectedButton ? [Number(selectedButton)] : BUTTONS;
  const historical = Boolean(getCompareHistoryTime() && state.compareHistoryMineEntries.length && state.compareHistoryOtherEntries.length);
  const mineRecords = historical ? state.compareHistoryMineEntries : (state.payload.records || []);
  const otherRecords = historical ? state.compareHistoryOtherEntries : (state.comparePayload.records || []);
  const mineClasses = new Map((state.payload.djClasses || []).map((row) => [Number(row.button), row]));
  const otherClasses = new Map((state.comparePayload.djClasses || []).map((row) => [Number(row.button), row]));
  const mineTiers = new Map((state.payload.tiers || []).map((row) => [Number(row.button), row]));
  const otherTiers = new Map((state.comparePayload.tiers || []).map((row) => [Number(row.button), row]));
  const mineName = state.payload.nickname || "내 계정";
  const otherName = state.comparePayload.nickname || "비교 계정";
  compareProfileSummary.innerHTML = buttons.map((button) => {
    const mineClass = mineClasses.get(button);
    const otherClass = otherClasses.get(button);
    const mineTier = mineTiers.get(button);
    const otherTier = otherTiers.get(button);
    const mineLogPower = calculateTop50LogPowerSum(mineRecords, button);
    const otherLogPower = calculateTop50LogPowerSum(otherRecords, button);
    return `<article class="compareProfileCard">
      <h3>${button}B</h3>
      <div class="compareProfileNames"><span></span><strong title="${escapeHtml(mineName)}">${escapeHtml(mineName)}</strong><strong title="${escapeHtml(otherName)}">${escapeHtml(otherName)}</strong></div>
      ${renderCompareProfileRow(historical ? "LogPower (과거)" : "LogPower", mineLogPower.toFixed(2), otherLogPower.toFixed(2))}
      ${renderCompareLogPowerRatio(mineLogPower, otherLogPower)}
      ${renderCompareProfileRow(historical ? "DJClass (현재)" : "DJClass", formatDjClassLabel(mineClass), formatDjClassLabel(otherClass))}
      ${renderCompareProfileRow(historical ? "DJPower (현재)" : "DJPower", formatDjPowerProfile(mineClass, state.payload.records, button), formatDjPowerProfile(otherClass, state.comparePayload.records, button))}
      ${renderCompareProfileRow("DJPower 원점수 (현재)", formatProfileNumber(mineClass?.djPowerSum ?? NaN), formatProfileNumber(otherClass?.djPowerSum ?? NaN))}
      ${renderCompareProfileRow(historical ? "Tier (현재)" : "Tier", formatTierLabel(mineTier), formatTierLabel(otherTier))}
    </article>`;
  }).join("");
  compareProfileSummary.hidden = false;
}

function renderCompareProfileRow(label, mine, other) {
  return `<div class="compareProfileRow"><span>${escapeHtml(label)}</span><strong>${escapeHtml(mine)}</strong><strong>${escapeHtml(other)}</strong></div>`;
}

function renderCompareLogPowerRatio(mineLogPower, otherLogPower) {
  if (!Number.isFinite(mineLogPower) || !Number.isFinite(otherLogPower)) {
    return `<div class="compareLogPowerRatio"><span>LogPower 배율</span><strong>비교 불가</strong></div>`;
  }
  if (Math.abs(mineLogPower) < 1e-9) {
    const label = Math.abs(otherLogPower) < 1e-9 ? "동일" : "내 0";
    return `<div class="compareLogPowerRatio"><span>LogPower 배율</span><strong>${label}</strong></div>`;
  }
  const ratio = otherLogPower / mineLogPower;
  return `<div class="compareLogPowerRatio" title="내 LogPower에 곱하면 상대 LogPower가 되는 배율"><span>LogPower 배율</span><strong>내 ×${ratio.toFixed(2)}</strong></div>`;
}

function formatDjClassLabel(row) {
  return row?.djClass || "-";
}

function formatDjPowerProfile(row, records, button) {
  const official = Number(row?.djPowerConversion);
  if (row?.djPowerConversion != null && row.djPowerConversion !== "" && Number.isFinite(official)) {
    return `${official.toFixed(2)} (공식)`;
  }
  const top = buildDjPowerTop100Rows(records || [], button);
  if (!top.length) return "-";
  const total = top.reduce((sum, item) => sum + item.normalizedDjPower, 0);
  return `${total.toFixed(2)} (계산)`;
}

function formatTierLabel(row) {
  if (!row) return "-";
  const point = Number.isFinite(Number(row.tierPoint)) ? Number(row.tierPoint).toFixed(2) : "-";
  return `${row.tierName || "-"} · ${point}`;
}

function applyNameWidth() {
  document.documentElement.style.setProperty("--name-col-width", `${nameWidthInput.value}px`);
}

function getRowsForView(view) {
  if (view === "compare") return buildCompareRows();
  if (view === "top100") return buildTop100Rows(state.payload.records || []);
  if (view === "top10095") return buildTop10095Rows(state.payload.records || []);
  if (view === "points") return buildPointRows(state.payload.records || []);
  if (view === "djPowerTop100") return buildDjPowerTop100Rows(state.payload.records || []);
  if (view === "history") return [...state.historyRows];
  if (view === "selfCompare") return [...state.selfCompareRows];
  return [...(state.payload[view] || [])];
}

function buildTop100Rows(records) {
  const selectedButton = buttonFilter.value;
  const buttons = selectedButton ? [selectedButton] : ["4", "5", "6", "8"];
  return buttons.flatMap((button) => buildTopRowsForButton(records, button, 0));
}

function buildPointRows(records) {
  const selectedButton = buttonFilter.value;
  const buttons = selectedButton ? [selectedButton] : BUTTONS.map(String);
  return buttons.flatMap((button) => records
    .filter((row) => String(row.button) === String(button))
    .map((row) => {
      const rating = Number(row.rating);
      const maxRating = Number(row.maxRating);
      const estimatedRating = estimateTierRating(row.score, maxRating, row.maxCombo);
      return {
        ...row,
        floorName: getFloorLabel(row) || row.floorName,
        rating,
        maxRating,
        estimatedRating,
        ratingError: Number.isFinite(rating) && Number.isFinite(estimatedRating) ? estimatedRating - rating : NaN,
        ratingRate: Number.isFinite(rating) && Number.isFinite(maxRating) && maxRating > 0 ? (rating / maxRating) * 100 : NaN,
      };
    })
    .filter((row) => Number.isFinite(row.rating))
    .sort((a, b) => b.rating - a.rating || b.maxRating - a.maxRating || compare(a.name, b.name))
    .map((row, index) => ({ ...row, rank: index + 1 })));
}

function buildTopRowsForButton(records, button, limit = 100) {
  const rows = records
    .filter((row) => String(row.button) === String(button))
    .map((row) => {
      const scorePoint = scoreToPoint(Number(row.score));
      const floorLabel = getFloorLabel(row);
      const difficultyConstant = difficultyConstantForFloor(floorLabel, button);
      const logPower = scorePoint * difficultyConstant;
      const floorMaxPoint = 10 * difficultyConstant;
      return {
        ...row,
        floorName: floorLabel || row.floorName,
        scorePoint,
        difficultyConstant,
        floorMaxPoint,
        logPower,
      };
    })
    .filter((row) => Number.isFinite(row.logPower))
    .sort((a, b) => b.logPower - a.logPower || b.scorePoint - a.scorePoint || compare(a.name, b.name));
  return (limit > 0 ? rows.slice(0, limit) : rows)
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

function calculateTop50LogPowerSum(records, button) {
  return buildTopRowsForButton(records, button, 50)
    .reduce((sum, row) => sum + Number(row.logPower || 0), 0);
}

async function generateTopImage(button) {
  if (!state.payload) return;
  setBusy(true, `${button}B Top30 이미지 생성 중`);
  try {
    const topRows = buildTopRowsForButton(state.payload.records || [], button, 100);
    const top50Sum = topRows
      .filter((row) => row.rank <= 50)
      .reduce((sum, row) => sum + Number(row.logPower || 0), 0);
    const canvas = await drawTopImage({
      button,
      nickname: state.payload.nickname || getCurrentNickname(),
      top50Sum,
      rows: topRows.slice(0, TOP_IMAGE_COUNT),
      mode: "logPower",
    });
    const copied = await saveCanvasImage(canvas, `v-archive-${state.payload.nickname || "user"}-${button}B-top30.png`);
    statusText.textContent = `${button}B Top30 이미지를 다운로드했습니다.${copied ? " 클립보드에도 복사했습니다." : ""}`;
  } catch (error) {
    statusText.textContent = `이미지 생성 오류: ${error.message}`;
  } finally {
    setBusy(false);
  }
}

async function generatePointImage(button) {
  if (!state.payload) return;
  setBusy(true, `${button}B Rating Top30 이미지 생성 중`);
  try {
    const pointRows = buildPointRows(state.payload.records || [])
      .filter((row) => String(row.button) === String(button));
    const top50Sum = pointRows.slice(0, 50).reduce((sum, row) => sum + Number(row.rating || 0), 0);
    const canvas = await drawTopImage({
      button,
      nickname: state.payload.nickname || getCurrentNickname(),
      top50Sum,
      rows: pointRows.slice(0, TOP_IMAGE_COUNT),
      mode: "point",
    });
    const copied = await saveCanvasImage(canvas, `v-archive-${state.payload.nickname || "user"}-${button}B-rating-top30.png`);
    statusText.textContent = `${button}B Rating Top30 이미지를 다운로드했습니다.${copied ? " 클립보드에도 복사했습니다." : ""}`;
  } catch (error) {
    statusText.textContent = `POINT 이미지 생성 오류: ${error.message || error}`;
  } finally {
    setBusy(false);
  }
}

async function exportAchievementImage(version = 1) {
  if (!state.payload || !state.achievementSelected.size) return;
  const selectedIds = state.achievementSelected;
  const selectedButton = buttonFilter.value;
  const rows = state.achievementRows
    .filter((row) => selectedIds.has(row.id))
    .filter((row) => !selectedButton || String(row.button) === selectedButton)
    .sort((a, b) => new Date(b.currentUpdatedAt) - new Date(a.currentUpdatedAt));
  if (!rows.length) return;
  const columns = Math.min(rows.length, Math.min(MAX_ACHIEVEMENT_COLUMNS, Math.max(1, Number(achievementColumnsInput.value) || 1)));
  setBusy(true, `최근 성과 ${rows.length}개 이미지 생성 중`);
  achievementImageButton.disabled = true;
  achievementImageV2Button.disabled = true;
  try {
    const canvas = await (version === 2 ? drawAchievementImageV2 : drawAchievementImage)({
      nickname: state.payload.nickname || getCurrentNickname(),
      rows,
      columns,
      profile: buildAchievementProfileSummary(),
    });
    const suffix = version === 2 ? "-v2" : "";
    const copied = await saveCanvasImage(canvas, `v-archive-${state.payload.nickname || "user"}-recent-achievements${suffix}.png`);
    statusText.textContent = `최근 성과 ${rows.length}개 이미지를 다운로드했습니다.${copied ? " 클립보드에도 복사했습니다." : ""}`;
  } catch (error) {
    statusText.textContent = `최근 성과 이미지 생성 오류: ${error.message || error}`;
  } finally {
    setBusy(false);
    achievementImageButton.disabled = !getVisibleAchievementRows().some((row) => state.achievementSelected.has(row.id));
    achievementImageV2Button.disabled = achievementImageButton.disabled;
  }
}

function buildAchievementProfileSummary() {
  const tiers = new Map((state.payload?.tiers || []).map((row) => [Number(row.button), row]));
  const djClasses = new Map((state.payload?.djClasses || []).map((row) => [Number(row.button), row]));
  const selectedButton = Number(buttonFilter.value);
  const buttons = selectedButton ? [selectedButton] : BUTTONS;
  return {
    records: selectedButton
      ? Number(state.payload?.summary?.byButton?.[String(selectedButton)]?.records ?? 0)
      : Number(state.payload?.summary?.records ?? state.payload?.records?.length ?? 0),
    updated: Number(state.payload?.sync?.updatedRecords ?? 0),
    since: state.payload?.sync?.since || "full",
    errors: Number(state.payload?.summary?.errors ?? 0),
    selectedButton,
    buttons: buttons.map((button) => {
      const tier = tiers.get(button);
      const djClass = djClasses.get(button);
      return {
        button,
        records: Number(state.payload?.summary?.byButton?.[String(button)]?.records ?? 0),
        tierName: tier?.tierName || "-",
        tierPoint: tier?.tierPoint,
        djClass: djClass?.djClass || "-",
        djPowerSum: djClass?.djPowerSum,
        top50LogPower: calculateTop50LogPowerSum(state.payload?.records || [], button),
      };
    }),
  };
}

async function drawAchievementImage({ nickname, rows, columns, profile }) {
  const margin = ACHIEVEMENT_IMAGE_MARGIN;
  const gap = ACHIEVEMENT_IMAGE_GAP;
  const cardW = ACHIEVEMENT_IMAGE_CARD_WIDTH;
  const cardH = ACHIEVEMENT_IMAGE_CARD_HEIGHT;
  const width = margin * 2 + columns * cardW + Math.max(0, columns - 1) * gap;
  const profileGap = 10;
  const profileColumns = Math.min(profile.buttons.length, Math.max(1, Math.floor((width - margin * 2 + profileGap) / 260)));
  const profileRows = Math.ceil(profile.buttons.length / profileColumns);
  const headerH = 188 + profileRows * 100 + Math.max(0, profileRows - 1) * profileGap;
  const rowCount = Math.ceil(rows.length / columns);
  const height = margin * 2 + headerH + rowCount * cardH + Math.max(0, rowCount - 1) * gap;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#151922";
  setCanvasFontToFit(ctx, "V-LOG RECENT ACHIEVEMENTS", 900, 42, 16, width - margin * 2);
  ctx.fillText("V-LOG RECENT ACHIEVEMENTS", margin, 56);
  ctx.fillStyle = "#1268b3";
  ctx.font = "900 32px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, nickname, margin, 98, width - margin * 2);
  ctx.fillStyle = "#586274";
  ctx.font = "600 17px Segoe UI, Malgun Gothic, Arial";
  const buttonScope = profile.selectedButton ? ` · ${profile.selectedButton}B 선택` : "";
  drawTextFit(ctx, `${rows.length}개 성과${buttonScope} · Records ${profile.records.toLocaleString()} · Updated ${profile.updated.toLocaleString()}`, margin, 128, width - margin * 2);
  drawTextFit(ctx, `Since ${profile.since} · Errors ${profile.errors.toLocaleString()} · ${formatDate(new Date().toISOString())}`, margin, 151, width - margin * 2);

  const profileAreaW = profile.buttons.length === 1 ? Math.min(cardW, width - margin * 2) : width - margin * 2;
  const profileW = (profileAreaW - profileGap * Math.max(0, profileColumns - 1)) / profileColumns;
  for (let index = 0; index < profile.buttons.length; index += 1) {
    const item = profile.buttons[index];
    const profileColumn = index % profileColumns;
    const profileRow = Math.floor(index / profileColumns);
    const x = margin + profileColumn * (profileW + profileGap);
    const y = 170 + profileRow * (100 + profileGap);
    drawRoundRect(ctx, x, y, profileW, 100, 7, "#ffffff", "#d9dee7");
    ctx.fillStyle = "#1268b3";
    ctx.font = "900 21px Segoe UI, Malgun Gothic, Arial";
    ctx.fillText(`${item.button}B`, x + 12, y + 28);
    ctx.fillStyle = "#171a1f";
    ctx.font = "800 15px Segoe UI, Malgun Gothic, Arial";
    drawTextFit(ctx, `Tier ${item.tierName} · DJ ${item.djClass}`, x + 64, y + 27, profileW - 76);
    ctx.fillStyle = "#586274";
    ctx.font = "700 13px Segoe UI, Malgun Gothic, Arial";
    drawTextFit(ctx, `Records ${item.records.toLocaleString()} · LP50 ${formatProfileNumber(item.top50LogPower)}`, x + 12, y + 56, profileW - 24);
    drawTextFit(ctx, `TierPoint ${formatProfileNumber(item.tierPoint)} · DJPower ${formatProfileNumber(item.djPowerSum)}`, x + 12, y + 80, profileW - 24);
  }

  const jackets = await Promise.all(rows.map((row) => loadImage(getJacketUrl(row))));
  for (let index = 0; index < rows.length; index += 1) {
    const column = index % columns;
    const rowIndex = Math.floor(index / columns);
    const x = margin + column * (cardW + gap);
    const y = margin + headerH + rowIndex * (cardH + gap);
    drawAchievementImageCard(ctx, rows[index], jackets[index], x, y, cardW, cardH);
  }
  return canvas;
}

function drawAchievementImageCard(ctx, row, jacket, x, y, w, h) {
  drawRoundRect(ctx, x, y, w, h, 8, "#ffffff", "#d9dee7");
  const inset = 10;
  const songH = 160;
  drawRoundRect(ctx, x + inset, y + inset, w - inset * 2, songH, 7, "#f7f9fc", "#e2e7ef");

  const jacketSize = 134;
  const jacketX = x + 22;
  const jacketY = y + 23;
  if (jacket) {
    ctx.save();
    roundedClip(ctx, jacketX, jacketY, jacketSize, jacketSize, 7);
    ctx.drawImage(jacket, jacketX, jacketY, jacketSize, jacketSize);
    ctx.restore();
  } else {
    drawRoundRect(ctx, jacketX, jacketY, jacketSize, jacketSize, 7, "#e8edf3", "#d3dae5");
    ctx.fillStyle = "#687282";
    ctx.font = "800 15px Segoe UI, Malgun Gothic, Arial";
    drawTextFit(ctx, "NO JACKET", jacketX + 12, jacketY + 60, jacketSize - 24);
  }

  const textX = jacketX + jacketSize + 18;
  const textW = w - (textX - x) - 24;
  ctx.fillStyle = "#171a1f";
  ctx.font = "900 23px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, row.name, textX, y + 48, textW);
  ctx.fillStyle = "#586274";
  ctx.font = "800 14px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, `${row.button}B · ${row.pattern} · Lv.${row.level} · floor ${row.floorName}`, textX, y + 76, textW);
  ctx.fillStyle = "#586274";
  ctx.font = "800 14px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, formatAchievementElapsed(row.previousUpdatedAt, row.currentUpdatedAt), textX, y + 112, textW);

  const compareY = y + inset + songH + 10;
  const sideGap = 10;
  const sideW = (w - inset * 2 - sideGap) / 2;
  const sideH = h - (compareY - y) - inset;
  drawAchievementImageSide(ctx, "이전", row.previousUpdatedAt, row.previousScore, row.previousLogPower, row.previousPoint, row.previousDjPower, row.previousPointEstimated, row.previousDjPowerEstimated, row.previousMaxCombo, x + inset, compareY, sideW, sideH, false);
  drawAchievementImageSide(ctx, "현재", row.currentUpdatedAt, row.currentScore, row.currentLogPower, row.currentPoint, row.currentDjPower, row.currentPointEstimated, row.currentDjPowerEstimated, row.currentMaxCombo, x + inset + sideW + sideGap, compareY, sideW, sideH, true);
}

function drawAchievementImageSide(ctx, label, updatedAt, score, logPower, point, djPower, pointEstimated, djPowerEstimated, maxCombo, x, y, w, h, after) {
  drawRoundRect(ctx, x, y, w, h, 7, after ? "#eef6fc" : "#f7f9fc", after ? "#b9d7ee" : "#e2e7ef");
  if (!after && !updatedAt) {
    ctx.fillStyle = "#687282";
    ctx.font = "900 44px Segoe UI, Malgun Gothic, Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("NEW", x + w / 2, y + h / 2);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    return;
  }
  ctx.fillStyle = after ? "#1268b3" : "#687282";
  ctx.font = "900 19px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(label, x + 16, y + 30);
  ctx.fillStyle = "#586274";
  ctx.font = "700 13px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, formatDate(updatedAt), x + 16, y + 54, w - 32);
  ctx.fillStyle = after ? "#1268b3" : "#171a1f";
  ctx.font = "900 38px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(formatValue(score, "score"), x + 16, y + 105);
  ctx.fillStyle = "#586274";
  ctx.font = "800 15px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(`LogPower ${formatProfileNumber(logPower)}`, x + 16, y + 141);
  ctx.fillText(`${pointEstimated ? "추정 POINT" : "POINT"} ${formatProfileNumber(point)}`, x + 16, y + 169);
  ctx.fillText(`${djPowerEstimated ? "추정 DJPower" : "DJPower"} ${formatProfileNumber(djPower)}`, x + 16, y + 197);
  if (maxCombo) {
    ctx.fillStyle = "#1268b3";
    ctx.font = "900 16px Segoe UI, Malgun Gothic, Arial";
    ctx.fillText("MAX COMBO", x + 16, y + h - 18);
  }
}

function formatAchievementElapsed(startValue, endValue) {
  if (!startValue || !endValue) return "";
  const start = new Date(startValue).getTime();
  const end = new Date(endValue).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return "";
  const hours = Math.round((end - start) / 3600000);
  if (hours < 24) return `이전 기록 후 ${hours}시간`;
  return `이전 기록 후 ${Math.round(hours / 24)}일`;
}

function formatProfileNumber(value) {
  return Number.isFinite(Number(value)) ? Number(value).toFixed(2) : "-";
}

async function generateFloorMinScoreImage(startFloor, endFloor) {
  const records = state.floorMinImageRecords?.length ? state.floorMinImageRecords : filterRecordsForFloorImage(state.payload?.records || []);
  if (!records.length) return;
  const startIndex = floorIndex(startFloor);
  const endIndex = floorIndex(endFloor);
  const descending = startIndex > endIndex;
  const rangeStart = Math.min(startIndex, endIndex);
  const rangeEnd = Math.max(startIndex, endIndex);
  const floors = buildFloorImageSummaries(records, rangeStart, rangeEnd, descending);
  if (!floors.length) {
    statusText.textContent = `선택한 floor 범위에 표시할 기록이 없습니다.`;
    return;
  }
  const start = floorLabels[startIndex] || startFloor;
  const end = floorLabels[endIndex] || endFloor;
  setBusy(true, `FloorMinScore 이미지 생성 중`);
  try {
    const canvas = await drawFloorMinScoreImage({
      nickname: state.payload?.nickname || getCurrentNickname(),
      floors,
      start,
      end,
    });
    const copied = await saveCanvasImage(canvas, `v-archive-${state.payload?.nickname || "user"}-floor-min-${start}-${end}.png`);
    statusText.textContent = `FloorMinScore 이미지를 다운로드했습니다.${copied ? " 클립보드에도 복사했습니다." : ""}`;
  } catch (error) {
    statusText.textContent = `이미지 생성 오류: ${error.message}`;
  } finally {
    setBusy(false);
  }
}

function buildFloorImageSummaries(records, startIndex, endIndex, descending = false) {
  const grouped = new Map();
  for (const record of records) {
    const floorLabel = getFloorLabel(record);
    const index = floorIndex(floorLabel);
    if (index < 0) continue;
    if (!grouped.has(floorLabel)) grouped.set(floorLabel, []);
    grouped.get(floorLabel).push(record);
  }
  const summaries = new Map([...grouped.entries()].map(([floorLabel, floorRecords]) => {
    const scored = floorRecords
      .filter((record) => record.score !== null && record.score !== undefined && record.score !== "")
      .map((record) => {
        const scoreValue = Number(record.score);
        const difficultyConstant = difficultyConstantForFloor(floorLabel, record.button);
        return {
          ...record,
          scoreValue,
          logPower: scoreToPoint(scoreValue) * difficultyConstant,
          floorMaxPoint: 10 * difficultyConstant,
        };
      })
      .filter((record) => Number.isFinite(record.scoreValue));
    const patternKeys = new Set(floorRecords.map((record) => recordKey(record)));
    const scoredPatternCount = new Set(scored.map((record) => recordKey(record))).size;
    const catalogPatternCount = getCatalogPatternCount(floorLabel);
    const totalPatternCount = catalogPatternCount === null ? patternKeys.size : Math.max(patternKeys.size, catalogPatternCount);
    const scores = scored.map((record) => record.scoreValue);
    const avg = scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : null;
    const variance = scores.length ? scores.reduce((sum, score) => sum + (score - avg) ** 2, 0) / scores.length : null;
    const sorted = scored.sort((a, b) => b.scoreValue - a.scoreValue || compare(a.name, b.name));
    const catalogButtons = getCatalogButtonsForFloor(floorLabel);
    const floorButtons = catalogButtons.length ? catalogButtons : [...new Set(floorRecords.map((record) => String(record.button)))];
    const floorMaxPoints = floorButtons
      .map((button) => 10 * difficultyConstantForFloor(floorLabel, button))
      .filter(Number.isFinite);
    return [floorLabel, {
      floorLabel,
      buttons: [...new Set(floorRecords.map((record) => `${record.button}B`))].sort((a, b) => compare(a, b)).join(" / "),
      recordCount: scoredPatternCount,
      totalPatternCount,
      completionRate: totalPatternCount ? (scoredPatternCount / totalPatternCount) * 100 : null,
      avg,
      std: variance === null ? null : Math.sqrt(variance),
      floorMaxMin: floorMaxPoints.length ? Math.min(...floorMaxPoints) : null,
      floorMaxMax: floorMaxPoints.length ? Math.max(...floorMaxPoints) : null,
      max: sorted[0] || null,
      min: sorted[sorted.length - 1] || null,
    }];
  }));

  return [...summaries.values()]
    .filter(({ floorLabel }) => {
      const index = floorIndex(floorLabel);
      return index >= startIndex && index <= endIndex;
    })
    .sort((a, b) => (floorIndex(a.floorLabel) - floorIndex(b.floorLabel)) * (descending ? -1 : 1))
    .map((summary) => {
      const upper = summaries.get(floorLabels[floorIndex(summary.floorLabel) + 1]);
      const upperMin = upper?.min?.scoreValue;
      const currentMin = summary.min?.scoreValue;
      return {
        ...summary,
        upperFloorLabel: upper?.floorLabel || null,
        upperMin: Number.isFinite(upperMin) ? upperMin : null,
        upperMinGap: Number.isFinite(upperMin) && Number.isFinite(currentMin) ? upperMin - currentMin : null,
      };
    });
}

async function drawFloorMinScoreImage({ nickname, floors, start, end }) {
  const margin = 24;
  const headerH = 150;
  const rowH = 142;
  const gap = 8;
  const width = 1420;
  const height = margin * 2 + headerH + floors.length * rowH + Math.max(0, floors.length - 1) * gap;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#151922";
  ctx.font = "800 42px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText("V-LOG FloorMinScore", margin, 58);
  ctx.font = "500 24px Segoe UI, Malgun Gothic, Arial";
  ctx.fillStyle = "#4d5868";
  ctx.fillText(`${nickname} · floor ${start}-${end} · ${formatDate(new Date().toISOString())}`, margin, 96);
  ctx.font = "800 26px Segoe UI, Malgun Gothic, Arial";
  ctx.fillStyle = "#1268b3";
  ctx.fillText(`${floors.length} floor summaries`, margin, 128);

  const tableW = width - margin * 2;
  const recordW = 472;
  const centerW = tableW - recordW * 2 - 24;
  const labelY = margin + headerH - 14;
  ctx.font = "900 18px Segoe UI, Malgun Gothic, Arial";
  ctx.fillStyle = "#159b72";
  ctx.fillText("최고점", margin + 14, labelY);
  ctx.fillStyle = "#1268b3";
  ctx.textAlign = "center";
  ctx.fillText("floor 정보", margin + recordW + 12 + centerW / 2, labelY);
  ctx.textAlign = "right";
  ctx.fillStyle = "#c03535";
  ctx.fillText("최저점", width - margin - 14, labelY);
  ctx.textAlign = "left";

  for (let index = 0; index < floors.length; index += 1) {
    const y = margin + headerH + index * (rowH + gap);
    await drawFloorSummaryCard(ctx, floors[index], margin, y, width - margin * 2, rowH);
  }

  return canvas;
}

async function drawFloorSummaryCard(ctx, floor, x, y, w, h) {
  drawRoundRect(ctx, x, y, w, h, 8, "#ffffff", "#d9dee7");
  const recordW = 472;
  const centerW = w - recordW * 2 - 24;
  await drawFloorRecordPanel(ctx, floor.max, x + 10, y + 10, recordW - 10, h - 20, "#159b72");
  drawFloorInfoPanel(ctx, floor, x + recordW + 12, y + 10, centerW, h - 20);
  await drawFloorRecordPanel(ctx, floor.min, x + recordW + centerW + 22, y + 10, recordW - 10, h - 20, "#c03535");
}

async function drawFloorRecordPanel(ctx, row, x, y, w, h, color) {
  drawRoundRect(ctx, x, y, w, h, 8, "#f7f9fc", "#e2e7ef");
  if (!row) {
    ctx.fillStyle = "#687282";
    ctx.font = "700 16px Segoe UI, Malgun Gothic, Arial";
    ctx.fillText("기록 없음", x + 12, y + 62);
    return;
  }

  const jacketSize = 88;
  const jacketX = x + 10;
  const jacketY = y + 12;
  const image = await loadImage(getJacketUrl(row));
  if (image) {
    ctx.save();
    roundedClip(ctx, jacketX, jacketY, jacketSize, jacketSize, 7);
    ctx.drawImage(image, jacketX, jacketY, jacketSize, jacketSize);
    ctx.restore();
  } else {
    drawRoundRect(ctx, jacketX, jacketY, jacketSize, jacketSize, 7, "#e8edf3", "#d3dae5");
    ctx.fillStyle = "#677386";
    ctx.font = "700 13px Segoe UI, Malgun Gothic, Arial";
    drawTextFit(ctx, "NO JACKET", jacketX + 8, jacketY + 50, jacketSize - 16);
  }

  const textX = jacketX + jacketSize + 12;
  const scoreW = 126;
  ctx.fillStyle = "#171a1f";
  ctx.font = "800 18px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, row.name || "", textX, y + 35, w - jacketSize - scoreW - 40);
  ctx.fillStyle = "#586274";
  ctx.font = "700 14px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, `${row.pattern || ""} · Lv.${row.level ?? ""} · ${row.button}B`, textX, y + 59, w - jacketSize - scoreW - 40);
  ctx.fillStyle = "#687282";
  ctx.font = "700 13px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, `${row.maxCombo === true ? "MAX COMBO · " : ""}${formatDate(row.updatedAt) || "-"}`, textX, y + 83, w - jacketSize - scoreW - 40);
  ctx.fillStyle = row.maxCombo === true ? "#159b72" : color;
  ctx.font = "900 24px Segoe UI, Malgun Gothic, Arial";
  ctx.textAlign = "right";
  ctx.fillText(formatValue(row.scoreValue ?? row.score, "score"), x + w - 14, y + 57);
  ctx.fillStyle = "#1268b3";
  ctx.font = "800 14px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(`logPower ${formatValue(row.logPower, "logPower")}`, x + w - 14, y + 84);
  ctx.textAlign = "left";
}

function drawFloorInfoPanel(ctx, floor, x, y, w, h) {
  drawRoundRect(ctx, x, y, w, h, 8, "#ffffff", null);
  const completionRatio = Math.min(1, Math.max(0, Number(floor.completionRate || 0) / 100));
  if (completionRatio > 0) {
    const fillW = w * completionRatio;
    ctx.save();
    roundedClip(ctx, x, y, w, h, 8);
    ctx.fillStyle = completionRatio >= 1 ? "#aee6cc" : "#d5f1e5";
    ctx.fillRect(x, y, fillW, h);
    ctx.restore();
  }
  drawRoundRect(ctx, x, y, w, h, 8, null, "#d9dee7");
  ctx.fillStyle = "#1268b3";
  ctx.font = "900 30px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(floor.floorLabel, x + 12, y + 35);
  ctx.fillStyle = "#687282";
  ctx.font = "800 13px Segoe UI, Malgun Gothic, Arial";
  ctx.textAlign = "right";
  ctx.fillText(floor.buttons || "전체 버튼", x + w - 12, y + 32);
  ctx.textAlign = "left";

  const gridY = y + 44;
  const gridH = h - 52;
  const cellW = w / 3;
  const cellH = gridH / 2;
  const gapText = formatUpperFloorGap(floor.upperMinGap);
  const cells = [
    ["기록", `${floor.recordCount}/${floor.totalPatternCount} (${formatPercent(floor.completionRate)})`],
    ["평균", formatFloorStat(floor.avg)],
    ["표준편차", formatFloorStat(floor.std)],
    ["floorMax", formatFloorMaxRange(floor.floorMaxMin, floor.floorMaxMax)],
    [`상위 ${floor.upperFloorLabel || "floor"} 최저`, formatFloorStat(floor.upperMin)],
    ["상위 최저 대비", gapText],
  ];

  for (let index = 0; index < cells.length; index += 1) {
    const column = index % 3;
    const row = Math.floor(index / 3);
    const cellX = x + column * cellW;
    const cellY = gridY + row * cellH;
    ctx.strokeStyle = "#d9dee7";
    ctx.lineWidth = 1;
    ctx.strokeRect(cellX, cellY, cellW, cellH);
    ctx.fillStyle = "#687282";
    ctx.font = "700 11px Segoe UI, Malgun Gothic, Arial";
    drawTextFit(ctx, cells[index][0], cellX + 8, cellY + 14, cellW - 16);
    ctx.fillStyle = index === 5 && Number(floor.upperMinGap) > 0 ? "#c03535" : "#171a1f";
    ctx.font = "900 15px Segoe UI, Malgun Gothic, Arial";
    drawTextFit(ctx, cells[index][1], cellX + 8, cellY + 34, cellW - 16);
  }
}

function formatPercent(value) {
  if (value === null || value === undefined || value === "") return "-";
  if (!Number.isFinite(Number(value))) return "-";
  return `${Number(value).toFixed(1).replace(/\.0$/, "")}%`;
}

function formatUpperFloorGap(value) {
  if (value === null || value === undefined || value === "") return "-";
  if (!Number.isFinite(Number(value))) return "-";
  const amount = formatFloorStat(Math.abs(Number(value)));
  if (Number(value) > 0) return `${amount} 낮음`;
  if (Number(value) < 0) return `${amount} 높음`;
  return "동일";
}

function formatFloorMaxRange(min, max) {
  if (!Number.isFinite(Number(min)) || !Number.isFinite(Number(max))) return "-";
  const minText = formatValue(min, "floorMaxPoint");
  const maxText = formatValue(max, "floorMaxPoint");
  return Math.abs(Number(max) - Number(min)) < 0.005 ? minText : `${minText} - ${maxText}`;
}

async function drawTopImage({ button, nickname, top50Sum, rows, mode = "logPower" }) {
  const margin = 34;
  const gap = 18;
  const headerH = 150;
  const cardW = 260;
  const cardH = 350;
  const width = margin * 2 + TOP_IMAGE_COLUMNS * cardW + (TOP_IMAGE_COLUMNS - 1) * gap;
  const height = margin * 2 + headerH + TOP_IMAGE_ROWS * cardH + (TOP_IMAGE_ROWS - 1) * gap;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#151922";
  ctx.font = "700 42px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(`V-LOG ${button}B ${mode === "point" ? "Rating" : "LogPower"} Top30`, margin, 58);
  ctx.font = "500 24px Segoe UI, Malgun Gothic, Arial";
  ctx.fillStyle = "#4d5868";
  ctx.fillText(`${nickname} · ${formatDate(new Date().toISOString())}`, margin, 94);
  ctx.font = "900 40px Segoe UI, Malgun Gothic, Arial";
  ctx.fillStyle = "#1268b3";
  ctx.fillText(`Top50 ${mode === "point" ? "Rating" : "LogPower"} ${top50Sum.toFixed(2)}`, margin, 136);

  for (let index = 0; index < TOP_IMAGE_COUNT; index += 1) {
    const row = rows[index];
    const col = index % TOP_IMAGE_COLUMNS;
    const rowIndex = Math.floor(index / TOP_IMAGE_COLUMNS);
    const x = margin + col * (cardW + gap);
    const y = margin + headerH + rowIndex * (cardH + gap);
    await drawTopCard(ctx, row, x, y, cardW, cardH, mode);
  }

  return canvas;
}

async function drawTopCard(ctx, row, x, y, w, h, mode = "logPower") {
  const recent = isRecentRecord(row?.updatedAt);
  drawRoundRect(ctx, x, y, w, h, 12, recent ? "#fff7cc" : "#ffffff", recent ? "#d7a900" : "#d9dee7");
  if (!row) {
    ctx.fillStyle = "#8a94a4";
    ctx.font = "600 20px Segoe UI, Malgun Gothic, Arial";
    ctx.fillText("-", x + 22, y + 54);
    return;
  }

  const jacketSize = 176;
  const jacketX = x + (w - jacketSize) / 2;
  const jacketY = y + 18;
  const image = await loadImage(getJacketUrl(row));
  if (image) {
    ctx.save();
    roundedClip(ctx, jacketX, jacketY, jacketSize, jacketSize, 10);
    ctx.drawImage(image, jacketX, jacketY, jacketSize, jacketSize);
    ctx.restore();
  } else {
    drawRoundRect(ctx, jacketX, jacketY, jacketSize, jacketSize, 10, "#e8edf3", "#d3dae5");
    ctx.fillStyle = "#677386";
    ctx.font = "700 22px Segoe UI, Malgun Gothic, Arial";
    drawTextFit(ctx, row.name || "NO JACKET", jacketX + 16, jacketY + 106, jacketSize - 32);
  }

  ctx.fillStyle = "rgba(21, 25, 34, 0.82)";
  ctx.fillRect(jacketX, jacketY + jacketSize - 36, jacketSize, 36);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 22px Segoe UI, Malgun Gothic, Arial";
  ctx.fillText(`#${row.rank}`, jacketX + 12, jacketY + jacketSize - 11);
  if (recent) {
    ctx.fillStyle = "#ffd84d";
    ctx.font = "900 15px Segoe UI, Malgun Gothic, Arial";
    ctx.fillText("NEW", jacketX + jacketSize - 48, jacketY + jacketSize - 13);
  }
  if (row.maxCombo === true) {
    ctx.fillStyle = "#4EEEAF";
    ctx.font = "800 12px Segoe UI, Malgun Gothic, Arial";
    ctx.fillText("MAX COMBO", jacketX + 58, jacketY + jacketSize - 13);
  }

  const textX = x + 16;
  let textY = y + 222;
  ctx.fillStyle = "#171a1f";
  ctx.font = "800 22px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, row.name || "", textX, textY, w - 32);
  textY += 29;
  ctx.fillStyle = "#586274";
  ctx.font = "700 17px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, `${row.pattern || ""} · Lv.${row.level ?? ""} · floor ${row.floorName || ""}`, textX, textY, w - 32);
  textY += 27;
  ctx.fillStyle = "#171a1f";
  ctx.font = "800 19px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, `score ${formatValue(row.score, "score")}`, textX, textY, w - 32);
  textY += 28;
  ctx.fillStyle = "#1268b3";
  ctx.font = "900 20px Segoe UI, Malgun Gothic, Arial";
  const metricText = mode === "point"
    ? `${formatValue(row.rating, "rating")} / ${formatValue(row.maxRating, "maxRating")}`
    : `${formatValue(row.logPower, "logPower")} / ${formatValue(row.floorMaxPoint, "floorMaxPoint")}`;
  drawTextFit(ctx, metricText, textX, textY, w - 32);
}

function getJacketUrl(row) {
  return `https://djmax.gg/images/jackets/128/${encodeURIComponent(row.title)}.webp`;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function saveCanvasImage(canvas, fileName) {
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((result) => (result ? resolve(result) : reject(new Error("이미지를 만들 수 없습니다."))), "image/png");
  });
  let copied = false;
  if (navigator.clipboard?.write && window.ClipboardItem) {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      copied = true;
    } catch {
      copied = false;
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = addImageTimestamp(fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return copied;
}

function addImageTimestamp(fileName) {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  const timestamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
  const name = String(fileName || "v-log-image.png").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-");
  const extensionIndex = name.lastIndexOf(".");
  return extensionIndex > 0
    ? `${name.slice(0, extensionIndex)}-${timestamp}${name.slice(extensionIndex)}`
    : `${name}-${timestamp}.png`;
}

function drawRoundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function roundedClip(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.clip();
}

function drawTextFit(ctx, text, x, y, maxWidth) {
  const value = String(text || "");
  if (ctx.measureText(value).width <= maxWidth) {
    ctx.fillText(value, x, y);
    return;
  }
  let clipped = value;
  while (clipped.length > 1 && ctx.measureText(`${clipped}…`).width > maxWidth) clipped = clipped.slice(0, -1);
  ctx.fillText(`${clipped}…`, x, y);
}

function setCanvasFontToFit(ctx, text, weight, preferredSize, minimumSize, maxWidth) {
  let size = preferredSize;
  ctx.font = `${weight} ${size}px Segoe UI, Malgun Gothic, Arial`;
  while (size > minimumSize && ctx.measureText(text).width > maxWidth) {
    size -= 1;
    ctx.font = `${weight} ${size}px Segoe UI, Malgun Gothic, Arial`;
  }
}

function buildCompareRows() {
  if (!state.payload || !state.comparePayload) return [];
  const historical = Boolean(getCompareHistoryTime() && state.compareHistoryMineEntries.length && state.compareHistoryOtherEntries.length);
  const mineRecords = historical ? state.compareHistoryMineEntries : (state.payload.records || []);
  const otherRecords = historical ? state.compareHistoryOtherEntries : (state.comparePayload.records || []);
  const mineMap = new Map(mineRecords.map((record) => [recordKey(record), record]));
  const otherMap = new Map(otherRecords.map((record) => [recordKey(record), record]));
  const keys = [...mineMap.keys()].filter((key) => otherMap.has(key));

  return keys.map((key) => {
    const mine = mineMap.get(key) || null;
    const other = otherMap.get(key) || null;
    const base = mine || other || {};
    const mineScore = mine && Number.isFinite(Number(mine.score)) ? Number(mine.score) : null;
    const otherScore = other && Number.isFinite(Number(other.score)) ? Number(other.score) : null;
    const mineFloor = mine ? getFloorLabel(mine) : getFloorLabel(other || {});
    const otherFloor = other ? getFloorLabel(other) : getFloorLabel(mine || {});
    const scoreDiff = mineScore === null || otherScore === null ? null : mineScore - otherScore;
    const button = Number(base.button);
    const mineLogPower = mineScore === null ? null : scoreToPoint(mineScore) * difficultyConstantForFloor(mineFloor, button);
    const otherLogPower = otherScore === null ? null : scoreToPoint(otherScore) * difficultyConstantForFloor(otherFloor, button);
    const logPowerDiff = Number.isFinite(mineLogPower) && Number.isFinite(otherLogPower) ? mineLogPower - otherLogPower : null;
    const minePoint = historical
      ? estimateTierRating(mineScore, mine?.maxRating, mine?.maxCombo)
      : mine && Number.isFinite(Number(mine.rating)) ? Number(mine.rating) : null;
    const otherPoint = historical
      ? estimateTierRating(otherScore, other?.maxRating, other?.maxCombo)
      : other && Number.isFinite(Number(other.rating)) ? Number(other.rating) : null;
    const pointDiff = minePoint === null || otherPoint === null ? null : minePoint - otherPoint;
    const floorName = getFloorLabel(base) || mineFloor || otherFloor;
    return {
      button: base.button,
      title: base.title,
      name: base.name,
      pattern: base.pattern,
      level: base.level,
      floor: base.floor,
      floorName,
      mineScore,
      otherScore,
      scoreDiff,
      mineLogPower,
      otherLogPower,
      logPowerDiff,
      minePoint,
      otherPoint,
      pointDiff,
      absScoreDiff: scoreDiff === null ? null : Math.abs(scoreDiff),
      absLogPowerDiff: logPowerDiff === null ? null : Math.abs(logPowerDiff),
      absPointDiff: pointDiff === null ? null : Math.abs(pointDiff),
      mineMaxCombo: mine?.maxCombo === true,
      otherMaxCombo: other?.maxCombo === true,
      mineUpdatedAt: mine?.updatedAt || "",
      otherUpdatedAt: other?.updatedAt || "",
      historical,
    };
  }).filter((row) => floorIndex(row.floorName) >= 0);
}

function renderLogPowerCalculator() {
  if (!logPowerCalculatorPanel) return;
  const djPowerMode = calculatorMode.value === "djPower";
  const pointMode = calculatorMode.value === "point";
  calculatorTitle.textContent = djPowerMode ? "DJPower 계산기" : pointMode ? "POINT 계산기" : "LogPower 계산기";
  calculatorButtonControl.hidden = pointMode;
  calculatorFloorControl.hidden = djPowerMode;
  calculatorPatternControl.hidden = !djPowerMode;
  calculatorLevelControl.hidden = !djPowerMode;
  calculatorMaxRatingControl.hidden = true;
  calculatorMaxComboControl.hidden = !pointMode;
  calculatorInverseTitle.textContent = djPowerMode ? "원본 DJPower로 Score 찾기" : pointMode ? "POINT로 Score 찾기" : "LogPower로 Score 찾기";
  calculatorInverseDescription.textContent = djPowerMode
    ? "선택한 패턴과 레벨에서 목표 원본 DJPower에 도달하는 최소 Score를 계산합니다."
    : pointMode
      ? "floor별 maxRating과 MAX COMBO 상태에서 목표 POINT에 도달하는 최소 Score를 계산합니다."
      : "입력한 LogPower에 도달하는 최소 Score를 floor별로 계산합니다.";
  calculatorTargetLabel.textContent = djPowerMode ? "원본 DJPower" : pointMode ? "POINT" : "LogPower";
  const floorLabel = logPowerCalculatorFloor.value;
  const rawScore = logPowerCalculatorScore.value.trim();
  const score = Math.min(100, Math.max(0, Number(rawScore)));
  const selectedButton = Number(logPowerCalculatorButton.value);
  const buttons = BUTTONS.includes(selectedButton) ? [selectedButton] : BUTTONS;
  if (djPowerMode) {
    renderDjPowerCalculator(buttons, rawScore, score);
    return;
  }
  if (pointMode) {
    renderPointCalculator(rawScore, score, floorLabel);
    return;
  }
  const baseConstant = baseDifficultyConstantForFloor(floorLabel);
  const point = rawScore === "" ? NaN : scoreToPoint(score);
  const hasLiveScale = isValidButtonTop50BaseMax(state.buttonTop50BaseMax);

  logPowerCalculatorContext.textContent = `${buttons.length === 1 ? `${buttons[0]}B` : "전체 버튼"} · floor ${floorLabel} · 관계값 ${currentFloorRelation().toFixed(3).replace(/0+$/, "").replace(/\.$/, "")}`;
  renderLogPowerScoreTable(buttons);
  if (!Number.isFinite(point) || !Number.isFinite(baseConstant)) {
    logPowerCalculatorResults.innerHTML = `<div class="achievementEmpty">floor와 score를 확인해 주세요.</div>`;
    logPowerCalculatorBreakdown.textContent = "";
    return;
  }

  logPowerCalculatorResults.innerHTML = buttons.map((button) => {
    const difficultyConstant = difficultyConstantForFloor(floorLabel, button);
    const logPower = point * difficultyConstant;
    const floorMax = 10 * difficultyConstant;
    return `<article class="logPowerCalculatorCard" data-button="${button}">
      <span>${button}B</span>
      <strong>${logPower.toFixed(2)}</strong>
      <small>상수 ${difficultyConstant.toFixed(4)} · 최대 ${floorMax.toFixed(2)}</small>
    </article>`;
  }).join("");
  const capLabel = score > 99.9 ? " · 99.9로 상한 적용" : "";
  logPowerCalculatorBreakdown.innerHTML = `<span>Score Point <strong>${point.toFixed(4)}</strong>${capLabel}</span><span>floor 기본 상수 <strong>${baseConstant.toFixed(4)}</strong></span><span>${hasLiveScale ? "최신 곡 목록" : "내장값"} 기준 버튼별 TOP50 5000 보정</span>`;
}

function formatRelativeElapsed(value, now = Date.now()) {
  const time = new Date(value).getTime();
  if (!Number.isFinite(time)) return "";
  const elapsedMinutes = Math.max(0, Math.floor((now - time) / 60000));
  if (elapsedMinutes < 1) return "방금 전";
  if (elapsedMinutes < 60) return `${elapsedMinutes}분 전`;
  const elapsedHours = Math.floor(elapsedMinutes / 60);
  if (elapsedHours < 24) return `${elapsedHours}시간 전`;
  const elapsedDays = Math.floor(elapsedHours / 24);
  if (elapsedDays < 30) return `${elapsedDays}일 전`;
  return `${Math.floor(elapsedDays / 30)}달 전`;
}

async function drawAchievementImageV2({ nickname, rows, columns, profile }) {
  const margin = ACHIEVEMENT_IMAGE_MARGIN;
  const gap = ACHIEVEMENT_IMAGE_GAP;
  const cardW = 500;
  const cardH = 460;
  const width = margin * 2 + columns * cardW + Math.max(0, columns - 1) * gap;
  const headerH = 150;
  const rowCount = Math.ceil(rows.length / columns);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = margin * 2 + headerH + rowCount * cardH + Math.max(0, rowCount - 1) * gap;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f4f6f8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#151922";
  setCanvasFontToFit(ctx, "V-LOG RECENT ACHIEVEMENTS", 900, 38, 16, width - margin * 2);
  ctx.fillText("V-LOG RECENT ACHIEVEMENTS", margin, 56);
  ctx.fillStyle = "#1268b3";
  ctx.font = "900 29px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, nickname, margin, 98, width - margin * 2);
  ctx.fillStyle = "#586274";
  ctx.font = "700 15px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, `${rows.length} achievements · ${profile.selectedButton ? `${profile.selectedButton}B` : "all buttons"} · ${formatDate(new Date().toISOString())}`, margin, 126, width - margin * 2);
  const jackets = await Promise.all(rows.map((row) => loadImage(getJacketUrl(row))));
  rows.forEach((row, index) => {
    const x = margin + (index % columns) * (cardW + gap);
    const y = margin + headerH + Math.floor(index / columns) * (cardH + gap);
    drawAchievementImageV2Card(ctx, row, jackets[index], x, y, cardW, cardH);
  });
  return canvas;
}

function drawAchievementImageV2Card(ctx, row, jacket, x, y, w, h) {
  drawRoundRect(ctx, x, y, w, h, 8, "#ffffff", "#d9dee7");
  const jacketSize = 152;
  const jacketX = x + 18;
  const jacketY = y + 18;
  if (jacket) {
    ctx.save(); roundedClip(ctx, jacketX, jacketY, jacketSize, jacketSize, 7); ctx.drawImage(jacket, jacketX, jacketY, jacketSize, jacketSize); ctx.restore();
  }
  const textX = jacketX + jacketSize + 18;
  ctx.fillStyle = "#171a1f"; ctx.font = "900 24px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, row.name, textX, y + 50, w - (textX - x) - 18);
  ctx.fillStyle = "#586274"; ctx.font = "800 14px Segoe UI, Malgun Gothic, Arial";
  drawTextFit(ctx, `${row.button}B · ${row.pattern} · Lv.${row.level} · floor ${row.floorName}`, textX, y + 78, w - (textX - x) - 18);
  drawTextFit(ctx, formatAchievementElapsed(row.previousUpdatedAt, row.currentUpdatedAt), textX, y + 108, w - (textX - x) - 18);
  const areaY = y + 190;
  const cellGap = 8;
  const cellW = (w - 36 - cellGap * 2) / 3;
  if (!row.previousUpdatedAt) {
    const resultW = cellW * 2 + cellGap;
    drawAchievementV2Block(ctx, "성과", row.currentUpdatedAt, row.currentScore, row.currentLogPower, row.currentPoint, row.currentDjPower, row.currentRanks, x + 18, areaY, resultW, h - 208, true);
    drawAchievementV2NewBlock(ctx, x + 18 + resultW + cellGap, areaY, cellW, h - 208);
    return;
  }
  drawAchievementV2Block(ctx, "기존", row.previousUpdatedAt, row.previousScore, row.previousLogPower, row.previousPoint, row.previousDjPower, row.previousRanks, x + 18, areaY, cellW, h - 208, false);
  drawAchievementV2Delta(ctx, row, x + 18 + cellW + cellGap, areaY, cellW, h - 208);
  drawAchievementV2Block(ctx, "성과", row.currentUpdatedAt, row.currentScore, row.currentLogPower, row.currentPoint, row.currentDjPower, row.currentRanks, x + 18 + (cellW + cellGap) * 2, areaY, cellW, h - 208, true);
}

function drawAchievementV2NewBlock(ctx, x, y, w, h) {
  drawRoundRect(ctx, x, y, w, h, 7, "#f7f9fc", "#e2e7ef");
  ctx.fillStyle = "#687282";
  ctx.font = "900 44px Segoe UI, Malgun Gothic, Arial";
  ctx.textAlign = "center";
  ctx.fillText("NEW", x + w / 2, y + h / 2);
  ctx.textAlign = "left";
}

function drawAchievementV2Block(ctx, label, updatedAt, score, lp, pt, dp, ranks, x, y, w, h, accent) {
  drawRoundRect(ctx, x, y, w, h, 7, accent ? "#eef6fc" : "#f7f9fc", accent ? "#b9d7ee" : "#e2e7ef");
  if (!updatedAt) { ctx.fillStyle = "#687282"; ctx.font = "900 44px Segoe UI, Malgun Gothic, Arial"; ctx.textAlign = "center"; ctx.fillText("NEW", x + w / 2, y + h / 2); ctx.textAlign = "left"; return; }
  ctx.fillStyle = accent ? "#1268b3" : "#687282"; drawV2Text(ctx, label, x + 12, y + 28, w - 24, 900, 18);
  ctx.fillStyle = "#586274"; drawV2Text(ctx, formatDate(updatedAt), x + 12, y + 48, w - 24, 700, 12);
  ctx.fillStyle = accent ? "#1268b3" : "#171a1f"; drawV2Text(ctx, formatValue(score, "score"), x + 12, y + 88, w - 24, 900, 31);
  ctx.fillStyle = "#586274";
  [["LP", lp, ranks?.lp], ["PT", pt, ranks?.pt], ["DP", dp, ranks?.dp]].forEach(([key, value, rank], index) => drawV2Text(ctx, `${key} ${formatProfileNumber(value)} · TOP ${rank || "-"}`, x + 12, y + 121 + index * 23, w - 24, 800, 13));
}

function drawAchievementV2Delta(ctx, row, x, y, w, h) {
  drawRoundRect(ctx, x, y, w, h, 7, "#f7f9fc", "#e2e7ef");
  ctx.fillStyle = "#687282"; ctx.font = "900 30px Segoe UI, Malgun Gothic, Arial"; ctx.textAlign = "center"; ctx.fillText("→", x + w / 2, y + 47);
  ctx.fillStyle = "#1268b3";
  drawV2Text(ctx, `Score ${formatSigned(row.scoreDiff, 2)}`, x + 12, y + 82, w - 24, 800, 14, "center");
  [["LP", row.logPowerDiff, row.previousRanks?.lp, row.currentRanks?.lp], ["PT", row.currentPoint - row.previousPoint, row.previousRanks?.pt, row.currentRanks?.pt], ["DP", row.currentDjPower - row.previousDjPower, row.previousRanks?.dp, row.currentRanks?.dp]].forEach(([label, value, beforeRank, afterRank], index) => {
    const lineY = y + 114 + index * 43;
    drawV2Text(ctx, `${label} ${formatSigned(value, 2)}`, x + 12, lineY, w - 24, 800, 14, "center");
    drawV2Text(ctx, `TOP ${beforeRank || "-"} → ${afterRank || "-"}`, x + 12, lineY + 18, w - 24, 700, 12, "center");
  });
  ctx.textAlign = "left";
}

function drawV2Text(ctx, text, x, y, maxWidth, weight, preferredSize, align = "left") {
  const previousAlign = ctx.textAlign;
  ctx.textAlign = align;
  setCanvasFontToFit(ctx, String(text || ""), weight, preferredSize, 8, maxWidth);
  ctx.fillText(String(text || ""), align === "center" ? x + maxWidth / 2 : x, y);
  ctx.textAlign = previousAlign;
}

function buildTop10095Rows(records) {
  const selectedButton = buttonFilter.value;
  const buttons = selectedButton ? [selectedButton] : ["4", "5", "6", "8"];
  const baseMaxByButton = simulatedTop50BaseMaxByButton(LOGPOWER95_FLOOR_RELATION) || {};
  return buttons.flatMap((button) => {
    const baseMax = Number(baseMaxByButton[String(button)]);
    const multiplier = Number.isFinite(baseMax) && baseMax > 0 ? TARGET_TOP50_MAX / baseMax : 1;
    return records
      .filter((row) => String(row.button) === String(button))
      .map((row) => {
        const floorName = getFloorLabel(row);
        const difficultyConstant = simulatedBaseDifficultyConstant(floorName, LOGPOWER95_FLOOR_RELATION) * multiplier;
        return {
          ...row,
          floorName,
          scorePoint: scoreToPoint95(Number(row.score)),
          difficultyConstant,
          floorMaxPoint: 10 * difficultyConstant,
          logPower: scoreToPoint95(Number(row.score)) * difficultyConstant,
        };
      })
      .filter((row) => Number.isFinite(row.logPower))
      .sort((a, b) => b.logPower - a.logPower || b.score - a.score || compare(a.name, b.name))
      .slice(0, 100)
      .map((row, index) => ({ ...row, rank: index + 1 }));
  });
}

function renderPointCalculator(rawScore, score, floorLabel) {
  const maxRating = pointMaxRatingForFloor(floorLabel);
  const maxCombo = pointCalculatorMaxCombo.checked;
  const rating = rawScore === "" ? NaN : estimateTierRating(score, maxRating, maxCombo);
  const pointPercent = rawScore === "" ? NaN : tierPointPercentForScore(score);
  const maximumPoint = estimateTierRating(100, maxRating, maxCombo);
  logPowerCalculatorContext.textContent = `floor ${floorLabel} · maxRating ${Number.isFinite(maxRating) ? maxRating.toFixed(2) : "-"} · ${maxCombo ? "MAX COMBO" : "MAX COMBO 아님 (-2)"}`;
  renderPointScoreTable(maxCombo);
  if (!Number.isFinite(rating) || !Number.isFinite(pointPercent)) {
    logPowerCalculatorResults.innerHTML = `<div class="achievementEmpty">floor와 score를 확인해 주세요.</div>`;
    logPowerCalculatorBreakdown.textContent = "";
    return;
  }
  logPowerCalculatorResults.innerHTML = `<article class="logPowerCalculatorCard">
    <span>POINT</span>
    <strong>${rating.toFixed(2)}</strong>
    <small>최대 ${maximumPoint.toFixed(2)} · 점수 보정률 ${pointPercent.toFixed(4)}%</small>
  </article>`;
  logPowerCalculatorBreakdown.innerHTML = `<span>floor ${floorLabel} · maxRating <strong>${maxRating.toFixed(2)}</strong></span><span>MAX COMBO <strong>${maxCombo ? "적용" : "미적용 (-2.00)"}</strong></span><span>score ${score.toFixed(2)} 기준 POINT를 계산합니다.</span>`;
}

function renderDjPowerCalculator(buttons, rawScore, score) {
  const pattern = djPowerCalculatorPattern.value;
  const level = Math.min(15, Math.max(1, Number(djPowerCalculatorLevel.value)));
  const rawMax = maxDjPowerForPattern(pattern, level);
  const scoreRatio = rawScore === "" ? NaN : djPowerScoreRatio(score);
  logPowerCalculatorContext.textContent = `${buttons.length === 1 ? `${buttons[0]}B` : "전체 버튼"} · ${pattern} Lv.${level} · 보정 전 DJPower 기준`;
  renderDjPowerScoreTable(pattern);
  if (!Number.isFinite(rawMax) || !Number.isFinite(scoreRatio)) {
    logPowerCalculatorResults.innerHTML = `<div class="achievementEmpty">패턴, 레벨과 score를 확인해 주세요.</div>`;
    logPowerCalculatorBreakdown.textContent = "";
    return;
  }

  const rawDjPower = rawMax * scoreRatio;
  logPowerCalculatorResults.innerHTML = buttons.map((button) => {
    const scale = getDjPowerTop100Scale(button);
    const normalized = rawDjPower * scale.multiplier;
    const normalizedMax = rawMax * scale.multiplier;
    return `<article class="logPowerCalculatorCard" data-button="${button}">
      <span>${button}B</span>
      <strong>${rawDjPower.toFixed(4)}</strong>
      <small>최대 ${rawMax.toFixed(4)} · TOP100 보정 ${normalized.toFixed(2)} / ${normalizedMax.toFixed(2)}</small>
    </article>`;
  }).join("");
  logPowerCalculatorBreakdown.innerHTML = `<span>Score 보정률 <strong>${scoreRatio.toFixed(6)}</strong></span><span>원본 최대 DJPower <strong>${rawMax.toFixed(4)}</strong></span><span>원본 DJPower <strong>${rawDjPower.toFixed(4)}</strong></span><span>TOP100 보정값은 참고용이며, 버튼별 베이직 70 + 뉴탭 30 합계가 10000이 되도록 계산합니다.</span>`;
}

function getDjPowerTop100Scale(button) {
  return state.djPowerTop100MaxByButton?.[String(button)] || FALLBACK_DJPOWER_TOP100_MAX_BY_BUTTON[String(button)];
}

function renderDjPowerScoreTable(pattern) {
  const rawTarget = logPowerCalculatorTarget.value.trim();
  const target = Number(rawTarget);
  if (rawTarget === "" || !Number.isFinite(target) || target < 0) {
    logPowerCalculatorScoreTable.innerHTML = `<tbody><tr><td class="empty">0 이상의 DJPower와 올바른 패턴·레벨을 입력해 주세요.</td></tr></tbody>`;
    return;
  }
  const rows = Array.from({ length: 15 }, (_, index) => 15 - index).map((level) => {
    const rawMax = maxDjPowerForPattern(pattern, level);
    const score = requiredScoreForDjPower(target, rawMax);
    const scoreText = target === 0
      ? "90.00 미만"
      : Number.isFinite(score) ? score.toFixed(2) : "도달 불가";
    return `<tr><td>${pattern}</td><td class="num">${level}</td><td class="num">${rawMax.toFixed(4)}</td><td class="num${Number.isFinite(score) || target === 0 ? "" : " calculatorImpossible"}">${scoreText}</td></tr>`;
  }).join("");
  logPowerCalculatorScoreTable.innerHTML = `<thead><tr><th>패턴</th><th>레벨</th><th>원본 최대 DJPower</th><th>최소 Score</th></tr></thead><tbody>${rows}</tbody>`;
}

function requiredScoreForDjPower(target, rawMax) {
  if (!Number.isFinite(target) || target < 0 || !Number.isFinite(rawMax) || rawMax <= 0) return NaN;
  if (target === 0) return 0;
  if (target > rawMax + 1e-9) return NaN;
  let low = 90;
  let high = 100;
  for (let index = 0; index < 60; index += 1) {
    const middle = (low + high) / 2;
    if (djPowerScoreRatio(middle) * rawMax >= target) high = middle;
    else low = middle;
  }
  return Math.min(100, Math.ceil((high - 1e-9) * 100) / 100);
}

function renderPointScoreTable(maxCombo) {
  const rawTarget = logPowerCalculatorTarget.value.trim();
  const target = Number(rawTarget);
  if (rawTarget === "" || !Number.isFinite(target) || target < 0) {
    logPowerCalculatorScoreTable.innerHTML = `<tbody><tr><td class="empty">0 이상의 POINT를 입력해 주세요.</td></tr></tbody>`;
    return;
  }
  const rows = floorLabels.map((floorLabel) => {
    const maxRating = pointMaxRatingForFloor(floorLabel);
    const maximum = estimateTierRating(100, maxRating, maxCombo);
    const score = requiredScoreForPoint(target, maxRating, maxCombo);
    const scoreText = target === 0 ? "90.00 이하" : Number.isFinite(score) ? score.toFixed(2) : "도달 불가";
    return `<tr><td>${floorLabel}</td><td class="num">${maxRating.toFixed(2)}</td><td class="num">${maximum.toFixed(2)}</td><td class="num${Number.isFinite(score) || target === 0 ? "" : " calculatorImpossible"}">${scoreText}</td></tr>`;
  }).join("");
  logPowerCalculatorScoreTable.innerHTML = `<thead><tr><th>floor</th><th>maxRating</th><th>최대 POINT</th><th>목표 ${target.toFixed(2)} 최소 Score${maxCombo ? "" : " (MAX COMBO 아님)"}</th></tr></thead><tbody>${rows}</tbody>`;
}

function requiredScoreForPoint(target, maxRating, maxCombo) {
  if (!Number.isFinite(target) || target < 0 || !Number.isFinite(maxRating) || maxRating <= 0) return NaN;
  if (target === 0) return 0;
  const maximum = estimateTierRating(100, maxRating, maxCombo);
  if (!Number.isFinite(maximum) || target > maximum + 1e-9) return NaN;
  let low = 0;
  let high = 100;
  for (let index = 0; index < 60; index += 1) {
    const middle = (low + high) / 2;
    if (estimateTierRating(middle, maxRating, maxCombo) >= target) high = middle;
    else low = middle;
  }
  return Math.min(100, Math.ceil((high - 1e-9) * 100) / 100);
}

function buildDjPowerTop100Rows(records, selectedButton = buttonFilter.value) {
  const buttons = selectedButton ? [selectedButton] : ["4", "5", "6", "8"];
  return buttons.flatMap((button) => {
    const scale = getDjPowerTop100Scale(button);
    const multiplier = Number(scale?.multiplier);
    if (!Number.isFinite(multiplier) || multiplier <= 0) return [];
    const buttonRows = records.filter((row) => String(row.button) === String(button));
    return [
      buildDjPowerGroupRows(buttonRows.filter((row) => !isNewTabRecord(row)), "베이직", 70, multiplier),
      buildDjPowerGroupRows(buttonRows.filter((row) => isNewTabRecord(row)), "뉴탭", 30, multiplier),
    ].flat();
  });
}

function isNewTabRecord(row) {
  return (state.songNewTabByTitle?.[String(row?.title)] ?? row?.newTab) === true;
}

function rawDjPowerMaximum(row) {
  const maximum = Number(row.maxDjpower);
  return row.maxDjpower != null && row.maxDjpower !== "" && Number.isFinite(maximum)
    ? maximum : maxDjPowerForPattern(row.pattern, row.level);
}

function buildDjPowerGroupRows(records, group, limit, multiplier) {
  return records.map((row) => {
    const rawMaxDjPower = rawDjPowerMaximum(row);
    const fallbackDjPower = djPowerScoreRatio(Number(row.score)) * rawMaxDjPower;
    const hasRaw = row.djpower !== null && row.djpower !== undefined && row.djpower !== "" && Number.isFinite(Number(row.djpower));
    const rawDjPower = hasRaw ? Number(row.djpower) : fallbackDjPower;
    return {
      ...row,
      djPowerGroup: group,
      rawDjPower,
      rawMaxDjPower,
      normalizedDjPower: rawDjPower * multiplier,
      normalizedMaxDjPower: rawMaxDjPower * multiplier,
    };
  })
    .filter((row) => Number.isFinite(row.normalizedDjPower))
    .sort((a, b) => b.normalizedDjPower - a.normalizedDjPower || b.score - a.score || compare(a.name, b.name))
    .slice(0, limit)
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

const DJPOWER_RATIO_CORRECTIONS = [
  [90, 91.5, 0.00133925276755, -0.000827813926188, -0.000727142689261],
  [91.5, 92.7, -0.0000302157879147, -0.0011173084284, 0.00058527820861],
  [92.7, 93.5, -0.000555336293971, 0.0000546418528992, 0.000552262959846],
  [93.5, 94, 0.000045340586611, 0.000778365038929, 0.00000934565038842],
  [94, 94.5, 0.000769650767903, 0.00104883996517, -0.00121883759762],
  [94.5, 94.7, 0.000589735021517, -0.000630216878011, 0.000164751335448],
  [94.7, 95, 0.000125045435597, -0.000481024831529, 0.000539123225401],
  [95, 95.6, 0.000167978494033, 0.00151796797252, 0.00193223700625],
  [95.6, 95.7, 0.00343638812997, 0.000667299018568, -0.000465188739228],
  [95.7, 95.9, 0.00366532110036, -0.000132929176003, -0.0016353566631],
  [95.9, 96, 0.0018798971141265, -0.0017813571144367, -0.00049721659296069],
  [96, 96.1, -0.00043709175265470226, -0.007134511863114806, 0],
  [96.1, 96.5, -0.00753084347148, -0.026874472545, 0.000421219780493],
  [96.5, 96.8, 0.00400635502163, -0.0030578608868, 0.00199497499055],
  [96.8, 97, 0.00288257373477, 0.000381625319869, 0.0000524367538718],
  [97, 97.25, 0.00328570312507, 0.000587033088076, -0.000748758452502],
  [97.25, 97.5, 0.00310374364549, -0.000970990409951, -0.00135969085482],
  [97.5, 98, 0.000743661680381, 0.00176544561258, -0.00643012112583],
  [98, 98.1, 0.00159999636767, -0.000700356254607, -0.000250100806514],
  [98.1, 98.2, 0.00292678853318, -0.00119808765255, -0.000242260538942],
  [98.2, 98.3, 0.00384124884717, -0.0016965321241, -0.000221095363129],
  [98.3, 98.4, 0.00434410459004, -0.00215564910564, -0.000226043889249],
  [98.4, 98.5, 0.00445285730402, -0.00261032253276, -0.000215443907861],
  [98.5, 98.6, 0.00417826431667, -0.0022393924029, -0.000187083234789],
  [98.6, 98.7, 0.00436304016269, -0.0026233920467, -0.000191499606077],
  [98.7, 98.8, 0.0042212699324, -0.00299921705905, -0.000174951330677],
  [98.8, 98.9, 0.00376829563607, -0.00334994886411, -0.000160351704146],
  [98.9, 99, 0.00302840314398, -0.00366868642443, -0.000155280170389],
  [99, 99.1, 0.00202488701614, -0.00227238436636, -0.000126880784335],
  [99.1, 99.2, 0.00248633408586, -0.00251932305533, -0.000118143095945],
  [99.2, 99.3, 0.00275091965247, -0.00275060132811, -0.000100174518723],
  [99.3, 99.4, 0.00284041700615, -0.00295626219847, -0.0000906824678761],
  [99.4, 99.5, 0.00276747752062, -0.00313786512847, -0.0000830063393003],
  [99.5, 99.6, 0.00255095228039, -0.00324926888745, 0.0000707171117549],
  [99.6, 99.7, 0.00237216863486, -0.00310684528289, 0.0000680452635529],
  [99.7, 99.8, 0.0023334833227, -0.00297059084667, 0.0000659088876404],
  [99.8, 99.9, 0.0024287028903, 0.000494898548295, 0.0000620797724145],
  [99.9, 100, 0.00265256120891, -0.00271244020383, 0.0000599542223241],
];

function djPowerScoreRatioBase(score) {
  const x = Number(score);
  if (!Number.isFinite(x) || x < 90 || x > 100) return 0;
  const lowExponential = (value) => (24 / 135) * Math.exp((8 / 9) * (value - 95)) + 0.125;
  const highExponential = (value) => (24 / 135) * Math.exp((2 / 3) * (value - 95)) + 0.125;
  if (x <= 94.5) return lowExponential(x);
  if (x < 95.5) {
    return lowExponential(94.5)
      + (highExponential(95.5) - lowExponential(94.5)) * (x - 94.5)
      + ((x - 94.5) * (x - 95.5)) / 30;
  }
  if (x < 96) return highExponential(x);
  if (x < 96.5) return highExponential(96) + 2 * (highExponential(96.5) - highExponential(96)) * (x - 96);
  const logarithmic = (80 / 297) * Math.log((x - 95) / 5) + 10 / 11;
  if (x < 97.5) return logarithmic * ((3 * x - 250.5) / 40);
  if (x < 98) return logarithmic * ((x - 76.5) / 20);
  if (x < 98.5) return logarithmic * ((3 * x - 186.5) / 100);
  if (x < 99) return logarithmic * ((x - 44) / 50);
  if (x < 100) return (8 / 27) * Math.log((x - 95) / 5) + 1;
  return 1;
}

function djPowerScoreRatio(score) {
  const x = Number(score);
  const base = djPowerScoreRatioBase(x);
  if (!Number.isFinite(x) || x < 90 || x >= 100) return base;
  const segment = DJPOWER_RATIO_CORRECTIONS.find(([min, max]) => x >= min && x < max);
  if (!segment) return base;
  const [min, max, a, b, c] = segment;
  const t = (x - min) / (max - min);
  return Math.min(1, Math.max(0, base + a + b * t + c * t * t));
}

function renderDjPowerTop100Summary(rows) {
  const buttons = buttonFilter.value ? [buttonFilter.value] : ["4", "5", "6", "8"];
  tableSummary.innerHTML = buttons.map((button) => {
    const buttonRows = rows.filter((row) => String(row.button) === button);
    const basicRows = buttonRows.filter((row) => row.djPowerGroup === "베이직");
    const newRows = buttonRows.filter((row) => row.djPowerGroup === "뉴탭");
    const total = buttonRows.reduce((sum, row) => sum + Number(row.normalizedDjPower || 0), 0);
    const basic = basicRows.reduce((sum, row) => sum + Number(row.normalizedDjPower || 0), 0);
    const newTotal = newRows.reduce((sum, row) => sum + Number(row.normalizedDjPower || 0), 0);
    return `<div class="tableMetric tableMetricAction djPowerMetric">
      <span>${button}B DJPower TOP100</span>
      <strong>${total.toFixed(2)} / ${DJPOWER_TARGET_TOP100_MAX.toLocaleString()}</strong>
      <small>베이직 ${basic.toFixed(2)} (${basicRows.length}/70) · 뉴탭 ${newTotal.toFixed(2)} (${newRows.length}/30)</small>
      <small>공식 ${formatProfileNumber(state.payload.djClasses?.find((row) => String(row.button) === button)?.djPowerConversion)} · 위 합계는 표시 조건 기준</small>
    </div>`;
  }).join("");
  tableSummary.hidden = false;
}

function renderLogPowerScoreTable(buttons) {
  const rawTarget = logPowerCalculatorTarget.value.trim();
  const target = Number(rawTarget);
  if (rawTarget === "" || !Number.isFinite(target) || target < 0) {
    logPowerCalculatorScoreTable.innerHTML = `<tbody><tr><td class="empty">0 이상의 LogPower를 입력해 주세요.</td></tr></tbody>`;
    return;
  }

  const header = `<thead><tr><th>floor</th>${buttons.map((button) => `<th>${button}B 최소 Score</th>`).join("")}</tr></thead>`;
  const rows = [...floorLabels].reverse().map((floorLabel) => {
    const cells = buttons.map((button) => {
      const constant = difficultyConstantForFloor(floorLabel, button);
      const floorMax = 10 * constant;
      const score = requiredScoreForLogPower(target, constant);
      if (target === 0) return `<td class="num" title="floorMax ${floorMax.toFixed(2)}">97.00 이하</td>`;
      if (!Number.isFinite(score)) return `<td class="num calculatorImpossible" title="floorMax ${floorMax.toFixed(2)}">도달 불가</td>`;
      return `<td class="num" title="floorMax ${floorMax.toFixed(2)}">${score.toFixed(2)}</td>`;
    }).join("");
    return `<tr><td>${floorLabel}</td>${cells}</tr>`;
  }).join("");
  logPowerCalculatorScoreTable.innerHTML = header + `<tbody>${rows}</tbody>`;
}

function requiredScoreForLogPower(logPower, difficultyConstant) {
  if (!Number.isFinite(logPower) || logPower < 0 || !Number.isFinite(difficultyConstant) || difficultyConstant <= 0) return NaN;
  if (logPower === 0) return 97;
  const point = logPower / difficultyConstant;
  if (point > 10 + 1e-9) return NaN;
  const score = 100 - 3 * Math.pow(SCORE_BASE, -Math.min(10, point));
  return Math.min(99.9, Math.ceil((score - 1e-9) * 100) / 100);
}

function scoreToPoint(score) {
  if (!Number.isFinite(score)) return NaN;
  const capped = Math.min(score, 99.9);
  if (capped <= 97) return 0;
  const point = -Math.log((100 - capped) / 3) / Math.log(SCORE_BASE);
  return Math.max(0, Math.min(10, point));
}

function buildGrowthGuideRows() {
  const records = filterRows(state.payload?.records || []);
  const top50ByButton = new Map();
  for (const button of buttonFilter.value ? [String(buttonFilter.value)] : BUTTONS.map(String)) {
    const ranked = records
      .filter((row) => String(row.button) === button)
      .map((row) => ({ row, logPower: scoreToPoint(Number(row.score)) * difficultyConstantForFloor(getFloorLabel(row), button) }))
      .filter((item) => Number.isFinite(item.logPower))
      .sort((a, b) => b.logPower - a.logPower);
    top50ByButton.set(button, ranked.length >= 50 ? ranked[49].logPower : 0);
  }
  const topKeys = new Set();
  for (const button of top50ByButton.keys()) {
    records
      .filter((row) => String(row.button) === button)
      .map((row) => ({ row, logPower: scoreToPoint(Number(row.score)) * difficultyConstantForFloor(getFloorLabel(row), button) }))
      .filter((item) => Number.isFinite(item.logPower))
      .sort((a, b) => b.logPower - a.logPower)
      .slice(0, 50)
      .forEach((item) => topKeys.add(recordKey(item.row)));
  }
  return records.map((row) => {
    const floorLabel = getFloorLabel(row);
    const constant = difficultyConstantForFloor(floorLabel, row.button);
    const logPower = scoreToPoint(Number(row.score)) * constant;
    const maxLogPower = 10 * constant;
    const cutoff = top50ByButton.get(String(row.button)) || 0;
    const entryScore = requiredScoreForLogPower(cutoff, constant);
    const entryScorePoint = cutoff / constant;
    const isTop50 = topKeys.has(recordKey(row));
    return {
      ...row,
      floorName: floorLabel,
      logPower,
      maxLogPower,
      cutoff,
      entryScore,
      entryScorePoint,
      gapToCutoff: logPower - cutoff,
      potentialGap: maxLogPower - cutoff,
      isTop50,
      guideStatus: isTop50 ? "TOP50" : maxLogPower >= cutoff ? "진입 가능" : "범위 밖",
    };
  }).filter((row) => Number.isFinite(row.logPower) && Number.isFinite(row.maxLogPower));
}

function renderGrowthGuide() {
  if (!state.payload || viewSelect.value !== "growthGuide") return;
  const allRows = buildGrowthGuideRows();
  const mode = growthGuideModeSelect.value;
  const sortRowsForGuide = (rows) => rows.sort((a, b) => growthGuideSortSelect.value === "logPower"
    ? Number(b.logPower) - Number(a.logPower) || floorIndex(a.floorName) - floorIndex(b.floorName) || compare(a.name, b.name)
    : floorIndex(b.floorName) - floorIndex(a.floorName) || compare(a.button, b.button) || compare(a.name, b.name) || compare(a.pattern, b.pattern));
  const top50Rows = sortRowsForGuide(allRows.filter((row) => row.isTop50));
  const potentialRows = sortRowsForGuide(allRows.filter((row) => !row.isTop50 && row.maxLogPower >= row.cutoff));
  const rows = mode === "top50" ? top50Rows : mode === "potential" ? potentialRows : [...top50Rows, ...potentialRows];
  const top50 = allRows.filter((row) => row.isTop50).length;
  const potential = allRows.filter((row) => !row.isTop50 && row.maxLogPower >= row.cutoff).length;
  growthGuideSummary.innerHTML = [
    ["현재 Top50", top50],
    ["99.9 진입 가능", potential],
    ["표시", rows.length],
  ].map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("");
  const columns = [["guideStatus", "상태"], ["button", "button"], ["name", "name"], ["pattern", "pattern"], ["level", "level"], ["floorName", "floor"], ["score", "score"], ["logPower", "현재 LogPower"], ["cutoff", "Top50 진입선"], ["maxLogPower", "99.9 LogPower"], ["potentialGap", "진입 여유"]];
  const renderRows = (target, rows) => {
    target.innerHTML = rows.length
      ? `<thead><tr>${columns.map(([, label]) => `<th>${escapeHtml(label)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr class="${row.isTop50 ? "growthGuideTop50" : ""}">${columns.map(([key]) => renderGrowthGuideCell(row, key)).join("")}</tr>`).join("")}</tbody>`
      : `<tbody><tr><td class="empty">해당 기록이 없습니다.</td></tr></tbody>`;
  };
  const unrecordedRows = renderGrowthGuideScatter(allRows, potentialRows);
  renderRows(growthGuideTop50Table, top50Rows);
  renderRows(growthGuidePotentialTable, sortRowsForGuide([...potentialRows, ...unrecordedRows]));
}

function renderGrowthGuideScatter(allRows, potentialRows) {
  const metric = growthGuideMetricSelect.value;
  const config = metric === "score" ? { low: "entryScore", high: null, fixedHigh: 99.9, value: (row) => Number(row.score), label: "Score" }
    : metric === "scorePoint" ? { low: "entryScorePoint", high: null, fixedHigh: 10, value: (row) => scoreToPoint(Number(row.score)), label: "scorePoint" }
      : { low: "cutoff", high: "maxLogPower", fixedHigh: null, value: (row) => Number(row.logPower), label: "LogPower" };
  const recordedKeys = new Set(allRows.map(recordKey));
  const cutoffByButton = new Map(allRows.map((row) => [String(row.button), row.cutoff]));
  const unrecorded = (loadHangySongCatalog()?.songs || []).flatMap((song) => BUTTONS.flatMap((button) => Object.entries(song?.patterns?.[`${button}B`] || {}).flatMap(([pattern, item]) => {
    if (buttonFilter.value && String(button) !== buttonFilter.value) return [];
    if (patternFilter.value && pattern !== patternFilter.value) return [];
    const floorName = getFloorLabel(item) || (Number.isFinite(Number(item.floor)) ? `${Math.floor(Number(item.floor) / 10)}.${Number(item.floor) % 10}` : "");
    const base = { title: Number(song.title), button, pattern, name: song.name || `#${song.title}`, level: item.level, floorName, score: 0 };
    if (recordedKeys.has(recordKey(base))) return [];
    const constant = difficultyConstantForFloor(base.floorName, button);
    const cutoff = cutoffByButton.get(String(button)) || 0;
    const maxLogPower = 10 * constant;
    if (!Number.isFinite(constant) || maxLogPower < cutoff) return [];
    return [{ ...base, logPower: 0, cutoff, maxLogPower, potentialGap: maxLogPower - cutoff, entryScore: requiredScoreForLogPower(cutoff, constant), entryScorePoint: cutoff / constant, guideStatus: "진입 가능 (미기록)", virtual: true }];
  })));
  const potential = [...potentialRows, ...unrecorded];
  renderGrowthGuideRangeChart(growthGuideChart, potential, config.low, config.high, config.label, config.fixedHigh, allRows.filter((row) => row.isTop50), config.value);
  if (!loadHangySongCatalog()) ensureHangySongCatalog(false).then(() => renderGrowthGuide()).catch(() => {});
  return unrecorded;
}

function renderGrowthGuideCell(row, key) {
  if (key === "scorePoint") return `<td class="num">${formatValue(scoreToPoint(Number(row.score)), "scorePoint")}</td>`;
  if (["logPower", "cutoff", "maxLogPower", "potentialGap"].includes(key)) return `<td class="num">${Number(row[key]).toFixed(2)}</td>`;
  return renderCell(row, key);
}

function renderGrowthGuideRangeChart(element, rows, lowKey, highKey, label, fixedHigh, top50Rows = [], valueForRow = () => NaN) {
  const height = Math.max(240, Number(growthGuideChartHeightInput.value) || 430);
  setChartHeight(element, height);
  const width = Math.max(760, element.clientWidth || 900);
  const pad = { left: 54, right: 18, top: 18, bottom: 42 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const labels = [...new Set([...rows, ...top50Rows].map((row) => row.floorName).filter(Boolean))].sort((a, b) => floorIndex(a) - floorIndex(b));
  if (!labels.length) {
    element.innerHTML = `<div class="empty">표시할 기록이 없습니다.</div>`;
    return;
  }
  const ranges = new Map(labels.map((floor) => [floor, []]));
  for (const row of rows) {
    const low = lowKey === "scorePoint" ? scoreToPoint(Number(row.score)) : Number(row[lowKey]);
    const high = fixedHigh ?? Number(row[highKey]);
    if (Number.isFinite(low) && Number.isFinite(high)) ranges.get(row.floorName).push([Math.min(low, high), Math.max(low, high)]);
  }
  const values = [...ranges.values()].flat();
  const pointValues = [...rows.map((row) => row.virtual ? 0 : valueForRow(row)), ...top50Rows.map(valueForRow)].filter(Number.isFinite);
  const lows = values.map(([low]) => low);
  const highs = values.map(([, high]) => high);
  const min = Math.max(0, Math.min(...lows, ...pointValues) - 0.05);
  const max = Math.max(min + 0.1, (fixedHigh ?? Math.max(...highs, ...pointValues)) + (fixedHigh ? 0 : 0.05));
  const xFor = (index, jitter = 0) => pad.left + (labels.length === 1 ? plotW / 2 : (index + jitter) * plotW / (labels.length - 1));
  const yFor = (value) => pad.top + (1 - (value - min) / (max - min)) * plotH;
  const bandWidth = Math.max(5, Math.min(16, plotW / Math.max(1, labels.length) * 0.55));
  const bands = labels.map((floor, index) => {
    const valuesForFloor = ranges.get(floor);
    if (!valuesForFloor?.length) return "";
    const low = Math.min(...valuesForFloor.map(([value]) => value));
    const high = Math.max(...valuesForFloor.map(([, value]) => value));
    const y = yFor(high);
    return `<rect class="growthGuideBand" x="${(xFor(index) - bandWidth / 2).toFixed(2)}" y="${y.toFixed(2)}" width="${bandWidth.toFixed(2)}" height="${Math.max(1, yFor(low) - y).toFixed(2)}"><title>${escapeHtml(floor)} · ${low.toFixed(2)} - ${high.toFixed(2)}</title></rect>`;
  }).join("");
  const scatterRows = [
    ...rows.filter((row) => !row.virtual).map((row) => ({ ...row, kind: "potential", value: valueForRow(row) })),
    ...top50Rows.map((row) => ({ ...row, kind: "top50", value: valueForRow(row) })),
  ].filter((row) => Number.isFinite(row.value));
  const packedOffsets = buildPackedChartOffsets(scatterRows, { labelOf: (row) => row.floorName, yOf: (row) => yFor(row.value), plotWidth: plotW, labelCount: labels.length });
  const points = scatterRows.map((row) => {
    const index = labels.indexOf(row.floorName);
    if (index < 0) return "";
    const radius = row.kind === "top50" ? 4.4 : 3.5;
    const packed = packedOffsets.get(recordKey(row)) || { x: 0, scale: 1 };
    const info = encodeURIComponent(JSON.stringify({ ...row, metricLabel: label, metricValue: row.value }));
    return `<circle class="chartDot ${row.kind === "top50" ? "top50Dot" : "growthGuidePotentialDot"}" cx="${xFor(index, packed.x).toFixed(2)}" cy="${yFor(row.value).toFixed(2)}" r="${(radius * packed.scale).toFixed(2)}" data-growth-info="${info}" tabindex="0"></circle>`;
  }).join("");
  const ticks = Array.from({ length: 5 }, (_, index) => min + (max - min) * index / 4);
  const grid = ticks.map((value) => `<line class="gridLine" x1="${pad.left}" x2="${pad.left + plotW}" y1="${yFor(value)}" y2="${yFor(value)}"></line><text class="axisLabel" x="${pad.left - 8}" y="${yFor(value) + 4}" text-anchor="end">${value.toFixed(2)}</text>`).join("");
  const xLabels = labels.map((floor, index) => index % Math.max(1, Math.ceil(labels.length / 10)) === 0 ? `<text class="axisLabel" x="${xFor(index)}" y="${height - 16}" text-anchor="middle">${escapeHtml(floor)}</text>` : "").join("");
  element.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="floor by ${escapeHtml(label)} guide range"><rect class="chartBg" x="0" y="0" width="${width}" height="${height}"></rect>${grid}${bands}${points}${xLabels}<text class="axisTitle" x="12" y="18">${escapeHtml(label)} · band: 진입선~99.9 · blue: TOP50 · dot: 진입 가능</text></svg>`;
  bindGrowthGuideTooltips();
}

function bindGrowthGuideTooltips() {
  growthGuideChart.querySelectorAll("[data-growth-info]").forEach((dot) => {
    const show = (event) => {
      const info = JSON.parse(decodeURIComponent(dot.dataset.growthInfo || "{}"));
      growthGuideTooltip.innerHTML = `<strong>${escapeHtml(info.name || "")}</strong><span>${escapeHtml(info.kind === "top50" ? "TOP50" : "진입 가능")} · ${escapeHtml(`${info.button}B ${info.pattern} · Lv.${info.level} · floor ${info.floorName}`)}</span><span>${escapeHtml(info.metricLabel)} ${escapeHtml(Number(info.metricValue).toFixed(2))}</span><span>score ${escapeHtml(Number(info.score).toFixed(2))}</span>`;
      growthGuideTooltip.hidden = false;
      growthGuideTooltip.style.left = `${Math.min(event.clientX + 14, window.innerWidth - growthGuideTooltip.offsetWidth - 12)}px`;
      growthGuideTooltip.style.top = `${Math.min(event.clientY + 14, window.innerHeight - growthGuideTooltip.offsetHeight - 12)}px`;
    };
    dot.addEventListener("mouseenter", show); dot.addEventListener("mousemove", show); dot.addEventListener("focus", show);
    dot.addEventListener("mouseleave", () => { growthGuideTooltip.hidden = true; }); dot.addEventListener("blur", () => { growthGuideTooltip.hidden = true; });
  });
}

function renderFloorAnalysis() {
  if (!state.payload || viewSelect.value !== "floorMinScore") return;
  const mode = floorAnalysisModeSelect.value;
  const button = floorAnalysisButtonSelect.value;
  const allRecords = (state.payload.records || []).filter((row) => !button || String(row.button) === button);
  const scopeFor = (row) => mode === "floor"
    ? getFloorLabel(row)
    : `${String(row.pattern || "").toUpperCase() === "SC" ? "SC" : "nonSC"} ${Number(row.level) || "-"}`;
  const scopes = [...new Set(allRecords.map(scopeFor).filter(Boolean))].sort((a, b) => {
    if (mode === "floor") return floorIndex(a) - floorIndex(b);
    const aSc = a.startsWith("SC") ? 1 : 0; const bSc = b.startsWith("SC") ? 1 : 0;
    return aSc - bSc || Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, ""));
  });
  const prior = floorAnalysisScopeSelect.value;
  floorAnalysisScopeSelect.innerHTML = scopes.map((scope) => `<option value="${escapeHtml(scope)}">${escapeHtml(scope)}</option>`).join("");
  floorAnalysisScopeSelect.value = scopes.includes(prior) ? prior : scopes[0] || "";
  const scope = floorAnalysisScopeSelect.value;
  floorAnalysisImageButton.disabled = mode !== "floor" || !scope;
  const rows = allRecords.filter((row) => scopeFor(row) === scope);
  const scores = rows.map((row) => Number(row.score)).filter(Number.isFinite);
  const rawMean = scores.length ? scores.reduce((sum, value) => sum + value, 0) / scores.length : NaN;
  const mean = Number.isFinite(rawMean) ? Math.floor(rawMean * 100) / 100 : NaN;
  const stddev = scores.length ? Math.sqrt(scores.reduce((sum, value) => sum + (value - mean) ** 2, 0) / scores.length) : NaN;
  const total = floorAnalysisTotalPatterns(mode, scope, button);
  const high = scores.length ? Math.max(...scores) : NaN;
  const low = scores.length ? Math.min(...scores) : NaN;
  floorAnalysisSummary.innerHTML = [["기록", `${rows.length}/${total ?? "-"}`], ["평균", formatValue(mean, "score")], ["표준편차", Number.isFinite(stddev) ? stddev.toFixed(3) : "-"], ["최고", formatValue(high, "score")], ["최저", formatValue(low, "score")]].map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("");
  const adjacentMeans = mode === "floor" ? floorAnalysisAdjacentMeans(allRecords, scope) : [];
  renderFloorAnalysisChart(rows, mean, stddev, adjacentMeans);
  renderFloorAnalysisMissing(mode, scope, button, rows);
  const sorted = rows.slice().sort((a, b) => {
    if (floorAnalysisSortSelect.value === "scoreAsc") return Number(a.score) - Number(b.score);
    if (floorAnalysisSortSelect.value === "name") return compare(a.name, b.name);
    if (floorAnalysisSortSelect.value === "updatedAt") return new Date(b.updatedAt) - new Date(a.updatedAt);
    return Number(b.score) - Number(a.score);
  });
  const columns = [["button", "button"], ["name", "name"], ["pattern", "pattern"], ["level", "level"], ["floorName", "floor"], ["score", "score"], ["maxCombo", "max combo"], ["updatedAt", "updated"]];
  floorAnalysisTable.innerHTML = sorted.length ? `<thead><tr>${columns.map(([, label]) => `<th>${label}</th>`).join("")}</tr></thead><tbody>${sorted.map((row) => `<tr>${columns.map(([key]) => renderCell(row, key)).join("")}</tr>`).join("")}</tbody>` : `<tbody><tr><td class="empty">기록이 없습니다.</td></tr></tbody>`;
  if (!loadHangySongCatalog()) ensureHangySongCatalog(false).then(() => renderFloorAnalysis()).catch(() => {});
}

function exportFloorAnalysisImage() {
  if (!state.payload || floorAnalysisModeSelect.value !== "floor") return;
  const scope = floorAnalysisScopeSelect.value;
  if (!scope || floorIndex(scope) < 0) return;
  const button = floorAnalysisButtonSelect.value;
  state.floorMinImageRecords = (state.payload.records || [])
    .filter((record) => getFloorLabel(record) && (!button || String(record.button) === button));
  generateFloorMinScoreImage(scope, scope);
}

async function renderStaleRecommendations() {
  if (!state.payload || viewSelect.value !== "staleRecommendations") return;
  const renderToken = ++state.staleRecommendationRenderToken;
  const nickname = state.payload.nickname || getCurrentNickname();
  staleRecommendationsSummary.innerHTML = `<div class="metric"><span>상태</span><strong>계산 중</strong></div>`;
  try {
    const entries = await loadRecordHistories(nickname);
    if (renderToken !== state.staleRecommendationRenderToken || viewSelect.value !== "staleRecommendations") return;
    const historyByKey = new Map(entries.map((entry) => [recordKey(entry), entry]));
    let floorMin = floorIndex(staleFloorMinSelect.value);
    let floorMax = floorIndex(staleFloorMaxSelect.value);
    if (floorMin > floorMax) [floorMin, floorMax] = [floorMax, floorMin];
    let scoreMin = Number(staleScoreMinInput.value);
    let scoreMax = Number(staleScoreMaxInput.value);
    if (!Number.isFinite(scoreMin)) scoreMin = 0;
    if (!Number.isFinite(scoreMax)) scoreMax = 100;
    if (scoreMin > scoreMax) [scoreMin, scoreMax] = [scoreMax, scoreMin];
    const now = Date.now();
    const mode = staleRecommendationModeSelect.value;
    const records = (state.payload.records || []).filter((record) => {
      const score = Number(record.score);
      return (!buttonFilter.value || String(record.button) === buttonFilter.value)
        && floorIndex(getFloorLabel(record)) >= 0
        && Number.isFinite(score);
    });
    const floorStats = new Map();
    for (const record of records) {
      const key = `${record.button}|${getFloorLabel(record)}`;
      const values = floorStats.get(key) || [];
      values.push(Number(record.score));
      floorStats.set(key, values);
    }
    for (const [key, values] of floorStats) {
      const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
      const deviation = Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length);
      floorStats.set(key, { mean, deviation, count: values.length });
    }
    const rows = records.flatMap((record) => {
      const floorName = getFloorLabel(record);
      const currentFloor = floorIndex(floorName);
      const score = Number(record.score);
      if (score >= 100) return [];
      const updatedAt = new Date(record.updatedAt).getTime();
      if (currentFloor < floorMin || currentFloor > floorMax || score < scoreMin || score > scoreMax || !Number.isFinite(updatedAt)) return [];
      const stats = floorStats.get(`${record.button}|${floorName}`);
      const deficitZ = stats?.deviation > 0 ? Math.max(0, (stats.mean - score) / stats.deviation) : 0;
      if (mode === "belowFloorAverage" && !(score < stats?.mean && deficitZ > 0)) return [];
      const entry = historyByKey.get(recordKey(record));
      const manualFailures = getManualRefreshFailures(entry);
      const latestFailureAt = manualFailures.at(-1) || 0;
      const lastAttemptAt = Math.max(updatedAt, latestFailureAt);
      const historyCount = (entry?.history?.length || 0) + manualFailures.length;
      const elapsedDays = Math.max(0, (now - lastAttemptAt) / 86400000);
      const staleWeight = Math.log1p(elapsedDays) / Math.sqrt(Math.max(1, historyCount));
      const recommendationWeight = mode === "belowFloorAverage" ? staleWeight * deficitZ : staleWeight;
      return [{ ...record, floorName, score, updatedAtTime: updatedAt, lastAttemptAt, elapsedDays, historyCount, manualFailureCount: manualFailures.length, floorMean: stats?.mean, floorDeviation: stats?.deviation, deficitZ, recommendationWeight }];
    }).sort((a, b) => b.recommendationWeight - a.recommendationWeight
      || b.elapsedDays - a.elapsedDays
      || floorIndex(b.floorName) - floorIndex(a.floorName)
      || compare(a.name, b.name));
    const averageDays = rows.length ? rows.reduce((sum, row) => sum + row.elapsedDays, 0) / rows.length : 0;
    staleRecommendationsSummary.innerHTML = [
      ["추천 대상", `${rows.length}개`],
      ["평균 경과", `${averageDays.toFixed(1)}일`],
      ["최대 가중치", rows.length ? rows[0].recommendationWeight.toFixed(4) : "-"],
      ["계산식", mode === "belowFloorAverage" ? "기본 가중치 × (floor 평균 - score) / 표준편차" : "ln(1 + 경과일) / √히스토리 횟수"],
    ].map(([label, value]) => `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
    staleRecommendationsTable.innerHTML = rows.length
      ? `<thead><tr><th>순위</th><th>button</th><th>name</th><th>pattern</th><th>level</th><th>floor</th><th>score</th>${mode === "belowFloorAverage" ? "<th>floor 평균</th><th>표준편차</th><th>평균 하회</th>" : ""}<th>마지막 시도</th><th>경과일</th><th>히스토리</th><th>추천 가중치</th><th></th></tr></thead><tbody>${rows.map((row, index) => `<tr><td class="num">${index + 1}</td><td>${row.button}B</td><td class="nameCell">${escapeHtml(row.name)}</td><td>${escapeHtml(row.pattern)}</td><td class="num">${escapeHtml(row.level)}</td><td class="num">${escapeHtml(row.floorName)}</td><td class="num${row.maxCombo === true ? " comboScore" : ""}">${formatValue(row.score, "score")}</td>${mode === "belowFloorAverage" ? `<td class="num">${row.floorMean.toFixed(2)}</td><td class="num">${row.floorDeviation.toFixed(2)}</td><td class="num">${row.deficitZ.toFixed(2)}σ</td>` : ""}<td>${escapeHtml(formatDate(new Date(row.lastAttemptAt).toISOString()))}</td><td class="num">${row.elapsedDays.toFixed(1)}</td><td class="num">${row.historyCount}${row.manualFailureCount ? ` <small>(실패 ${row.manualFailureCount})</small>` : ""}</td><td class="num"><strong>${row.recommendationWeight.toFixed(4)}</strong></td><td><button type="button" class="compactButton" data-practice-add="${encodeURIComponent(recordKey(row))}">연습 추가</button> <button type="button" class="compactButton" data-stale-failure-key="${encodeURIComponent(recordKey(row))}">갱신 실패</button></td></tr>`).join("")}</tbody>`
      : `<tbody><tr><td class="empty">선택한 범위에 해당하는 기록이 없습니다.</td></tr></tbody>`;
    renderPracticeQueue();
  } catch (error) {
    if (renderToken !== state.staleRecommendationRenderToken) return;
    staleRecommendationsSummary.innerHTML = "";
    staleRecommendationsTable.innerHTML = `<tbody><tr><td class="empty">추천 계산 오류: ${escapeHtml(error.message || error)}</td></tr></tbody>`;
  }
}

function getPracticeQueue() {
  try {
    const queue = JSON.parse(appStorageGetItem(practiceQueueStorageKey()) || "[]");
    return Array.isArray(queue) ? queue : [];
  } catch { return []; }
}

function practiceQueueStorageKey() {
  return `${PRACTICE_QUEUE_KEY}:${cacheKey(state.payload?.nickname || getCurrentNickname())}`;
}

function savePracticeQueue(queue) {
  appStorageSetItem(practiceQueueStorageKey(), JSON.stringify(queue.slice(-200)));
  renderPracticeQueue();
}

function addPracticeQueueItem(encodedKey) {
  const key = decodeURIComponent(encodedKey);
  const record = (state.payload?.records || []).find((row) => recordKey(row) === key);
  if (!record) return;
  const queue = getPracticeQueue();
  if (!queue.some((item) => item.key === key && item.status === "pending")) queue.push({ key, button: record.button, name: record.name, pattern: record.pattern, floorName: getFloorLabel(record), score: record.score, addedAt: utcNowIso(), status: "pending" });
  savePracticeQueue(queue);
}

function handlePracticeQueueAction(event) {
  const button = event.target.closest("button[data-practice-action]");
  if (!button) return;
  const index = Number(button.dataset.practiceIndex);
  const queue = getPracticeQueue();
  if (!queue[index]) return;
  if (button.dataset.practiceAction === "replace") {
    const candidates = buildTodayPracticeCandidates();
    const excluded = new Set(queue.map((item) => String(item.title ?? item.key.split("|")[1])));
    const replacement = selectTodayPractice(candidates.filter((item) => !excluded.has(String(item.title))), 1, queue[index].role || "갱신 도전")[0];
    if (!replacement) { practiceStatus.textContent = "현재 범위에 교체할 다른 곡이 없습니다."; return; }
    queue[index] = { ...replacement, addedAt: utcNowIso(), status: "pending" };
    savePracticeQueue(queue);
    return;
  }
  queue[index].status = button.dataset.practiceAction;
  queue[index].completedAt = utcNowIso();
  savePracticeQueue(queue);
}

function clearCompletedPracticeQueue() {
  savePracticeQueue(getPracticeQueue().filter((item) => item.status === "pending"));
}

function renderPracticeQueue() {
  if (!practiceQueueTable) return;
  const queue = getPracticeQueue();
  practiceQueueTable.innerHTML = queue.length ? `<thead><tr><th>상태</th><th>구성</th><th>button</th><th>name</th><th>pattern</th><th>floor</th><th>선정 이유</th><th></th></tr></thead><tbody>${queue.map((item, index) => `<tr><td>${item.status === "pending" ? "대기" : item.status === "success" ? "성공" : "실패"}</td><td>${escapeHtml(item.role || "직접 선택")}</td><td>${item.button}B</td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.pattern)}</td><td>${escapeHtml(item.floorName)}</td><td>${escapeHtml(item.reason || "직접 선택")}</td><td>${item.status === "pending" ? `<button class="compactButton" data-practice-action="success" data-practice-index="${index}">성공</button> <button class="compactButton" data-practice-action="failed" data-practice-index="${index}">실패</button> <button class="compactButton" data-practice-action="replace" data-practice-index="${index}">교체</button>` : ""}</td></tr>`).join("")}</tbody>` : `<tbody><tr><td class="empty">연습 큐가 비어 있습니다.</td></tr></tbody>`;
}

function buildTodayPracticeCandidates() {
  const records = (state.payload?.records || []).filter((row) => !buttonFilter.value || String(row.button) === buttonFilter.value);
  const means = new Map();
  for (const row of records) {
    const key = `${row.button}|${getFloorLabel(row)}`;
    const stats = means.get(key) || { sum: 0, count: 0 };
    if (Number.isFinite(Number(row.score))) { stats.sum += Number(row.score); stats.count++; }
    means.set(key, stats);
  }
  const topByButton = new Map(BUTTONS.map((button) => [String(button), buildTopRowsForButton(records, button, 50)]));
  const queue = getPracticeQueue();
  let start = floorIndex(staleFloorMinSelect.value);
  let end = floorIndex(staleFloorMaxSelect.value);
  if (start > end) [start, end] = [end, start];
  const scoreMin = Math.min(Number(staleScoreMinInput.value), Number(staleScoreMaxInput.value));
  const scoreMax = Math.max(Number(staleScoreMinInput.value), Number(staleScoreMaxInput.value));
  return records.flatMap((row) => {
    const score = Number(row.score);
    const floorName = getFloorLabel(row);
    const index = floorIndex(floorName);
    if (!Number.isFinite(score) || score >= 100 || index < start || index > end || score < scoreMin || score > scoreMax) return [];
    const key = recordKey(row);
    const completed = queue.filter((item) => item.key === key && item.completedAt).map((item) => Date.parse(item.completedAt)).filter(Number.isFinite);
    const lastAt = Math.max(Date.parse(row.updatedAt) || 0, 0, ...completed);
    const days = Math.max(0, (Date.now() - lastAt) / 86400000);
    const stats = means.get(`${row.button}|${floorName}`);
    const deficit = Math.max(0, stats.sum / stats.count - score);
    const top = topByButton.get(String(row.button)) || [];
    const cutoff = top.length >= 50 ? top.at(-1).logPower : 0;
    const constant = difficultyConstantForFloor(floorName, row.button);
    const lp = scoreToPoint(score) * constant;
    const maximum = 10 * constant;
    const canEnter = !top.some((item) => recordKey(item) === key) && maximum > cutoff;
    return [{ key, title: row.title, button: row.button, name: row.name, pattern: row.pattern, floorName, score, floorIndex: index, days, deficit, canEnter, lpGap: Math.max(0, maximum - lp), cooldown: days < 1 ? 0.15 : 1 }];
  });
}

function selectTodayPractice(candidates, count, singleRole = "") {
  const roles = singleRole ? Array(count).fill(singleRole) : Array.from({ length: count }, (_, index) => index < Math.round(count * 0.2) ? "몸풀기" : index < Math.round(count * 0.8) ? "갱신 도전" : "마무리");
  const usedTitles = new Set();
  const result = [];
  for (const role of roles) {
    const ranked = candidates.filter((item) => !usedTitles.has(String(item.title))).map((item) => {
      const age = Math.log1p(item.days);
      const weight = role === "몸풀기" ? (age + 1) / (item.floorIndex + 5)
        : role === "마무리" ? (item.score / 100) ** 8 * (age + 1)
          : age + item.deficit * 2 + (item.canEnter ? 3 : 0) + Math.log1p(item.lpGap);
      return { ...item, weight: weight * item.cooldown };
    }).sort((a, b) => b.weight - a.weight || String(a.key).localeCompare(String(b.key)));
    const item = ranked[0];
    if (!item) break;
    usedTitles.add(String(item.title));
    const reasons = [];
    if (item.days >= 1) reasons.push(`${Math.floor(item.days)}일 동안 미갱신`);
    if (role === "몸풀기") reasons.push("낮은 floor 우선");
    if (role === "마무리") reasons.push("높은 달성률");
    if (item.deficit > 0 && role === "갱신 도전") reasons.push(`floor 평균보다 ${item.deficit.toFixed(2)} 낮음`);
    if (item.canEnter && role === "갱신 도전") reasons.push("LP TOP50 진입 가능");
    result.push({ ...item, role, reason: reasons.join(" · ") || "현재 범위의 갱신 후보" });
  }
  return result;
}

function generateTodayPractice() {
  if (!state.payload) return;
  const count = Math.max(1, Math.min(30, Math.round(Number(practiceCountInput.value) || 10)));
  practiceCountInput.value = count;
  const queue = getPracticeQueue();
  if (queue.some((item) => item.status === "pending") && !confirm("대기 중인 연습 목록을 새 세트로 교체할까요?")) return;
  const selected = selectTodayPractice(buildTodayPracticeCandidates(), count);
  savePracticeQueue([...queue.filter((item) => item.status !== "pending"), ...selected.map((item) => ({ ...item, addedAt: utcNowIso(), status: "pending" }))]);
  practiceStatus.textContent = `${state.payload.nickname} · ${selected.length}곡 생성${selected.length < count ? " · 범위 내 후보가 부족합니다." : ""}`;
}

async function markStaleRecommendationFailure(encodedKey) {
  if (!state.payload) return;
  const key = decodeURIComponent(encodedKey);
  const record = (state.payload.records || []).find((item) => recordKey(item) === key);
  if (!record) return;
  const nickname = state.payload.nickname || getCurrentNickname();
  try {
    const entries = await loadRecordHistories(nickname);
    const existing = entries.find((entry) => recordKey(entry) === key);
    const entry = buildRecordHistoryEntry(nickname, record, existing?.history || [], existing);
    entry.manualRefreshFailures = [...getManualRefreshFailures(existing), Date.now()]
      .map((time) => new Date(time).toISOString());
    await saveRecordHistory(entry);
    statusText.textContent = `${record.button}B ${record.name || record.title} ${record.pattern} 갱신 실패를 기록했습니다.`;
    await renderStaleRecommendations();
  } catch (error) {
    statusText.textContent = `갱신 실패 기록 오류: ${error.message || error}`;
  }
}

function floorAnalysisTotalPatterns(mode, scope, button) {
  const songs = loadHangySongCatalog()?.songs;
  if (!songs) return null;
  const buttons = button ? [Number(button)] : [];
  return songs.reduce((count, song) => count + buttons.reduce((buttonCount, currentButton) => buttonCount
    + Object.entries(song?.patterns?.[`${currentButton}B`] || {}).filter(([pattern, item]) => {
      if (mode === "floor") return getFloorLabel(item) === scope;
      return `${String(pattern).toUpperCase() === "SC" ? "SC" : "nonSC"} ${Number(item.level) || "-"}` === scope;
    }).length, 0), 0);
}

function renderFloorAnalysisMissing(mode, scope, button, rows) {
  const catalog = loadHangySongCatalog()?.songs || [];
  const recorded = new Set(rows.map(recordKey));
  const buttons = button ? [Number(button)] : BUTTONS;
  const missing = catalog.flatMap((song) => buttons.flatMap((currentButton) => Object.entries(song?.patterns?.[`${currentButton}B`] || {}).flatMap(([pattern, item]) => {
    const matches = mode === "floor" ? getFloorLabel(item) === scope : `${String(pattern).toUpperCase() === "SC" ? "SC" : "nonSC"} ${Number(item.level) || "-"}` === scope;
    const target = { title: Number(song.title), button: currentButton, pattern };
    return matches && !recorded.has(recordKey(target)) ? [{ ...target, name: song.name || `#${song.title}`, level: item.level, floorName: getFloorLabel(item) }] : [];
  })));
  floorAnalysisMissing.innerHTML = !button
    ? `<tbody><tr><td class="empty">버튼을 선택하면 해당 버튼의 미기록 패턴을 표시합니다.</td></tr></tbody>`
    : missing.length
    ? `<thead><tr><th>button</th><th>name</th><th>pattern</th><th>level</th><th>floor</th></tr></thead><tbody>${missing.map((row) => `<tr><td>${row.button}B</td><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.pattern)}</td><td class="num">${escapeHtml(row.level)}</td><td class="num">${escapeHtml(row.floorName || "-")}</td></tr>`).join("")}</tbody>`
    : `<tbody><tr><td class="empty">${catalog.length ? "미기록 패턴이 없습니다." : "곡 목록을 불러오는 중입니다."}</td></tr></tbody>`;
}

function floorAnalysisAdjacentMeans(records, scope) {
  const index = floorIndex(scope);
  return [floorLabels[index - 1], floorLabels[index + 1]].filter(Boolean).map((floor) => {
    const scores = records.filter((row) => getFloorLabel(row) === floor).map((row) => Number(row.score)).filter(Number.isFinite);
    return { floor, mean: scores.length ? scores.reduce((sum, value) => sum + value, 0) / scores.length : NaN };
  }).filter((item) => Number.isFinite(item.mean));
}

function renderFloorAnalysisChart(rows, mean, stddev, adjacentMeans = []) {
  const width = Math.max(760, floorAnalysisChart.clientWidth || 900); const height = 220; setChartHeight(floorAnalysisChart, height);
  const pad = { left: 50, right: 18, top: 16, bottom: 32 }; const scores = rows.map((row) => Number(row.score)).filter(Number.isFinite);
  if (!scores.length) { floorAnalysisChart.innerHTML = `<div class="empty">시각화할 기록이 없습니다.</div>`; return; }
  const min = Math.min(...scores) - 0.1; const max = Math.max(...scores) + 0.1; const yFor = (value) => pad.top + (max - value) / Math.max(0.01, max - min) * (height - pad.top - pad.bottom);
  const xFor = (index) => pad.left + (scores.length === 1 ? (width - pad.left - pad.right) / 2 : index * (width - pad.left - pad.right) / (scores.length - 1));
  const line = Number.isFinite(mean) ? `<line x1="${pad.left}" x2="${width - pad.right}" y1="${yFor(mean)}" y2="${yFor(mean)}" class="averageLine"/>` : "";
  const adjacentLines = adjacentMeans.map((item) => `<line x1="${pad.left}" x2="${width - pad.right}" y1="${yFor(item.mean)}" y2="${yFor(item.mean)}" class="floorAdjacentLine"/><text class="axisLabel" x="${width - pad.right}" y="${yFor(item.mean) - 4}" text-anchor="end">${item.floor} avg ${item.mean.toFixed(2)}</text>`).join("");
  floorAnalysisChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img"><rect class="chartBg" x="0" y="0" width="${width}" height="${height}"></rect><text class="axisLabel" x="8" y="${yFor(max)}">${max.toFixed(2)}</text><text class="axisLabel" x="8" y="${yFor(min)}">${min.toFixed(2)}</text>${adjacentLines}${line}${rows.map((row, index) => `<circle cx="${xFor(index)}" cy="${yFor(Number(row.score))}" r="4" class="chartDot"><title>${escapeHtml(`${row.name} · ${row.button}B ${row.pattern} · Lv.${row.level} · ${Number(row.score).toFixed(2)}`)}</title></circle>`).join("")}${Number.isFinite(stddev) ? `<text class="axisLabel" x="${pad.left}" y="${height - 8}">mean ${mean.toFixed(2)} · σ ${stddev.toFixed(3)}</text>` : ""}</svg>`;
}

function scoreToPoint95(score) {
  if (!Number.isFinite(score)) return NaN;
  const capped = Math.min(score, 99.9);
  if (capped <= 95) return 0;
  const point = -Math.log((100 - capped) / 5) / Math.log(SCORE95_BASE);
  return Math.max(0, Math.min(10, point));
}

function getEffectiveTableView() {
  return viewSelect.value === "rate" ? rateMetricSelect.value : viewSelect.value;
}

function tierPointPercentForScore(score) {
  const value = Number(score);
  if (!Number.isFinite(value)) return NaN;
  const clampedScore = Math.min(100, Math.max(0, value));
  if (clampedScore < TIER_POINT_CURVE_SEGMENTS[0].start) return 0;
  const segment = TIER_POINT_CURVE_SEGMENTS.findLast((item) => clampedScore >= item.start) || TIER_POINT_CURVE_SEGMENTS[0];
  const point = segment.offset + segment.scale * (Math.exp(segment.rate * (clampedScore - segment.start)) - 1);
  return Math.max(0, Math.min(100, point));
}

function estimateTierRating(score, maxRating, maxCombo) {
  const pointPercent = tierPointPercentForScore(score);
  const maximum = Number(maxRating);
  if (!Number.isFinite(pointPercent) || !Number.isFinite(maximum) || maximum <= 0) return NaN;
  const comboPenalty = maxCombo === true ? 0 : TIER_NON_MAX_COMBO_PENALTY;
  return Math.max(0, maximum * pointPercent / 100 - comboPenalty);
}

function difficultyConstantForFloor(floorLabel, button) {
  const baseDifficultyConstant = baseDifficultyConstantForFloor(floorLabel);
  if (!Number.isFinite(baseDifficultyConstant)) return NaN;
  const baseMaxByButton = state.buttonTop50BaseMax || FALLBACK_BUTTON_TOP50_BASE_MAX;
  const baseTop50Max = Number(baseMaxByButton[String(button)]);
  const buttonMultiplier = Number.isFinite(baseTop50Max) && baseTop50Max > 0 ? TARGET_TOP50_MAX / baseTop50Max : 1;
  return baseDifficultyConstant * buttonMultiplier;
}

function baseDifficultyConstantForFloor(floorLabel) {
  const index = floorLabels.indexOf(floorLabel);
  const anchorIndex = floorLabels.indexOf(ANCHOR_FLOOR_LABEL);
  if (index < 0 || anchorIndex < 0) return NaN;
  return ANCHOR_DIFFICULTY_CONSTANT * Math.pow(FLOOR_STEP_RATIO, index - anchorIndex);
}

function currentFloorRelation() {
  return 1 / FLOOR_STEP_RATIO;
}

function clampDebugRatio(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return currentFloorRelation();
  return Math.min(0.98, Math.max(0.85, number));
}

function setDebugRatio(value) {
  const ratio = clampDebugRatio(value);
  const formatted = ratio.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
  debugRatioInput.value = formatted;
  debugRatioRange.value = String(ratio);
}

function simulatedBaseDifficultyConstant(floorLabel, relation) {
  const index = floorLabels.indexOf(floorLabel);
  const anchorIndex = floorLabels.indexOf(ANCHOR_FLOOR_LABEL);
  if (index < 0 || anchorIndex < 0 || !Number.isFinite(relation) || relation <= 0) return NaN;
  return ANCHOR_DIFFICULTY_CONSTANT * Math.pow(1 / relation, index - anchorIndex);
}

function simulatedTop50BaseMaxByButton(relation) {
  if (!state.floorPatternCounts) return null;
  const result = {};
  for (const button of BUTTONS) {
    const values = [];
    const patterns = state.floorPatternCounts[String(button)] || {};
    for (const floors of Object.values(patterns)) {
      for (const [floorLabel, countValue] of Object.entries(floors || {})) {
        const floorMax = 10 * simulatedBaseDifficultyConstant(floorLabel, relation);
        const count = Math.max(0, Number(countValue) || 0);
        if (!Number.isFinite(floorMax)) continue;
        for (let index = 0; index < count; index += 1) values.push(floorMax);
      }
    }
    if (values.length < 50) return null;
    values.sort((a, b) => b - a);
    result[String(button)] = values.slice(0, 50).reduce((sum, value) => sum + value, 0);
  }
  return result;
}

function renderDebugView() {
  if (!state.payload || viewSelect.value !== "debug") return;
  const metric = debugMetricSelect.value;
  const isLogPower95 = metric === "logPower95";
  debugLogPowerSection.hidden = metric !== "logPower" && !isLogPower95;
  debugDjPowerSection.hidden = metric !== "djpower";
  debugPointSection.hidden = metric !== "point";
  const records = filterRows(state.payload.records || []);
  if (metric === "point") {
    renderDebugPointDiagnostics(records);
    return;
  }
  if (metric === "djpower") {
    renderDebugDjPowerDiagnostics(records);
    return;
  }
  const relation = isLogPower95 ? LOGPOWER95_FLOOR_RELATION : clampDebugRatio(debugRatioInput.value);
  setDebugRatio(relation);
  debugRatioInput.disabled = isLogPower95;
  debugRatioRange.disabled = isLogPower95;
  debugRatioEquation.textContent = isLogPower95
    ? `LogPower_95 · 95.00 = 0 · 99.90 = 10 · 99.86 -> 바로 아래 floor 99.90 · 관계값 ${relation.toFixed(6)}`
    : `현재 floor 10점 = 다음 floor ${(relation * 10).toFixed(2)}점`;
  const baseMaxByButton = simulatedTop50BaseMaxByButton(relation);
  const scorePoint = isLogPower95 ? scoreToPoint95 : scoreToPoint;
  const selectedButtons = buttonFilter.value ? [Number(buttonFilter.value)] : BUTTONS;
  debugSummary.innerHTML = selectedButtons.map((button) => {
    const simulatedBaseMax = Number(baseMaxByButton?.[String(button)]);
    const multiplier = Number.isFinite(simulatedBaseMax) && simulatedBaseMax > 0
      ? TARGET_TOP50_MAX / simulatedBaseMax
      : NaN;
    const simulated = records
      .filter((record) => Number(record.button) === button)
      .map((record) => scorePoint(Number(record.score)) * simulatedBaseDifficultyConstant(getFloorLabel(record), relation) * multiplier)
      .filter(Number.isFinite)
      .sort((a, b) => b - a)
      .slice(0, 50)
      .reduce((sum, value) => sum + value, 0);
    const current = records
      .filter((record) => Number(record.button) === button)
      .map((record) => scoreToPoint(Number(record.score)) * difficultyConstantForFloor(getFloorLabel(record), button))
      .filter(Number.isFinite)
      .sort((a, b) => b - a)
      .slice(0, 50)
      .reduce((sum, value) => sum + value, 0);
    const value = Number.isFinite(multiplier) ? simulated : NaN;
    return `<div class="metric"><span>${button}B Top50 · 현재 ${current.toFixed(2)}</span><strong>${Number.isFinite(value) ? value.toFixed(2) : "곡 목록 필요"}</strong><span>${Number.isFinite(value) ? `차이 ${formatSigned(value - current, 2)}` : "정규화 정보를 불러오지 못했습니다."}</span></div>`;
  }).join("");

  renderDebugScatter(records, relation, baseMaxByButton, scorePoint, isLogPower95 ? "LogPower_95" : "LogPower");

  const rows = [...floorLabels].reverse().map((floorLabel) => {
    const current = 10 * baseDifficultyConstantForFloor(floorLabel);
    const simulated = 10 * simulatedBaseDifficultyConstant(floorLabel, relation);
    return `<tr><td>${floorLabel}</td><td class="num">${current.toFixed(2)}</td><td class="num">${simulated.toFixed(2)}</td><td class="num ${simulated >= current ? "positiveDiff" : "negativeDiff"}">${formatSigned(((simulated / current) - 1) * 100, 2)}%</td></tr>`;
  }).join("");
  debugFloorTable.innerHTML = `<thead><tr><th>floor</th><th>현재 base floorMax</th><th>시뮬레이션 base floorMax</th><th>변화율</th></tr></thead><tbody>${rows}</tbody>`;
  renderDebugDjPowerDiagnostics(records);
}

function renderDebugPointDiagnostics(records) {
  const rows = records.map((record) => {
    const rating = Number(record.rating);
    const maxRating = Number(record.maxRating);
    const estimatedRating = estimateTierRating(record.score, maxRating, record.maxCombo);
    const actualPoint = Number.isFinite(rating) && Number.isFinite(maxRating) && maxRating > 0
      ? (rating + (record.maxCombo === true ? 0 : TIER_NON_MAX_COMBO_PENALTY)) / maxRating * 100
      : NaN;
    const estimatedPoint = tierPointPercentForScore(record.score);
    return { ...record, rating, maxRating, estimatedRating, actualPoint, estimatedPoint, error: estimatedPoint - actualPoint };
  }).filter((row) => Number.isFinite(row.actualPoint) && Number.isFinite(row.estimatedPoint) && Number.isFinite(Number(row.score)));

  if (!rows.length) {
    debugPointSummary.innerHTML = `<div class="metric"><span>POINT 진단</span><strong>Rating 기록이 없습니다.</strong></div>`;
    debugPointChart.innerHTML = `<div class="empty">표시할 POINT 기록이 없습니다.</div>`;
    debugPointTable.innerHTML = "";
    return;
  }

  const actualTop50 = [...rows].sort((a, b) => b.rating - a.rating).slice(0, 50).reduce((sum, row) => sum + row.rating, 0);
  const estimatedTop50 = [...rows].sort((a, b) => b.estimatedRating - a.estimatedRating).slice(0, 50).reduce((sum, row) => sum + row.estimatedRating, 0);
  const meanAbsError = rows.reduce((sum, row) => sum + Math.abs(row.error), 0) / rows.length;
  debugPointSummary.innerHTML = [
    ["비교 기록", rows.length.toLocaleString()],
    ["평균 Point 오차", meanAbsError.toFixed(3)],
    ["Rating TOP50", actualTop50.toFixed(2)],
    ["추정 TOP50", `${estimatedTop50.toFixed(2)} (${formatSigned(estimatedTop50 - actualTop50)})`],
  ].map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("");

  renderDebugPointChart(rows);
  debugPointTable.innerHTML = `<thead><tr><th>button</th><th>name</th><th>pattern</th><th>score</th><th>actual point</th><th>estimated point</th><th>error</th><th>rating</th><th>estimated rating</th></tr></thead><tbody>${[...rows].sort((a, b) => Math.abs(b.error) - Math.abs(a.error)).map((row) => `<tr><td>${row.button}B</td><td class="nameCell">${escapeHtml(row.name || "-")}</td><td>${escapeHtml(row.pattern || "-")}</td><td class="num">${Number(row.score).toFixed(2)}</td><td class="num">${row.actualPoint.toFixed(3)}</td><td class="num">${row.estimatedPoint.toFixed(3)}</td><td class="num ${row.error >= 0 ? "positiveDiff" : "negativeDiff"}">${formatSigned(row.error, 3)}</td><td class="num">${row.rating.toFixed(2)}</td><td class="num">${row.estimatedRating.toFixed(2)}</td></tr>`).join("")}</tbody>`;
}

function renderDebugPointChart(rows) {
  const width = Math.max(760, debugPointChart.clientWidth || 1000);
  const height = clampChartHeight(debugChartHeightInput.value, 430);
  setChartHeight(debugPointChart, height);
  const pad = { left: 58, right: 24, top: 26, bottom: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const scoreMin = Math.max(0, Math.floor((Math.min(...rows.map((row) => Number(row.score))) - 0.1) * 10) / 10);
  const scoreMax = Math.min(100, Math.ceil((Math.max(...rows.map((row) => Number(row.score))) + 0.1) * 10) / 10);
  const pointValues = rows.flatMap((row) => [row.actualPoint, row.estimatedPoint]);
  const dataMin = Math.min(...pointValues);
  const dataMax = Math.max(...pointValues);
  const padding = Math.max((dataMax - dataMin) * 0.08, 0.3);
  const yMin = Math.max(0, dataMin - padding);
  const yMax = Math.min(100, dataMax + padding);
  const xSpan = Math.max(0.2, scoreMax - scoreMin);
  const ySpan = Math.max(0.2, yMax - yMin);
  const xFor = (value) => pad.left + ((value - scoreMin) / xSpan) * plotW;
  const yFor = (value) => pad.top + (1 - (value - yMin) / ySpan) * plotH;
  const xTicks = Array.from({ length: 6 }, (_, index) => scoreMin + xSpan * index / 5);
  const yTicks = Array.from({ length: 5 }, (_, index) => yMin + ySpan * index / 4);
  const grid = [...xTicks.map((value) => `<line class="chartGridLine" x1="${xFor(value)}" x2="${xFor(value)}" y1="${pad.top}" y2="${pad.top + plotH}"></line><text class="axisLabel" x="${xFor(value)}" y="${height - 30}" text-anchor="middle">${value.toFixed(2)}</text>`), ...yTicks.map((value) => `<line class="chartGridLine" x1="${pad.left}" x2="${pad.left + plotW}" y1="${yFor(value)}" y2="${yFor(value)}"></line><text class="axisLabel" x="${pad.left - 10}" y="${yFor(value) + 4}" text-anchor="end">${value.toFixed(1)}</text>`)].join("");
  const curve = Array.from({ length: 121 }, (_, index) => scoreMin + xSpan * index / 120).map((score) => `${xFor(score).toFixed(2)},${yFor(tierPointPercentForScore(score)).toFixed(2)}`).join(" ");
  const maxError = Math.max(...rows.map((row) => Math.abs(row.error)), 0.001);
  const dots = rows.map((row) => {
    const color = debugDjPowerErrorColor(row.error, maxError);
    const info = encodeURIComponent(JSON.stringify({ name: row.name || "", button: row.button, pattern: row.pattern || "", level: row.level, score: row.score, actualPoint: row.actualPoint, estimatedPoint: row.estimatedPoint, error: row.error, rating: row.rating, estimatedRating: row.estimatedRating, maxCombo: row.maxCombo === true }));
    return `<circle class="chartDot debugPointDot" cx="${xFor(Number(row.score)).toFixed(2)}" cy="${yFor(row.actualPoint).toFixed(2)}" r="4.2" style="fill:${color};stroke:${color}" data-info="${info}" tabindex="0"></circle>`;
  }).join("");
  debugPointChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="score by point curve"><defs><clipPath id="debugPointPlotClip"><rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"></rect></clipPath></defs><rect class="chartBg" x="0" y="0" width="${width}" height="${height}"></rect>${grid}<g clip-path="url(#debugPointPlotClip)"><polyline class="floorMaxLine" points="${curve}"></polyline>${dots}</g><text class="axisTitle" x="16" y="18">base point</text><text class="axisTitle" x="${width - 60}" y="${height - 14}">score</text></svg>`;
  debugPointChart.querySelectorAll(".debugPointDot").forEach((point) => {
    point.addEventListener("pointermove", (event) => showDebugPointTooltip(event, point.dataset.info));
    point.addEventListener("pointerenter", (event) => showDebugPointTooltip(event, point.dataset.info));
    point.addEventListener("focus", (event) => showDebugPointTooltip(event, point.dataset.info));
    point.addEventListener("pointerleave", hideDebugChartTooltip);
    point.addEventListener("blur", hideDebugChartTooltip);
  });
}

function showDebugPointTooltip(event, encodedInfo) {
  if (!encodedInfo) return;
  const info = JSON.parse(decodeURIComponent(encodedInfo));
  debugChartTooltip.innerHTML = `<strong>${escapeHtml(info.name)}</strong><span>${info.button}B · ${escapeHtml(info.pattern)} · Lv.${escapeHtml(info.level)} · score ${Number(info.score).toFixed(2)}</span><span>actual ${Number(info.actualPoint).toFixed(3)} · estimate ${Number(info.estimatedPoint).toFixed(3)} · error ${formatSigned(info.error, 3)}</span><span>rating ${Number(info.rating).toFixed(2)} · estimate ${Number(info.estimatedRating).toFixed(2)}${info.maxCombo ? " · MAX COMBO" : ""}</span>`;
  debugChartTooltip.hidden = false;
  const x = (event.clientX || window.innerWidth / 2) + 14;
  const y = (event.clientY || window.innerHeight / 2) + 14;
  debugChartTooltip.style.left = `${Math.max(12, Math.min(x, window.innerWidth - debugChartTooltip.offsetWidth - 12))}px`;
  debugChartTooltip.style.top = `${Math.max(12, Math.min(y, window.innerHeight - debugChartTooltip.offsetHeight - 12))}px`;
}

function renderDebugDjPowerDiagnostics(records) {
  const rows = records.map((record) => {
    const original = Number(record.djpower);
    const apiMax = Number(record.maxDjpower);
    const rawMax = Number.isFinite(apiMax) ? apiMax : maxDjPowerForPattern(record.pattern, record.level);
    const calculated = djPowerScoreRatio(Number(record.score)) * rawMax;
    return {
      ...record,
      original,
      calculated,
      difference: calculated - original,
      originalRatio: original / rawMax,
      calculatedRatio: djPowerScoreRatio(Number(record.score)),
    };
  }).map((row) => ({ ...row, ratioDifference: row.calculatedRatio - row.originalRatio }))
    .filter((row) => Number.isFinite(row.original) && Number.isFinite(row.calculated) && Number.isFinite(row.originalRatio) && Number.isFinite(row.calculatedRatio) && Number.isFinite(Number(row.level)) && Number.isFinite(Number(row.score)))
    .sort((a, b) => b.original - a.original);

  if (!rows.length) {
    debugDjPowerSummary.innerHTML = `<div class="metric"><span>DJPower 진단</span><strong>원본 DJPower 기록 없음</strong></div>`;
    debugDjPowerChart.innerHTML = `<div class="empty">표시할 DJPower 원본값이 없습니다.</div>`;
    debugDjPowerErrorChart.innerHTML = "";
    debugDjPowerTable.innerHTML = "";
    return;
  }

  const absoluteDifferences = rows.map((row) => Math.abs(row.ratioDifference));
  const meanAbsoluteDifference = absoluteDifferences.reduce((sum, value) => sum + value, 0) / rows.length;
  const maxAbsoluteDifference = Math.max(...absoluteDifferences);
  debugDjPowerSummary.innerHTML = [
    ["비교 기록", `${rows.length.toLocaleString()}개`],
    ["평균 절대 비율 오차", meanAbsoluteDifference.toFixed(6)],
    ["최대 절대 비율 오차", maxAbsoluteDifference.toFixed(6)],
  ].map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong><span>계산 비율 - 원본 비율</span></div>`).join("");

  renderDebugDjPowerChart(rows, maxAbsoluteDifference);
  renderDebugDjPowerErrorChart(rows, maxAbsoluteDifference);
  debugDjPowerTable.innerHTML = `<thead><tr><th>순위</th><th>button</th><th>name</th><th>pattern</th><th>level</th><th>score</th><th>원본 DJPower</th><th>계산 DJPower</th><th>차이</th></tr></thead><tbody>${rows.map((row, index) => {
    const diffClass = row.difference > 0.000001 ? "positiveDiff" : row.difference < -0.000001 ? "negativeDiff" : "";
    return `<tr><td class="num">${index + 1}</td><td>${escapeHtml(row.button)}B</td><td class="nameCell">${escapeHtml(row.name || "-")}</td><td>${escapeHtml(row.pattern || "-")}</td><td class="num">${escapeHtml(row.level ?? "-")}</td><td class="num">${Number(row.score).toFixed(2)}</td><td class="num">${row.original.toFixed(4)}</td><td class="num">${row.calculated.toFixed(4)}</td><td class="num ${diffClass}">${formatSigned(row.difference, 4)}</td></tr>`;
  }).join("")}</tbody>`;
}

function debugDjPowerErrorColor(difference, maxAbsoluteDifference) {
  const ratio = Math.min(1, Math.abs(difference) / Math.max(maxAbsoluteDifference, 0.0001));
  if (Math.abs(difference) < 0.0001) return "#8793a3";
  if (difference > 0) return `rgb(${Math.round(104 - ratio * 54)}, ${Math.round(169 - ratio * 65)}, ${Math.round(218 - ratio * 36)})`;
  return `rgb(${Math.round(214 + ratio * 31)}, ${Math.round(118 - ratio * 65)}, ${Math.round(112 - ratio * 51)})`;
}

function debugDjPowerScoreRange(rows) {
  const autoMin = Math.max(0, Math.floor((Math.min(...rows.map((row) => Number(row.score))) - 0.1) * 10) / 10);
  const autoMax = Math.min(100, Math.ceil((Math.max(...rows.map((row) => Number(row.score))) + 0.1) * 10) / 10);
  const manualMin = Number(debugDjPowerScoreMin.value);
  const manualMax = Number(debugDjPowerScoreMax.value);
  const min = debugDjPowerScoreMin.value !== "" && Number.isFinite(manualMin) ? Math.max(0, Math.min(100, manualMin)) : autoMin;
  const max = debugDjPowerScoreMax.value !== "" && Number.isFinite(manualMax) ? Math.max(0, Math.min(100, manualMax)) : autoMax;
  return max > min ? { min, max } : { min: autoMin, max: autoMax };
}

function debugDjPowerErrorRange(rows, scoreRange, maxAbsoluteDifference) {
  const scoped = rows.filter((row) => Number(row.score) >= scoreRange.min && Number(row.score) <= scoreRange.max);
  const source = scoped.length ? scoped : rows;
  const observedMin = Math.min(...source.map((row) => row.ratioDifference), 0);
  const observedMax = Math.max(...source.map((row) => row.ratioDifference), 0);
  const padding = Math.max((observedMax - observedMin) * 0.12, maxAbsoluteDifference * 0.08, 0.002);
  const autoMin = observedMin - padding;
  const autoMax = observedMax + padding;
  const manualMin = Number(debugDjPowerErrorMin.value);
  const manualMax = Number(debugDjPowerErrorMax.value);
  const min = debugDjPowerErrorMin.value !== "" && Number.isFinite(manualMin) ? manualMin : autoMin;
  const max = debugDjPowerErrorMax.value !== "" && Number.isFinite(manualMax) ? manualMax : autoMax;
  return max > min ? { min, max } : { min: autoMin, max: autoMax };
}

function renderDebugDjPowerChart(rows, maxAbsoluteDifference) {
  const width = Math.max(760, debugDjPowerChart.clientWidth || 1000);
  const height = clampChartHeight(debugChartHeightInput.value, 430);
  setChartHeight(debugDjPowerChart, height);
  const pad = { left: 54, right: 24, top: 24, bottom: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const { min: scoreMin, max: scoreMax } = debugDjPowerScoreRange(rows);
  const xSpan = Math.max(scoreMax - scoreMin, 0.2);
  const levelMax = Math.max(15, ...rows.map((row) => Number(row.level)));
  const xFor = (score) => pad.left + ((score - scoreMin) / xSpan) * plotW;
  const yFor = (level) => pad.top + (1 - ((level - 1) / Math.max(1, levelMax - 1))) * plotH;
  const xTicks = Array.from({ length: 6 }, (_, index) => scoreMin + (xSpan * index) / 5);
  const yTicks = Array.from({ length: levelMax }, (_, index) => index + 1);
  const grid = [
    ...xTicks.map((value) => `<line class="chartGridLine" x1="${xFor(value)}" x2="${xFor(value)}" y1="${pad.top}" y2="${pad.top + plotH}"></line><text class="axisLabel" x="${xFor(value)}" y="${height - 30}" text-anchor="middle">${value.toFixed(2)}</text>`),
    ...yTicks.map((value) => `<line class="chartGridLine" x1="${pad.left}" x2="${pad.left + plotW}" y1="${yFor(value)}" y2="${yFor(value)}"></line><text class="axisLabel" x="${pad.left - 10}" y="${yFor(value) + 4}" text-anchor="end">${value}</text>`),
  ].join("");
  const dots = rows.map((row) => {
    const jitter = stableJitter(`djpower-error-${recordKey(row)}`) * Math.min(plotH / Math.max(18, levelMax * 2), 5);
    const info = encodeURIComponent(JSON.stringify({
      name: row.name || "",
      button: row.button,
      pattern: row.pattern || "",
      level: row.level,
      score: row.score,
      original: row.original,
      calculated: row.calculated,
      difference: row.ratioDifference,
      originalRatio: row.originalRatio,
      calculatedRatio: row.calculatedRatio,
    }));
    const color = debugDjPowerErrorColor(row.ratioDifference, maxAbsoluteDifference);
    return `<circle class="chartDot debugDjPowerPoint" cx="${xFor(Number(row.score)).toFixed(2)}" cy="${(yFor(Number(row.level)) + jitter).toFixed(2)}" r="4.4" style="fill:${color};stroke:${color}" data-info="${info}" tabindex="0"></circle>`;
  }).join("");
  debugDjPowerChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="레벨과 score에 따른 DJPower 계산 오차 그래프"><defs><clipPath id="debugDjPowerPlotClip"><rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"></rect></clipPath></defs><rect class="chartBg" x="0" y="0" width="${width}" height="${height}"></rect>${grid}<g clip-path="url(#debugDjPowerPlotClip)">${dots}</g><text class="axisTitle" x="16" y="18">level</text><text class="axisTitle" x="${width - 74}" y="${height - 14}">score</text></svg>`;
  debugDjPowerChart.querySelectorAll(".debugDjPowerPoint").forEach((point) => {
    point.addEventListener("pointermove", (event) => showDebugDjPowerTooltip(event, point.dataset.info));
    point.addEventListener("pointerenter", (event) => showDebugDjPowerTooltip(event, point.dataset.info));
    point.addEventListener("focus", (event) => showDebugDjPowerTooltip(event, point.dataset.info));
    point.addEventListener("pointerleave", hideDebugChartTooltip);
    point.addEventListener("blur", hideDebugChartTooltip);
  });
}

function renderDebugDjPowerErrorChart(rows, maxAbsoluteDifference) {
  const width = Math.max(760, debugDjPowerErrorChart.clientWidth || 1000);
  const height = clampChartHeight(debugChartHeightInput.value, 430);
  setChartHeight(debugDjPowerErrorChart, height);
  const pad = { left: 58, right: 24, top: 34, bottom: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const scoreRange = debugDjPowerScoreRange(rows);
  const { min: scoreMin, max: scoreMax } = scoreRange;
  const xSpan = Math.max(scoreMax - scoreMin, 0.2);
  const { min: yMin, max: yMax } = debugDjPowerErrorRange(rows, scoreRange, maxAbsoluteDifference);
  const ySpan = Math.max(yMax - yMin, 0.01);
  const xFor = (score) => pad.left + ((score - scoreMin) / xSpan) * plotW;
  const yFor = (difference) => pad.top + (1 - ((difference - yMin) / ySpan)) * plotH;
  const xTicks = Array.from({ length: 6 }, (_, index) => scoreMin + (xSpan * index) / 5);
  const yTicks = Array.from({ length: 5 }, (_, index) => yMin + (ySpan * index) / 4);
  const grid = [
    ...xTicks.map((value) => `<line class="chartGridLine" x1="${xFor(value)}" x2="${xFor(value)}" y1="${pad.top}" y2="${pad.top + plotH}"></line><text class="axisLabel" x="${xFor(value)}" y="${height - 30}" text-anchor="middle">${value.toFixed(2)}</text>`),
    ...yTicks.map((value) => `<line class="chartGridLine" x1="${pad.left}" x2="${pad.left + plotW}" y1="${yFor(value)}" y2="${yFor(value)}"></line><text class="axisLabel" x="${pad.left - 10}" y="${yFor(value) + 4}" text-anchor="end">${formatSigned(value, 3)}</text>`),
  ].join("");
  const dots = rows.map((row) => {
    const info = encodeURIComponent(JSON.stringify({ name: row.name || "", button: row.button, pattern: row.pattern || "", level: row.level, score: row.score, original: row.original, calculated: row.calculated, difference: row.ratioDifference, originalRatio: row.originalRatio, calculatedRatio: row.calculatedRatio }));
    const color = debugDjPowerErrorColor(row.ratioDifference, maxAbsoluteDifference);
    return `<circle class="chartDot debugDjPowerPoint" cx="${xFor(Number(row.score)).toFixed(2)}" cy="${yFor(row.ratioDifference).toFixed(2)}" r="4.4" style="fill:${color};stroke:${color}" data-info="${info}" tabindex="0"></circle>`;
  }).join("");
  const zeroY = yFor(0);
  debugDjPowerErrorChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="score에 따른 DJPower 계산 오차 그래프"><defs><clipPath id="debugDjPowerErrorPlotClip"><rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"></rect></clipPath></defs><rect class="chartBg" x="0" y="0" width="${width}" height="${height}"></rect>${grid}<g clip-path="url(#debugDjPowerErrorPlotClip)"><line class="zeroLine" x1="${pad.left}" x2="${pad.left + plotW}" y1="${zeroY}" y2="${zeroY}"></line>${dots}</g><text class="axisTitle" x="16" y="18">calculated - original</text><text class="axisTitle" x="${width - 74}" y="${height - 14}">score</text></svg>`;
  debugDjPowerErrorChart.querySelectorAll(".debugDjPowerPoint").forEach((point) => {
    point.addEventListener("pointermove", (event) => showDebugDjPowerTooltip(event, point.dataset.info));
    point.addEventListener("pointerenter", (event) => showDebugDjPowerTooltip(event, point.dataset.info));
    point.addEventListener("focus", (event) => showDebugDjPowerTooltip(event, point.dataset.info));
    point.addEventListener("pointerleave", hideDebugChartTooltip);
    point.addEventListener("blur", hideDebugChartTooltip);
  });
}

function showDebugDjPowerTooltip(event, encodedInfo) {
  if (!encodedInfo) return;
  const info = JSON.parse(decodeURIComponent(encodedInfo));
  debugChartTooltip.innerHTML = `<strong>${escapeHtml(info.name)}</strong><span>${escapeHtml(info.button)}B · ${escapeHtml(info.pattern)} · Lv.${escapeHtml(info.level)} · score ${Number(info.score).toFixed(2)}</span><span>원본 비율 ${Number(info.originalRatio).toFixed(6)} · 계산 비율 ${Number(info.calculatedRatio).toFixed(6)}</span><span>비율 차이 ${escapeHtml(formatSigned(info.difference, 6))}</span><span>원본 ${Number(info.original).toFixed(4)} · 계산 ${Number(info.calculated).toFixed(4)}</span>`;
  debugChartTooltip.hidden = false;
  const x = (event.clientX || window.innerWidth / 2) + 14;
  const y = (event.clientY || window.innerHeight / 2) + 14;
  debugChartTooltip.style.left = `${Math.max(12, Math.min(x, window.innerWidth - debugChartTooltip.offsetWidth - 12))}px`;
  debugChartTooltip.style.top = `${Math.max(12, Math.min(y, window.innerHeight - debugChartTooltip.offsetHeight - 12))}px`;
}

function renderDebugScatter(records, relation, baseMaxByButton, scorePoint = scoreToPoint, metricLabel = "LogPower") {
  const width = Math.max(760, debugScatterChart.clientWidth || 1000);
  const height = clampChartHeight(debugChartHeightInput.value, 430);
  setChartHeight(debugScatterChart, height);
  const pad = { left: 58, right: 24, top: 22, bottom: 62 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const scoped = records.map((record) => {
    const floorLabel = getFloorLabel(record);
    const button = Number(record.button);
    const baseMax = Number(baseMaxByButton?.[String(button)]);
    const multiplier = Number.isFinite(baseMax) && baseMax > 0 ? TARGET_TOP50_MAX / baseMax : NaN;
    const currentLogPower = scoreToPoint(Number(record.score)) * difficultyConstantForFloor(floorLabel, button);
    const simulatedLogPower = scorePoint(Number(record.score)) * simulatedBaseDifficultyConstant(floorLabel, relation) * multiplier;
    return { ...record, floorLabel, currentLogPower, simulatedLogPower };
  }).filter((record) => floorLabels.includes(record.floorLabel) && Number.isFinite(record.simulatedLogPower));

  if (!scoped.length) {
    debugScatterChart.innerHTML = `<div class="empty">표시할 기록이 없습니다.</div>`;
    debugFloorMaxLegend.hidden = true;
    return;
  }

  const observedIndexes = scoped.map((record) => floorLabels.indexOf(record.floorLabel));
  const labels = floorLabels.slice(Math.min(...observedIndexes), Math.max(...observedIndexes) + 1);
  const values = scoped.map((record) => record.simulatedLogPower);
  const dataMin = Math.min(...values);
  const dataMax = Math.max(...values);
  const span = Math.max(dataMax - dataMin, Math.abs(dataMax) * 0.01, 0.1);
  const padding = Math.max(span * 0.035, 0.02);
  const yRange = { min: Math.max(0, dataMin - padding), max: dataMax + padding };
  const xRange = { mode: "floor", labels, displayLabels: new Map(), axisTitle: "floorName (n.m)" };
  const xFor = (label, jitter = 0) => {
    const index = labels.indexOf(label);
    if (labels.length === 1) return pad.left + plotW / 2 + jitter * Math.min(48, plotW * 0.1);
    return pad.left + ((index + jitter) / Math.max(1, labels.length - 1)) * plotW;
  };
  const yFor = (value) => pad.top + (1 - (value - yRange.min) / (yRange.max - yRange.min)) * plotH;
  const metricRows = scoped.map((record) => ({ ...record, xLabel: record.floorLabel, metricValue: record.simulatedLogPower }));
  const top50Keys = buildTop50RecordKeys(scoped, (record) => record.simulatedLogPower);
  const grouped = groupMetricsByFloor(metricRows);
  const maxPoints = buildSeriesPoints(labels, grouped, xFor, yFor, "max");
  const averagePoints = buildSeriesPoints(labels, grouped, xFor, yFor, "avg");
  const minPoints = buildSeriesPoints(labels, grouped, xFor, yFor, "min");
  const selectedButton = buttonFilter.value ? Number(buttonFilter.value) : null;
  let floorMaxPoints = "";
  if (selectedButton) {
    const baseMax = Number(baseMaxByButton?.[String(selectedButton)]);
    const multiplier = Number.isFinite(baseMax) && baseMax > 0 ? TARGET_TOP50_MAX / baseMax : NaN;
    const maxByFloor = new Map(labels.map((label) => [label, 10 * simulatedBaseDifficultyConstant(label, relation) * multiplier]));
    floorMaxPoints = buildFloorMaxSeriesPoints(labels, maxByFloor, xFor, yFor);
  }
  debugFloorMaxLegend.hidden = !floorMaxPoints;
  const grid = buildGrid(xRange, yRange, pad, plotW, plotH, xFor, yFor);
  const dots = metricRows.map((record) => {
    const jitter = stableJitter(`${record.button}-${record.name}-${record.pattern}-${record.level}`) * 0.42;
    const isTop50 = top50Keys.has(recordKey(record));
    const info = encodeURIComponent(JSON.stringify({
      name: record.name || "",
      button: record.button,
      pattern: record.pattern || "",
      level: record.level ?? "",
      floor: record.floorLabel,
      score: Number(record.score),
      currentLogPower: record.currentLogPower,
      simulatedLogPower: record.simulatedLogPower,
      maxCombo: record.maxCombo === true,
      top50: isTop50,
    }));
    const cx = clampChartDotX(xFor(record.floorLabel, jitter), pad.left, plotW).toFixed(2);
    return `<circle class="chartDot debugChartPoint${isTop50 ? " top50Dot" : ""}${record.maxCombo === true ? " comboDot" : ""}" cx="${cx}" cy="${yFor(record.simulatedLogPower).toFixed(2)}" r="${record.maxCombo === true ? 4.8 : 3.9}" data-info="${info}" tabindex="0"></circle>`;
  }).join("");

  debugScatterChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="내 기록 LogPower 시뮬레이션 산포도">
      <defs><clipPath id="debugChartPlotClip"><rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"></rect></clipPath></defs>
      <rect class="chartBg" x="0" y="0" width="${width}" height="${height}"></rect>
      ${grid}
      <g clip-path="url(#debugChartPlotClip)">
        ${floorMaxPoints ? `<polyline class="floorMaxLine" points="${floorMaxPoints}"></polyline>` : ""}
        ${maxPoints ? `<polyline class="maxLine" points="${maxPoints}"></polyline>` : ""}
        ${averagePoints ? `<polyline class="avgLine" points="${averagePoints}"></polyline>` : ""}
        ${minPoints ? `<polyline class="minLine" points="${minPoints}"></polyline>` : ""}
        ${dots}
      </g>
      <text class="axisTitle" x="16" y="18">simulated ${escapeHtml(metricLabel)}</text>
      <text class="axisTitle" x="${width - 170}" y="${height - 16}">floorName (n.m)</text>
    </svg>`;
  debugScatterChart.querySelectorAll(".debugChartPoint").forEach((point) => {
    point.addEventListener("pointermove", (event) => showDebugChartTooltip(event, point.dataset.info));
    point.addEventListener("pointerenter", (event) => showDebugChartTooltip(event, point.dataset.info));
    point.addEventListener("focus", (event) => showDebugChartTooltip(event, point.dataset.info));
    point.addEventListener("pointerleave", hideDebugChartTooltip);
    point.addEventListener("blur", hideDebugChartTooltip);
  });
}

function showDebugChartTooltip(event, encodedInfo) {
  if (!encodedInfo) return;
  const info = JSON.parse(decodeURIComponent(encodedInfo));
  debugChartTooltip.innerHTML = `
    <strong>${escapeHtml(info.name)}</strong>
    <span>${escapeHtml(info.button)}B · ${escapeHtml(info.pattern)} · Lv.${escapeHtml(info.level)} · floor ${escapeHtml(info.floor)}</span>
    <span>score ${escapeHtml(formatChartMetric(info.score, "score"))}${info.maxCombo ? " · MAX COMBO" : ""}</span>
    <span>현재 ${escapeHtml(formatChartMetric(info.currentLogPower, "logPower"))} · 시뮬레이션 ${escapeHtml(formatChartMetric(info.simulatedLogPower, "logPower"))}${info.top50 ? " · TOP50" : ""}</span>`;
  debugChartTooltip.hidden = false;
  const x = (event.clientX || window.innerWidth / 2) + 14;
  const y = (event.clientY || window.innerHeight / 2) + 14;
  debugChartTooltip.style.left = `${Math.max(12, Math.min(x, window.innerWidth - debugChartTooltip.offsetWidth - 12))}px`;
  debugChartTooltip.style.top = `${Math.max(12, Math.min(y, window.innerHeight - debugChartTooltip.offsetHeight - 12))}px`;
}

function hideDebugChartTooltip() {
  debugChartTooltip.hidden = true;
}

function formatSigned(value, digits = 2) {
  if (!Number.isFinite(Number(value))) return "-";
  const number = Number(value);
  return `${number > 0 ? "+" : ""}${number.toFixed(digits)}`;
}

function filterRows(rows) {
  const button = buttonFilter.value;
  const pattern = patternFilter.value;
  const query = searchInput.value.trim().toLowerCase();
  return rows.filter((row) => {
    if (button && String(row.button) !== button) return false;
    if (pattern && String(row.pattern || "") !== pattern) return false;
    if (viewSelect.value === "records" && !isFloorInRecordsRange(row.floorName)) return false;
    if (viewSelect.value === "compare") {
      const mode = compareModeSelect.value;
      if (!isFloorInCompareRange(row.floorName)) return false;
      if (mode === "scoreMine" && !(row.scoreDiff > 0)) return false;
      if (mode === "scoreOther" && !(row.scoreDiff < 0)) return false;
      if (mode === "logPowerMine" && !(row.logPowerDiff > 0)) return false;
      if (mode === "logPowerOther" && !(row.logPowerDiff < 0)) return false;
      if (mode === "pointMine" && !(row.pointDiff > 0)) return false;
      if (mode === "pointOther" && !(row.pointDiff < 0)) return false;
    }
    if (!query) return true;
    return JSON.stringify(row).toLowerCase().includes(query);
  });
}

function isFloorInRecordsRange(floorLabel) {
  const rowFloorIndex = floorLabels.indexOf(String(floorLabel || ""));
  let start = floorLabels.indexOf(recordsFloorMinSelect.value);
  let end = floorLabels.indexOf(recordsFloorMaxSelect.value);
  if (rowFloorIndex < 0 || start < 0 || end < 0) return false;
  if (start > end) [start, end] = [end, start];
  return rowFloorIndex >= start && rowFloorIndex <= end;
}

function isFloorInCompareRange(floorLabel) {
  const floorIndex = floorLabels.indexOf(floorLabel);
  let start = floorLabels.indexOf(compareFloorMinSelect.value);
  let end = floorLabels.indexOf(compareFloorMaxSelect.value);
  if (floorIndex < 0 || start < 0 || end < 0) return true;
  if (start > end) [start, end] = [end, start];
  return floorIndex >= start && floorIndex <= end;
}

function sortRows(rows) {
  if (viewSelect.value === "compare" && !state.sortKey) {
    const sort = compareSortSelect.value || "absScoreDiff";
    const key = sort.replace(/Asc|Desc$/, "");
    const dir = sort.endsWith("Asc") ? 1 : -1;
    rows.sort((a, b) => compareForSort(a[key], b[key]) * dir || compare(a.button, b.button) || compare(a.floor, b.floor) || compare(a.name, b.name));
    return;
  }
  if (viewSelect.value === "history" && !state.sortKey) {
    rows.sort((a, b) => compareForSort(b.updatedAt, a.updatedAt));
    return;
  }
  if (viewSelect.value === "records" && !state.sortKey) {
    rows.sort((a, b) => compareForSort(b.updatedAt, a.updatedAt));
    return;
  }
  if (viewSelect.value === "selfCompare" && !state.sortKey) {
    rows.sort((a, b) => compareForSort(b.logPowerDiff, a.logPowerDiff) || compare(a.button, b.button) || compare(a.name, b.name));
    return;
  }
  if (!state.sortKey) return;
  const key = state.sortKey;
  const dir = state.sortDir === "asc" ? 1 : -1;
  rows.sort((a, b) => compareForSort(a[key], b[key]) * dir);
}

function toggleSort(key) {
  if (state.sortKey === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
  else {
    state.sortKey = key;
    state.sortDir = "asc";
  }
  renderTable();
}

function renderCell(row, key) {
  const value = row[key];
  const classes = [];
  if (key === "name") classes.push("nameCell");
  if (key === "name" && isRecentRecord(row.updatedAt)) classes.push("recentName");
  if (["estimatedRating", "ratingError"].includes(key)) classes.push("num");
  if (["button", "rank", "floor", "score", "previousScore", "currentScore", "mineScore", "otherScore", "scoreDiff", "previousLogPower", "currentLogPower", "mineLogPower", "otherLogPower", "logPowerDiff", "minePoint", "otherPoint", "pointDiff", "scorePoint", "difficultyConstant", "floorMaxPoint", "logPower", "rating", "maxRating", "ratingRate", "djpower", "maxDjpower", "rawDjPower", "normalizedDjPower", "normalizedMaxDjPower", "top50sum", "tierPoint", "nextRating", "djPowerSum", "djPowerConversion", "maxDjPower"].includes(key)) classes.push("num");
  if (key === "pattern") classes.push("pattern");
  if (key === "level") classes.push("level");
  if (key === "score" && row.maxCombo === true) classes.push("comboScore");
  if (["scoreDiff", "logPowerDiff", "pointDiff"].includes(key) && Number(value) > 0) classes.push("positiveDiff");
  if (["scoreDiff", "logPowerDiff", "pointDiff"].includes(key) && Number(value) < 0) classes.push("negativeDiff");
  if (key === "mineScore" && row.mineMaxCombo === true) classes.push("comboScore");
  if (key === "otherScore" && row.otherMaxCombo === true) classes.push("comboScore");
  if (key === "previousScore" && row.previousMaxCombo === true) classes.push("comboScore");
  if (key === "currentScore" && row.currentMaxCombo === true) classes.push("comboScore");
  if (getEffectiveTableView() === "records" && key === "rating") {
    return `<td class="${classes.join(" ")}" title="API 원본 · POINT 모델 ${CALCULATION_MODEL_VERSION}">${escapeHtml(formatRecordRatio(row.rating, row.maxRating))}</td>`;
  }
  if (getEffectiveTableView() === "records" && key === "djpower") {
    return `<td class="${classes.join(" ")}" title="API 원본 · DJPower 모델 ${CALCULATION_MODEL_VERSION}">${escapeHtml(formatRecordRatio(row.djpower, row.maxDjpower))}</td>`;
  }
  if (getEffectiveTableView() === "records" && key === "logPower") {
    const constant = difficultyConstantForFloor(getFloorLabel(row), row.button);
    return `<td class="${classes.join(" ")}" title="Score와 floor에서 계산 · LogPower 모델 ${CALCULATION_MODEL_VERSION}">${escapeHtml(formatRecordRatio(scoreToPoint(Number(row.score)) * constant, 10 * constant))}</td>`;
  }
  return `<td class="${classes.join(" ")}">${escapeHtml(formatValue(value, key))}</td>`;
}

function pointMaxRatingForFloor(floorLabel) {
  const value = Number(POINT_MAX_RATING_BY_FLOOR[String(floorLabel || "")]);
  return Number.isFinite(value) ? value : NaN;
}

function formatRecordRatio(current, maximum) {
  const currentText = Number.isFinite(Number(current)) ? Number(current).toFixed(2) : "-";
  const maximumText = Number.isFinite(Number(maximum)) ? Number(maximum).toFixed(2) : "-";
  return `${currentText} / ${maximumText}`;
}

function compare(a, b) {
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
  return String(a ?? "").localeCompare(String(b ?? ""), "ko");
}

function compareForSort(a, b) {
  const aMissing = a === null || a === undefined || a === "";
  const bMissing = b === null || b === undefined || b === "";
  if (aMissing && bMissing) return 0;
  if (aMissing) return -1;
  if (bMissing) return 1;
  return compare(a, b);
}

function floorIndex(label) {
  const normalized = String(label || "").trim();
  const index = floorLabels.indexOf(normalized);
  if (index >= 0) return index;
  const match = normalized.match(/^(\d{1,2})\.([1-3])$/);
  if (!match) return -1;
  const n = Number(match[1]);
  const m = Number(match[2]);
  if (n < 1 || n > 17) return -1;
  return (n - 1) * 3 + (m - 1);
}

function clampInt(value, min, max) {
  const number = Number.parseInt(value, 10);
  if (!Number.isFinite(number)) return min;
  return Math.min(max, Math.max(min, number));
}

function formatValue(value, key = "") {
  if (value === null || value === undefined) return "";
  if (["previousScore", "currentScore", "mineScore", "otherScore", "scoreDiff"].includes(key) && Number.isFinite(Number(value))) return Number(value).toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  if (["previousLogPower", "currentLogPower", "mineLogPower", "otherLogPower", "logPowerDiff", "absLogPowerDiff", "minePoint", "otherPoint", "pointDiff", "absPointDiff"].includes(key) && Number.isFinite(Number(value))) return Number(value).toFixed(2);
  if (["scorePoint", "difficultyConstant", "floorMaxPoint", "logPower"].includes(key) && Number.isFinite(Number(value))) return Number(value).toFixed(2);
  if (["rating", "estimatedRating", "ratingError", "maxRating", "djpower"].includes(key) && Number.isFinite(Number(value))) return Number(value).toFixed(2);
  if (key === "ratingRate" && Number.isFinite(Number(value))) return `${Number(value).toFixed(2)}%`;
  if (["rawDjPower", "normalizedDjPower", "normalizedMaxDjPower"].includes(key) && Number.isFinite(Number(value))) return Number(value).toFixed(2);
  if (["updatedAt", "generatedAt", "previousUpdatedAt", "currentUpdatedAt"].includes(key)) return formatDate(value);
  return value;
}

function formatFloorStat(value) {
  if (value === null || value === undefined || value === "") return "-";
  return Number.isFinite(Number(value)) ? Number(value).toFixed(3).replace(/0+$/, "").replace(/\.$/, "") : "-";
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function isRecentRecord(value) {
  if (!value) return false;
  const updatedAt = new Date(value);
  if (Number.isNaN(updatedAt.getTime())) return false;
  const threeDays = 3 * 24 * 60 * 60 * 1000;
  return Date.now() - updatedAt.getTime() <= threeDays;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
