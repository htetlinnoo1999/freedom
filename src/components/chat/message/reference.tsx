import type { FC } from 'react'

interface ReferenceProps {
  faviconSrc?: string
  title: string
  subtitle?: string
  link?: string
}

const Reference: FC<ReferenceProps> = ({ faviconSrc, title, subtitle, link }) => {
  const handleClick = () => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer')
    }
  }
  return (
    <div
      className="flex items-start gap-3 rounded-lg bg-[#F6F6F6] p-3 shadow-sm dark:bg-[#191B28] cursor-pointer"
      onClick={handleClick}
    >
      {faviconSrc && (
        <img
          src={faviconSrc}
          alt="Reference favicon"
          className="h-10 w-10 flex-none rounded-md object-cover"
        />
      )}
      <div className="flex flex-col justify-center">
        <span className="text-sm font-semibold text-gray-900 dark:text-white">{title}</span>
        {subtitle ? (
          <span className="text-xs text-gray-500 dark:text-gray-300">{subtitle}</span>
        ) : null}
      </div>
    </div>
  )
}

export default Reference
