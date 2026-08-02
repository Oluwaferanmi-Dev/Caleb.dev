import type { SVGProps } from "react";

const Sentry = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M13.2 2.4l9.6 16.8H1.2L10.8 2.4a1.38 1.38 0 012.4 0zm-1.2 5.1L6.3 16.5h11.4L12 7.5z" />
  </svg>
);

export { Sentry };
