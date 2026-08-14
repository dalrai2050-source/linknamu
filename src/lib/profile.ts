export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// TODO: 더미 값입니다. 실제 프로필/링크 내용으로 교체 예정.
export const profile = {
  name: "홍길동",
  intro: "한 줄 소개가 들어갈 자리입니다",
};

export const links: LinkItem[] = [
  { id: "link-1", title: "링크 제목 1", url: "https://example.com" },
  { id: "link-2", title: "링크 제목 2", url: "https://example.com" },
  { id: "link-3", title: "링크 제목 3", url: "https://example.com" },
];
