import type { Appointment } from "../../types/appointment"
import { useNavigate } from "react-router-dom"

interface Props {
  appointment: Appointment
  onDelete: (id: string) => void
}

const AppointmentCard = ({ appointment, onDelete }: Props) => {

  const navigate = useNavigate()

  return (

    <div className="bg-gray-800 p-5 rounded-lg shadow mb-4">

      <h3 className="text-lg font-semibold">
        {appointment.title}
      </h3>

      <p className="text-gray-400">
        {appointment.description}
      </p>

      <p className="text-sm mt-2">
        {new Date(appointment.startTime).toLocaleString()}
        {" - "}
        {new Date(appointment.endTime).toLocaleString()}
      </p>

      <div className="flex gap-4 mt-3">

        <button
          onClick={() => navigate(`/edit/${appointment.id}`)}
          className="text-blue-400 hover:underline"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(appointment.id)}
          className="text-red-400 hover:underline"
        >
          Delete
        </button>

      </div>

    </div>
  )
}

export default AppointmentCard