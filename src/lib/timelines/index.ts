import type { HistoryTimelineData } from "@/lib/history-timeline";
import { carmelTimeline } from "@/lib/timelines/carmel-by-the-sea";

// One entry per town that has a master timeline. Key = neighborhood slug.
export const historyTimelines: Record<string, HistoryTimelineData> = {
  [carmelTimeline.town]: carmelTimeline,
};
