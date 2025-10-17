import type { SVGProps } from 'react'

export default function CollapseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 22 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M14.5 5L10 9L14.5 12.5V10H17.5V7.5H14.5V5Z" fill="#6C7C95" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.5 17.5H0V0H21.5V17.5ZM8.5 16H20L19.5 2.5L8.5 2V16Z"
        fill="#6C7C95"
      />
    </svg>
  )
}
