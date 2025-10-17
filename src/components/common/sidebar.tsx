import SearchIcon from '@icons/SearchIcon'
import chatData from '../../../__mock__/chat.json'
import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useChatStore, type Conversation } from '@/store/chatStore'
import ThemeToggleButton from '@/components/button/themeButton'

type ChatItem = {
  id: string
  title: string
}

interface SidebarProps {
  showSidebar: boolean
}

export default function Sidebar({ showSidebar }: SidebarProps) {
  const chats = chatData as ChatItem[]
  const navigate = useNavigate()
  const { conversation, setConversation } = useChatStore()

  const handleChangeConversation = useCallback(
    (conversation: Conversation) => {
      setConversation(conversation)
      navigate(`/chat/${conversation.id}`)
    },
    [navigate, setConversation]
  )

  return (
    <aside
      className={`sidebar flex w-[20%] flex-col border-r relative dark:border-gray-800 border-gray-400 bg-[#D9D9D9] dark:bg-dark sidebar-gradient ${showSidebar ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 hidden'}`}
    >
      <div className="p-4">
        <label className="flex w-full items-center gap-2 rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-500 dark:bg-secondary-dark dark:text-gray-300">
          <SearchIcon className="h-5 w-5 text-black dark:text-gray-200" aria-hidden="true" />
          <input
            id="search"
            type="search"
            placeholder="Search"
            className="w-full bg-transparent p-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:outline-none focus-visible:outline-none dark:text-white"
          />
        </label>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-2">
          {chats.map((chat) => (
            <li key={chat.id}>
              <button
                className={`w-full p-4 text-left text-sm hover:bg-gray-100 dark:text-white dark:hover:bg-secondary-dark/50 cursor-pointer ${
                  conversation?.id === chat.id
                    ? 'dark:bg-[#1F202C] border-l-3 font-semibold dark:border-red-400 text-[#1A0DAB] border-[#1A0DAB]'
                    : 'text-gray-700'
                }`}
                onClick={() => handleChangeConversation(chat)}
              >
                {chat.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ThemeToggleButton />
    </aside>
  )
}
