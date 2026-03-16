import { useState } from "react"
import { updateAppointment } from "../../api/appointmentServices"
import type { Appointment } from "../../types/appointment"
import ErrorAlert from "../common/ErrorAlert"

interface Props {
  appointments: Appointment[]
  onDelete: (id: string) => Promise<void>
}

export default function AppointmentList({ appointments, onDelete }: Props) {
  const [editing, setEditing] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editStart, setEditStart] = useState("")
  const [editEnd, setEditEnd] = useState("")
  const [error, setError] = useState("") // Added error state

  const handleEdit = (appt: Appointment) => {
    setError("") // Clear errors when starting a new edit
    setEditing(appt.id)
    setEditTitle(appt.title)
    setEditDescription(appt.description)
    setEditStart(appt.startTime)
    setEditEnd(appt.endTime)
  }

  const handleUpdate = async () => {
    if (!editing) return
    try {
      await updateAppointment(
        editing,
        editTitle,
        editDescription,
        editStart,
        editEnd
      )
      setEditing(null)
      setError("")
      // If your Dashboard doesn't auto-refresh, you might need 
      // window.location.reload() or a refresh prop here.
    } catch (err: any) {
      setError(err.message || "Conflict or error updating appointment")
    }
  }

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Appointments</h2>

      {/* Show error if update fails */}
      {error && <ErrorAlert message={error} />}

      {appointments.length === 0 ? (
        <p className="text-gray-500">No appointments scheduled.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {appointments.map((appt) => (
            <div key={appt.id} className="bg-white shadow-md rounded p-4 border text-black">
              {editing === appt.id ? (
                <div className="flex flex-col gap-2">
                  <input className="border p-1" value={editTitle} onChange={e => setEditTitle(e.target.value)} />
                  <input className="border p-1" value={editDescription} onChange={e => setEditDescription(e.target.value)} />
                  <input type="datetime-local" className="border p-1" value={editStart} onChange={e => setEditStart(e.target.value)} />
                  <input type="datetime-local" className="border p-1" value={editEnd} onChange={e => setEditEnd(e.target.value)} />
                  <div className="flex gap-2 mt-2">
                    <button className="bg-green-500 text-white px-2 py-1 rounded" onClick={handleUpdate}>Save</button>
                    <button className="bg-gray-300 px-2 py-1 rounded" onClick={() => setEditing(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div>
                  <h4 className="font-semibold text-lg">{appt.title}</h4>
                  <p className="text-gray-700">{appt.description}</p>
                  <p className="text-gray-500 text-sm mt-2">
                    {new Date(appt.startTime).toLocaleString()} → {new Date(appt.endTime).toLocaleString()}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={() => handleEdit(appt)}>Edit</button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => onDelete(appt.id)}>Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
