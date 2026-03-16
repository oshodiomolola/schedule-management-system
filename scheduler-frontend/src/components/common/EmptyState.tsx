import type { ReactNode } from "react"

interface Props {
  title: string
  description: string
  action?: ReactNode
}

const EmptyState = ({ title, description, action }: Props) => {

  return (

    <div className="text-center py-20">

      <h2 className="text-xl font-semibold mb-2">
        {title}
      </h2>

      <p className="text-gray-400 mb-4">
        {description}
      </p>

      {action}

    </div>

  )
}

export default EmptyState