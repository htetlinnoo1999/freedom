import type { ElementType } from 'react'

interface ChatQuickAccessProps {
  text: string
  icon: ElementType
  onClick?: () => void
  customContainerClass?: string
}
export default function ChatQuickAccess({
  text,
  icon: Icon,
  customContainerClass,
}: ChatQuickAccessProps) {
  return (
    <div
      className={`border rounded-lg cursor-pointer dark:border-gray-600 bg-[#F6F6F6] w-[30%] flex flex-col justify-between ${customContainerClass}`}
    >
      <p className="p-3 text-sm text-[#222222] dark:text-white">{text}</p>
      <Icon className="w-5 h-5 ml-3 mb-3 mt-7 hidden dark:block" />
    </div>
  )
}
