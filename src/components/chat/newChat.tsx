import DocumentIcon from '@icons/Document'
import type { ElementType } from 'react'
import FolderIcon from '@icons/FolderIcon'
import PuzzleIcon from '@icons/PuzzleIcon'
import ArrowIcon from '@icons/ArrowIcon'
import PointerIcon from '@icons/PointerIcon'
import ChatQuickAccess from './quickAccess'
import ArrowUpIcon from '@icons/ArrowUpIcon'

export interface QuickAccessInfo {
  title: string
  icon: ElementType
}

const QuickAccessCommands: QuickAccessInfo[] = [
  {
    title: 'Show me the most famous WikiLeaks releases.',
    icon: DocumentIcon,
  },
  {
    title: 'What were the consequences of these leaks?',
    icon: FolderIcon,
  },
  {
    title: 'What is the Collateral Murder video?',
    icon: PuzzleIcon,
  },
  {
    title: 'What did Vault 7 reveal about the CIA?',
    icon: ArrowIcon,
  },
  {
    title: 'What are the biggest controversies in these archives?',
    icon: PointerIcon,
  },
]

export default function NewChat() {
  return (
    <div className="flex flex-col h-full w-full items-center justify-center">
      <div className="w-6/12 h-full flex flex-col justify-center items-center relative">
        <div>
          <p className="font-title text-5xl dark:font-semibold text-[#222222] text-gradient">
            Ask Julian. Uncover history’s biggest classified disclosures.
          </p>
          <p className="mt-4 text-red-400 text-lg hidden dark:block">
            Powered by the WikiLeaks archives.
          </p>
          <p className="dark:hidden text-primary font-semibold text-2xl mt-14 mb-2">
            Featured Topics
          </p>
        </div>
        <div className="dark:mt-8 flex flex-row gap-3 justify-start flex-wrap mb-28">
          {QuickAccessCommands.map((command, i) => (
            <ChatQuickAccess
              key={i}
              icon={command.icon}
              text={command.title}
              customContainerClass={i === 0 ? 'dark:bg-[#1F202C]' : 'dark:bg-inherit'}
            />
          ))}
        </div>
      </div>
      <div className="fixed bottom-5 w-6/12">
        <div className="relative w-full">
          <input
            type="text"
            name="question"
            placeholder="Ask Julian"
            className="border border-[#556173] w-full py-5 pl-4 pr-4 rounded-md focus:outline-none focus:ring-0 focus-visible:outline-none"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:bg-white bg-[#536672] rounded-full p-1.5 cursor-pointer">
            <ArrowUpIcon className="w-6 h-6 dark:text-[#0E1522] text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}
