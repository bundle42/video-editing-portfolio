# Cut Archive

영상 편집·모션 그래픽 포트폴리오. Next.js App Router, TypeScript, Tailwind CSS를 사용합니다.

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 주요 경로

- `/` 홈과 대표 작업
- `/works` 작업 목록 및 분야 필터
- `/works/<slug>` 작업 상세
- `/about` 소개와 연락처

## 새 작업물 올리기

1. 썸네일과 작업 이미지를 `public/works/`에 넣습니다. 파일명은 영문 소문자와 하이픈을 권장하고, 이미지마다 설명을 준비합니다. 긴 상세 이미지는 여러 장으로 나눕니다.
2. `src/data/works.ts`의 `works` 배열에 아래 모양으로 작업 객체 하나를 추가합니다. `slug`는 영문 소문자·숫자·하이픈만 사용하고 서로 겹치면 안 됩니다.

```ts
{
  slug: "new-project",
  title: "작업 제목",
  category: "video", // video | motion | detail-page
  summary: "작업을 설명하는 짧은 문장",
  thumbnail: { src: "/works/new-project.jpg", alt: "썸네일 설명" },
  period: "2026.12",
  role: ["컷 편집", "색 보정"],
  tools: ["Premiere Pro"],
  client: "개인 프로젝트",
  description: "기획 의도와 과정, 결과를 적습니다.",
  media: [
    { type: "youtube", videoId: "YouTube영상ID" },
    // 또는 { type: "vimeo", videoId: "Vimeo영상ID" }
    // 이미지: { type: "image", src: "/works/new-project-01.jpg", alt: "과정 이미지", width: 1600, height: 900 }
  ],
  featured: true,
  published: true,
},
```

3. 분야가 더 필요하면 `src/data/categories.ts`에 항목을 추가하고 `src/data/works.ts`의 `categoryLabel`에도 화면 이름을 연결합니다.
4. 공개 전에는 `published: false`로 두면 사이트에 표시되지 않습니다. 작업 상세 주소는 `/works/new-project`입니다.
5. `npm run dev`로 확인한 다음 변경 사항을 커밋하고 배포합니다.

영상 파일은 저장소에 추가하지 말고 YouTube 또는 Vimeo에 올려 ID만 기록하세요. 예시 작업 3개는 레이아웃 확인용 가상 콘텐츠입니다. 공개 전에 본인 작업으로 교체하세요.

## 사이트 정보를 바꾸기

`src/data/profile.ts`에서 표시 이름, 한 줄 소개, 이메일, 도구, 교육 이력을 바꿉니다. `hello@example.com`은 임시 이메일입니다. 이력서 PDF를 공개하기로 했다면 `public/resume.pdf`를 추가하고 `resume` 값을 `/resume.pdf`로 바꿉니다. 쇼릴 URL은 `showreel`에 YouTube/Vimeo 임베드 주소를 지정하면 홈에 나타납니다.

## 명령

```bash
npm run dev
npm run lint
npm run build
```
