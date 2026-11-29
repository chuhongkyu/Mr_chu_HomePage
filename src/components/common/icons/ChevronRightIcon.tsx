import { SVGProps } from "react";

/**
 * 가는 오른쪽 꺾쇠. 원본은 svgrepo 의 right-thin-chevron.
 *
 * 원본은 `fill="#010002"` 로 색이 박혀 있다. `currentColor` 로 바꿔 놓아야
 * 둘러싼 글자색을 따라가고, 쓰는 쪽에서 CSS `color` 하나로 칠할 수 있다.
 */
const ChevronRightIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 185.343 185.343"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
    {...props}
  >
    <path d="M51.707,185.343c-2.741,0-5.493-1.044-7.593-3.149c-4.194-4.194-4.194-10.981,0-15.175l74.352-74.347L44.114,18.32c-4.194-4.194-4.194-10.987,0-15.175c4.194-4.194,10.987-4.194,15.18,0l81.934,81.934c4.194,4.194,4.194,10.987,0,15.175l-81.934,81.939C57.201,184.293,54.454,185.343,51.707,185.343z" />
  </svg>
);

export default ChevronRightIcon;
