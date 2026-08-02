import type { SVGProps } from "react";

const Radix = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12.5 0V25C5.59644 25 0 19.4036 0 12.5C0 5.59644 5.59644 0 12.5 0Z" fill="currentColor" />
    <circle cx="18.75" cy="6.25" r="6.25" fill="currentColor" />
    <path d="M12.5 12.5H25V25H12.5V12.5Z" fill="currentColor" />
  </svg>
);

export { Radix };
