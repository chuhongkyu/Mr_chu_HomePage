import { Metadata } from "next";

import { pageMetadata } from "@/constants/site";

import "prismjs/themes/prism-tomorrow.css";
import "react-notion-x/src/styles.css";

const title = "추홍규 프로젝트";

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description:
      "프론트엔드 개발자 추홍규(MR.CHU)가 만든 프로젝트와 개발 기록입니다.",
    path: "/project",
  }),
  // 문자열 하나로 두면 루트의 title.template 이 이 가지에서 통째로 사라져,
  // 글 제목(`당근이네`)에 사이트 이름이 안 붙는다. 여기서 다시 세운다.
  title: { default: title, template: "%s | MR.CHU" },
};
const ProjectLayout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default ProjectLayout;
