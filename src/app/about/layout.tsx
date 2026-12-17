import { pageMetadata } from "@/constants/site";

export const metadata = pageMetadata({
  title: "추홍규 소개",
  description:
    "프론트엔드 개발자 추홍규(MR.CHU)를 소개합니다. 지나온 회사와 만든 것들을 정리했습니다.",
  path: "/about",
});

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default Layout;
