import { useState } from "react"
import { updateAppointment } from "../../api/appointmentServices"
import { useNavigate,useParams } from "react-router-dom"

const EditAppointmentForm = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [title,setTitle] = useState("")
  const [description,setDescription] = useState("")
  const [startTime,setStartTime] = useState("")
  const [endTime,setEndTime] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!id) return

    await updateAppointment(
      id,
      title,
      description,
      startTime,
      endTime
    )

    navigate("/")
  }


  return (

    <form
      onSubmit={handleSubmit}
      className="bg-gray-800 p-6 rounded-lg"
    >

      <h2 className="text-xl mb-4">
        Edit Appointment
      </h2>

      <input
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        className="w-full mb-3 p-2 bg-gray-700 rounded"
      />

      <input
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
        className="w-full mb-3 p-2 bg-gray-700 rounded"
      />

      <input
        type="datetime-local"
        onChange={(e)=>setStartTime(e.target.value)}
        className="w-full mb-3 p-2 bg-gray-700 rounded"
      />

      <input
        type="datetime-local"
        onChange={(e)=>setEndTime(e.target.value)}
        className="w-full mb-4 p-2 bg-gray-700 rounded"
      />

      <button className="bg-green-600 px-4 py-2 rounded">
        Update Appointment
      </button>

    </form>
  )
}

export default EditAppointmentForm