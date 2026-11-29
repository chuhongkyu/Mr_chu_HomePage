"use client";
import { ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";

import ChevronRightIcon from "@/components/common/icons/ChevronRightIcon";
import { resumeWrapperVariants } from "@/components/common/page/container/AnimatedVariants";
import ProfileItem from "@/components/resume/ProfileItem";

import styles from "@/style/sub-page.module.scss";

/**
 * 로고는 비율이 제각각이다. 당근은 세로형, 마포는 가로형이고 둘 다 투명
 * 배경이라 `contain` 으로 넣고 검은 바탕을 깐다. 자세한 건 SCSS 의
 * `.career-logo` 에 적어 뒀다.
 */
type Career = {
  name: string;
  /** 이름 옆에 가운뎃점으로 붙는다. */
  role: string;
  since: string;
  logo: string;
  href?: string;
  /**
   * 정사각으로 만들어진 아이콘은 타일을 꽉 채운다. 비정사각 로고 마크는
   * 기본값대로 여백을 두고 앉힌다 — 꽉 채우면 잘린다.
   */
  fill?: true;
};

const JOBS: Career[] = [
  {
    name: "당근마켓",
    since: "2025.09 ~ 2026.09",
    role: "Software Engineer, Frontend",
    logo: "/assets/img/daangn/logo.png",
  },
  {
    name: "(주)아이리브",
    since: "2024.09 ~ 2025.09",
    role: "Frontend Developer",
    logo: "/assets/img/resume/ailive_icon.jpg",
    fill: true,
  },
  {
    name: "(주)더즈인터랙티브",
    since: "2022.08 ~ 2023.11",
    role: "Frontend Developer",
    logo: "/assets/img/resume/does_icon.jpg",
    fill: true,
  },
  {
    name: "마포 청년 일자리 사업단",
    since: "2022.03 ~ 2022.08",
    role: "App Developer",
    logo: "/assets/img/resume/mapo_icon.png",
  },
];

const EXPERIENCES: Career[] = [
  {
    name: "우리말 추측하기",
    role: "IOS, Android 1인 개발",
    since: "2026.10.03 ~",
    logo: "/assets/img/resume/wordgame_icon.png",
    fill: true,
    href: "https://urimal.site/",
  },
  {
    name: "패스트 캠퍼스",
    role: "R3F 강사",
    since: "2023.10 ~ 2026.08",
    logo: "/assets/img/resume/fastcampus_icon.png",
    fill: true,
    href: "https://fastcampus.co.kr/story_article_interactive",
  },
  {
    name: "Sticker Slime",
    role: "IOS, Android 1인 개발",
    since: "2021.07 ~",
    logo: "/assets/img/resume/stickerslime_icon.png",
    fill: true,
  },
];

const TOOLS = [
  {
    group: "Frontend",
    items: [
      "React",
      "TypeScript",
      "Next.js",
      "Remix",
      "GraphQL",
      "Sass",
      "Tailwind CSS",
    ],
  },
  {
    group: "App",
    items: ["React Native (Expo)", "EAS Build", "App Store · Google Play 배포"],
  },
  {
    group: "Backend · Infra",
    items: [
      "Firebase (Functions, Firestore, Auth, App Check)",
      "Node.js",
      "Docker",
    ],
  },
  { group: "3D", items: ["Three.js", "React Three Fiber", "Unity"] },
  {
    group: "Collaboration",
    items: ["Claude Code", "Figma", "Swagger", "Postman"],
  },
];

const OutLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    className={styles["out-link"]}
    href={href}
    target="_blank"
    rel="noreferrer noopener"
  >
    {children}
    <ChevronRightIcon className={styles["out-mark"]} />
  </a>
);

/** 로고 · 이름 · 직무 · 기간 한 줄. Jobs 와 Experience 가 같은 꼴이다. */
const CareerRow = ({ name, role, since, logo, href, fill }: Career) => (
  <li className={styles.career}>
    <Image
      className={`${styles["career-logo"]} ${fill ? styles["career-logo-fill"] : ""}`}
      src={logo}
      alt=""
      width={40}
      height={40}
    />
    <div className={styles["career-body"]}>
      <p>
        {href ? <OutLink href={href}>{name}</OutLink> : name}
        <span className={styles["career-role"]}>{role}</span>
      </p>
      <p className={styles["career-since"]}>{since}</p>
    </div>
  </li>
);

