export type WorkMedia =
  | { type: "youtube"; videoId: string; vertical?: boolean }
  | { type: "vimeo"; videoId: string; vertical?: boolean }
  | { type: "image"; src: string; alt: string; width: number; height: number };

export type Work = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  thumbnail: { src: string; alt: string };
  period: string;
  role: string[];
  tools: string[];
  client?: string;
  description: string;
  media: WorkMedia[];
  featured?: boolean;
  published: boolean;
};

// 화면 구조를 확인하기 위한 가상 예시입니다. 실제 작업 정보로 교체하세요.
export const works: Work[] = [
  {
    slug: "after-the-rain",
    title: "비가 그친 뒤",
    category: "video",
    summary: "도시의 저녁을 담은 브랜드 필름",
    thumbnail: {
      src: "/works/after-the-rain.svg",
      alt: "비 내린 도시의 붉은 노을",
    },
    period: "2026.11",
    role: ["컷 편집", "색 보정", "사운드 디자인"],
    tools: ["Premiere Pro", "DaVinci Resolve"],
    client: "개인 프로젝트 · 가상 예시",
    description:
      "비가 멈춘 도시의 짧은 순간들을 이어, 하루의 끝에 찾아오는 고요한 온도를 표현했습니다. 느린 호흡의 컷과 따뜻한 색감으로 익숙한 풍경을 새롭게 바라봅니다.",
    media: [
      {
        type: "image",
        src: "/works/after-the-rain.svg",
        alt: "브랜드 필름 콘셉트 프레임",
        width: 1600,
        height: 900,
      },
    ],
    featured: true,
    published: true,
  },
  {
    slug: "a-little-more",
    title: "A little more",
    category: "motion",
    summary: "작은 움직임으로 완성한 티저 그래픽",
    thumbnail: {
      src: "/works/a-little-more.svg",
      alt: "파란 원과 노란 타이포그래피",
    },
    period: "2026.09",
    role: ["아트 디렉션", "모션 디자인", "편집"],
    tools: ["After Effects", "Illustrator"],
    client: "모션 그래픽 연습 · 가상 예시",
    description:
      "한 번 더 바라보게 만드는 작은 움직임에 집중했습니다. 정돈된 타이포그래피와 단순한 도형이 박자에 맞춰 만나며 짧은 문장에 생기를 더합니다.",
    media: [
      {
        type: "image",
        src: "/works/a-little-more.svg",
        alt: "모션 그래픽 타이틀 프레임",
        width: 1600,
        height: 900,
      },
    ],
    featured: true,
    published: true,
  },
  {
    slug: "slow-morning",
    title: "Slow Morning",
    category: "detail-page",
    summary: "차 한 잔의 여유를 전하는 제품 페이지",
    thumbnail: {
      src: "/works/slow-morning.svg",
      alt: "차와 머그를 담은 따뜻한 제품 이미지",
    },
    period: "2026.07",
    role: ["콘텐츠 기획", "상세 페이지 디자인"],
    tools: ["Photoshop", "Figma"],
    client: "제품 디자인 연습 · 가상 예시",
    description:
      "아침의 차분한 분위기를 화면에 옮긴 상세 페이지 콘셉트입니다. 제품의 특징을 짧은 문장과 여백 있는 이미지로 전달하도록 흐름을 구성했습니다.",
    media: [
      {
        type: "image",
        src: "/works/slow-morning.svg",
        alt: "Slow Morning 상세 페이지 콘셉트",
        width: 1600,
        height: 1800,
      },
    ],
    featured: true,
    published: true,
  },
  {
    slug: "death-note-character-poster",
    title: "DEATH NOTE",
    category: "poster",
    summary: "강렬한 레드와 블랙으로 완성한 캐릭터 에디토리얼 포스터",
    thumbnail: {
      src: "/works/deathnote-poster.png",
      alt: "데스노트 라이토와 L 캐릭터 포스터",
    },
    period: "2026.12",
    role: ["아트 디렉션", "그래픽 디자인", "타이포그래피"],
    tools: ["Photoshop", "Illustrator"],
    client: "개인 프로젝트 · 팬메이드 포스터",
    description:
      "애니메이션 DEATH NOTE의 주요 캐릭터인 라이토와 L을 중심으로 강렬한 레드와 블랙의 대비를 활용한 에디토리얼 포스터를 제작했습니다. 세로형 레이아웃과 과감한 타이포그래피, 캐릭터 이미지의 배치를 통해 작품 특유의 긴장감과 분위기를 시각적으로 표현했습니다.",
    media: [
      {
        type: "image",
        src: "/works/deathnote-poster.png",
        alt: "DEATH NOTE 캐릭터 에디토리얼 포스터",
        width: 1600,
        height: 2400,
      },
    ],
    featured: true,
    published: true,
  },
  {
    slug: "hanni-editorial-poster",
    title: "HANNI",
    category: "poster",
    summary: "블루 컬러와 과감한 타이포그래피로 표현한 에디토리얼 포스터",
    thumbnail: {
      src: "/works/hanni-poster.png",
      alt: "하니의 블루 컬러 에디토리얼 포스터",
    },
    period: "2026.12",
    role: ["아트 디렉션", "그래픽 디자인", "레이아웃 디자인"],
    tools: ["Photoshop", "Illustrator"],
    client: "개인 프로젝트 · 팬메이드 포스터",
    description:
      "하니의 개성 있는 이미지와 패션 에디토리얼에서 영감을 받아 블루 컬러를 중심으로 감각적인 포스터를 제작했습니다. 인물 사진을 크게 배치해 시선을 집중시키고, 오버랩되는 대형 타이포그래피와 그래픽 요소를 활용해 잡지 커버와 스트리트 매거진의 자유로운 분위기를 표현했습니다.",
    media: [
      {
        type: "image",
        src: "/works/hanni-poster.png",
        alt: "HANNI 블루 컬러 에디토리얼 포스터",
        width: 1600,
        height: 2400,
      },
    ],
    featured: true,
    published: true,
  },
];

export const publishedWorks = works
  .filter((work) => work.published)
  .sort((a, b) => b.period.localeCompare(a.period));

export function categoryLabel(id: string) {
  return (
    (
      {
        video: "영상 편집",
        motion: "모션 그래픽",
        "detail-page": "상세 페이지",
      } as Record<string, string>
    )[id] ?? id
  );
}
