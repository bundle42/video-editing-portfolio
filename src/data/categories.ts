export const categories = [
  { id: "all", label: "전체" },
  { id: "video", label: "영상 편집" },
  { id: "motion", label: "모션 그래픽" },
  { id: "detail-page", label: "상세 페이지" },
  { id: "poster", label: "포스터" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export function usesContainedImages(category: string) {
  return category === "detail-page" || category === "motion" || category === "poster";
}
