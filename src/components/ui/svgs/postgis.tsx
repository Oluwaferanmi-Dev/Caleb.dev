import type { SVGProps } from "react";

const Postgis = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" stroke="#336791" fill="#336791" fillOpacity="0.15" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20M12 2a14.5 14.5 0 0 1 0 20M2 12h20" stroke="#336791" />
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill="#50B848" stroke="#50B848" />
  </svg>
);

export { Postgis };
