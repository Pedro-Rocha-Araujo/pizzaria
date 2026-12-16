
interface ErrorMessageProps {
  message?: string
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <p className="text-red-300 text-center lg:text-left pt-1 text-sm sm:text-base" >{ message }</p>
  )
}