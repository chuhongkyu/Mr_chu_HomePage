import { pageMetadata } from "@/constants/site";

export const metadata = pageMetadata({
  title: "추홍규 이력서",
  description:
    "프론트엔드 개발자 추홍규(MR.CHU)의 이력서입니다. 당근마켓, 아이리브, 더즈인터랙티브에서 일했고 지금은 1인 개발 게임 우리말 추측하기를 운영합니다.",
  path: "/resume",
  image: {
    url: "/assets/og-img_resume.jpg",
    width: 1200,
    height: 630,
    alt: "추홍규 이력서",
  },
});

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default Layout;