const CareerContainer = () => {
  return (
    <motion.div
      className={styles["resume-container"]}
      variants={resumeWrapperVariants}
      initial="hidden"
      animate="visible"
    >
      <ProfileItem
        icon="https://notion-emojis.s3-us-west-2.amazonaws.com/prod/svg-twitter/1f4bc.svg"
        title="Jobs"
        column="1 / -1"
      >
        {JOBS.map((job) => (
          <CareerRow key={job.name} {...job} />
        ))}
      </ProfileItem>
      <ProfileItem
        icon="https://notion-emojis.s3-us-west-2.amazonaws.com/prod/svg-twitter/1f3eb.svg"
        title="Education"
      >
        <li>
          <p>중앙대학교 미술학부 한국화</p>
          <p>2012 ~ 2018</p>
        </li>
        <li>
          <p>중앙대학교 대학원 뉴미디어아트</p>
          <p>자퇴</p>
        </li>
      </ProfileItem>

      <ProfileItem
        icon="https://notion-emojis.s3-us-west-2.amazonaws.com/prod/svg-twitter/1f4bc.svg"
        title="Experience"
      >
        {EXPERIENCES.map((item) => (
          <CareerRow key={item.name} {...item} />
        ))}
      </ProfileItem>
      <ProfileItem
        icon="https://notion-emojis.s3-us-west-2.amazonaws.com/prod/svg-twitter/1f4d5.svg"
        title="Built & Maintained"
        column="1 / -1"
      >
        <li>
          <OutLink href="https://www.daangn.com/kr/group/%EB%8B%B9%EA%B7%BC%EC%9D%B4%EB%84%A4-%EC%9C%A0%EC%A0%80-%EB%AA%A8%EC%97%AC%EB%9D%BC-1d9k92dxan78/">
            <p>당근이네</p>
          </OutLink>
          <p>당근 마켓</p>
        </li>
        <hr />
        <li>
          <OutLink href="https://genaimo.ailive.world/">
            <p>Genaimo - 젠아이모</p>
          </OutLink>
          <p>아이리브</p>
        </li>
        {/* 끊음음 */}
        <hr />

        <li>
          <OutLink href="https://www.samsungactive.co.kr/main.do">
            <p
              data-tip="React.js"
              data-text-color="white"
              data-background-color="blue"
            >
              삼성액티브자산운용
            </p>
          </OutLink>
          <p>더즈 인터랙티브</p>
        </li>
        <li>
          <p
            data-tip="React.js"
            data-text-color="white"
            data-background-color="blue"
          >
            CASS COOL 프로젝트
          </p>
          <p>더즈 인터랙티브</p>
        </li>
        <li>
          <OutLink href="https://www.jungkwanjang.co.kr/">
            <p
              data-tip="JSP"
              data-text-color="black"
              data-background-color="red"
            >
              정관장 kgc 리브랜딩
            </p>
          </OutLink>
          <p>더즈 인터랙티브</p>
        </li>
        <li>
          <OutLink href="https://www.lotteshopping.com/main">
            <p
              data-tip="JS"
              data-text-color="black"
              data-background-color="orange"
            >
              롯데백화점 리뉴얼 (웹,앱)
            </p>
          </OutLink>
          <p>더즈 인터랙티브</p>
        </li>
        <li>
          <p
            data-tip="Next.js"
            data-text-color="white"
            data-background-color="darkblue"
          >
            CASS 월드컵 프로젝트
          </p>
          <p>더즈 인터랙티브</p>
        </li>
        {/* 끊음 */}
        <hr />
        <li>
          <p
            data-tip="JS"
            data-text-color="white"
            data-background-color="orange"
          >
            마포구 예쁜 카페 10선
          </p>
          <OutLink href="https://chuhongkyu.github.io/Cafe_HomePage/">
            <p>마포구청</p>
          </OutLink>
        </li>
        <li>
          <OutLink href="https://chuhongkyu.github.io/mapoCharacter/">
            <p
              data-tip="리액트"
              data-text-color="white"
              data-background-color="skyblue"
            >
              마포 버디즈 소개 홈페이지
            </p>
          </OutLink>
          <p>마포구청</p>
        </li>
        <li>
          <OutLink href="https://mapo-project.github.io/SecondLife-frontend/">
            <p
              data-tip="리액트"
              data-text-color="white"
              data-background-color="skyblue"
            >
              세컨드 라이프(헌 옷 수거 플랫폼)
            </p>
          </OutLink>
          <p>마포구청</p>
        </li>
      </ProfileItem>

      <ProfileItem
        icon="https://notion-emojis.s3-us-west-2.amazonaws.com/prod/svg-twitter/26cf-fe0f.svg"
        title="Preferred Tools"
        column="1 / -1"
      >
        {TOOLS.map(({ group, items }) => (
          <li key={group} className={styles.tools}>
            <p className={styles["tools-group"]}>{group}</p>
            <div className={styles["tools-items"]}>
              {items.map((item) => (
                <span key={item} className={styles.tool}>
                  {item}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ProfileItem>
    </motion.div>
  );
};

export default CareerContainer;
