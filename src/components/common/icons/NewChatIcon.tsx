import type { SVGProps } from 'react'

export default function NewChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C8.48501 20 7.04851 19.6635 5.76172 19.0605L0.625 20L1.65625 15.5137C0.609845 13.9331 0 12.0375 0 10C0 4.47715 4.47715 0 10 0ZM8.7998 8.85742L4 9.42871V10.5713L8.7998 11.2861L9.50586 16H10.4941L11.2002 11.2861L16 10.5713V9.42871L11.2002 8.85742L10.4941 4H9.50586L8.7998 8.85742Z"
        fill="currentColor"
      />
    </svg>
  )
}
