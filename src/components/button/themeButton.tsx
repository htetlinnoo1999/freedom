import { useState, useEffect } from 'react'

export default function ThemeToggleButton() {
  // Load saved theme from localStorage (if any)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  // Apply the theme to <html data-theme="...">
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Toggle function
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="bg-none absolute bottom-[12%] w-full pb-4 px-2">
      <p className="text-black dark:text-white mb-1 text-center">
        Current: {theme === 'dark' ? 'Freedom' : 'Classic'} WikiLeaks Mode
      </p>
      <button
        onClick={toggleTheme}
        className="w-full cursor-pointer bg-[#DC3A2A] dark:bg-[#3E5163] py-3"
      >
        {theme === 'dark' ? 'Switch to Classic Mode' : 'Switch to Freedom Mode'}
      </button>
    </div>
  )
}
