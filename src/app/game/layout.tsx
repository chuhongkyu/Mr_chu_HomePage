import { pageMetadata } from "@/constants/site";

export const metadata = pageMetadata({
  title: "Sticker Slime",
  description:
    "추홍규(MR.CHU)가 혼자 만들고 운영하는 모바일 게임 Sticker Slime 의 개발 이야기입니다.",
  path: "/game",
});

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default Layout;
