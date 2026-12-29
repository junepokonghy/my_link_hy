export interface ProfileTag {
  label: string;
  color: "yellow" | "coral" | "blue" | "mint" | "lavender";
}

export interface SocialLink {
  name: string;
  href: string;
  handle: string;
  icon: "github" | "instagram" | "linkedin" | "mail" | "blog";
}

export interface ProfileLink {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "sparkles" | "book" | "briefcase" | "code" | "mail" | "file";
  color: "yellow" | "coral" | "blue" | "mint" | "lavender" | "surface";
  featured?: boolean;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  tags: string[];
  href: string;
  color: "yellow" | "coral" | "blue" | "mint" | "lavender";
}

export interface ProfileData {
  name: string;
  handle: string;
  avatarInitial: string;
  avatarUrl?: string;
  statusText: string;
  location: string;
  affiliation: string;
  bio: string;
  email: string;
  marqueeItems: string[];
  tags: ProfileTag[];
  socials: SocialLink[];
  links: ProfileLink[];
  projects: ProjectItem[];
}

export const profileData: ProfileData = {
  name: "윤준석",
  handle: "@junseok_yoon",
  avatarInitial: "윤",
  statusText: "Open to Connect",
  location: "Seoul, KR",
  affiliation: "한양대학교 경영학부",
  bio: "한양대학교 경영학부 재학생 윤준석입니다. 비즈니스, 프로덕트, 웹 제작에 관심을 갖고 배우고 기록합니다.",
  email: "example@hanyang.ac.kr",
  marqueeItems: [
    "HANYANG BUSINESS",
    "PRODUCT THINKING",
    "WEB BUILDING",
    "OPEN TO CONNECT",
    "SEOUL, KR",
  ],
  tags: [
    { label: "#경영학", color: "yellow" },
    { label: "#프로덕트", color: "mint" },
    { label: "#웹제작", color: "blue" },
    { label: "#기록", color: "lavender" },
  ],
  socials: [
    {
      name: "GitHub",
      href: "https://github.com",
      handle: "@junseok",
      icon: "github",
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      handle: "@junseok",
      icon: "instagram",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      handle: "윤준석",
      icon: "linkedin",
    },
    {
      name: "Blog",
      href: "https://velog.io",
      handle: "Blog",
      icon: "blog",
    },
    {
      name: "Email",
      href: "mailto:example@hanyang.ac.kr",
      handle: "example@hanyang.ac.kr",
      icon: "mail",
    },
  ],
  links: [
    {
      id: "portfolio",
      title: "포트폴리오 & 프로젝트 아카이브",
      description: "수업·동아리·개인 프로젝트를 한눈에 볼 수 있는 공간",
      href: "https://github.com",
      icon: "sparkles",
      color: "yellow",
      featured: true,
      badge: "FEATURED",
    },
    {
      id: "resume",
      title: "이력서 / CV 보기",
      description: "학력, 활동, 경험 정리 (업데이트 예정)",
      href: "https://linkedin.com",
      icon: "file",
      color: "surface",
    },
    {
      id: "blog",
      title: "생각 노트 & 블로그",
      description: "배운 것과 읽은 책을 짧고 단단하게 기록",
      href: "https://velog.io",
      icon: "book",
      color: "mint",
    },
    {
      id: "github",
      title: "GitHub 저장소",
      description: "직접 만들어본 웹 실험과 코드 모음",
      href: "https://github.com",
      icon: "code",
      color: "blue",
    },
    {
      id: "coffeechat",
      title: "커피챗 & 협업 문의",
      description: "가벼운 대화나 팀 프로젝트 제안 환영합니다",
      href: "mailto:example@hanyang.ac.kr",
      icon: "mail",
      color: "coral",
    },
  ],
  projects: [
    {
      id: "mylink",
      title: "MyLink 프로필 페이지",
      summary: "네오브루탈리즘 스타일로 직접 구성한 반응형 링크-인-바이오 웹사이트.",
      role: "Design & Dev",
      year: "2026",
      tags: ["Next.js", "Tailwind v4", "Neo-Brutalism"],
      href: "https://github.com",
      color: "yellow",
    },
    {
      id: "study-archive",
      title: "경영학 스터디 아카이브",
      summary: "전공 수업 케이스 스터디와 데이터 분석 노트를 정리하는 개인 허브.",
      role: "Author",
      year: "2026",
      tags: ["Business", "Case Study", "Notion"],
      href: "https://velog.io",
      color: "lavender",
    },
  ],
};
