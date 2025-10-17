import { useChatStore } from '@/store/chatStore'
import FaqIcon from '@icons/FaqIcon'
import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const { setConversation } = useChatStore()

  const handleBackHome = useCallback(() => {
    navigate('/')
    setConversation(null)
  }, [navigate, setConversation])

  return (
    <nav className="w-full bg-white shadow-md dark:bg-dark">
      <div className="mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary">
          <img
            src="/src/assets/logo.png"
            alt="freedom-logo"
            className="hidden dark:block select-none cursor-pointer"
            onClick={handleBackHome}
          />
          <img
            src="/src/assets/light-logo.png"
            alt="freedom-logo"
            className="block dark:hidden select-none cursor-pointer"
            onClick={handleBackHome}
          />
        </div>

        {/* Buttons */}
        <div className="flex space-x-4">
          <button className="flex items-center gap-2 rounded-md bg-[#2A4EDC] px-4 py-2 text-white dark:bg-secondary-dark">
            <FaqIcon className="h-5 w-5 text-white" aria-hidden="true" />
            <span className="dark:text-white text-base">FAQs</span>
          </button>
          <button className="rounded-md bg-[#536672] px-4 py-2 text-white dark:bg-secondary-dark">
            <span className="flex flex-row gap-2 items-center">
              <span className="w-5 h-5 dark:bg-red-400 bg-[#6DFFB1] rounded-full" />
              <span className="text-base dark:text-white">John Doe</span>
            </span>
          </button>
        </div>
      </div>
    </nav>
  )
}
