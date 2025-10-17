import type { SVGProps } from 'react'

export default function DocumentIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="12"
      height="14"
      viewBox="0 0 12 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M0.75 0.5V13.5H11.25V5.03857C11.25 4.52932 11.0702 4.03623 10.7427 3.64648L8.52734 1.01074C8.25534 0.686992 7.85415 0.5 7.43115 0.5H0.75ZM1.75 1.5H7.17383C7.99633 1.5 8.25 1.84127 8.25 2.14502C8.25 2.59127 7.75 3.25 7.75 3.25C10.1903 4.405 10.2041 4.40464 10.2041 5.29639C10.2041 6.54639 10.25 12.5 10.25 12.5H1.75V1.5ZM3.5 5.5V6.5H8.5V5.5H3.5ZM3.5 7.5V8.5H8.5V7.5H3.5ZM3.5 9.5V10.5H6.75V9.5H3.5Z"
        fill="#6C7C95"
      />
    </svg>
  )
}
