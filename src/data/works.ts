export type WorkMedia =
  | { type: "youtube"; videoId: string; vertical?: boolean }
  | { type: "vimeo"; videoId: string; vertical?: boolean }
  | { type: "image"; src: string; alt: string; width: number; height: number };

export type Work = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  thumbnail: { src: string; alt: string; width?: number; height?: number };
  period: string;
  role: string[];
  tools: string[];
  client?: string;
  description: string;
  media: WorkMedia[];
  videoNotes?: {
    planning: string;
    process: string;
    feedback: string;
  };
  featured?: boolean;
  published: boolean;
};

// 화면 구조를 확인하기 위한 가상 예시입니다. 실제 작업 정보로 교체하세요.
export const works: Work[] = [
  {
    slug: "turtle-beach-headset",
    title: "Turtle Beach 헤드셋 상세 페이지",
    category: "detail-page",
    summary: "게이밍 오디오 브랜드 Turtle Beach를 소개하는 상세 페이지",
    thumbnail: {
      src: "/works/headset-detail-thumbnail.png",
      alt: "Turtle Beach 헤드셋 상세 페이지 표지",
      width: 860,
      height: 620,
    },
    period: "2026.12.20",
    role: ["상세 페이지 디자인"],
    tools: [],
    description:
      "Turtle Beach의 게이밍 오디오 브랜드 이미지를 보라색 계열의 그래픽과 제품 사진으로 표현한 상세 페이지입니다. 브랜드 소개와 게이밍 환경을 긴 세로형 레이아웃으로 구성했습니다.",
    media: [
      {
        type: "image",
        src: "/works/headset-detail-page.png",
        alt: "Turtle Beach 게이밍 헤드셋 상세 페이지",
        width: 860,
        height: 19790,
      },
    ],
    featured: true,
    published: true,
  },
  {
    slug: "video-hmo-bvnn684",
    title: "게을러터졌을 때 국룰",
    category: "video",
    summary: "게으른 순간의 공감 포인트를 유쾌하게 풀어낸 애니메이션 편집 영상",
    thumbnail: {
      src: "https://img.youtube.com/vi/_HmoBVNN684/hqdefault.jpg",
      alt: "게을러터졌을 때 국룰 영상 썸네일",
      width: 480,
      height: 360,
    },
    period: "2026.12.30",
    role: ["영상 편집"],
    tools: [],
    description:
      "게으른 날 누구나 한 번쯤 겪는 순간을 애니메이션 장면과 연결해 유쾌하게 풀어낸 영상입니다. 짧은 흐름 안에서 공감과 웃음을 전달하는 데 초점을 맞췄습니다.",
    media: [{ type: "youtube", videoId: "_HmoBVNN684" }],
    videoNotes: {
      planning:
        "일상에서 게으름을 피우는 순간을 애니메이션의 표정과 동작에 빗대어 공감할 수 있는 짧은 콘텐츠를 기획했습니다.",
      process:
        "주제에 어울리는 장면을 선별하고, 장면 전환의 리듬을 맞추며 핵심 포인트가 자연스럽게 이어지도록 구성했습니다.",
      feedback:
        "장면 사이의 템포와 웃음 포인트가 잘 전달되는지 확인하고, 반복되는 구간은 줄여 흐름을 간결하게 다듬는 데 중점을 뒀습니다.",
    },
    published: false,
    featured: false,
  },
  {
    slug: "slow-morning",
    title: "Slow Morning",
    category: "detail-page",
    summary: "차 한 잔의 여유를 전하는 제품 페이지",
    thumbnail: {
      src: "/works/slow-morning.svg",
      alt: "차와 머그를 담은 따뜻한 제품 이미지",
      width: 1600,
      height: 1800,
    },
    period: "2026.07.01",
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
    slug: "keroro1",
    title: "케로로",
    category: "motion",
    summary: "캐릭터 일러스트 연습",
    thumbnail: {
      src: "/works/자작2.png",
      alt: "케로로 캐릭터 일러스트 연습",
      width: 230,
      height: 218,
    },
    period: "2026.12.02",
    role: ["캐릭터 기획", "일러스트 디자인"],
    tools: ["Illustration"],
    client: "일러스트 연습",
    description:
      "일러스트 연습으로 캐릭터 그리기 과제입니다. 케로로라는 캐릭터로 펜툴 연습을 진행하였습니다.",
    media: [
      {
        type: "image",
        src: "/works/자작2.png",
        alt: "자작 케로로2",
        width: 230,
        height: 218,
      },
      {
        type: "image",
        src: "/works/자작1.png",
        alt: "자작 케로로1",
        width: 190,
        height: 195,
      },
      {
        type: "image",
        src: "/works/자작3.png",
        alt: "자작 케로로3",
        width: 599,
        height: 364,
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
      width: 736,
      height: 920,
    },
    period: "2026.12.09",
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
      width: 736,
      height: 981,
    },
    period: "2026.12.10",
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
  {
    slug: "short-cook-realize",
    title: "쇼츠 요리 상상 vs 현실",
    category: "video",
    summary: "쇼츠",
    thumbnail: {
      src: "https://img.youtube.com/vi/GD4wT0XmxOA/hqdefault.jpg",
      width: 480,
      height: 360,
      alt: "쇼츠 요리 상상 vs 현실 썸네일",
    },
    period: "2026.12.07",
    role: ["영상 편집"],
    tools: ["Premeier Pro", "Afrer Effects"],
    client: "개인 프로젝트 · 쇼츠 제작",
    description: "쇼츠 편집 영상 입니다.",
    media: [{ type: "youtube", videoId: "GD4wT0XmxOA", vertical: true }],
    videoNotes: {
      planning:
        "요리할 때 상상하는 완벽한 모습과 실제 요리 과정에서 벌어지는 상황을 비교하여 시청자에게 공감과 재미를 전달하고자 하였다.",
      process:
        "상상과 현실의 대비가 잘 드러나도록 장면을 구성하고, 자막과 영상 편집을 통해 짧고 재미있게 표현하였다.",
      feedback:
        "일상적인 소재로 공감과 웃음을 유도한 점이 좋았다. 다만 장면 전환과 효과음을 보완하면 더욱 재미있는 영상이 될 것 같다.",
    },
    featured: true,
    published: true,
  },
  {
    slug: "monolith-poster",
    title: "MONOLITH",
    category: "poster",
    summary:
      "흑백의 강렬한 명암과 타이포그래피로 완성한 아티스트 에디토리얼 포스터",
    thumbnail: {
      src: "/works/monolith-poster.png",
      alt: "MONOLITH 흑백 아티스트 에디토리얼 포스터",
      width: 595,
      height: 745,
    },
    period: "2026.12.16",
    role: ["아트 디렉션", "그래픽 디자인", "타이포그래피"],
    tools: ["Photoshop", "Illustrator"],
    client: "개인 프로젝트 · 콘셉트 포스터",
    description:
      "MONOLITH라는 가상의 아티스트를 주제로 제작한 흑백 에디토리얼 포스터입니다. 강렬한 명암 대비와 빛과 그림자를 활용한 이미지 연출을 통해 묵직하고 절제된 분위기를 표현했습니다. 인물의 포즈와 공간의 기하학적인 패턴을 조화롭게 배치하고, 대형 세리프 타이포그래피를 중심으로 시각적 위계를 구성했습니다. 'GOODBYE, UNDERGROUND ROCKSTAR 2016–2026'이라는 문구를 통해 하나의 시대를 마무리하는 듯한 상징적인 메시지를 전달합니다.",
    media: [
      {
        type: "image",
        src: "/works/monolith-poster.png",
        alt: "MONOLITH 흑백 에디토리얼 포스터",
        width: 595,
        height: 745,
      },
    ],
    featured: true,
    published: true,
  },
  {
    slug: "the-dark-knight-poster",
    title: "THE DARK KNIGHT",
    category: "poster",
    summary:
      "분할된 화면과 강렬한 타이포그래피로 표현한 다크 히어로 에디토리얼 포스터",
    thumbnail: {
      src: "/works/the-dark-night-poster.png",
      alt: "THE DARK KNIGHT 배트맨과 조커 캐릭터 포스터",
      width: 393,
      height: 590,
    },
    period: "2026.12.15",
    role: ["아트 디렉션", "그래픽 디자인", "타이포그래피"],
    tools: ["Photoshop", "Illustrator"],
    client: "개인 프로젝트 · 팬메이드 포스터",
    description:
      "영화 THE DARK KNIGHT의 주요 캐릭터인 배트맨과 조커를 중심으로 제작한 에디토리얼 포스터입니다. 화면을 수직으로 분할한 비대칭 레이아웃과 어두운 블랙, 강렬한 레드 컬러의 대비를 통해 두 캐릭터의 대립과 영화 특유의 긴장감을 표현했습니다. 이미지와 타이포그래피가 중첩되는 과감한 구성으로 시각적 몰입감을 높였으며, 조커의 대사인 'But I know the truth. There's no turning back.'을 활용해 작품의 상징적인 분위기를 강조했습니다.",
    media: [
      {
        type: "image",
        src: "/works/the-dark-night-poster.png",
        alt: "THE DARK KNIGHT 배트맨과 조커 에디토리얼 포스터",
        width: 393,
        height: 573,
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
