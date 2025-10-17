interface OutgoingMessageProps {
  message: string
}
export default function OutgoingMessage({ message }: OutgoingMessageProps) {
  return (
    <div className="dark:bg-[#263068] bg-[#F6F6F6] p-2 rounded-xl">
      <p className="dark:text-white text-black mb-0">{message}</p>
    </div>
  )
}
