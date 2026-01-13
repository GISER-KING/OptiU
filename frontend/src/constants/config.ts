export const API_BASE_URL = "http://localhost:8000/api/v1";

export const STATS_LABELS: Record<string, string> = {
  cognition: "认知力",
  vitality: "活力值",
  charisma: "影响力",
  grit: "坚毅力",
  flow: "心流值",
};

export const CATEGORY_COLORS: Record<string, string> = {
  Cognition: "bg-blue-500",
  Vitality: "bg-green-500",
  Charisma: "bg-purple-500",
  Grit: "bg-orange-500",
  Flow: "bg-cyan-500",
  None: "bg-gray-400",
};
