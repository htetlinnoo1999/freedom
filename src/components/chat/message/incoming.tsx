interface IncomingMessageProps {
  message: string
}

export default function IncomingMessage({ message }: IncomingMessageProps) {
  return (
    <div className="p-2 dark:bg-inherit">
      <p className="dark:text-white text-black">{message}</p>
    </div>
  )
}
