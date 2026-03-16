interface ErrorAlertProps {
  message: string
}

const ErrorAlert = ({ message }: ErrorAlertProps) => {
  return (
    <div style={{color:"red", marginBottom:"10px"}}>
      ⚠️ {message}
    </div>
  )
}

export default ErrorAlert