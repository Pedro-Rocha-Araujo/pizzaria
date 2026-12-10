
interface ErrorMessageProps {
  message?: string
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <p className="text-red-300 pt-1" >{ message }</p>
  )
}