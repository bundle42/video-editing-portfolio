export const categories = [
  { id: "all", label: "전체" },
  { id: "video", label: "영상 편집" },
  { id: "motion", label: "모션 그래픽" },
  { id: "detail-page", label: "상세 페이지" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
