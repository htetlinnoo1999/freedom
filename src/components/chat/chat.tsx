import ArrowUpIcon from '@icons/ArrowUpIcon'
import IncomingMessage from './message/incoming'
import OutgoingMessage from './message/outgoing'
import Reference from './message/reference'

type MessageRole = 'user' | 'assistant'

type MessageReference = {
  title: string
  subtitle?: string
  favicon?: string
  link?: string
}

type Message = {
  author: {
    role: MessageRole
  }
  content: {
    message: string
  }
  references?: MessageReference[]
}

const messages: Message[] = [
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'What are the Afghan War Logs?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The Afghan War Logs are a collection of over 75,000 classified US military reports from the Afghanistan war, published by WikiLeaks in July 2010. These documents detail previously unreported incidents of civilian casualties, friendly-fire, and covert operations from 2004 to 2009.',
    },
    references: [
      {
        title: 'WikiLeaks – Afghan War Diary',
        link: '',
      },
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        link: '',
      },
    ],
  },
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'Did the logs show evidence of war crimes?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The logs reveal multiple incidents where Afghan civilians were killed by coalition forces, some of which were not publicly disclosed at the time. While the documents sparked debate about possible war crimes, most entries are raw military field reports and do not assign legal responsibility.',
    },
    references: [
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
      {
        title: 'WikiLeaks – Afghan War Diary',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
    ],
  },
  //
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'What are the Afghan War Logs?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The Afghan War Logs are a collection of over 75,000 classified US military reports from the Afghanistan war, published by WikiLeaks in July 2010. These documents detail previously unreported incidents of civilian casualties, friendly-fire, and covert operations from 2004 to 2009.',
    },
    references: [
      {
        title: 'WikiLeaks – Afghan War Diary',
        link: '',
      },
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        link: '',
      },
    ],
  },
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'Did the logs show evidence of war crimes?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The logs reveal multiple incidents where Afghan civilians were killed by coalition forces, some of which were not publicly disclosed at the time. While the documents sparked debate about possible war crimes, most entries are raw military field reports and do not assign legal responsibility.',
    },
    references: [
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
      {
        title: 'WikiLeaks – Afghan War Diary',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
    ],
  },
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'What are the Afghan War Logs?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The Afghan War Logs are a collection of over 75,000 classified US military reports from the Afghanistan war, published by WikiLeaks in July 2010. These documents detail previously unreported incidents of civilian casualties, friendly-fire, and covert operations from 2004 to 2009.',
    },
    references: [
      {
        title: 'WikiLeaks – Afghan War Diary',
        link: '',
      },
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        link: '',
      },
    ],
  },
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'Did the logs show evidence of war crimes?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The logs reveal multiple incidents where Afghan civilians were killed by coalition forces, some of which were not publicly disclosed at the time. While the documents sparked debate about possible war crimes, most entries are raw military field reports and do not assign legal responsibility.',
    },
    references: [
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
      {
        title: 'WikiLeaks – Afghan War Diary',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
    ],
  },
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'What are the Afghan War Logs?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The Afghan War Logs are a collection of over 75,000 classified US military reports from the Afghanistan war, published by WikiLeaks in July 2010. These documents detail previously unreported incidents of civilian casualties, friendly-fire, and covert operations from 2004 to 2009.',
    },
    references: [
      {
        title: 'WikiLeaks – Afghan War Diary',
        link: '',
      },
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        link: '',
      },
    ],
  },
  {
    author: {
      role: 'user',
    },
    content: {
      message: 'Did the logs show evidence of war crimes?',
    },
  },
  {
    author: {
      role: 'assistant',
    },
    content: {
      message:
        'The logs reveal multiple incidents where Afghan civilians were killed by coalition forces, some of which were not publicly disclosed at the time. While the documents sparked debate about possible war crimes, most entries are raw military field reports and do not assign legal responsibility.',
    },
    references: [
      {
        title: 'The Guardian: Key incidents in Afghan War Logs',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
      {
        title: 'WikiLeaks – Afghan War Diary',
        subtitle: 'The Guardian: Key incidents in Afghan War Logs',
        favicon: '',
        link: '',
      },
    ],
  },
]

export default function Chat() {
  return (
    <div className="flex h-full w-full flex-col items-center">
      <div className="w-full px-6 py-8 overflow-y-auto mb-56">
        <div className="w-6/12 mx-auto flex-col">
          {messages.map((message, messageIndex) => {
            const isUser = message.author.role === 'user'

            return (
              <div
                key={`message-${messageIndex}`}
                className={`flex mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex max-w-2xl flex-col gap-3 ${
                    isUser ? 'items-end text-right' : 'items-start'
                  }`}
                >
                  {isUser ? (
                    <OutgoingMessage message={message.content.message} />
                  ) : (
                    <IncomingMessage message={message.content.message} />
                  )}

                  {message.references?.length ? (
                    <div className="flex w-full flex-row gap-2">
                      {message.references.map((reference, referenceIndex) => (
                        <Reference
                          key={`reference-${messageIndex}-${referenceIndex}`}
                          faviconSrc={reference.favicon}
                          title={reference.title}
                          subtitle={reference.subtitle}
                          link={reference.link}
                        />
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="fixed bottom-5 w-6/12 dark:bg-chat">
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
