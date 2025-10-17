import { create } from 'zustand'

export interface Conversation {
  id: string
  title: string
}

interface ChatStoreProps {
  conversation: Conversation | null
  conversations: Conversation[]
  setConversation: (conversation: Conversation | null) => void
  setConversations: (conversation: Conversation[]) => void
}
export const useChatStore = create<ChatStoreProps>((set) => ({
  conversation: null,
  conversations: [],

  setConversation: (message: Conversation | null) =>
    set((state) => ({ ...state, conversation: message })),

  setConversations: (conversations) => set((state) => ({ ...state, conversations })),
}))
