import './App.css'
import Navbar from '@/components/common/navbar'
import ChatHeader from '@/components/common/chatHeader'
import Sidebar from '@/components/common/sidebar'
import NewChat from '@/components/chat/newChat'
import Chat from './components/chat/chat'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { trpc, trpcClient } from './utils/trpc'

function RootLayout() {
  const [showSidebar, setShowSidebar] = useState<boolean>(true)

  return (
    <div className="h-dvh overflow-hidden">
      <Navbar />
      <ChatHeader setShowSidebar={() => setShowSidebar((prev) => !prev)} />
      <div className="flex flex-row h-full">
        <Sidebar showSidebar={showSidebar} />
        <main className="flex-1 overflow-hidden dark:bg-chat bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function App() {
  const queryClient = new QueryClient()
  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            {/* Auth routes (no layout) */}
            {/* <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> */}

            {/* Protected routes with persistent layout */}
            {/* <Route element={<ProtectedRoute />}> */}
            <Route element={<RootLayout />}>
              <Route path="/" element={<NewChat />} />
              <Route path="/chat/:id" element={<Chat />} />
            </Route>
            {/* </Route> */}

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </trpc.Provider>
  )
}

export default App
