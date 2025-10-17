import CollapseIcon from '@icons/CollapseIcon'
import NewChatIcon from '@icons/NewChatIcon'
import FolderIcon from '@icons/FolderIcon'
import TrashIcon from '@icons/TrashIcon'
import { useNavigate } from 'react-router-dom'
import { useCallback } from 'react'
import { useChatStore } from '@/store/chatStore'

interface ChatHeaderProps {
  setShowSidebar: () => void
}

export default function ChatHeader({ setShowSidebar }: ChatHeaderProps) {
  const navigate = useNavigate()
  const { setConversation } = useChatStore()

  const handleNewChat = useCallback(() => {
    navigate('/')
    setConversation(null)
  }, [navigate, setConversation])

  return (
    <div className="flex flex-row dark:bg-dark bg-white p-4 border-y dark:border-gray-600 border-gray-400">
      <div className="flex gap-4 items-center w-[20%] select-none">
        <CollapseIcon className="w-6 h-6 cursor-pointer" onClick={setShowSidebar} />
        <NewChatIcon
          className="w-6 h-6 cursor-pointer text-[#2AA7DC] dark:text-[#EF6372]"
          onClick={handleNewChat}
        />
      </div>
      <div className="flex items-center gap-3 w-[78%]">
        <FolderIcon />
        <div className="flex gap-4">
          <p className="text-xl text-primary dark:text-white">Afghan War Logs</p>
          <span className="mt-2.5 block text-sm dark:text-red-400 text-red-600">12.12.2025</span>
        </div>
      </div>
      <TrashIcon className="w-6 h-6" />
    </div>
  )
}
