interface Props {
    children: React.ReactNode
    onClick?: () => void
    type?: "button" | "submit"
  }
  
  const Button = ({ children, onClick, type = "button" }: Props) => {
  
    return (
  
      <button
        type={type}
        onClick={onClick}
        className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-4
          py-2
          rounded
          transition
        "
      >
        {children}
      </button>
  
    )
  }
  
  export default Button