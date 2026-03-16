import { useState } from "react"
import { createAppointment } from "../../api/appointmentServices"
import { useNavigate } from "react-router-dom"
import ErrorAlert from "../common/ErrorAlert"

const AppointmentForm = () => {

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault()

    try {

      await createAppointment({
        title,
        description,
        startTime,
        endTime
      })

      navigate("/")

    } catch (err: any) {

      setError(err.message || "Failed to create appointment")

    }

  }

  return (

    <form onSubmit={handleSubmit}>

      {error && <ErrorAlert message={error}/>}

      <div>
        <label>Title</label>
        <input
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Description</label>
        <input
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
        />
      </div>

      <div>
        <label>Start Time</label>
        <input
          type="datetime-local"
          value={startTime}
          onChange={(e)=>setStartTime(e.target.value)}
          required
        />
      </div>

      <div>
        <label>End Time</label>
        <input
          type="datetime-local"
          value={endTime}
          onChange={(e)=>setEndTime(e.target.value)}
          required
        />
      </div>

      <button type="submit">
        Create Appointment
      </button>

    </form>

  )
}

export default AppointmentForm